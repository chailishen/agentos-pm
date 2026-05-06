import { useState } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge, RiskBadge } from "../../components/Badge";
import Btn from "../../components/Button";
import InputField from "../../components/InputField";
import { SKILLS_CATALOG, TEMPLATES, MODELS, TENANT_POLICY, CHANNELS } from "../../data/agents";
import { SKILLS } from "../../data/skills";
import { TOOLS, getToolById } from "../../data/tools";
import { detectDependencyConflicts, preflightSkillBinding, BINDING_REASON_CODES } from "../../utils/policyEngine";
import { getSkillRequiredToolIds } from "../../utils/skillAllowedTools";

// ─── Step definitions ────────────────────────────────────────
const STEPS = [
  { key: "identity", label: "身份" },
  { key: "skills", label: "能力" },
  { key: "env", label: "环境" },
  { key: "security", label: "安全" },
  { key: "memory", label: "记忆" },
  { key: "channels", label: "接入" },
];

const NETWORK_POLICIES = [
  { id: "whitelist", label: "白名单", desc: "仅允许指定域名" },
  { id: "blacklist", label: "黑名单", desc: "屏蔽指定域名" },
  { id: "open", label: "开放", desc: "允许所有网络访问" },
];

const AUDIT_LEVELS = [
  { id: "minimal", label: "最小", desc: "仅记录错误和安全事件" },
  { id: "standard", label: "标准", desc: "记录所有技能调用和文件操作" },
  { id: "full", label: "完整", desc: "记录所有操作及完整上下文" },
];

// Tools grouped by category for selection UI
const TOOL_GROUPS = [
  { key: "file",   label: "文件操作" },
  { key: "search", label: "搜索检索" },
  { key: "code",   label: "代码执行" },
  { key: "web",    label: "Web 访问" },
  { key: "data",   label: "数据查询" },
  { key: "comm",   label: "通信集成" },
];

const UPDATE_MODES = [
  { id: "incremental", label: "增量追加", desc: "每次任务后追加新条目到已有记忆文件" },
  { id: "full_rewrite", label: "全量覆写", desc: "每次任务后用最新状态覆盖记忆文件" },
  { id: "diff_sync", label: "差量同步", desc: "计算并应用差异，实现精确变更追踪" },
];

const COMPRESSION_METHODS = [
  { id: "summary", label: "摘要压缩", desc: "自动生成旧记忆条目的摘要" },
  { id: "key_extraction", label: "关键提取", desc: "仅保留关键信息点" },
  { id: "dedup", label: "去重压缩", desc: "移除重复和冗余条目" },
];

