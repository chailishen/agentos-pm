/**
 * Policy Computation Engine
 *
 * Implements the "strictest intersection" rule for the three-layer security model:
 * Tenant Policy → Agent Tool Allowlist → Skill Required Tools
 *
 * Core principle: Each layer can only be MORE restrictive than the layer above,
 * never less restrictive. The effective policy is the strictest intersection.
 *
 * Tool-centric model:
 * - Tool allowlist (AGENT_TOOL_BINDINGS) replaces abstract permission strings
 * - Tools carry riskTags[] and approvalRequired for approval workflows
 * - infrastructure constraints (credentials, templates) live in environment.security
 */
import { resolveAllowedTools } from "./skillAllowedTools";
import { TOOLS, getToolById } from "../data/tools";

// ─── Audit Level Hierarchy (higher = stricter) ──────────────
const AUDIT_LEVELS = { minimal: 0, standard: 1, full: 2 };
const AUDIT_LEVEL_NAMES = ["minimal", "standard", "full"];

// ─── Domain Matching ────────────────────────────────────────

/**
 * Checks if a domain matches a pattern (supports single-level wildcard).
 * - "*.company.com" matches "api.company.com" but NOT "a.b.company.com" or "company.com"
 * - Exact match: "api.wind.com.cn" matches "api.wind.com.cn"
 */
export function domainMatchesPattern(domain, pattern) {
  if (domain === pattern) return true;
  if (pattern.startsWith("*.")) {
    const suffix = pattern.slice(2); // "company.com"
    // Must end with .suffix AND the part before .suffix must not contain dots
    if (!domain.endsWith("." + suffix)) return false;
    const prefix = domain.slice(0, domain.length - suffix.length - 1);
    return !prefix.includes(".");
  }
  return false;
}

/**
 * Checks if a domain is allowed by any pattern in the allowed list.
 */
export function isDomainAllowed(domain, allowedPatterns) {
  return allowedPatterns.some((pattern) => domainMatchesPattern(domain, pattern));
}

/**
 * Normalize a raw domain / host / URL string to hostname.
 * Returns null if input cannot be normalized.
 */
export function normalizeDomain(input) {
  if (typeof input !== "string") return null;
  const raw = input.trim().toLowerCase();
  if (!raw) return null;

  let host = raw;

  try {
    if (host.includes("://")) {
      host = new URL(host).hostname;
    } else if (host.includes("/") || host.includes("?") || host.includes("#")) {
      host = new URL(`https://${host}`).hostname;
    }
  } catch {
    // Keep fallback normalization below.
  }

  if (host.includes("@")) host = host.split("@").pop() || host;
  if (host.includes("/")) host = host.split("/")[0];
  if (host.includes(":")) host = host.split(":")[0];
  host = host.replace(/\.$/, "");

  return host || null;
}

/**
 * Evaluate whether a domain is allowed by one network policy object.
 * mode:
 * - open: allow all
 * - whitelist: only listed domains/patterns are allowed
 * - blacklist: listed domains/patterns are denied
 */
export function isDomainAllowedByPolicy(domain, policy = {}) {
  const normalizedDomain = normalizeDomain(domain);
  if (!normalizedDomain) return false;

  const mode = policy?.mode || "open";
  const patterns = policy?.domains || [];

  if (mode === "open") return true;
  if (mode === "whitelist") return isDomainAllowed(normalizedDomain, patterns);
  if (mode === "blacklist") return !isDomainAllowed(normalizedDomain, patterns);
  return false;
}

// ─── Network Policy Computation ─────────────────────────────

/**
 * Compute the effective network policy (intersection of tenant and agent).
 *
 * Rules:
 * - If tenant is "whitelist", agent must also be "whitelist" (or absent, meaning inherit).
 * - Agent's domain list is filtered: only domains that match at least one tenant pattern survive.
 * - If agent has no override, tenant policy is used directly.
 */
export function computeEffectiveNetworkPolicy(tenantPolicy, agentOverride) {
  if (!agentOverride) {
    return { ...tenantPolicy, source: "tenant" };
  }

  // Mode: take the stricter one (whitelist > blacklist > open)
  const modeOrder = { whitelist: 2, blacklist: 1, open: 0 };
  const tenantMode = tenantPolicy.mode || "whitelist";
  const agentMode = agentOverride.mode || tenantMode;
  const effectiveMode =
    modeOrder[agentMode] >= modeOrder[tenantMode] ? agentMode : tenantMode;

  // Domains: agent overrides tenant. Fail-fast if agent domain is omitted from tenant whitelist.
  const tenantDomains = tenantPolicy.domains || [];
  const effectiveDomains = agentOverride.domains || [];

  // Find violations (agent domains NOT in tenant whitelist)
  const violations = effectiveDomains.filter(
    (d) => !isDomainAllowed(d, tenantDomains)
  );

  return {
    mode: effectiveMode,
    domains: effectiveDomains, // Inherit & Override
    violations,
    source: "computed",
  };
}

// ─── Resource Limits Computation ────────────────────────────

/**
 * Parse a memory string like "4Gi" to numeric megabytes for comparison.
 */
