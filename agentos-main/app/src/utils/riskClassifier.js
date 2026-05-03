/**
 * Risk Auto-Classifier
 *
 * Computes the minimum risk level for a Skill based on its required tool IDs.
 * Uses each tool's riskTags[] and approvalRequired fields from tools.js.
 *
 * Risk level rules:
 * - "low":    Only read-only tools (file-read, database-read) and passive network-external
 * - "medium": File-write operations, passive external network access, or compound read+write
 * - "high":   Code execution, messaging/write external calls, or any approvalRequired tool
 */
import { getToolById } from "../data/tools";

/**
 * Compute the minimum risk level based on required tool IDs.
 *
 * @param {string[]} toolIds - Array of tool IDs the skill requires
 * @returns {{ autoRisk: string, reasons: string[], mismatch: boolean }}
 */
export function autoClassifyRisk(toolIds) {
  if (!toolIds || toolIds.length === 0) {
    return { autoRisk: "low", reasons: ["无工具声明"], mismatch: false };
  }

  const reasons = [];
  let level = "low";

  const allRiskTags = new Set();
  let hasApprovalRequired = false;

  for (const toolId of toolIds) {
    const tool = getToolById(toolId);
    if (!tool) continue;
    (tool.riskTags || []).forEach((tag) => allRiskTags.add(tag));
    if (tool.approvalRequired) hasApprovalRequired = true;
  }

  // High risk: code execution or any approvalRequired tool
  if (allRiskTags.has("code-execution")) {
    level = "high";
    reasons.push("包含代码执行工具（Bash/代码沙箱），可执行任意命令");
  }
  if (hasApprovalRequired && level !== "high") {
    level = "high";
    reasons.push("包含需要管理员审批的工具（外发消息、代码写入等）");
  } else if (hasApprovalRequired) {
    reasons.push("包含需要管理员审批的工具");
  }

  // Medium risk: file-write, passive network-external (read-only), code-write
  if (level !== "high") {
    if (allRiskTags.has("file-write")) {
      level = "medium";
      reasons.push("包含文件写入工具，可修改文件系统");
    }
    if (allRiskTags.has("network-external") && level !== "medium") {
      level = "medium";
      reasons.push("包含外部网络访问工具，可读取外部数据");
    }
    if (allRiskTags.has("code-write")) {
      level = "medium";
      reasons.push("包含代码写入操作");
    }
  }

  // Compound medium risk: database-read + file-write (potential data exfiltration)
  if (level === "low" && allRiskTags.has("database-read") && allRiskTags.has("file-write")) {
    level = "medium";
    reasons.push("同时具有数据库读取和文件写入权限，可能导出敏感数据");
  }

  if (reasons.length === 0) {
    reasons.push("仅包含只读/内部访问工具");
  }

  return { autoRisk: level, reasons, mismatch: false };
}

/**
 * Compare self-declared risk with auto-computed risk.
 *
 * @param {string} declaredRisk - Self-declared risk level
 * @param {string[]} toolIds - Array of tool IDs the skill requires
 * @returns {{ autoRisk: string, declaredRisk: string, mismatch: boolean, severity: string, message: string, reasons: string[] }}
 */
export function validateRiskLevel(declaredRisk, toolIds) {
  const { autoRisk, reasons } = autoClassifyRisk(toolIds);

  const riskOrder = { low: 0, medium: 1, high: 2 };
  const declaredLevel = riskOrder[declaredRisk] ?? 0;
  const autoLevel = riskOrder[autoRisk] ?? 0;

  const mismatch = declaredLevel < autoLevel;

  let severity = "ok";
  let message = "";

  if (mismatch) {
    severity = autoLevel - declaredLevel >= 2 ? "error" : "warning";
    message = `自声明风险等级为 "${declaredRisk}"，但基于工具分析应至少为 "${autoRisk}"`;
  }

  return {
    autoRisk,
    declaredRisk,
    mismatch,
    severity,
    message,
    reasons,
  };
}