// ─── Stepper ─────────────────────────────────────────────────
function Stepper({ current }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 36 }}>
      {STEPS.map((step, i) => {
        const completed = i < current;
        const active = i === current;
        return (
          <div key={step.key} style={{ display: "flex", alignItems: "center" }}>
            {/* Step circle + label */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 72 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: completed ? T.green : active ? T.blue : T.bg3,
                border: `2px solid ${completed ? T.green : active ? T.blue : T.border2}`,
                color: completed || active ? "#fff" : T.text3,
                fontSize: 13, fontWeight: 700,
                fontFamily: T.font.mono,
                transition: "all 0.25s",
                boxShadow: active ? `0 0 16px ${T.blueGlow}` : completed ? `0 0 12px ${T.greenGlow}` : "none",
              }}>
                {completed ? Icons.check(14, "#fff") : i + 1}
              </div>
              <span style={{
                marginTop: 8, fontSize: 11, fontWeight: active ? 600 : 500,
                color: completed ? T.green : active ? T.blue : T.text3,
                transition: "color 0.25s",
              }}>
                {step.label}
              </span>
            </div>
            {/* Connector line */}
            {i < STEPS.length - 1 && (
              <div style={{
                width: 48, height: 2, borderRadius: 1, marginBottom: 20,
                background: i < current ? T.green : T.border2,
                transition: "background 0.25s",
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Card wrapper ────────────────────────────────────────────
const card = {
  background: T.bg2,
  border: `1px solid ${T.border1}`,
  borderRadius: T.radius.lg,
  padding: 24,
};

// ─── Step 0: Identity ────────────────────────────────────────
function StepIdentity({ form, setField }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <InputField label="Agent 名称" value={form.name} onChange={v => setField("name", v)} placeholder="例如：金融研究助手" />
      <InputField label="描述" value={form.description} onChange={v => setField("description", v)} placeholder="简要描述该 Agent 的功能和用途" area />

      {/* Model selection */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>模型选择</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {MODELS.map(m => {
            const sel = form.model === m.id;
            return (
              <div key={m.id}
                onClick={() => setField("model", m.id)}
                style={{
                  padding: "14px 16px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? T.blueDim : T.bg3,
                  border: `1px solid ${sel ? T.blue : T.border2}`,
                  transition: "all 0.15s",
                  boxShadow: sel ? `0 0 16px ${T.blueGlow}` : "none",
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: sel ? T.blue : T.text0, marginBottom: 4 }}>{m.label}</div>
                <div style={{ fontSize: 11, color: T.text3 }}>{m.provider}</div>
              </div>
            );
          })}
        </div>
      </div>

      <InputField label="身份 / 系统提示词" value={form.systemPrompt} onChange={v => setField("systemPrompt", v)} placeholder="定义 Agent 的角色、行为准则和约束条件..." area mono />
    </div>
  );
}

// ─── Step 1: Skills ──────────────────────────────────────────
function StepSkills({ form, setField }) {
  const selected = form.skills;
  const toggle = (id) => {
    const next = selected.includes(id) ? selected.filter(s => s !== id) : [...selected, id];
    setField("skills", next);
  };

  // Compute aggregate required tools from selected skills
  const selectedFullSkills = selected.map(id => SKILLS.find(s => s.id === id)).filter(Boolean);
  const allRequiredToolIds = [...new Set(selectedFullSkills.flatMap(sk => getSkillRequiredToolIds(sk, TOOLS)))];
  const missingToolIds = allRequiredToolIds.filter(id => !form.allowedTools.includes(id));
  const approvalToolIds = allRequiredToolIds.filter(id => getToolById(id)?.approvalRequired);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 12, color: T.text2 }}>
        选择该 Agent 可使用的技能（已选 <span style={{ color: T.blue, fontWeight: 600, fontFamily: T.font.mono }}>{selected.length}</span>）
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {SKILLS_CATALOG.map(sk => {
          const sel = selected.includes(sk.id);
          const fullSk = SKILLS.find(s => s.id === sk.id);
          const skToolIds = fullSk ? getSkillRequiredToolIds(fullSk, TOOLS) : [];
          const skMissing = skToolIds.filter(id => !form.allowedTools.includes(id));
          const hasMissing = skMissing.length > 0;
          return (
            <div key={sk.id}
              onClick={() => toggle(sk.id)}
              style={{
                padding: "14px 16px", borderRadius: T.radius.md, cursor: "pointer",
                background: sel ? T.blueDim : T.bg3,
                border: `1px solid ${sel ? (hasMissing ? T.orange : T.blue) : T.border2}`,
                transition: "all 0.15s",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                {/* Checkbox */}
                <div style={{
                  width: 18, height: 18, borderRadius: 4, flexShrink: 0,
                  border: `2px solid ${sel ? T.blue : T.border3}`,
                  background: sel ? T.blue : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.15s",
                }}>
                  {sel && Icons.check(12, "#fff")}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: sel ? T.text0 : T.text1, flex: 1 }}>{sk.name}</span>
                <RiskBadge level={sk.risk} />
              </div>
              <div style={{ fontSize: 11, color: T.text3, marginBottom: 8, lineHeight: 1.5 }}>{sk.desc}</div>
              {/* Tool requirements inline */}
              {skToolIds.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {skToolIds.map(tid => {
                    const tool = getToolById(tid);
                    const missing = !form.allowedTools.includes(tid);
                    const needsApproval = tool?.approvalRequired;
                    return (
                      <span key={tid} style={{
                        padding: "2px 7px", borderRadius: T.radius.sm, fontSize: 10,
                        fontFamily: T.font.mono,
                        background: missing ? T.red + "15" : needsApproval ? T.orange + "15" : T.green + "12",
                        color: missing ? T.red : needsApproval ? T.orange : T.green,
                        border: `1px solid ${missing ? T.red + "30" : needsApproval ? T.orange + "30" : T.green + "25"}`,
                      }}>{tool?.name || tid}{missing ? " ✗" : ""}</span>
                    );
                  })}
                </div>
              )}
              {sel && hasMissing && (
                <div style={{ marginTop: 6, fontSize: 10, color: T.orange, display: "flex", alignItems: "center", gap: 4 }}>
                  {Icons.alertTriangle(10, T.orange)}
                  工具白名单缺少 {skMissing.length} 项，请在"安全"步骤补齐
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Aggregate diff banner when skills are selected */}
      {selected.length > 0 && (
        <div style={{
          padding: "12px 16px", borderRadius: T.radius.md,
          background: missingToolIds.length > 0 ? T.orange + "0C" : T.green + "0C",
          border: `1px solid ${missingToolIds.length > 0 ? T.orange + "30" : T.green + "30"}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, fontSize: 12, fontWeight: 600, color: missingToolIds.length > 0 ? T.orange : T.green }}>
            {missingToolIds.length > 0 ? Icons.alertTriangle(14, T.orange) : Icons.check(14, T.green)}
            {missingToolIds.length > 0
              ? `所选 Skill 共需要 ${allRequiredToolIds.length} 个工具，其中 ${missingToolIds.length} 个不在当前工具白名单`
              : `所选 Skill 共需要 ${allRequiredToolIds.length} 个工具，全部已在工具白名单中`}
          </div>
          {missingToolIds.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {missingToolIds.map(tid => {
                const tool = getToolById(tid);
                return (
                  <span key={tid} style={{
                    padding: "2px 8px", borderRadius: T.radius.sm, fontSize: 10,
                    background: T.red + "15", color: T.red, border: `1px solid ${T.red}30`,
                    fontFamily: T.font.mono,
                  }}>{tool?.name || tid}</span>
                );
              })}
              <span style={{ fontSize: 10, color: T.text3, alignSelf: "center" }}>
                — 可在"安全"步骤点击"补齐 Skill 所需工具"一键添加
              </span>
            </div>
          )}
          {approvalToolIds.length > 0 && (
            <div style={{ marginTop: 8, fontSize: 10, color: T.orange, display: "flex", alignItems: "center", gap: 6 }}>
              {Icons.alertTriangle(10, T.orange)}
              {approvalToolIds.length} 个工具需要管理员审批后才可使用（{approvalToolIds.map(id => getToolById(id)?.name || id).join("、")}）
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Step 2: Environment ─────────────────────────────────────
function StepEnvironment({ form, setField }) {
  // Aggregate dependencies from selected skills
  const selectedSkillsFull = form.skills.map(sid => SKILLS.find(s => s.id === sid)).filter(Boolean);

  // Python packages: merge across skills, de-dup by name (keep all version constraints)
  const pkgMap = {};
  const allSystemDeps = new Set();
  selectedSkillsFull.forEach(sk => {
    (sk.requirements?.pythonPackages || []).forEach(pkg => {
      if (!pkgMap[pkg.name]) pkgMap[pkg.name] = [];
      pkgMap[pkg.name].push({ version: pkg.version, skillName: sk.name });
    });
    (sk.requirements?.systemDeps || []).forEach(d => allSystemDeps.add(d));
  });
  const aggregatedPkgs = Object.entries(pkgMap).map(([name, entries]) => ({ name, entries }));
  const systemDeps = [...allSystemDeps];

  // Detect conflicts
  const { conflicts } = detectDependencyConflicts(form.skills, SKILLS);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Template selection */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>环境模板</label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
          {TEMPLATES.map(tpl => {
            const sel = form.template === tpl.id;
            return (
              <div key={tpl.id}
                onClick={() => setField("template", tpl.id)}
                style={{
                  padding: "16px 12px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? tpl.color + "18" : T.bg3,
                  border: `1px solid ${sel ? tpl.color : T.border2}`,
                  textAlign: "center", transition: "all 0.15s",
                  boxShadow: sel ? `0 0 16px ${tpl.color}22` : "none",
                }}
              >
                <div style={{ marginBottom: 8, display: "flex", justifyContent: "center" }}>
                  {/* Radio indicator */}
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%",
                    border: `2px solid ${sel ? tpl.color : T.border3}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    marginBottom: 4,
                  }}>
                    {sel && <div style={{ width: 8, height: 8, borderRadius: "50%", background: tpl.color }} />}
                  </div>
                </div>
                <div style={{ marginBottom: 6, display: "flex", justifyContent: "center" }}>
                  {tpl.iconFn(20, sel ? tpl.color : T.text3)}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: sel ? tpl.color : T.text1, marginBottom: 4 }}>{tpl.name}</div>
                <div style={{ fontSize: 10, color: T.text3, lineHeight: 1.4 }}>{tpl.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Resource configuration */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* CPU Slider */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
            CPU 核心数 <span style={{ color: T.blue, fontFamily: T.font.mono }}>{form.cpu}</span>
          </label>
          <input type="range" min={1} max={8} value={form.cpu}
            onChange={e => setField("cpu", Number(e.target.value))}
            style={{
              width: "100%", height: 6, borderRadius: 3,
              appearance: "none", WebkitAppearance: "none",
              background: `linear-gradient(to right, ${T.blue} 0%, ${T.blue} ${((form.cpu - 1) / 7) * 100}%, ${T.bg4} ${((form.cpu - 1) / 7) * 100}%, ${T.bg4} 100%)`,
              outline: "none", cursor: "pointer",
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>
            <span>1</span><span>8</span>
          </div>
        </div>

        {/* Memory input */}
        <InputField label="内存 (MB)" value={form.memory} onChange={v => setField("memory", v)} placeholder="例如：2048" mono />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <InputField label="超时时间 (秒)" value={form.timeout} onChange={v => setField("timeout", v)} placeholder="例如：300" mono />
        <InputField label="额外包 (逗号分隔)" value={form.extraPackages} onChange={v => setField("extraPackages", v)} placeholder="例如：requests, beautifulsoup4" mono />
      </div>

      {/* ── Skill dependencies summary ──────────────────────── */}
      {selectedSkillsFull.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
            技能依赖汇总 <span style={{ color: T.text3, fontWeight: 400 }}>（已选 {selectedSkillsFull.length} 个技能）</span>
          </label>

          {/* Conflict warning */}
          {conflicts.length > 0 && (
            <div style={{
              display: "flex", flexDirection: "column", gap: 6,
              padding: "10px 14px", background: T.red + "10", borderRadius: T.radius.md,
              border: `1px solid ${T.red}20`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {Icons.alertTriangle(14, T.red)}
                <span style={{ fontSize: 12, fontWeight: 600, color: T.red }}>依赖冲突 ({conflicts.length})</span>
              </div>
              {conflicts.map((c, i) => (
                <div key={i} style={{ fontSize: 11, color: T.red, marginLeft: 22, lineHeight: 1.5 }}>
                  <span style={{ fontFamily: T.font.mono, fontWeight: 600 }}>{c.package}</span>: {c.reason}
                </div>
              ))}
            </div>
          )}

          {/* Python packages */}
          {aggregatedPkgs.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.text2 }}>
                Python 包 <span style={{ color: T.text3, fontWeight: 400 }}>({aggregatedPkgs.length})</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {aggregatedPkgs.map(pkg => {
                  const hasConflict = conflicts.some(c => c.package === pkg.name);
                  return (
                    <div key={pkg.name} style={{
                      padding: "6px 10px", borderRadius: T.radius.sm,
                      background: hasConflict ? T.red + "12" : T.bg3,
                      border: `1px solid ${hasConflict ? T.red + "40" : T.border2}`,
                      display: "flex", flexDirection: "column", gap: 2,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        {hasConflict && Icons.alertTriangle(10, T.red)}
                        <span style={{ fontSize: 11, fontWeight: 600, color: hasConflict ? T.red : T.text0, fontFamily: T.font.mono }}>{pkg.name}</span>
                      </div>
                      {pkg.entries.map((e, i) => (
                        <div key={i} style={{ fontSize: 9, color: T.text3, fontFamily: T.font.mono, marginLeft: hasConflict ? 14 : 0 }}>
                          {e.version} <span style={{ color: T.text3, fontFamily: T.font.sans }}>- {e.skillName}</span>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* System dependencies */}
          {systemDeps.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: T.text2 }}>
                系统依赖 <span style={{ color: T.text3, fontWeight: 400 }}>({systemDeps.length})</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {systemDeps.map(dep => (
                  <span key={dep} style={{
                    padding: "4px 8px", borderRadius: T.radius.sm,
                    background: T.purple + "12", border: `1px solid ${T.purple}25`,
                    fontSize: 11, fontFamily: T.font.mono, color: T.purple, fontWeight: 500,
                  }}>{dep}</span>
                ))}
              </div>
            </div>
          )}

          {/* Info: auto-install note */}
          <div style={{
            display: "flex", alignItems: "flex-start", gap: 8,
            padding: "8px 12px", background: T.blue + "08", borderRadius: T.radius.md,
            border: `1px solid ${T.blue}15`,
          }}>
            {Icons.info(12, T.blue)}
            <span style={{ fontSize: 10, color: T.text2, lineHeight: 1.5 }}>
              以上依赖将在容器构建时自动安装。如需额外包请在"额外包"字段中添加。
            </span>
          </div>
        </div>
      )}

      {/* No skills selected hint */}
      {selectedSkillsFull.length === 0 && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
          border: `1px solid ${T.border2}`,
        }}>
          {Icons.info(14, T.text3)}
          <span style={{ fontSize: 11, color: T.text3 }}>尚未选择技能，请在"能力"步骤中选择技能以查看依赖汇总。</span>
        </div>
      )}
    </div>
  );
}

// ─── Step 3: Security ────────────────────────────────────────
function StepSecurity({ form, setField }) {
  const blockedRiskTags = TENANT_POLICY.tools?.blockedRiskTags || [];

  // Compute skill-required tools diff for auto-fill
  const selectedFullSkills = form.skills.map(id => SKILLS.find(s => s.id === id)).filter(Boolean);
  const skillRequiredToolIds = [...new Set(selectedFullSkills.flatMap(sk => getSkillRequiredToolIds(sk, TOOLS)))];
  const missingFromAllowlist = skillRequiredToolIds.filter(id => !form.allowedTools.includes(id) && !blockedRiskTags.some(tag => (getToolById(id)?.riskTags || []).includes(tag)));

  const autoFillSkillTools = () => {
    setField("allowedTools", [...new Set([...form.allowedTools, ...missingFromAllowlist])]);
  };

  const toggleTool = (toolId) => {
    const current = form.allowedTools;
    const next = current.includes(toolId)
      ? current.filter(id => id !== toolId)
      : [...current, toolId];
    setField("allowedTools", next);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Network policy */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>网络策略</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {NETWORK_POLICIES.map(p => {
            const sel = form.networkPolicy === p.id;
            const color = p.id === "whitelist" ? T.green : p.id === "blacklist" ? T.red : T.yellow;
            return (
              <div key={p.id}
                onClick={() => setField("networkPolicy", p.id)}
                style={{
                  padding: "14px 16px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? color + "18" : T.bg3,
                  border: `1px solid ${sel ? color : T.border2}`,
                  transition: "all 0.15s",
                  boxShadow: sel ? `0 0 14px ${color}22` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%",
                    border: `2px solid ${sel ? color : T.border3}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {sel && <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: sel ? color : T.text1 }}>{p.label}</span>
                </div>
                <div style={{ fontSize: 11, color: T.text3 }}>{p.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Domain list */}
      {form.networkPolicy !== "open" && (
        <InputField
          label={form.networkPolicy === "whitelist" ? "允许的域名列表（每行一个）" : "屏蔽的域名列表（每行一个）"}
          value={form.domainList}
          onChange={v => setField("domainList", v)}
          placeholder={"例如：\napi.example.com\n*.internal.corp"}
          area mono
        />
      )}

      {/* Audit level + LLM Rate Limit row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>审计级别</label>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {AUDIT_LEVELS.map(a => {
              const sel = form.auditLevel === a.id;
              const color = a.id === "minimal" ? T.text2 : a.id === "standard" ? T.blue : T.purple;
              return (
                <div key={a.id}
                  onClick={() => setField("auditLevel", a.id)}
                  style={{
                    padding: "10px 14px", borderRadius: T.radius.md, cursor: "pointer",
                    background: sel ? color + "18" : T.bg3,
                    border: `1px solid ${sel ? color : T.border2}`,
                    transition: "all 0.15s",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: "50%",
                      border: `2px solid ${sel ? color : T.border3}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {sel && <div style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />}
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: sel ? color : T.text1 }}>{a.label}</span>
                    <span style={{ fontSize: 10, color: T.text3, marginLeft: 4 }}>{a.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
            LLM 调用频率限制 <span style={{ color: T.text3, fontWeight: 400 }}>(租户上限: {TENANT_POLICY.llmRateLimit}/h)</span>
          </label>
          <InputField
            value={form.llmRateLimit}
            onChange={v => setField("llmRateLimit", v)}
            placeholder={`最大 ${TENANT_POLICY.llmRateLimit}`}
            mono
          />
          {Number(form.llmRateLimit) > TENANT_POLICY.llmRateLimit && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: T.red }}>
              {Icons.alertTriangle(12, T.red)} 超过租户限制 ({TENANT_POLICY.llmRateLimit}/h)，将被强制降低
            </div>
          )}
        </div>
      </div>

      {/* Tool Allowlist (replaces Permission Grant Matrix) */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
            工具白名单 <span style={{ color: T.text3, fontWeight: 400 }}>(已选 {form.allowedTools.length}/{TOOLS.length})</span>
          </label>
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {missingFromAllowlist.length > 0 && (
              <span
                onClick={autoFillSkillTools}
                style={{
                  fontSize: 10, color: T.orange, cursor: "pointer",
                  textDecoration: "underline", display: "flex", alignItems: "center", gap: 3,
                }}
              >
                {Icons.alertTriangle(10, T.orange)}
                补齐 Skill 所需工具 ({missingFromAllowlist.length})
              </span>
            )}
            <span
              onClick={() => setField("allowedTools", TOOLS.filter(t => !blockedRiskTags.some(tag => (t.riskTags || []).includes(tag))).map(t => t.id))}
              style={{ fontSize: 10, color: T.blue, cursor: "pointer", textDecoration: "underline" }}
            >全选（排除租户屏蔽）</span>
            <span
              onClick={() => setField("allowedTools", [])}
              style={{ fontSize: 10, color: T.text3, cursor: "pointer", textDecoration: "underline" }}
            >清空</span>
          </div>
        </div>

        {/* Skill tool diff banner */}
        {skillRequiredToolIds.length > 0 && missingFromAllowlist.length > 0 && (
          <div style={{
            padding: "8px 12px", borderRadius: T.radius.md,
            background: T.orange + "0C", border: `1px solid ${T.orange}25`,
            display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: T.orange,
          }}>
            {Icons.alertTriangle(12, T.orange)}
            所选 Skill 需要以下工具但未在白名单中：
            {missingFromAllowlist.map(id => (
              <span key={id} style={{
                padding: "1px 6px", borderRadius: T.radius.sm, fontSize: 10,
                background: T.orange + "20", fontFamily: T.font.mono,
              }}>{getToolById(id)?.name || id}</span>
            ))}
          </div>
        )}
        {skillRequiredToolIds.length > 0 && missingFromAllowlist.length === 0 && (
          <div style={{
            padding: "8px 12px", borderRadius: T.radius.md,
            background: T.green + "0C", border: `1px solid ${T.green}25`,
            display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: T.green,
          }}>
            {Icons.check(12, T.green)}
            所选 Skill 所需工具均已在白名单中
          </div>
        )}

        {TOOL_GROUPS.map(group => {
          const groupTools = TOOLS.filter(t => t.category === group.key);
          if (groupTools.length === 0) return null;
          return (
            <div key={group.key}>
              <div style={{ fontSize: 11, color: T.text3, fontWeight: 600, marginBottom: 6 }}>{group.label}</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {groupTools.map(tool => {
                  const checked = form.allowedTools.includes(tool.id);
                  const isBlocked = blockedRiskTags.some(tag => (tool.riskTags || []).includes(tag));
                  const needsApproval = tool.approvalRequired;
                  return (
                    <div key={tool.id}
                      onClick={() => isBlocked ? null : toggleTool(tool.id)}
                      style={{
                        padding: "10px 12px", borderRadius: T.radius.md,
                        cursor: isBlocked ? "not-allowed" : "pointer",
                        background: checked ? (needsApproval ? T.orange + "12" : T.green + "12") : T.bg3,
                        border: `1px solid ${checked ? (needsApproval ? T.orange + "50" : T.green + "40") : T.border2}`,
                        opacity: isBlocked ? 0.4 : 1,
                        transition: "all 0.15s",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                        <div style={{
                          width: 16, height: 16, borderRadius: 3, flexShrink: 0,
                          border: `2px solid ${checked ? (needsApproval ? T.orange : T.green) : T.border3}`,
                          background: checked ? (needsApproval ? T.orange : T.green) : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.15s",
                        }}>
                          {checked && Icons.check(10, "#fff")}
                        </div>
                        {tool.iconFn(12, checked ? tool.color : T.text3)}
                        <span style={{ fontSize: 11, fontWeight: 600, color: checked ? T.text0 : T.text2 }}>{tool.name}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, marginLeft: 22 }}>
                        {needsApproval && (
                          <span style={{ fontSize: 9, padding: "1px 4px", borderRadius: 2, background: T.orange + "20", color: T.orange, fontWeight: 600 }}>需审批</span>
                        )}
                        {isBlocked && (
                          <span style={{ fontSize: 9, padding: "1px 4px", borderRadius: 2, background: T.red + "20", color: T.red, fontWeight: 600 }}>租户屏蔽</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Step 4: Memory ──────────────────────────────────────────
function StepMemory({ form, setField }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Update Mode */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>更新策略</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {UPDATE_MODES.map(m => {
            const sel = form.memoryUpdateMode === m.id;
            const color = m.id === "incremental" ? T.green : m.id === "full_rewrite" ? T.blue : T.cyan;
            return (
              <div key={m.id}
                onClick={() => setField("memoryUpdateMode", m.id)}
                style={{
                  padding: "14px 16px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? color + "18" : T.bg3,
                  border: `1px solid ${sel ? color : T.border2}`,
                  transition: "all 0.15s",
                  boxShadow: sel ? `0 0 14px ${color}22` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%",
                    border: `2px solid ${sel ? color : T.border3}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {sel && <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: sel ? color : T.text1 }}>{m.label}</span>
                </div>
                <div style={{ fontSize: 11, color: T.text3, lineHeight: 1.4 }}>{m.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Version Control */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>版本控制 (Git)</label>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md,
          border: `1px solid ${T.border2}`,
        }}>
          <div>
            <div style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>自动提交</div>
            <div style={{ fontSize: 11, color: T.text3 }}>每次任务完成后自动提交记忆变更</div>
          </div>
          <div
            onClick={() => setField("memoryAutoCommit", !form.memoryAutoCommit)}
            style={{ cursor: "pointer" }}
          >
            {form.memoryAutoCommit ? Icons.toggleOn(24, T.green) : Icons.toggleOff(24, T.text3)}
          </div>
        </div>
        <InputField
          label="最大版本数"
          value={form.memoryMaxVersions}
          onChange={v => setField("memoryMaxVersions", v)}
          placeholder="例如：50"
          mono
        />
      </div>

      {/* Compression */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md,
          border: `1px solid ${T.border2}`,
        }}>
          <div>
            <div style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>启用压缩</div>
            <div style={{ fontSize: 11, color: T.text3 }}>自动压缩旧的情景记忆条目以节省空间</div>
          </div>
          <div
            onClick={() => setField("memoryCompressionEnabled", !form.memoryCompressionEnabled)}
            style={{ cursor: "pointer" }}
          >
            {form.memoryCompressionEnabled ? Icons.toggleOn(24, T.green) : Icons.toggleOff(24, T.text3)}
          </div>
        </div>
        {form.memoryCompressionEnabled && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>压缩方法</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {COMPRESSION_METHODS.map(cm => {
                const sel = form.memoryCompressionMethod === cm.id;
                return (
                  <div key={cm.id}
                    onClick={() => setField("memoryCompressionMethod", cm.id)}
                    style={{
                      padding: "10px 14px", borderRadius: T.radius.md, cursor: "pointer",
                      background: sel ? T.purple + "18" : T.bg3,
                      border: `1px solid ${sel ? T.purple : T.border2}`,
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      <div style={{
                        width: 14, height: 14, borderRadius: "50%",
                        border: `2px solid ${sel ? T.purple : T.border3}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {sel && <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.purple }} />}
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: sel ? T.purple : T.text1 }}>{cm.label}</span>
                    </div>
                    <div style={{ fontSize: 10, color: T.text3, lineHeight: 1.4 }}>{cm.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Retention Policy */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>保留策略</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <InputField
            label="情景记忆保留天数"
            value={form.memoryEpisodicDays}
            onChange={v => setField("memoryEpisodicDays", v)}
            placeholder="例如：30"
            mono
          />
          <InputField
            label="会话日志保留天数"
            value={form.memorySessionLogDays}
            onChange={v => setField("memorySessionLogDays", v)}
            placeholder="例如：7"
            mono
          />
        </div>
      </div>

      {/* Info note */}
      <div style={{
        display: "flex", alignItems: "flex-start", gap: 10,
        padding: "12px 16px", background: T.blue + "08", borderRadius: T.radius.md,
        border: `1px solid ${T.blue}15`,
      }}>
        {Icons.info(14, T.blue)}
        <span style={{ fontSize: 11, color: T.text2, lineHeight: 1.6 }}>
          记忆文件存储在持久化 Volume 上，容器重启后不会丢失。4 层记忆架构：工作记忆（会话级）、情景记忆（跨会话历史）、语义记忆（知识库）、程序记忆（技能和模式）。
        </span>
      </div>
    </div>
  );
}

// ─── Step 5: Channels ────────────────────────────────────────
function StepChannels({ form, setField }) {
  const selected = form.channels;
  const toggle = (id) => {
    const next = selected.includes(id) ? selected.filter(c => c !== id) : [...selected, id];
    setField("channels", next);
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 12, color: T.text2, marginBottom: 4 }}>
        选择该 Agent 接入的渠道（已选 <span style={{ color: T.blue, fontWeight: 600, fontFamily: T.font.mono }}>{selected.length}</span>）
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {CHANNELS.map(ch => {
          const sel = selected.includes(ch.id);
          return (
            <div key={ch.id}
              onClick={() => toggle(ch.id)}
              style={{
                padding: "20px 16px", borderRadius: T.radius.lg, cursor: "pointer",
                background: sel ? T.blueDim : T.bg3,
                border: `1px solid ${sel ? T.blue : T.border2}`,
                textAlign: "center", transition: "all 0.15s",
                boxShadow: sel ? `0 0 16px ${T.blueGlow}` : "none",
              }}
            >
              <div style={{ fontSize: 28, marginBottom: 8 }}>{ch.emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: sel ? T.blue : T.text1 }}>{ch.label}</div>
              {/* Checkbox indicator */}
              <div style={{
                width: 18, height: 18, borderRadius: 4, margin: "10px auto 0",
                border: `2px solid ${sel ? T.blue : T.border3}`,
                background: sel ? T.blue : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.15s",
              }}>
                {sel && Icons.check(12, "#fff")}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// MAIN: CreateAgentPage
// ═════════════════════════════════════════════════════════════
export default function CreateAgentPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [securityBlockers, setSecurityBlockers] = useState([]);
  const [form, setForm] = useState({
    // Step 0 - Identity
    name: "",
    description: "",
    model: "claude-sonnet-4-5",
    systemPrompt: "",
    // Step 1 - Skills
    skills: [],
    // Step 2 - Environment
    template: "base",
    cpu: 2,
    memory: "2048",
    timeout: "300",
    extraPackages: "",
    // Step 3 - Security
    networkPolicy: "whitelist",
    domainList: "",
    auditLevel: "standard",
    llmRateLimit: "1000",
    allowedTools: TOOLS.filter(t => !(TENANT_POLICY.tools?.blockedRiskTags || []).some(tag => (t.riskTags || []).includes(tag))).map(t => t.id),
    // Step 4 - Memory
    memoryUpdateMode: "incremental",
    memoryAutoCommit: false,
    memoryMaxVersions: "50",
    memoryCompressionEnabled: false,
    memoryCompressionMethod: "summary",
    memoryEpisodicDays: "30",
    memorySessionLogDays: "7",
    // Step 5 - Channels
    channels: [],
  });

  const setField = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const isLastStep = step === STEPS.length - 1;

  // Pre-check at Security step (step 3): validate all selected skills against tool allowlist
  const runSecurityPreflight = () => {
    const selectedFullSkills = form.skills.map(id => SKILLS.find(s => s.id === id)).filter(Boolean);
    const allBlockers = [];
    for (const skill of selectedFullSkills) {
      const result = preflightSkillBinding({
        skill,
        agentId: "new-agent",
        tenantPolicy: TENANT_POLICY,
        agentPolicy: {},
        agentAllowedToolIds: form.allowedTools,
        toolCatalog: TOOLS,
      });
      // Only hard blockers prevent proceeding (AGENT_MISSING_TOOL is soft — we show warning but don't block)
      const hardBlockers = result.blockers.filter(b => b.code !== BINDING_REASON_CODES.AGENT_MISSING_TOOL);
      hardBlockers.forEach(b => allBlockers.push({ skillName: skill.name, ...b }));
    }
    setSecurityBlockers(allBlockers);
    return allBlockers.length === 0;
  };

  const handleNext = () => {
    // At Security step, run preflight before advancing
    if (step === 3) {
      if (!runSecurityPreflight()) return;
    }
    if (isLastStep) {
      // Construct structured Agent data matching design doc
      const _newAgent = {
        id: `agt-${Date.now()}`,
        tenant_id: "tenant-default",
        name: form.name,
        desc: form.description,
        model: form.model,
        identity: form.systemPrompt,
        memory_volume: `vol-${Date.now()}`,
        skills: form.skills,
        environment: {
          template: form.template,
          custom_image: null,
          extra_packages: form.extraPackages.split(",").map(s => s.trim()).filter(Boolean),
          security: {
            isolation: "gvisor",
            networkPolicy: {
              mode: form.networkPolicy,
              domains: form.domainList.split("\n").map(s => s.trim()).filter(Boolean),
            },
            resourceLimits: {
              cpu: form.cpu,
              memory: `${form.memory}Mi`,
              timeout: `${form.timeout}s`,
              disk: "10Gi",
            },
            auditLevel: form.auditLevel,
            llmRateLimit: Math.min(Number(form.llmRateLimit) || 1000, TENANT_POLICY.llmRateLimit),
          },
        },
        allowedTools: form.allowedTools,
        memoryStrategy: {
          updateMode: form.memoryUpdateMode,
          versionControl: {
            enabled: form.memoryAutoCommit,
            provider: "git",
            autoCommit: form.memoryAutoCommit,
            maxVersions: Number(form.memoryMaxVersions) || 50,
          },
          compression: {
            enabled: form.memoryCompressionEnabled,
            method: form.memoryCompressionMethod,
            threshold: "1MB",
          },
          retention: {
            episodicDays: Number(form.memoryEpisodicDays) || 30,
            sessionLogDays: Number(form.memorySessionLogDays) || 7,
          },
        },
        channels: form.channels,
        status: "stopped",
        color: "#4A8CFF",
        lifecycle: {
          stateHistory: [{ state: "created", timestamp: new Date().toISOString().replace("T", " ").slice(0, 19), actor: "admin@company.com", note: "初始创建" }],
          autoSuspend: { enabled: false, idleMinutes: 0 },
          autoWake: { enabled: true, onMessage: true, onSchedule: false },
          volumePersistence: true,
        },
        cpu: 0, mem: 0, tasks24h: 0, tokens24h: "0", cost24h: "¥0", uptime: "—", created: new Date().toISOString().slice(0, 10),
      };
      // In production this would POST to API; for now just navigate back
      navigate("/agents");
    } else {
      setStep(s => s + 1);
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const handleCancel = () => navigate("/agents");

  return (
    <div style={{ maxWidth: 800, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <div
          onClick={handleCancel}
          style={{
            width: 36, height: 36, borderRadius: T.radius.md,
            background: T.bg3, border: `1px solid ${T.border2}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "all 0.15s",
          }}
        >
          {Icons.arrowLeft(18, T.text2)}
        </div>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em", margin: 0 }}>创建新 Agent</h1>
          <p style={{ fontSize: 12, color: T.text3, marginTop: 2 }}>配置 Agent 的身份、能力、环境、安全策略和记忆</p>
        </div>
      </div>

      {/* Stepper */}
      <Stepper current={step} />

      {/* Step content */}
      <div style={{ ...card, marginBottom: 24, minHeight: 320 }}>
        {/* Step title */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <div style={{
            width: 28, height: 28, borderRadius: T.radius.sm,
            background: T.blueGlow, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {step === 0 && Icons.bot(16, T.blue)}
            {step === 1 && Icons.puzzle(16, T.blue)}
            {step === 2 && Icons.box(16, T.blue)}
            {step === 3 && Icons.shield(16, T.blue)}
            {step === 4 && Icons.brain(16, T.blue)}
            {step === 5 && Icons.link(16, T.blue)}
          </div>
          <span style={{ fontSize: 15, fontWeight: 600, color: T.text0 }}>{STEPS[step].label}</span>
          <span style={{ fontSize: 12, color: T.text3 }}>
            {step === 0 && "- 定义 Agent 基本信息和行为模式"}
            {step === 1 && "- 选择 Agent 可调用的技能"}
            {step === 2 && "- 配置运行环境和资源限制"}
            {step === 3 && "- 设置网络访问和审计策略"}
            {step === 4 && "- 配置记忆更新策略和版本控制"}
            {step === 5 && "- 配置 Agent 接入的消息渠道"}
          </span>
        </div>
        <div style={{ height: 1, background: T.border1, marginBottom: 20 }} />

        {step === 0 && <StepIdentity form={form} setField={setField} />}
        {step === 1 && <StepSkills form={form} setField={setField} />}
        {step === 2 && <StepEnvironment form={form} setField={setField} />}
        {step === 3 && <StepSecurity form={form} setField={setField} />}
        {step === 4 && <StepMemory form={form} setField={setField} />}
        {step === 5 && <StepChannels form={form} setField={setField} />}
      </div>

      {/* Security pre-check blockers (shown when Next is clicked on step 3 and fails) */}
      {step === 3 && securityBlockers.length > 0 && (
        <div style={{
          padding: "12px 16px", borderRadius: T.radius.md, marginBottom: 16,
          background: T.red + "0C", border: `1px solid ${T.red}30`,
        }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: T.red, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
            {Icons.xCircle(14, T.red)} 安全策略阻断，无法进入下一步
          </div>
          {securityBlockers.map((b, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 11, color: T.red, marginTop: i > 0 ? 6 : 0 }}>
              <span style={{
                flexShrink: 0, padding: "1px 5px", borderRadius: 3,
                background: T.red + "20", fontSize: 9, fontFamily: T.font.mono,
                fontWeight: 600, marginTop: 1,
              }}>{b.code}</span>
              <span style={{ color: T.text2 }}>[{b.skillName}]</span>
              {b.message}
            </div>
          ))}
        </div>
      )}

      {/* Navigation buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Btn onClick={handleCancel} small style={{ color: T.text3 }}>
          取消
        </Btn>
        <div style={{ display: "flex", gap: 10 }}>
          {step > 0 && (
            <Btn onClick={handlePrev}>
              {Icons.chevLeft(14, T.text2)} 上一步
            </Btn>
          )}
          <Btn primary onClick={handleNext}>
            {isLastStep ? (
              <>创建并启动 {Icons.play(12, "#fff")}</>
            ) : (
              <>下一步 {Icons.chevRight(14, "#fff")}</>
            )}
          </Btn>
        </div>
      </div>
    </div>
  );
}