function parseMemory(mem) {
  if (typeof mem === "number") return mem;
  const str = String(mem);
  const match = str.match(/^(\d+(?:\.\d+)?)\s*(Mi|Gi|Ki|Ti)?$/i);
  if (!match) return Infinity;
  const val = parseFloat(match[1]);
  const unit = (match[2] || "Mi").toLowerCase();
  const multipliers = { ki: 1 / 1024, mi: 1, gi: 1024, ti: 1024 * 1024 };
  return val * (multipliers[unit] || 1);
}

/**
 * Parse a timeout string like "1h" or "30m" to seconds for comparison.
 */
function parseTimeout(timeout) {
  if (typeof timeout === "number") return timeout;
  const str = String(timeout);
  const match = str.match(/^(\d+(?:\.\d+)?)\s*(s|m|h|d)?$/i);
  if (!match) return Infinity;
  const val = parseFloat(match[1]);
  const unit = (match[2] || "s").toLowerCase();
  const multipliers = { s: 1, m: 60, h: 3600, d: 86400 };
  return val * (multipliers[unit] || 1);
}

/**
 * Compute effective resource limits (min of tenant and agent for each field).
 */
export function computeEffectiveResourceLimits(tenantLimits, agentRequest) {
  const defaults = tenantLimits?.default || {};
  const maxLimits = tenantLimits?.max || {};
  const minLimits = tenantLimits?.min || {};

  const violations = [];

  // CPU
  const requestedCpu = agentRequest?.cpu ?? defaults.cpu;
  const minCpu = minLimits.cpu ?? 0;
  const maxCpu = maxLimits.cpu ?? Infinity;
  
  if (requestedCpu > maxCpu) {
    violations.push({
      field: "cpu", tenant: maxCpu, agent: requestedCpu,
      message: `Agent CPU (${requestedCpu}) exceeds tenant limit (${maxCpu})`,
    });
  }
  if (requestedCpu < minCpu) {
    violations.push({
      field: "cpu", tenant: minCpu, agent: requestedCpu,
      message: `Agent CPU (${requestedCpu}) is below tenant minimum (${minCpu})`,
    });
  }
  const enforcedCpu = Math.min(Math.max(requestedCpu, minCpu), maxCpu);

  // Memory
  const requestedMemoryStr = agentRequest?.memory ?? defaults.memory;
  const requestedMemoryMb = parseMemory(requestedMemoryStr);
  const minMemoryMb = parseMemory(minLimits.memory ?? "0Mi");
  const maxMemoryMb = parseMemory(maxLimits.memory ?? Infinity);
  
  if (requestedMemoryMb > maxMemoryMb) {
    violations.push({
      field: "memory", tenant: maxLimits.memory, agent: requestedMemoryStr,
      message: `Agent memory (${requestedMemoryStr}) exceeds tenant limit (${maxLimits.memory})`,
    });
  }
  if (requestedMemoryMb < minMemoryMb) {
    violations.push({
      field: "memory", tenant: minLimits.memory, agent: requestedMemoryStr,
      message: `Agent memory (${requestedMemoryStr}) is below tenant minimum (${minLimits.memory})`,
    });
  }
  const enforcedMemory = violations.find(v => v.field === "memory") 
    ? (requestedMemoryMb > maxMemoryMb ? (maxLimits.memory ?? "Infinity") : (minLimits.memory ?? "0Mi"))
    : requestedMemoryStr;

  // Timeout
  const requestedTimeoutStr = agentRequest?.timeout ?? defaults.timeout;
  const requestedTimeoutSec = parseTimeout(requestedTimeoutStr);
  const minTimeoutSec = parseTimeout(minLimits.timeout ?? "0s");
  const maxTimeoutSec = parseTimeout(maxLimits.timeout ?? Infinity);
  
  if (requestedTimeoutSec > maxTimeoutSec) {
    violations.push({
      field: "timeout", tenant: maxLimits.timeout, agent: requestedTimeoutStr,
      message: `Agent timeout (${requestedTimeoutStr}) exceeds tenant limit (${maxLimits.timeout})`,
    });
  }
  if (requestedTimeoutSec < minTimeoutSec) {
    violations.push({
      field: "timeout", tenant: minLimits.timeout, agent: requestedTimeoutStr,
      message: `Agent timeout (${requestedTimeoutStr}) is below tenant minimum (${minLimits.timeout})`,
    });
  }
  const enforcedTimeout = violations.find(v => v.field === "timeout")
    ? (requestedTimeoutSec > maxTimeoutSec ? (maxLimits.timeout ?? "Infinity") : (minLimits.timeout ?? "0s"))
    : requestedTimeoutStr;

  // Disk
  const requestedDiskStr = agentRequest?.disk ?? defaults.disk;
  const requestedDiskMb = requestedDiskStr ? parseMemory(requestedDiskStr) : undefined;
  const maxDiskMb = maxLimits.disk ? parseMemory(maxLimits.disk) : Infinity;
  let enforcedDisk = requestedDiskStr;
  
  if (requestedDiskMb && requestedDiskMb > maxDiskMb) {
    violations.push({
      field: "disk", tenant: maxLimits.disk, agent: requestedDiskStr,
      message: `Agent disk (${requestedDiskStr}) exceeds tenant limit (${maxLimits.disk})`,
    });
    enforcedDisk = maxLimits.disk;
  }

  const hasViolations = violations.length > 0;

  return {
    cpu: enforcedCpu,
    requestedCpu: requestedCpu,
    memory: enforcedMemory,
    requestedMemory: requestedMemoryStr,
    timeout: enforcedTimeout,
    requestedTimeout: requestedTimeoutStr,
    disk: enforcedDisk,
    requestedDisk: requestedDiskStr,
    violations,
    source: hasViolations ? "tenant-enforced" : (agentRequest ? "agent" : "tenant"),
  };
}

