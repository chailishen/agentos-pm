/**
 * Utilities for parsing SKILL.md frontmatter `allowed-tools`
 * and deriving the required tool IDs (no abstract permission layer).
 */

const BUILTIN_TOOL_MAP = {
  read:         { toolIds: ["file-read"] },
  write:        { toolIds: ["file-write"] },
  edit:         { toolIds: ["file-edit"] },
  glob:         { toolIds: ["glob"] },
  grep:         { toolIds: ["grep"] },
  bash:         { toolIds: ["bash"] },
  websearch:    { toolIds: ["web-search"] },
  webfetch:     { toolIds: ["web-fetch"] },
  mcpsearch:    { toolIds: ["web-search"] },
  notebookedit: { toolIds: ["file-edit"] },
  task:         { toolIds: [] },
  taskcreate:   { toolIds: [] },
  taskget:      { toolIds: [] },
  tasklist:     { toolIds: [] },
  taskoutput:   { toolIds: [] },
  taskupdate:   { toolIds: [] },
  askuserquestion: { toolIds: [] },
  exitplanmode: { toolIds: [] },
  killshell:    { toolIds: ["bash"] },
  skill:        { toolIds: [] },
};

function splitCsvTopLevel(input) {
  const s = String(input || "");
  const out = [];
  let buf = "";
  let depth = 0;

  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (ch === "(") depth += 1;
    if (ch === ")" && depth > 0) depth -= 1;

    if (ch === "," && depth === 0) {
      const token = buf.trim();
      if (token) out.push(token);
      buf = "";
      continue;
    }

    buf += ch;
  }

  const tail = buf.trim();
  if (tail) out.push(tail);
  return out;
}

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wildcardMatch(pattern, value) {
  const pat = String(pattern || "");
  const val = String(value || "");
  if (!pat.includes("*")) return pat === val;
  const re = new RegExp(`^${escapeRegex(pat).replace(/\\\*/g, ".*")}$`);
  return re.test(val);
}

function specMatchesAlias(spec, alias) {
  return spec === alias || wildcardMatch(spec, alias) || wildcardMatch(alias, spec);
}

function normalizeSpecBase(spec) {
  const m = String(spec || "").trim().match(/^([A-Za-z0-9_:-]+)(?:\((.*)\))?$/);
  if (!m) return { base: String(spec || "").trim(), args: null };
  return { base: m[1], args: m[2] || null };
}

export function parseSkillFrontmatter(skillMdContent) {
  const text = String(skillMdContent || "");
  const lines = text.split(/\r?\n/);

  if (lines.length === 0 || lines[0].trim() !== "---") {
    return { exists: false, raw: "", data: {}, body: text, errors: ["missing_frontmatter"] };
  }

  let end = -1;
  for (let i = 1; i < lines.length; i += 1) {
    if (lines[i].trim() === "---") {
      end = i;
      break;
    }
  }

  if (end === -1) {
    return { exists: false, raw: "", data: {}, body: text, errors: ["unclosed_frontmatter"] };
  }

  const fmLines = lines.slice(1, end);
  const data = {};

  for (let i = 0; i < fmLines.length; i += 1) {
    const line = fmLines[i];
    const m = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const key = m[1];
    const inlineVal = (m[2] || "").trim();

    if (key !== "allowed-tools") {
      data[key] = inlineVal;
      continue;
    }

    if (inlineVal) {
      const unwrapped = inlineVal.startsWith("[") && inlineVal.endsWith("]")
        ? inlineVal.slice(1, -1)
        : inlineVal;
      data["allowed-tools"] = splitCsvTopLevel(unwrapped);
      continue;
    }

    const listItems = [];
    let j = i + 1;
    while (j < fmLines.length) {
      const li = fmLines[j];
      const itemMatch = li.match(/^\s*-\s*(.+)$/);
      if (!itemMatch) break;
      listItems.push(itemMatch[1].trim());
      j += 1;
    }
    data["allowed-tools"] = listItems;
  }

  return {
    exists: true,
    raw: fmLines.join("\n"),
    data,
    body: lines.slice(end + 1).join("\n"),
    errors: [],
  };
}

export function getSkillAllowedTools(skill) {
  const fm = parseSkillFrontmatter(skill?.package?.skillMdContent || "");
  const tools = fm.data["allowed-tools"];
  if (Array.isArray(tools)) return tools.map((s) => String(s).trim()).filter(Boolean);
  if (typeof tools === "string" && tools.trim()) return splitCsvTopLevel(tools);
  return [];
}