// ─── Audit Level Computation ────────────────────────────────

/**
 * Compute effective audit level (Agent inherits but can override Tenant default).
 */
export function computeEffectiveAuditLevel(tenantLevel, agentLevel) {
  const defaultLvl = tenantLevel?.default || "standard";
  const minLvl = tenantLevel?.min || "minimal";

  if (!agentLevel) return { level: defaultLvl, requestedLevel: defaultLvl, source: "tenant", violation: null };

  const violation =
    AUDIT_LEVELS[agentLevel] < AUDIT_LEVELS[minLvl]
      ? {
          message: `Agent audit level (${agentLevel}) is lower than tenant minimum (${minLvl})`,
          tenant: minLvl,
          agent: agentLevel,
        }
      : null;

  return {
    level: violation ? minLvl : agentLevel,
    requestedLevel: agentLevel,
    source: violation ? "tenant-enforced" : "agent",
    violation,
  };
}

// ─── LLM Rate Limit Computation ─────────────────────────────

/**
 * Compute effective LLM rate limit (take the lower value).
 */
export function computeEffectiveRateLimit(tenantLimit, agentLimit) {
  const defaultLimit = tenantLimit?.default || 1000;
  const maxLimit = tenantLimit?.max || Infinity;

  if (agentLimit == null) return { limit: defaultLimit, requestedLimit: defaultLimit, source: "tenant", violation: null };

  const violation =
    agentLimit > maxLimit
      ? {
          message: `Agent rate limit (${agentLimit}/h) exceeds tenant limit (${maxLimit}/h)`,
          tenant: maxLimit,
          agent: agentLimit,
        }
      : null;

  return {
    limit: violation ? maxLimit : agentLimit,
    requestedLimit: agentLimit,
    source: violation ? "tenant-enforced" : "agent",
    violation,
  };
}

// ─── Full Policy Computation ────────────────────────────────

/**
 * Compute the complete effective policy for an agent.
 * Returns the effective policy plus all violations found.
 */
export function computeEffectivePolicy(tenantPolicy, agentPolicy) {
  const network = computeEffectiveNetworkPolicy(tenantPolicy.network, agentPolicy?.network);
  const resources = computeEffectiveResourceLimits(tenantPolicy.resources, agentPolicy?.resources);
  const auditLevel = computeEffectiveAuditLevel(tenantPolicy.auditLevel, agentPolicy?.auditLevel);
  const rateLimit = computeEffectiveRateLimit(tenantPolicy.llmRateLimit, agentPolicy?.llmRateLimit);

  const totalViolations =
    (network.violations?.length || 0) +
    (resources.violations?.length || 0) +
    (auditLevel.violation ? 1 : 0) +
    (rateLimit.violation ? 1 : 0);

  return { network, resources, auditLevel, rateLimit, totalViolations };
}

// ─── Skill Tool Requirements Validation ────────────────────

/**
 * Validate that a skill's required tools are all present in the agent's tool allowlist.
 *
 * Returns:
 * - valid: boolean
 * - violations: array of { toolId, reason }
 * - warnings: array of { toolId, reason } — for approvalRequired tools
 */
export function validateSkillToolRequirements(skillRequiredToolIds, agentAllowedToolIds) {
  if (!agentAllowedToolIds) {
    return { valid: true, violations: [], warnings: [] };
  }

  const violations = [];
  const warnings = [];

  for (const toolId of skillRequiredToolIds) {
    const inAllowlist = agentAllowedToolIds.includes(toolId);
    if (!inAllowlist) {
      violations.push({
        toolId,
        reason: `工具 "${toolId}" 不在 Agent 工具白名单中`,
      });
    } else {
      const tool = getToolById(toolId);
      if (tool?.approvalRequired) {
        warnings.push({
          toolId,
          reason: `工具 "${toolId}" 需要管理员审批后才能使用`,
        });
      }
    }
  }

  return {
    valid: violations.length === 0,
    violations,
    warnings,
  };
}

/**
 * Validate that a skill can be assigned to an agent.
 * Checks tool compatibility and source trust level.
 */
export function validateSkillAssignment(skill, agentPolicy, tenantPolicy, toolCatalog = TOOLS) {
  const results = {
    toolCheck: null,
    sourceCheck: null,
    riskCheck: null,
    canAssign: true,
    issues: [],
  };

  // 1. Resolve skill's required tool IDs from allowed-tools declaration
  const allowedToolResolution = resolveAllowedTools(skill, toolCatalog);
  const skillRequiredToolIds = allowedToolResolution.requiredToolIds;
  if (allowedToolResolution.errors.length > 0) {
    results.canAssign = false;
    results.issues.push(
      ...allowedToolResolution.errors.map((e) => ({
        severity: "error",
        message: e.message,
      }))
    );
  }
  if (allowedToolResolution.warnings.length > 0) {
    results.issues.push(
      ...allowedToolResolution.warnings.map((w) => ({
        severity: "warning",
        message: w.message,
      }))
    );
  }

  // 2. Tool check — required tools must be in agent's tool allowlist
  // agentPolicy here is the policy object; the actual tool list comes from AGENT_TOOL_BINDINGS
  // We accept agentAllowedToolIds directly if passed via agentPolicy._allowedToolIds (UI convention)
  const agentAllowedToolIds = agentPolicy?._allowedToolIds || null;
  if (agentAllowedToolIds) {
    results.toolCheck = validateSkillToolRequirements(skillRequiredToolIds, agentAllowedToolIds);
    if (!results.toolCheck.valid) {
      results.canAssign = false;
      results.issues.push(
        ...results.toolCheck.violations.map((v) => ({
          severity: "error",
          message: v.reason,
        }))
      );
    }
    if (results.toolCheck.warnings.length > 0) {
      results.issues.push(
        ...results.toolCheck.warnings.map((w) => ({
          severity: "warning",
          message: w.reason,
        }))
      );
    }
  }

  // 3. Source trust check
  if (skill.source === "community" && skill.reviewStatus !== "approved") {
    results.sourceCheck = { valid: false, reason: "社区 Skill 未通过审核" };
    results.canAssign = false;
    results.issues.push({
      severity: "error",
      message: "社区 Skill 需要管理员审核后才能分配给 Agent",
    });
  } else {
    results.sourceCheck = { valid: true };
  }

  // 4. Approval-required tools check
  const approvalTools = skillRequiredToolIds.filter((id) => {
    const tool = getToolById(id);
    return tool?.approvalRequired;
  });
  if (approvalTools.length > 0 && skill.source !== "platform") {
    results.riskCheck = {
      requiresApproval: true,
      tools: approvalTools,
    };
    results.issues.push({
      severity: "warning",
      message: `包含需要审批的工具 [${approvalTools.join(", ")}]，需要管理员审批`,
    });
  } else {
    results.riskCheck = { requiresApproval: false };
  }

  return results;
}

// ─── Agent Policy Validation ────────────────────────────────

/**
 * Validate an agent policy override against the tenant policy.
 * Returns all violations found.
 */
export function validateAgentPolicy(tenantPolicy, agentPolicy) {
  const effective = computeEffectivePolicy(tenantPolicy, agentPolicy);
  const violations = [];

  // Network violations
  if (effective.network.violations?.length > 0) {
    violations.push(
      ...effective.network.violations.map((domain) => ({
        field: "network",
        type: "domain_not_in_tenant",
        message: `域名 "${domain}" 不在租户白名单中`,
        domain,
      }))
    );
  }

  // Resource violations
  if (effective.resources.violations?.length > 0) {
    violations.push(
      ...effective.resources.violations.map((v) => ({
        field: "resources",
        type: "exceeds_tenant_limit",
        message: v.message,
        detail: v,
      }))
    );
  }

  // Rate limit violation
  if (effective.rateLimit.violation) {
    violations.push({
      field: "rateLimit",
      type: "exceeds_tenant_limit",
      message: effective.rateLimit.violation.message,
      detail: effective.rateLimit.violation,
    });
  }

  return { valid: violations.length === 0, violations };
}

// ─── Dependency Conflict Detection ──────────────────────

/**
 * Parse a version constraint like ">=2.0.0", "<3.0.0", ">=2.0.0,<3.0.0"
 * into { min, max, minInclusive, maxInclusive } for comparison.
 *
 * Simplification: we only handle >=, >, <=, <, == constraints.
 */
function parseVersionConstraint(constraint) {
  if (!constraint) return null;
  const parts = constraint.split(",").map((s) => s.trim());
  let min = null, max = null, minInclusive = true, maxInclusive = true;

  for (const part of parts) {
    const match = part.match(/^(>=|>|<=|<|==)\s*(.+)$/);
    if (!match) {
      // Bare version string — treat as exact match
      return { min: part, max: part, minInclusive: true, maxInclusive: true, raw: constraint };
    }
    const [, op, ver] = match;
    if (op === ">=" || op === ">") {
      min = ver;
      minInclusive = op === ">=";
    }
    if (op === "<=" || op === "<") {
      max = ver;
      maxInclusive = op === "<=";
    }
    if (op === "==") {
      min = ver;
      max = ver;
      minInclusive = true;
      maxInclusive = true;
    }
  }
  return { min, max, minInclusive, maxInclusive, raw: constraint };
}

/**
 * Compare two semver-like strings numerically.
 * Returns -1 if a < b, 0 if equal, 1 if a > b.
 */
function compareVersions(a, b) {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va < vb) return -1;
    if (va > vb) return 1;
  }
  return 0;
}

/**
 * Check if two version constraints can possibly overlap.
 * Returns true if they are compatible (ranges can intersect), false if conflict.
 */