export function resolveAllowedToolSpec(spec, toolCatalog = []) {
  const raw = String(spec || "").trim();
  if (!raw) {
    return {
      spec: raw,
      matchedToolIds: [],
      status: "invalid",
      reason: "empty_spec",
    };
  }

  const { base } = normalizeSpecBase(raw);
  const lowerBase = base.toLowerCase();

  // 1) Built-in Claude tool names
  if (BUILTIN_TOOL_MAP[lowerBase]) {
    const conf = BUILTIN_TOOL_MAP[lowerBase];
    const matchedFromCatalog = conf.toolIds.filter((id) =>
      !toolCatalog.length || toolCatalog.some((t) => t.id === id)
    );
    return {
      spec: raw,
      matchedToolIds: matchedFromCatalog,
      status: "ok",
      reason: null,
    };
  }

  // 2) Directly referencing local tool ID
  const directTool = toolCatalog.find((t) => t.id === raw);
  if (directTool) {
    return {
      spec: raw,
      matchedToolIds: [directTool.id],
      status: "ok",
      reason: null,
    };
  }

  // 3) MCP dynamic specs
  if (raw.startsWith("mcp__")) {
    const mcpTools = toolCatalog.filter((t) => t.source === "mcp");
    const matched = mcpTools.filter((t) =>
      (t.claudeToolAliases || []).some((alias) => specMatchesAlias(raw, alias))
    );

    if (matched.length > 0) {
      return {
        spec: raw,
        matchedToolIds: matched.map((t) => t.id),
        status: "ok",
        reason: null,
      };
    }

    return {
      spec: raw,
      matchedToolIds: [],
      status: "partial",
      reason: "mcp_spec_not_registered",
    };
  }

  // 4) Alias-based match from catalog
  const aliasMatched = toolCatalog.filter((t) =>
    (t.claudeToolAliases || []).some((alias) => specMatchesAlias(raw, alias))
  );

  if (aliasMatched.length > 0) {
    return {
      spec: raw,
      matchedToolIds: aliasMatched.map((t) => t.id),
      status: "ok",
      reason: null,
    };
  }

  return {
    spec: raw,
    matchedToolIds: [],
    status: "invalid",
    reason: "unknown_tool_spec",
  };
}

export function resolveAllowedTools(skill, toolCatalog = []) {
  const frontmatter = parseSkillFrontmatter(skill?.package?.skillMdContent || "");
  const specs = getSkillAllowedTools(skill);
  const resolutions = specs.map((spec) => resolveAllowedToolSpec(spec, toolCatalog));
  const requiredToolIds = uniq(resolutions.flatMap((r) => r.matchedToolIds));
  const warnings = [];
  const errors = [];

  if (!frontmatter.exists) {
    errors.push({ type: "frontmatter", message: "SKILL.md 缺少 frontmatter 区块" });
  }
  if (specs.length === 0) {
    errors.push({ type: "allowed-tools", message: "frontmatter 缺少 allowed-tools 声明" });
  }

  for (const r of resolutions) {
    if (r.status === "invalid") {
      errors.push({ type: "spec", spec: r.spec, message: `无法解析工具声明: ${r.spec}` });
    }
    if (r.status === "partial") {
      warnings.push({ type: "spec", spec: r.spec, message: `工具声明部分解析: ${r.spec}` });
    }
  }

  return {
    frontmatter,
    specs,
    resolutions,
    requiredToolIds,
    warnings,
    errors,
  };
}

export function getSkillRequiredToolIds(skill, toolCatalog = []) {
  return resolveAllowedTools(skill, toolCatalog).requiredToolIds;
}

/**
 * Backward-compatible alias kept for legacy callers.
 * Historically this utility returned required tool IDs despite the old name.
 */
export function getSkillRequiredPermissions(skill, toolCatalog = []) {
  return getSkillRequiredToolIds(skill, toolCatalog);
}

// 输入：resolveAllowedTools 的 resolutions 数组 + TOOLS + MCP_SERVERS
// 输出：每个 spec 的就绪信息对象数组
export function computeToolReadiness(resolutions, toolCatalog, mcpServers) {
  return resolutions.map(r => {
    const { spec, matchedToolIds, status } = r;

    // 解析失败
    if (status === 'invalid') {
      return { spec, type: 'unknown', readyStatus: 'not_found', tools: [], servers: [] };
    }

    const matchedTools = matchedToolIds
      .map(id => toolCatalog.find(t => t.id === id))
      .filter(Boolean);

    // 内置工具
    const builtins = matchedTools.filter(t => t.source === 'builtin');
    if (builtins.length > 0) {
      // 提取 scope：spec 中括号内的内容，如 Bash(git:*) → "git:*"
      const scopeMatch = spec.match(/\((.+)\)$/);
      return {
        spec, type: 'builtin', readyStatus: 'ready',
        tools: builtins,
        scope: scopeMatch ? scopeMatch[1] : null,
        servers: [],
      };
    }

    // MCP 工具（注册了 Tool 记录）
    const mcpTools = matchedTools.filter(t => t.source === 'mcp');
    if (mcpTools.length > 0) {
      const serverIds = [...new Set(mcpTools.map(t => t.mcpServerId).filter(Boolean))];
      const servers = serverIds.map(id => mcpServers.find(s => s.id === id)).filter(Boolean);
      const allConnected = servers.length > 0 && servers.every(s => s.status === 'connected');
      const readyStatus = servers.length === 0
        ? 'not_configured'
        : allConnected ? 'connected' : 'disconnected';
      return { spec, type: 'mcp', readyStatus, tools: mcpTools, servers };
    }

    // MCP spec 未注册（partial）
    if (status === 'partial') {
      return { spec, type: 'mcp_unregistered', readyStatus: 'not_configured', tools: [], servers: [] };
    }

    return { spec, type: 'unknown', readyStatus: 'not_found', tools: [], servers: [] };
  });
}