function constraintsCompatible(c1, c2) {
  const v1 = parseVersionConstraint(c1);
  const v2 = parseVersionConstraint(c2);
  if (!v1 || !v2) return true; // can't determine, assume compatible

  // If both have mins, the effective min is the larger one
  // If both have maxes, the effective max is the smaller one
  // If effective min > effective max → conflict

  // Check: does v1's min exceed v2's max?
  if (v1.min && v2.max) {
    const cmp = compareVersions(v1.min, v2.max);
    if (cmp > 0) return false;
    if (cmp === 0 && (!v1.minInclusive || !v2.maxInclusive)) return false;
  }
  // Check: does v2's min exceed v1's max?
  if (v2.min && v1.max) {
    const cmp = compareVersions(v2.min, v1.max);
    if (cmp > 0) return false;
    if (cmp === 0 && (!v2.minInclusive || !v1.maxInclusive)) return false;
  }
  return true;
}

/**
 * Detect dependency conflicts across all skills bound to an agent.
 *
 * @param {string[]} skillIds - IDs of skills bound to the agent
 * @param {object[]} allSkills - Full SKILLS array (with requirements)
 * @returns {object} { conflicts: [...], compatible: boolean }
 *   Each conflict: { package, skills: [{ skillId, skillName, version }], reason }
 */
export function detectDependencyConflicts(skillIds, allSkills) {
  // Build a map: packageName → [{ skillId, skillName, version }]
  const packageMap = {};

  for (const sid of skillIds) {
    const skill = allSkills.find((s) => s.id === sid);
    if (!skill || !skill.requirements?.pythonPackages) continue;

    for (const pkg of skill.requirements.pythonPackages) {
      if (!packageMap[pkg.name]) packageMap[pkg.name] = [];
      packageMap[pkg.name].push({
        skillId: skill.id,
        skillName: skill.name,
        version: pkg.version,
      });
    }
  }

  const conflicts = [];

  for (const [pkgName, entries] of Object.entries(packageMap)) {
    if (entries.length < 2) continue;

    // Check each pair for compatibility
    for (let i = 0; i < entries.length; i++) {
      for (let j = i + 1; j < entries.length; j++) {
        if (!constraintsCompatible(entries[i].version, entries[j].version)) {
          conflicts.push({
            package: pkgName,
            skills: [entries[i], entries[j]],
            reason: `${entries[i].skillName} 需要 ${pkgName} ${entries[i].version}，${entries[j].skillName} 需要 ${pkgName} ${entries[j].version}`,
          });
        }
      }
    }
  }

  return { conflicts, compatible: conflicts.length === 0 };
}

// ─── SubAgent Tool Computation ────────────────────────────

/**
 * Compute the effective tool allowlist for a SubAgent.
 *
 * Core invariant: SubAgent tools ⊆ Parent Agent tools.
 *
 * Algorithm:
 *   EffectiveSubAgentTools = ParentAllowedTools
 *     ∩ DelegableTools
 *     ∩ SubAgentType.allowedTools (if non-empty, otherwise inherits delegable)
 *
 * @param {string[]} parentAllowedTools - Parent agent's allowed tool IDs
 * @param {object} subAgentType - SubAgent type definition (from SUBAGENT_TYPES)
 * @param {string[]} delegableTools - Parent agent's orchestration.delegableTools
 * @returns {{ effectiveTools: string[], violations: object[], warnings: object[] }}
 */
export function computeSubAgentPermissions(
  parentAllowedTools,
  subAgentType,
  delegableTools
) {
  const violations = [];
  const warnings = [];

  // SubAgent needs: from type declaration, or all delegable if general type
  const subAgentNeeds = subAgentType.allowedTools?.length > 0
    ? subAgentType.allowedTools
    : [...(delegableTools || [])];

  // Intersection: tool must be in parent's allowlist AND in delegable list
  const effectiveTools = subAgentNeeds.filter((toolId) =>
    (parentAllowedTools || []).includes(toolId) &&
    (delegableTools || []).includes(toolId)
  );

  // Find what the subagent wanted but was denied
  const denied = subAgentNeeds.filter((toolId) => !effectiveTools.includes(toolId));
  for (const toolId of denied) {
    const reasons = [];
    if (!(parentAllowedTools || []).includes(toolId)) reasons.push("父 Agent 无此工具");
    if (!(delegableTools || []).includes(toolId)) reasons.push("未在可委派工具列表中");
    violations.push({ toolId, reasons });
  }

  // Warn about approval-required tools being delegated
  for (const toolId of effectiveTools) {
    const tool = getToolById(toolId);
    if (tool?.approvalRequired) {
      warnings.push({
        toolId,
        message: `工具 "${tool.name || toolId}" 需要审批，已委派给子 Agent "${subAgentType.name}"`,
      });
    }
  }

  return { effectiveTools, effectivePermissions: effectiveTools, violations, warnings };
}

// ─── Command Permission Validation ──────────────────────

/**
 * Validate that an Agent has the required skills and tools to execute a Command.
 *
 * @param {object} command - Command definition (from COMMANDS)
 * @param {string[]} agentSkills - Agent's bound skill IDs
 * @param {string[]} agentAllowedTools - Agent's effective allowed tool IDs
 * @returns {{ canExecute: boolean, missingSkills: string[], missingTools: string[] }}
 */
export function validateCommandPermissions(command, agentSkills, agentAllowedTools) {
  const missingSkills = (command.requiredSkills || []).filter(
    s => !agentSkills.includes(s)
  );
  const missingTools = (command.requiredTools || []).filter(
    t => !(agentAllowedTools || []).includes(t)
  );

  return {
    canExecute: missingSkills.length === 0 && missingTools.length === 0,
    missingSkills,
    missingTools,
  };
}

/**
 * Get the list of commands available to a specific Agent.
 *
 * @param {object} agent - Agent object (with skills array)
 * @param {string[]} agentAllowedTools - Agent's effective allowed tool IDs
 * @param {object[]} allCommands - Full COMMANDS array
 * @returns {object[]} Array of { command, canExecute, missingSkills, missingTools }
 */
export function getAvailableCommands(agent, agentAllowedTools, allCommands) {
  return allCommands.map(cmd => {
    const validation = validateCommandPermissions(
      cmd,
      agent.skills || [],
      agentAllowedTools || []
    );
    return { command: cmd, ...validation };
  });
}

// ─── Data Access Mode Labels ────────────────────────────
export const DATA_ACCESS_MODES = {
  user_token_passthrough: "User Token 透传",
  service_account: "服务账号",
  hybrid: "混合模式",
};



// ─── Preflight Skill Binding ─────────────────────────────────

/**
 * Structured reason codes for binding decisions.
 * Consumers should match on `code`, not on human-readable messages.
 */
export const BINDING_REASON_CODES = {
  INVALID_SPEC:               "INVALID_SPEC",
  TENANT_BLOCKED_RISK_TAG:    "TENANT_BLOCKED_RISK_TAG",
  AGENT_MISSING_TOOL:         "AGENT_MISSING_TOOL",
  TOOL_APPROVAL_REQUIRED:     "TOOL_APPROVAL_REQUIRED",
  SOURCE_UNTRUSTED:           "SOURCE_UNTRUSTED",
  USERCONTEXT_TOKEN_MISSING:  "USERCONTEXT_TOKEN_MISSING",
  NETWORK_TARGET_MISSING:     "NETWORK_TARGET_MISSING",
  NETWORK_DOMAIN_BLOCKED:     "NETWORK_DOMAIN_BLOCKED",
};

/**
 * Pre-check whether a Skill can be bound to an Agent.
 *
 * This is the primary interception point (Phase B in the three-stage model).
 * It consolidates validateSkillAssignment() and validateSkillToolRequirements()
 * into a structured output that drives the Bind Skill dialog.
 *
 * @param {object} skill              - Full skill object
 * @param {object} tenantPolicy       - Tenant-level policy
 * @param {object} agentPolicy        - Agent-level policy (without _allowedToolIds hack)
 * @param {string[]} agentAllowedToolIds - Agent's effective tool allowlist (explicit param)
 * @param {object[]} toolCatalog      - Full TOOLS array
 *
 * @returns {{
 *   canBindActive:  boolean,   — bind immediately as active
 *   canBindPending: boolean,   — bind as pending (needs approval)
 *   blockers:  Array<{ code, toolId?, message }>,
 *   warnings:  Array<{ code, toolId?, message }>,
 *   suggestedActions: Array<{ type, payload, label }>
 * }}
 */
export function preflightSkillBinding({
  skill,
  tenantPolicy,
  agentPolicy,
  agentAllowedToolIds,
  toolCatalog = TOOLS,
}) {
  void agentPolicy;
  const blockers = [];
  const warnings = [];
  const suggestedActions = [];

  // ── 1. Spec validity (Phase A check, re-validated here) ──────
  // resolveAllowedTools is imported at top of file
  const resolution = resolveAllowedTools(skill, toolCatalog);

  for (const err of resolution.errors) {
    blockers.push({
      code: BINDING_REASON_CODES.INVALID_SPEC,
      message: err.message,
    });
  }
  for (const w of resolution.warnings) {
    warnings.push({
      code: BINDING_REASON_CODES.INVALID_SPEC,
      message: w.message,
    });
  }

  const skillToolIds = resolution.requiredToolIds;

  // ── 2. Tenant-blocked risk tags ──────────────────────────────
  const blockedRiskTags = tenantPolicy?.tools?.blockedRiskTags || [];
  for (const toolId of skillToolIds) {
    const tool = getToolById(toolId);
    if (!tool) continue;
    const hit = (tool.riskTags || []).find(tag => blockedRiskTags.includes(tag));
    if (hit) {
      blockers.push({
        code: BINDING_REASON_CODES.TENANT_BLOCKED_RISK_TAG,
        toolId,
        riskTag: hit,
        message: `工具 "${tool.name || toolId}" 的风险标签 "${hit}" 被租户策略屏蔽`,
      });
    }
  }

  // ── 3. Agent missing tools ────────────────────────────────────
  const missingToolIds = [];
  for (const toolId of skillToolIds) {
    if (!agentAllowedToolIds.includes(toolId)) {
      // Only a blocker if not already caught by tenant block
      const alreadyBlocked = blockers.some(b => b.toolId === toolId && b.code === BINDING_REASON_CODES.TENANT_BLOCKED_RISK_TAG);
      if (!alreadyBlocked) {
        missingToolIds.push(toolId);
        blockers.push({
          code: BINDING_REASON_CODES.AGENT_MISSING_TOOL,
          toolId,
          message: `工具 "${getToolById(toolId)?.name || toolId}" 不在 Agent 工具白名单中`,
        });
      }
    }
  }

  if (missingToolIds.length > 0) {
    suggestedActions.push({
      type: "ADD_TOOLS",
      payload: { toolIds: missingToolIds },
      label: `补齐缺失工具 (${missingToolIds.length} 个)`,
    });
  }

  // ── 4. Approval-required tools ────────────────────────────────
  const approvalToolIds = [];
  for (const toolId of skillToolIds) {
    const tool = getToolById(toolId);
    if (tool?.approvalRequired && agentAllowedToolIds.includes(toolId)) {
      approvalToolIds.push(toolId);
      warnings.push({
        code: BINDING_REASON_CODES.TOOL_APPROVAL_REQUIRED,
        toolId,
        message: `工具 "${tool.name || toolId}" 需要管理员审批后才能使用`,
      });
    }
  }

  // ── 5. Source trust ───────────────────────────────────────────
  if (skill.source === "community" && skill.reviewStatus !== "approved") {
    blockers.push({
      code: BINDING_REASON_CODES.SOURCE_UNTRUSTED,
      message: "社区 Skill 未通过审核，禁止绑定",
    });
  }


  // ── Derive binding decision ───────────────────────────────────
  // AGENT_MISSING_TOOL is a hard blocker — no binding allowed if any required tool is missing.
  // canBindPending is only true when all tools are present but some require approval.
  const canBindActive  = blockers.length === 0;
  const canBindPending = blockers.length === 0 && approvalToolIds.length > 0;

  return {
    canBindActive,
    canBindPending,
    blockers,
    warnings,
    suggestedActions,
    // convenience: resolved tool IDs
    skillToolIds,
    missingToolIds,
    approvalToolIds,
  };
}

/**
 * Compute the effective data access policy for an agent.
 *
 * @param {object|null} tenantDataPolicy - Tenant-level data access policy
 * @param {object|null} agentDataAccess  - Agent-level data access config
 * @returns {{ mode, tokenType, refreshStrategy, maxTokenLifetime, fallbackPolicy, auditConfig, source, violations }}
 */
export function computeEffectiveDataAccess(tenantDataPolicy, agentDataAccess) {
  if (!agentDataAccess && !tenantDataPolicy) {
    return {
      mode: null,
      tokenType: null,
      refreshStrategy: null,
      maxTokenLifetime: null,
      fallbackPolicy: "deny",
      auditConfig: null,
      source: "none",
      violations: [],
    };
  }

  const violations = [];

  // Mode: Agent overrides tenant default.
  // If Agent uses service_account but Tenant disallows it, we DO NOT silently mutate the effective mode.
  // Instead, we retain the agent's intent but flag a critical violation to block execution.
  const tenantDefault = tenantDataPolicy?.defaultMode || "user_token_passthrough";
  const effectiveMode = agentDataAccess?.mode || tenantDefault;

  if (effectiveMode === "service_account" && tenantDataPolicy?.allowServiceAccount === false) {
    violations.push({
      field: "mode",
      type: "mode_disabled_by_tenant",
      message: `租户策略已禁用"${DATA_ACCESS_MODES.service_account}"，该 Agent 配置无效。请修改数据访问模式以恢复运行。`,
    });
  }

  const tokenConfig = agentDataAccess?.tokenConfig || {};
  const allowedIssuers = tenantDataPolicy?.tokenPassthroughConfig?.allowedIssuers || [];

  return {
    mode: effectiveMode,
    tokenType: tokenConfig.tokenType || tenantDataPolicy?.tokenPassthroughConfig?.requiredTokenType || null,
    refreshStrategy: tokenConfig.refreshStrategy || null,
    maxTokenLifetime: tokenConfig.maxTokenLifetime || null,
    fallbackPolicy: agentDataAccess?.fallbackPolicy || "deny",
    auditConfig: agentDataAccess?.auditConfig || null,
    allowedIssuers,
    source: agentDataAccess ? "agent" : "tenant",
    violations,
  };
}

// ─── Runtime Tool Invocation Gate ────────────────────────────

/**
 * 运行时工具调用闸门 (Phase C in the three-stage model)
 *
 * Target: Prevent configuration drift or bypass. Evaluated before every tool invocation.
 *
 * @param {object} params
 * @param {string} params.agentId
 * @param {string} params.skillId
 * @param {string} params.toolId
 * @param {object} params.tenantPolicy
 * @param {object} params.agentPolicy
 * @param {string[]} params.agentAllowedToolIds
 * @param {object} params.skillAllowedToolResolution
 * @param {object} params.bindingState
 * @param {object} params.context
 * @param {string} params.context.targetDomain
 *
 * @returns {{ allowed: boolean, reasonCode: string|null, reasonDetail: string|null }}
 */
export function evaluateToolInvocation({
  agentId,
  skillId,
  toolId,
  tenantPolicy,
  agentPolicy,
  agentAllowedToolIds,
  skillAllowedToolResolution,
  bindingState,
  context = {}
}) {
  void agentId;
  void skillId;
  const tool = getToolById(toolId);

  // 1. Check tenant risk tag
  const blockedRiskTags = tenantPolicy?.tools?.blockedRiskTags || [];
  if (tool) {
    const hit = (tool.riskTags || []).find(tag => blockedRiskTags.includes(tag));
    if (hit) {
      return {
        allowed: false,
        reasonCode: BINDING_REASON_CODES.TENANT_BLOCKED_RISK_TAG,
        reasonDetail: `Tool "${toolId}" has blocked risk tag "${hit}" by tenant policy`
      };
    }
  }

  // 2. Check agent tool allowlist
  if (!agentAllowedToolIds || !agentAllowedToolIds.includes(toolId)) {
    return {
      allowed: false,
      reasonCode: BINDING_REASON_CODES.AGENT_MISSING_TOOL,
      reasonDetail: `Tool "${toolId}" is not in Agent's allowlist`
    };
  }

  // 3. Check skill allowed-tools declaration
  if (skillAllowedToolResolution && skillAllowedToolResolution.requiredToolIds && !skillAllowedToolResolution.requiredToolIds.includes(toolId)) {
    return {
      allowed: false,
      reasonCode: BINDING_REASON_CODES.INVALID_SPEC,
      reasonDetail: `Tool "${toolId}" is not declared in Skill's allowed-tools`
    };
  }

  // 4. Unified network gate (tool risk tag + tenant/agent domain policies)
  const networkRiskTags = (tool?.riskTags || []).filter(tag => tag.startsWith("network-"));
  if (networkRiskTags.length > 0) {
    const tenantNetworkPolicy = tenantPolicy?.network || { mode: "open", domains: [] };
    const agentNetworkPolicy = agentPolicy?.network || null;
    const targetDomain = normalizeDomain(context?.targetDomain || "");

    const requiresExplicitDomain =
      tenantNetworkPolicy.mode !== "open" ||
      (agentNetworkPolicy && agentNetworkPolicy.mode !== "open");

    if (!targetDomain && requiresExplicitDomain) {
      return {
        allowed: false,
        reasonCode: BINDING_REASON_CODES.NETWORK_TARGET_MISSING,
        reasonDetail: `Tool "${toolId}" requires targetDomain for runtime network policy evaluation`
      };
    }

    if (targetDomain && !isDomainAllowedByPolicy(targetDomain, tenantNetworkPolicy)) {
      return {
        allowed: false,
        reasonCode: BINDING_REASON_CODES.NETWORK_DOMAIN_BLOCKED,
        reasonDetail: `Domain "${targetDomain}" is blocked by tenant network policy`
      };
    }

    if (targetDomain && agentNetworkPolicy && !isDomainAllowedByPolicy(targetDomain, agentNetworkPolicy)) {
      return {
        allowed: false,
        reasonCode: BINDING_REASON_CODES.NETWORK_DOMAIN_BLOCKED,
        reasonDetail: `Domain "${targetDomain}" is blocked by agent network policy`
      };
    }
  }

  // 5. Check binding state or approval
  if (bindingState?.status === "blocked") {
    return {
      allowed: false,
      reasonCode: "BINDING_BLOCKED",
      reasonDetail: `Skill binding is blocked`
    };
  }

  if (bindingState?.status === "pending" && tool?.approvalRequired) {
    return {
      allowed: false,
      reasonCode: BINDING_REASON_CODES.TOOL_APPROVAL_REQUIRED,
      reasonDetail: `Tool "${toolId}" requires approval but binding is still pending`
    };
  }

  return { allowed: true, reasonCode: null, reasonDetail: null };
}

// ─── UserContext Injection Check ─────────────────────────────

/**
 * Check whether all MCP Servers required by the given tools can receive
 * a valid UserContext (user token). If a Server needs user context but the
 * current session has no token, the call should be blocked.
 *
 * @param {string[]}  toolIds    - Tool IDs the skill/agent plans to invoke
 * @param {object[]}  mcpServers - Full MCP_SERVERS array
 * @param {object}    session    - Current session: { userToken?, userId? }
 *
 * @returns {{
 *   blocked: boolean,
 *   code: string|null,
 *   affectedServers: Array<{ id, name, mechanism, headerName?, envVarName? }>
 * }}
 */
export function checkUserContextRequirements(toolIds = [], mcpServers = [], session = {}) {
  // Find all MCP Servers that are required by these tools AND need user context
  const affectedServers = mcpServers.filter(srv =>
    srv.userContext?.required &&
    srv.tools.some(tid => toolIds.includes(tid))
  ).map(srv => ({
    id: srv.id,
    name: srv.name,
    mechanism: srv.userContext.mechanism,
    headerName: srv.userContext.headerName,
    envVarName: srv.userContext.envVarName,
    description: srv.userContext.description,
  }));

  if (affectedServers.length === 0) {
    return { blocked: false, code: null, affectedServers: [] };
  }

  // If session carries a valid token, injection is possible — not blocked
  if (session?.userToken) {
    return { blocked: false, code: null, affectedServers };
  }

  // No token: block
  return {
    blocked: true,
    code: "USERCONTEXT_TOKEN_MISSING",
    affectedServers,
  };
}
