import { useState, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import InputField from "../../components/InputField";
import { TOOLS, MCP_SERVERS, getToolById } from "../../data/tools";
import { parseSkillFrontmatter, resolveAllowedToolSpec } from "../../utils/skillAllowedTools";
import { scoreSkillDescription } from "../../utils/skillDescriptionScorer";

// ─── Step definitions ────────────────────────────────────────
const STEPS = [
  { key: "basic", label: "基本信息" },
  { key: "tools", label: "工具依赖" },
  { key: "package", label: "Skill 包" },
  { key: "dependencies", label: "依赖声明" },
];

const CATEGORIES = [
  { id: "customer_service", label: "客户服务", icon: Icons.message, color: T.blue },
  { id: "marketing", label: "营销增长", icon: Icons.trendingUp, color: T.orange },
  { id: "sales", label: "销售支持", icon: Icons.coins, color: T.yellow },
  { id: "finance", label: "财务处理", icon: Icons.table, color: T.green },
  { id: "hr", label: "人力资源", icon: Icons.calendar, color: T.purple },
  { id: "it_ops", label: "IT 运维", icon: Icons.server, color: T.cyan },
  { id: "data_insights", label: "数据与洞察", icon: Icons.chart, color: T.blue },
  { id: "rd_efficiency", label: "研发效能", icon: Icons.code, color: T.red },
];

const RISK_LEVELS = [
  { id: "low", label: "低风险", color: T.green, desc: "仅访问内部资源，无网络外部调用" },
  { id: "medium", label: "中风险", color: T.yellow, desc: "可能访问外部网络或修改文件" },
  { id: "high", label: "高风险", color: T.red, desc: "执行代码、访问敏感数据或凭据" },
];

const FILE_CATEGORIES = [
  { id: "script", label: "脚本", color: T.blue, icon: Icons.code, dir: "scripts/" },
  { id: "template", label: "模板", color: T.purple, icon: Icons.layers, dir: "templates/" },
  { id: "example", label: "示例", color: T.green, icon: Icons.file, dir: "examples/" },
  { id: "resource", label: "资源", color: T.orange, icon: Icons.box, dir: "resources/" },
];

const APPROVAL_LEVELS = [
  { id: "team_lead", label: "组长审批" },
  { id: "department_head", label: "部门负责人审批" },
  { id: "ciso", label: "CISO 审批" },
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
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 72 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                display: "flex", alignItems: "center", justifyContent: "center",
                background: completed ? T.green : active ? T.blue : T.bg3,
                border: `2px solid ${completed ? T.green : active ? T.blue : T.border2}`,
                color: completed || active ? "#fff" : T.text3,
                fontSize: 13, fontWeight: 700, fontFamily: T.font.mono,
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

const card = {
  background: T.bg2,
  border: `1px solid ${T.border1}`,
  borderRadius: T.radius.lg,
  padding: 24,
};

// ─── Step 0: Basic Info ──────────────────────────────────────
function StepBasic({ form, setField }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <InputField label="Skill 名称" value={form.name} onChange={v => setField("name", v)} placeholder="例如：数据分析引擎" />
        <InputField label="版本号" value={form.version} onChange={v => setField("version", v)} placeholder="例如：1.0.0" mono />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>描述 <span style={{ color: T.red }}>*</span></label>
          <div style={{ position: "relative" }}>
            <span
              onClick={() => setField("description", "当用户需要 [核心能力描述] 时使用。\n适用场景：[场景1]、[场景2]、[场景3]。\n不适用于：[排除场景]。")}
              style={{
                fontSize: 11, color: T.blue, cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
                padding: "2px 6px", borderRadius: T.radius.sm, background: T.blue + "15", border: `1px solid ${T.blue}30`,
              }}
            >
              {Icons.sparkle(10)} 写作模板
            </span>
          </div>
        </div>
        <InputField value={form.description} onChange={v => setField("description", v)} placeholder="简要描述该 Skill 的功能和使用场景" area />
        <div style={{ alignSelf: "flex-end", fontSize: 11, color: form.description.length > 500 ? T.red : T.text3, fontFamily: T.font.mono }}>
          声明预算占用: {form.description.length} / 500 字符
        </div>

        {/* Description Quality Scoring Panel */}
        {(() => {
          if (!form.description) return null;

          const fm = parseSkillFrontmatter(form.skillMd);
          const allowedTools = Array.isArray(fm.data?.["allowed-tools"]) ? fm.data["allowed-tools"] : [];
          const scoreResult = scoreSkillDescription(form.description, form.name, allowedTools);

          const levelColors = {
            poor: { color: T.red, bg: T.redGlow, border: T.redDim, label: "差" },
            fair: { color: T.yellow, bg: T.yellowGlow, border: T.yellowDim, label: "一般" },
            good: { color: T.green, bg: T.greenGlow, border: T.greenDim, label: "优秀" },
          };
          const style = levelColors[scoreResult.level];

          return (
            <div style={{
              marginTop: 4, padding: "12px 14px", borderRadius: T.radius.md,
              background: T.bg2, border: `1px solid ${T.border1}`, display: "flex", flexDirection: "column", gap: 10
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${T.border1}`, paddingBottom: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: T.text2 }}>描述质量评估</span>
                <span style={{ fontSize: 12, fontFamily: T.font.mono, fontWeight: 600, color: style.color }}>
                  得分：{scoreResult.totalScore} / 100
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {scoreResult.dimensions.map((dim) => (
                  <div key={dim.key} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{
                      marginTop: 2, display: "inline-flex", alignItems: "center", justifyContent: "center", width: 14, height: 14,
                      borderRadius: "50%", background: dim.passed ? T.green + "20" : T.red + "20", color: dim.passed ? T.green : T.red,
                    }}>
                      {dim.passed ? Icons.check(10) : Icons.x(10)}
                    </span>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: dim.passed ? T.text1 : T.text2 }}>
                        <span>{dim.passed ? dim.bonusLabel : dim.deductionLabel}</span>
                        <span style={{ fontFamily: T.font.mono, color: dim.passed ? T.green : T.red }}>
                          {dim.passed ? `+${dim.score}分` : `+${dim.score}分`}
                        </span>
                      </div>
                      {!dim.passed && dim.deductionReason && (
                        <div style={{ fontSize: 10, color: T.text3, marginTop: 2 }}>
                          {dim.deductionReason}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {scoreResult.level === "poor" && (
                <div style={{ marginTop: 4, padding: "8px 10px", borderRadius: T.radius.sm, background: T.red + "10", border: `1px solid ${T.red}30`, fontSize: 11, color: T.red }}>
                  质量不足的描述会导致 Claude 无法准确识别调用时机，降低命中率。
                </div>
              )}
            </div>
          );
        })()}
      </div>

      {/* Category */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>分类</label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {CATEGORIES.map(cat => {
            const sel = form.category === cat.id;
            return (
              <div key={cat.id}
                onClick={() => setField("category", cat.id)}
                style={{
                  padding: "14px 16px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? cat.color + "18" : T.bg3,
                  border: `1px solid ${sel ? cat.color : T.border2}`,
                  transition: "all 0.15s",
                  boxShadow: sel ? `0 0 14px ${cat.color}22` : "none",
                  display: "flex", alignItems: "center", gap: 10,
                }}
              >
                <div style={{
                  width: 16, height: 16, borderRadius: "50%",
                  border: `2px solid ${sel ? cat.color : T.border3}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {sel && <div style={{ width: 8, height: 8, borderRadius: "50%", background: cat.color }} />}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {cat.icon(14, sel ? cat.color : T.text3)}
                  <span style={{ fontSize: 13, fontWeight: 600, color: sel ? cat.color : T.text1 }}>{cat.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Risk Level */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>风险等级</label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
          {RISK_LEVELS.map(r => {
            const sel = form.risk === r.id;
            return (
              <div key={r.id}
                onClick={() => setField("risk", r.id)}
                style={{
                  padding: "14px 16px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? r.color + "18" : T.bg3,
                  border: `1px solid ${sel ? r.color : T.border2}`,
                  transition: "all 0.15s",
                  boxShadow: sel ? `0 0 14px ${r.color}22` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%",
                    border: `2px solid ${sel ? r.color : T.border3}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {sel && <div style={{ width: 8, height: 8, borderRadius: "50%", background: r.color }} />}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: sel ? r.color : T.text1 }}>{r.label}</span>
                </div>
                <div style={{ fontSize: 11, color: T.text3, lineHeight: 1.4 }}>{r.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      <InputField label="作者" value={form.author} onChange={v => setField("author", v)} placeholder="例如：AgentOS Core" />

      {/* License */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>许可证</label>
        <select
          value={form.license}
          onChange={(e) => setField("license", e.target.value)}
          style={{
            padding: "10px 14px", borderRadius: T.radius.md,
            background: T.bg1, border: `1px solid ${T.border2}`,
            color: T.text1, fontSize: 13, fontFamily: T.font.sans, outline: "none", cursor: "pointer",
          }}
        >
          <option value="MIT">MIT License (宽松，可商业使用、可修改)</option>
          <option value="Apache 2.0">Apache 2.0 (宽松+专利授权，适合企业使用)</option>
          <option value="GPL v3">GPL v3 (Copyleft，衍生品须开源)</option>
          <option value="CC BY 4.0">CC BY 4.0 (知识共享，署名即可)</option>
          <option value="Proprietary">Proprietary (专有，仅限内部使用)</option>
          <option value="Custom">企业内部许可 (自定义)</option>
        </select>
        {form.license === "Custom" && (
          <div style={{ marginTop: 4 }}>
            <InputField value={form.customLicense} onChange={v => setField("customLicense", v)} placeholder="输入自定义许可证名称" />
          </div>
        )}
        <div style={{ fontSize: 11, color: T.text3, display: "flex", alignItems: "flex-start", gap: 6, marginTop: 2 }}>
          <span style={{ marginTop: 2 }}>{Icons.info(12, T.text3)}</span>
          <span>Community Skill 的许可证将在 Skill 市场中公示，影响其他组织的采用决策。</span>
        </div>
      </div>
    </div >
  );
}

function getLoadBehavior(path, category) {
  if (!path) return null;
  if (path.startsWith('references/')) return 'context';
  if (path.startsWith('assets/') || path.startsWith('templates/') || path.startsWith('resources/')) return 'path-only';
  if (path.startsWith('scripts/')) return 'executable';

  if (category === 'script') return 'executable';
  if (category === 'doc' || category === 'example') return 'context';
  if (category === 'template' || category === 'resource' || category === 'config') return 'path-only';

  return null;
}

function LoadBehaviorBadge({ behavior }) {
  if (!behavior) return null;
  if (behavior === "context") {
    return (
      <span title="上下文 (消耗 Token)" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: T.blue + "15", flexShrink: 0 }}>
        {Icons.zap(12, T.blue)}
      </span>
    );
  }
  if (behavior === "path-only") {
    return (
      <span title="路径引用 (静态资产)" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: T.bg3, border: `1px solid ${T.border1}`, flexShrink: 0 }}>
        {Icons.link(12, T.text3)}
      </span>
    );
  }
  if (behavior === "executable") {
    return (
      <span title="可执行脚本" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: T.orange + "15", flexShrink: 0 }}>
        {Icons.terminal(12, T.orange)}
      </span>
    );
  }
  return null;
}

// ─── Step 1: Tools Selection ─────────────────────────────────
function StepTools({ form, setField }) {
  const toggleTool = (id) => {
    if (form.selectedTools.includes(id)) {
      setField("selectedTools", form.selectedTools.filter(t => t !== id));
    } else {
      setField("selectedTools", [...form.selectedTools, id]);
    }
  };

  const toggleMcpServer = (serverId) => {
    const serverTools = TOOLS.filter(t => t.mcpServerId === serverId).map(t => t.id);
    const allSelected = serverTools.every(id => form.selectedTools.includes(id));

    if (allSelected) {
      // Deselect all
      setField("selectedTools", form.selectedTools.filter(id => !serverTools.includes(id)));
    } else {
      // Select all
      const newSelected = new Set([...form.selectedTools, ...serverTools]);
      setField("selectedTools", Array.from(newSelected));
    }
  };

  const builtinTools = TOOLS.filter(t => t.source === "builtin");

  const renderToolItem = (t, isMcpChild = false) => {
    const sel = form.selectedTools.includes(t.id);
    return (
      <div
        key={t.id}
        onClick={() => toggleTool(t.id)}
        style={{
          padding: isMcpChild ? "12px 16px" : "16px",
          borderRadius: T.radius.md,
          border: `1px solid ${sel ? T.blue : T.border2}`,
          background: sel ? T.blue + "08" : T.bg2,
          cursor: "pointer", transition: "all 0.15s",
          boxShadow: sel ? `0 0 0 1px ${T.blue}40` : "none",
          display: "flex", alignItems: "flex-start", gap: 12
        }}
      >
        <div style={{
          width: isMcpChild ? 24 : 32, height: isMcpChild ? 24 : 32, borderRadius: T.radius.sm,
          background: t.color + "15", display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          {t.iconFn(isMcpChild ? 12 : 16, t.color)}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
            <span style={{ fontSize: isMcpChild ? 13 : 14, fontWeight: 600, color: T.text1 }}>{t.name}</span>
            <div style={{
              width: 16, height: 16, borderRadius: "50%", border: `1px solid ${sel ? T.blue : T.border3}`,
              background: sel ? T.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.15s"
            }}>
              {sel && Icons.check(10, "#fff")}
            </div>
          </div>
          <div style={{ fontSize: 11, color: T.text3, lineHeight: 1.4 }}>
            {t.description}
          </div>
        </div>
      </div>
    );
  };

  const renderBuiltinList = () => (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: T.text2, margin: "10px 0 12px 0" }}>系统内置工具 (Built-in Tools)</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {builtinTools.map(t => renderToolItem(t))}
      </div>
    </div>
  );

  const renderMcpServersList = () => {
    return (
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.text2, margin: "10px 0 12px 0" }}>MCP 协议扩展工具 (MCP Tools)</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {MCP_SERVERS.map(server => {
            const serverTools = TOOLS.filter(t => t.mcpServerId === server.id);
            if (serverTools.length === 0) return null;

            const selectedCount = serverTools.filter(t => form.selectedTools.includes(t.id)).length;
            const allSelected = selectedCount > 0 && selectedCount === serverTools.length;
            const someSelected = selectedCount > 0 && !allSelected;

            return (
              <div key={server.id} style={{
                background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg, overflow: "hidden"
              }}>
                {/* Server Header */}
                <div
                  onClick={() => toggleMcpServer(server.id)}
                  style={{
                    padding: "16px", display: "flex", alignItems: "center", gap: 12,
                    borderBottom: `1px solid ${T.border2}`, cursor: "pointer",
                    background: allSelected ? T.blue + "08" : "transparent",
                    transition: "background 0.2s"
                  }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: T.radius.md, background: server.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {server.iconFn(18, server.color)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.text1 }}>{server.name}</div>
                    <div style={{ fontSize: 12, color: T.text3 }}>{server.description}</div>
                  </div>
                  <div style={{
                    width: 18, height: 18, borderRadius: 4, border: `1px solid ${allSelected || someSelected ? T.blue : T.border3}`,
                    background: allSelected ? T.blue : someSelected ? T.blue : "transparent", display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {allSelected && Icons.check(12, "#fff")}
                    {someSelected && <div style={{ width: 8, height: 2, background: "#fff", borderRadius: 1 }} />}
                  </div>
                </div>

                {/* Server Tools */}
                <div style={{ padding: "16px", background: T.bg1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {serverTools.map(t => renderToolItem(t, true))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontSize: 13, color: T.text2, margin: "10px 0 12px 0" }}>
        从工具市场中选择该 Skill 需要调用的能力。选中的工具将自动写入 SKILL.md 的 <code>allowed-tools</code> 声明中。
      </div>
      {renderBuiltinList()}
      {renderMcpServersList()}
    </div>
  );
}

// ─── Step 2: Skill Package (SKILL.md + Files) ───────────────
function StepPackage({ form, setField }) {
  const [preview, setPreview] = useState(false);
  const [activeFile, setActiveFile] = useState(0);
  const [hoveredFile, setHoveredFile] = useState(null);
  const [section, setSection] = useState("skillmd"); // "skillmd" | "files"
  const [addFileDialog, setAddFileDialog] = useState(false);
  const [selectedBehavior, setSelectedBehavior] = useState("context");
  const [showInsertPath, setShowInsertPath] = useState(false);
  const textareaRef = useRef(null);
  const bgRef = useRef(null);

  const hardcodedPaths = [];
  const pathRegex = /(?:^|\s|\(|['"])(\/(?:Users|app|workspace|usr|var|data|home)[a-zA-Z0-9_./-]+)/g;
  let matchPath;
  while ((matchPath = pathRegex.exec(form.skillMd)) !== null) {
    if (!hardcodedPaths.includes(matchPath[1])) {
      hardcodedPaths.push(matchPath[1]);
    }
  }

  const insertPathToEditor = (pathStr) => {
    if (!textareaRef.current) return;
    const start = textareaRef.current.selectionStart;
    const end = textareaRef.current.selectionEnd;
    const text = form.skillMd;
    const newText = text.substring(0, start) + pathStr + text.substring(end);
    setField("skillMd", newText);
    setTimeout(() => {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(start + pathStr.length, start + pathStr.length);
    }, 0);
  };

  const renderHighlightedText = (text) => {
    if (!text) return null;
    const parts = text.split(/(\{baseDir\})/g);
    return parts.map((part, i) => {
      if (part === "{baseDir}") {
        return <span key={i} style={{ color: T.orange, fontWeight: 700, borderRadius: 2, background: T.orange + "20" }}>{part}</span>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  const frontmatter = parseSkillFrontmatter(form.skillMd);
  const allowedTools = Array.isArray(frontmatter.data?.["allowed-tools"])
    ? frontmatter.data["allowed-tools"]
    : [];
  const resolutions = allowedTools.map((spec) => resolveAllowedToolSpec(spec, TOOLS));
  const invalidSpecs = resolutions.filter((r) => r.status === "invalid");
  const partialSpecs = resolutions.filter((r) => r.status === "partial");
  const highRiskSpecs = resolutions.filter((r) =>
    (r.matchedToolIds || []).some((id) => getToolById(id)?.approvalRequired)
  );

  const confirmAddFile = () => {
    let newFileName = "untitled";
    let category = "doc";
    if (selectedBehavior === "context") { newFileName = "references/untitled.md"; category = "doc"; }
    else if (selectedBehavior === "path-only") { newFileName = "assets/untitled.txt"; category = "resource"; }
    else if (selectedBehavior === "executable") { newFileName = "scripts/untitled.py"; category = "script"; }

    setField("files", [...form.files, { name: newFileName, content: "", category: category }]);
    setActiveFile(form.files.length);
    setSection("files");
    setAddFileDialog(false);
  };

  const handleModelChange = (newModel) => {
    let text = form.skillMd;
    if (frontmatter.exists) {
      const lines = text.split("\n");
      const endIdx = lines.slice(1).findIndex(l => l.trim() === "---") + 1;
      if (endIdx > 0) {
        const fm = lines.slice(1, endIdx);
        let modelIdx = fm.findIndex(l => l.trim().startsWith("model:"));
        if (!newModel) {
          if (modelIdx !== -1) fm.splice(modelIdx, 1);
        } else {
          if (modelIdx !== -1) fm[modelIdx] = `model: ${newModel}`;
          else fm.push(`model: ${newModel}`);
        }
        lines.splice(1, endIdx - 1, ...fm);
        setField("skillMd", lines.join("\n"));
        return;
      }
    }
    if (newModel) {
      setField("skillMd", `---\nname: untitled\nmodel: ${newModel}\n---\n\n${text}`);
    }
  };

  const removeFile = (index) => {
    const updated = form.files.filter((_, i) => i !== index);
    setField("files", updated);
    if (activeFile >= updated.length) setActiveFile(Math.max(0, updated.length - 1));
  };
  const updateFile = (index, key, value) => {
    const updated = form.files.map((f, i) => i === index ? { ...f, [key]: value } : f);
    setField("files", updated);
  };

  const renderPreview = (md) => {
    if (!md) return <div style={{ color: T.text3, fontSize: 13, padding: 20, textAlign: "center" }}>暂无内容</div>;
    return (
      <div style={{ fontSize: 13, color: T.text1, lineHeight: 1.9, padding: "10px 0" }}>
        {md.split("\n").map((line, i) => {
          const trimmed = line.trim();
          if (!trimmed) return <div key={i} style={{ height: 10 }} />;
          if (trimmed.startsWith("## ")) return (
            <div key={i} style={{ fontSize: 15, fontWeight: 700, color: T.text0, marginTop: 16, marginBottom: 6, paddingBottom: 4, borderBottom: `1px solid ${T.border1}` }}>
              {trimmed.slice(3)}
            </div>
          );
          if (trimmed.startsWith("# ")) return (
            <div key={i} style={{ fontSize: 18, fontWeight: 700, color: T.text0, marginBottom: 8, paddingBottom: 6, borderBottom: `2px solid ${T.border2}` }}>
              {trimmed.slice(2)}
            </div>
          );
          if (trimmed.startsWith("- ")) return (
            <div key={i} style={{ display: "flex", gap: 8, padding: "2px 0", paddingLeft: 8 }}>
              <span style={{ color: T.blue }}>•</span>
              <span>{trimmed.slice(2)}</span>
            </div>
          );
          return <div key={i} style={{ padding: "2px 0" }}>{line}</div>;
        })}
      </div>
    );
  };

  // File counts by category
  const catCounts = {};
  form.files.forEach(f => { catCounts[f.category] = (catCounts[f.category] || 0) + 1; });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {/* Summary bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{ fontSize: 12, color: T.text3 }}>Skill 包内容：</span>
        <span style={{ fontSize: 12, color: T.blue, fontFamily: T.font.mono }}>1 SKILL.md</span>
        {FILE_CATEGORIES.map(cat => {
          const count = catCounts[cat.id] || 0;
          if (count === 0) return null;
          return (
            <span key={cat.id} style={{ fontSize: 12, color: cat.color, fontFamily: T.font.mono }}>
              {count} {cat.label}
            </span>
          );
        })}
        <span style={{ fontSize: 12, color: T.text3, fontFamily: T.font.mono }}>
          · 共 {form.files.length + 1} 文件
        </span>
      </div>

      {/* Section toggle */}
      <div style={{ display: "flex", gap: 4, padding: 3, background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`, alignSelf: "flex-start" }}>
        <button
          onClick={() => setSection("skillmd")}
          style={{
            padding: "6px 16px", borderRadius: T.radius.sm, border: "none", cursor: "pointer",
            background: section === "skillmd" ? T.bg4 : "transparent",
            color: section === "skillmd" ? T.text0 : T.text3,
            fontSize: 12, fontWeight: section === "skillmd" ? 600 : 400, fontFamily: T.font.sans,
          }}
        >
          {Icons.file(12, section === "skillmd" ? T.blue : T.text3)} SKILL.md
        </button>
        <button
          onClick={() => setSection("files")}
          style={{
            padding: "6px 16px", borderRadius: T.radius.sm, border: "none", cursor: "pointer",
            background: section === "files" ? T.bg4 : "transparent",
            color: section === "files" ? T.text0 : T.text3,
            fontSize: 12, fontWeight: section === "files" ? 600 : 400, fontFamily: T.font.sans,
          }}
        >
          {Icons.folder(12, section === "files" ? T.blue : T.text3)} 文件 ({form.files.length})
        </button>
      </div>

      {/* SKILL.md Section */}
      {section === "skillmd" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 4 }}>SKILL.md</div>
              <div style={{ fontSize: 11, color: T.text3 }}>通过 frontmatter 声明 `allowed-tools`，正文使用 Markdown</div>
            </div>
            <div style={{ display: "flex", gap: 4, padding: 3, background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
              <div style={{ position: "relative" }}>
                <button
                  onClick={() => setShowInsertPath(!showInsertPath)}
                  style={{
                    padding: "5px 14px", borderRadius: T.radius.sm, border: "none", cursor: "pointer",
                    background: showInsertPath ? T.bg4 : "transparent",
                    color: showInsertPath ? T.text0 : T.text3,
                    fontSize: 12, fontWeight: showInsertPath ? 600 : 400, fontFamily: T.font.sans,
                    display: "flex", alignItems: "center", gap: 4
                  }}
                >
                  {Icons.link(12, showInsertPath ? T.text0 : T.text3)} 插入路径
                </button>
                {showInsertPath && (
                  <div style={{
                    position: "absolute", top: "100%", right: 0, marginTop: 4, zIndex: 10,
                    background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)", width: 220, overflow: "hidden"
                  }}>
                    <div style={{ padding: "8px 12px", fontSize: 11, fontWeight: 600, color: T.text3, borderBottom: `1px solid ${T.border1}`, background: T.bg2 }}>选择文件</div>
                    <div style={{ maxHeight: 200, overflow: "auto" }}>
                      <div
                        onClick={() => {
                          insertPathToEditor("{baseDir}/SKILL.md");
                          setShowInsertPath(false);
                        }}
                        style={{ padding: "8px 12px", fontSize: 12, color: T.text1, cursor: "pointer", borderBottom: `1px solid ${T.border2}`, display: "flex", gap: 8 }}
                        onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                        onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                      >
                        {Icons.file(12, T.blue)} SKILL.md
                      </div>
                      {form.files.map((f, i) => (
                        <div
                          key={i}
                          onClick={() => {
                            insertPathToEditor(`{baseDir}/${f.name}`);
                            setShowInsertPath(false);
                          }}
                          style={{ padding: "8px 12px", fontSize: 12, color: T.text1, cursor: "pointer", borderBottom: `1px solid ${T.border2}`, display: "flex", gap: 8 }}
                          onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                        >
                          {Icons.file(12, T.text3)} {f.name || "untitled"}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div style={{ width: 1, background: T.border2, margin: "4px 2px" }} />
              <button
                onClick={() => setPreview(false)}
                style={{
                  padding: "5px 14px", borderRadius: T.radius.sm, border: "none", cursor: "pointer",
                  background: !preview ? T.bg4 : "transparent",
                  color: !preview ? T.text0 : T.text3,
                  fontSize: 12, fontWeight: !preview ? 600 : 400, fontFamily: T.font.sans,
                }}
              >
                {Icons.code(12, !preview ? T.text0 : T.text3)} 编辑
              </button>
              <button
                onClick={() => setPreview(true)}
                style={{
                  padding: "5px 14px", borderRadius: T.radius.sm, border: "none", cursor: "pointer",
                  background: preview ? T.bg4 : "transparent",
                  color: preview ? T.text0 : T.text3,
                  fontSize: 12, fontWeight: preview ? 600 : 400, fontFamily: T.font.sans,
                }}
              >
                {Icons.eye(12, preview ? T.text0 : T.text3)} 预览
              </button>
            </div>
          </div>

          <div style={{
            padding: "10px 14px", background: T.blueGlow, borderRadius: T.radius.md,
            border: `1px solid ${T.blue}25`, display: "flex", flexDirection: "column", gap: 6,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: T.text2 }}>
              {Icons.info(13, T.blue)}
              `allowed-tools` 必须声明在 SKILL.md 头部 frontmatter 中
            </div>
            <div style={{ fontSize: 11, color: frontmatter.exists ? (allowedTools.length > 0 ? T.green : T.yellow) : T.red }}>
              {!frontmatter.exists
                ? "未检测到 frontmatter（--- 区块）"
                : allowedTools.length > 0
                  ? `已解析 ${allowedTools.length} 条 allowed-tools: ${allowedTools.join(", ")}`
                  : "frontmatter 存在，但未检测到 allowed-tools"}
            </div>
            {frontmatter.exists && allowedTools.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 11 }}>
                <div style={{ color: invalidSpecs.length > 0 ? T.red : T.text3 }}>
                  invalid spec: {invalidSpecs.length}
                </div>
                <div style={{ color: partialSpecs.length > 0 ? T.yellow : T.text3 }}>
                  partial spec: {partialSpecs.length}
                </div>
                <div style={{ color: highRiskSpecs.length > 0 ? T.yellow : T.text3 }}>
                  高风险声明: {highRiskSpecs.length}
                </div>
              </div>
            )}
          </div>

          {allowedTools.length > 0 && (
            <div style={{
              padding: "10px 12px", borderRadius: T.radius.md,
              border: `1px solid ${T.border1}`, background: T.bg3,
              display: "flex", flexDirection: "column", gap: 6,
            }}>
              <div style={{ fontSize: 11, color: T.text3 }}>实时解析结果</div>
              {resolutions.map((r, idx) => {
                const statusColor = r.status === "ok" ? T.green : r.status === "partial" ? T.yellow : T.red;
                const hasHighRisk = (r.matchedToolIds || []).some((id) => getToolById(id)?.approvalRequired);
                return (
                  <div key={`${r.spec}-${idx}`} style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{
                      fontSize: 11, fontFamily: T.font.mono, color: T.text1,
                      padding: "2px 8px", borderRadius: T.radius.sm, background: T.bg2, border: `1px solid ${T.border1}`,
                    }}>
                      {r.spec}
                    </span>
                    <span style={{
                      fontSize: 10, fontWeight: 600, color: statusColor,
                      padding: "1px 7px", borderRadius: T.radius.sm, border: `1px solid ${statusColor}35`, background: statusColor + "12",
                    }}>
                      {r.status.toUpperCase()}
                    </span>
                    {(r.matchedToolIds || []).length > 0 && (
                      <span style={{ fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>
                        {r.matchedToolIds.join(", ")}
                      </span>
                    )}
                    {hasHighRisk && (
                      <span style={{
                        fontSize: 10, fontWeight: 600, color: T.yellow,
                        padding: "1px 7px", borderRadius: T.radius.sm, border: `1px solid ${T.yellowDim}`, background: T.yellowGlow,
                      }}>
                        HIGH RISK
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Frontmatter Config */}
          {!preview && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, padding: "12px 14px", borderRadius: T.radius.md, border: `1px solid ${T.border1}`, background: T.bg2, marginBottom: 4 }}>
              <div style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: T.text2, whiteSpace: "nowrap" }}>
                    执行模型 (可选)
                  </label>
                  <span style={{ fontSize: 11, color: T.text3 }}>覆盖 Agent 默认配置</span>
                </div>
                <select
                  value={frontmatter.data?.model || ""}
                  onChange={(e) => handleModelChange(e.target.value)}
                  style={{
                    flex: 1, padding: "8px 10px",
                    borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                    background: T.bg1, color: frontmatter.data?.model ? T.blue : T.text1,
                    fontSize: 13, fontFamily: T.font.sans, outline: "none", cursor: "pointer",
                  }}
                >
                  <option value="">继承 Agent 默认模型</option>
                  <optgroup label="高能力">
                    <option value="claude-opus-4-5">claude-opus-4-5 (适合复杂推理、长文档分析)</option>
                    <option value="claude-opus-4-0">claude-opus-4-0</option>
                  </optgroup>
                  <optgroup label="均衡">
                    <option value="claude-sonnet-4-5">claude-sonnet-4-5 (适合大多数业务任务)</option>
                  </optgroup>
                  <optgroup label="快速">
                    <option value="claude-haiku-4-5">claude-haiku-4-5 (适合简单提取、格式转换)</option>
                  </optgroup>
                </select>
              </div>
            </div>
          )}

          {preview ? (
            <div style={{
              background: T.bg1, border: `1px solid ${T.border2}`, borderRadius: T.radius.md,
              padding: "12px 18px", minHeight: 250, maxHeight: 400, overflow: "auto",
            }}>
              {renderPreview(form.skillMd)}
            </div>
          ) : (
            <div style={{ position: "relative", background: T.bg1, borderRadius: T.radius.md, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
              {/* Highlight Background */}
              <div
                ref={bgRef}
                aria-hidden="true"
                style={{
                  position: "absolute", top: 1, left: 1, right: 1, bottom: 0,
                  padding: "12px 14px",
                  fontFamily: T.font.mono, fontSize: 13, lineHeight: 1.7,
                  color: "transparent",
                  pointerEvents: "none",
                  whiteSpace: "pre-wrap", wordWrap: "break-word",
                  overflow: "hidden",
                  zIndex: 0,
                }}
              >
                {renderHighlightedText(form.skillMd)}
                {form.skillMd.endsWith('\n') ? <br /> : null}
              </div>
              <textarea
                ref={textareaRef}
                value={form.skillMd}
                onChange={e => setField("skillMd", e.target.value)}
                onScroll={e => { if (bgRef.current) bgRef.current.scrollTop = e.target.scrollTop; }}
                placeholder={`---\nname: my-skill\ndescription: Skill 简述\nallowed-tools: Read, Bash(python {baseDir}/scripts/main.py)\n---\n\n# Skill 名称\n\n## 概述\n描述这个 Skill 的功能...\n\n## 使用场景\n- 场景 1\n- 场景 2\n\n## 输入参数\n| 参数 | 类型 | 必填 | 说明 |\n|------|------|------|------|\n| query | string | 是 | 查询内容 |\n\n## 输出格式\n描述输出结构...`}
                style={{
                  width: "100%", minHeight: 250, padding: "12px 14px",
                  borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                  borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottom: "none",
                  background: "transparent", color: T.text0, fontSize: 13,
                  fontFamily: T.font.mono, lineHeight: 1.7,
                  caretColor: T.text0,
                  outline: "none", resize: "vertical",
                  transition: "border-color 0.15s",
                  position: "relative", zIndex: 1,
                }}
                onFocus={e => e.target.style.borderColor = T.blue}
                onBlur={e => e.target.style.borderColor = T.border2}
              />

              {/* Hardcoded Path Validator Toolbar */}
              {hardcodedPaths.length > 0 && (
                <div style={{
                  padding: "10px 14px", background: T.yellow + "10", border: `1px solid ${T.yellow}40`,
                  borderBottom: "none", borderLeft: `1px solid ${T.border2}`, borderRight: `1px solid ${T.border2}`,
                  display: "flex", flexDirection: "column", gap: 8,
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <div style={{ marginTop: 2 }}>{Icons.alertTriangle(16, T.yellow)}</div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: T.yellow }}>⚠ 检测到硬编码路径</div>
                      <div style={{ fontSize: 11, color: T.text2, marginTop: 4, lineHeight: 1.5 }}>
                        代码中的 <span style={{ fontFamily: T.font.mono, color: T.text1 }}>{hardcodedPaths.length > 1 ? `${hardcodedPaths[0]} 等` : hardcodedPaths[0]}</span> 在不同 Agent 容器中会失效。
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                      onClick={() => {
                        let updated = form.skillMd;
                        hardcodedPaths.forEach(p => {
                          const match = p.match(/(?:references|assets|scripts|templates|resources|SKILL\.md).*/);
                          if (match) {
                            updated = updated.replace(p, `{baseDir}/${match[0]}`);
                          } else {
                            const parts = p.split('/');
                            const file = parts[parts.length - 1];
                            updated = updated.replace(p, `{baseDir}/${file}`);
                          }
                        });
                        setField("skillMd", updated);
                      }}
                      style={{
                        padding: "4px 10px", borderRadius: T.radius.sm, border: `1px solid ${T.border2}`,
                        background: T.bg1, color: T.text1, fontSize: 11, cursor: "pointer",
                        display: "flex", alignItems: "center", gap: 4
                      }}
                    >
                      {Icons.zap(12, T.yellow)} 自动修复为 {'{'}baseDir{'}'}
                    </button>
                  </div>
                </div>
              )}
              {/* Runtime Budget Progress Bar */}
              <div style={{
                background: T.bg2, border: `1px solid ${T.border2}`,
                borderBottomLeftRadius: T.radius.md, borderBottomRightRadius: T.radius.md,
                padding: "8px 14px", display: "flex", flexDirection: "column", gap: 6,
              }}>
                {(() => {
                  const words = form.skillMd.trim() ? form.skillMd.trim().split(/\s+/).length : 0;
                  // Roughly estimate 1 character = 0.5 words for CJK, or just use length/3 roughly for mixed content
                  // Since we cannot perfectly count words, we use a simple heuristic: (English words) + (CJK chars) or just length. Let's use length/3 roughly for typical markdown.
                  const wordCountEst = Math.floor(form.skillMd.length / 3);
                  const referencesSize = form.files.filter(f => getLoadBehavior(f.name, f.category) === 'context').reduce((acc, f) => acc + f.content.length, 0);
                  const refWordCountEst = Math.floor(referencesSize / 3);
                  const totalWords = wordCountEst + refWordCountEst;
                  const ratio = Math.min(totalWords / 5000, 1);
                  const color = totalWords > 5000 ? T.red : (totalWords > 4000 ? T.yellow : T.green);

                  return (
                    <>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, color: T.text2 }}>
                          {Icons.info(12, color)}
                          <span>Runtime 运行预算预估 (包含 SKILL.md 与 references)</span>
                        </div>
                        <span style={{ fontFamily: T.font.mono, color: color, fontWeight: 600 }}>
                          {totalWords.toLocaleString()} <span style={{ color: T.text3, fontWeight: 400 }}>/ 5,000 词最佳实践</span>
                        </span>
                      </div>
                      <div style={{ width: "100%", height: 6, background: T.bg4, borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${ratio * 100}%`, height: "100%", background: color, transition: "width 0.3s ease, background 0.3s ease" }} />
                      </div>
                      {totalWords > 5000 && (
                        <div style={{ color: T.red, fontSize: 11, marginTop: 2 }}>
                          ⚠ 执行上下文过长，将严重稀释模型注意力，拉低指令跟随能力。建议将静态参考资料彻底剥离至 assets/ 目录按需抽取，而非直接注入。
                        </div>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Files Section */}
      {section === "files" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 4 }}>Skill 包文件</div>
              <div style={{ fontSize: 11, color: T.text3 }}>管理脚本、模板、示例和资源文件</div>
            </div>
            <Btn small onClick={() => setAddFileDialog(true)}>
              {Icons.plus(12)} 新建文件
            </Btn>
          </div>

          <div style={{ padding: "8px 12px", background: T.bg2, borderRadius: T.radius.md, border: `1px dashed ${T.border1}`, fontSize: 11, color: T.text2, lineHeight: 1.5 }}>
            💡 <span style={{ color: T.text1, fontWeight: 600 }}>提示：</span>当 Skill 安装后，可通过 <span style={{ color: T.orange, fontFamily: T.font.mono, background: T.orange + "15", padding: "1px 4px", borderRadius: 3, fontWeight: 600 }}>{'{'}baseDir{'}'}</span> 引用包内路径。<br />
            例如：<span style={{ fontFamily: T.font.mono, color: T.text3 }}>{'{'}baseDir{'}'}/SKILL.md</span>、<span style={{ fontFamily: T.font.mono, color: T.text3 }}>{'{'}baseDir{'}'}/references/</span>
          </div>

          {form.files.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 12 }}>
              {/* File list */}
              <div style={{
                background: T.bg3, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
                padding: 8, alignSelf: "start",
              }}>
                <div style={{
                  fontSize: 10, fontWeight: 600, color: T.text3, textTransform: "uppercase",
                  letterSpacing: "0.05em", padding: "4px 8px", marginBottom: 4,
                }}>
                  文件列表
                </div>
                {form.files.map((f, i) => {
                  const cat = FILE_CATEGORIES.find(c => c.id === f.category) || FILE_CATEGORIES[0];
                  return (
                    <div key={i}
                      onClick={() => setActiveFile(i)}
                      onMouseEnter={() => setHoveredFile(i)}
                      onMouseLeave={() => setHoveredFile(null)}
                      style={{
                        display: "flex", alignItems: "center", gap: 6,
                        padding: "6px 8px", borderRadius: T.radius.sm, cursor: "pointer",
                        background: activeFile === i ? T.blue + "18" : "transparent",
                        color: activeFile === i ? T.blue : T.text2,
                        fontSize: 12, fontFamily: T.font.mono,
                        transition: "all 0.1s",
                      }}
                    >
                      {cat.icon(12, activeFile === i ? cat.color : T.text3)}
                      <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {f.name || "untitled"}
                      </span>
                      {hoveredFile === i && <LoadBehaviorBadge behavior={getLoadBehavior(f.name, f.category)} />}
                    </div>
                  );
                })}
              </div>

              {/* File editor */}
              <div>
                {form.files[activeFile] && (
                  <>
                    <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
                      <input
                        value={form.files[activeFile].name}
                        onChange={e => updateFile(activeFile, "name", e.target.value)}
                        placeholder="文件名，例如 main.py"
                        style={{
                          flex: 1, padding: "8px 12px",
                          borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                          background: T.bg1, color: T.text0, fontSize: 13,
                          fontFamily: T.font.mono, outline: "none",
                        }}
                      />
                      <select
                        value={form.files[activeFile].category}
                        onChange={e => updateFile(activeFile, "category", e.target.value)}
                        style={{
                          width: 100, padding: "8px 10px",
                          borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                          background: T.bg1, color: T.text1, fontSize: 12,
                          fontFamily: T.font.sans, outline: "none",
                        }}
                      >
                        {FILE_CATEGORIES.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.label}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => removeFile(activeFile)}
                        style={{
                          padding: "8px 12px", borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                          background: T.bg3, color: T.red, fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 4
                        }}
                      >
                        {Icons.trash(14, T.red)} 删除
                      </button>
                    </div>
                    <textarea
                      value={form.files[activeFile].content}
                      onChange={e => updateFile(activeFile, "content", e.target.value)}
                      placeholder="# 在此编写文件内容..."
                      style={{
                        width: "100%", minHeight: 250, padding: "12px 14px",
                        borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                        background: T.bg1, color: T.text0, fontSize: 12,
                        fontFamily: T.font.mono, lineHeight: 1.7,
                        outline: "none", resize: "vertical",
                      }}
                    />
                  </>
                )}
              </div>
            </div>
          )}

          {form.files.length === 0 && (
            <div style={{
              padding: "50px 0", textAlign: "center", color: T.text3,
              background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
            }}>
              {Icons.folder(24, T.text3)}
              <p style={{ marginTop: 10, fontSize: 13 }}>点击「新建文件」添加脚本、模板、示例或资源文件</p>
            </div>
          )}

          {addFileDialog && (
            <div style={{
              position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
              background: "rgba(0,0,0,0.5)", zIndex: 1000,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <div style={{
                background: T.bg1, width: 480, borderRadius: T.radius.lg, border: `1px solid ${T.border1}`,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)", overflow: "hidden"
              }}>
                <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border1}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 16, fontWeight: 600, color: T.text0 }}>添加文件到 Skill 包</div>
                  <span style={{ cursor: "pointer" }} onClick={() => setAddFileDialog(false)}>{Icons.x(16, T.text3)}</span>
                </div>

                <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ fontSize: 13, color: T.text1, marginBottom: 8 }}>请选择文件类型：</div>

                  {[
                    { id: "context", title: "引用文档 (references/)", desc: "Claude 执行时会自动加载此文件内容。适合：领域规则、API文档、数据字典。⚠ 会消耗 Token。", icon: Icons.zap, color: T.blue },
                    { id: "path-only", title: "静态资产 (assets/)", desc: "仅提供文件路径，Claude 按需读取。适合：模板文件、配置示例、输出样式。✓ 不消耗额外 Token。", icon: Icons.layers, color: T.text2 },
                    { id: "executable", title: "执行脚本 (scripts/)", desc: "Claude 将通过 Python/Bash 运行此文件。适合：数据处理、API 调用、自动化脚本。", icon: Icons.terminal, color: T.orange }
                  ].map(behavior => {
                    const sel = selectedBehavior === behavior.id;
                    return (
                      <div key={behavior.id}
                        onClick={() => setSelectedBehavior(behavior.id)}
                        style={{
                          padding: 16, borderRadius: T.radius.md, cursor: "pointer",
                          border: `1px solid ${sel ? behavior.color : T.border2}`,
                          background: sel ? behavior.color + "12" : T.bg2,
                          display: "flex", gap: 12, alignItems: "flex-start",
                        }}
                      >
                        <div style={{ marginTop: 2, color: behavior.color }}>
                          {behavior.icon(18, behavior.color)}
                        </div>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: sel ? behavior.color : T.text0, marginBottom: 4 }}>
                            {behavior.title}
                          </div>
                          <div style={{ fontSize: 12, color: T.text3, lineHeight: 1.5 }}>
                            {behavior.desc}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div style={{ padding: "16px 20px", borderTop: `1px solid ${T.border1}`, display: "flex", justifyContent: "flex-end", gap: 10, background: T.bg2 }}>
                  <Btn onClick={() => setAddFileDialog(false)}>取消</Btn>
                  <Btn primary onClick={confirmAddFile}>确认添加</Btn>
                </div>
              </div>
            </div>
          )}
        </div>
      )
      }
    </div >
  );
}

// ─── Step 2: Dependencies ────────────────────────────────────
function StepDependencies({ form, setField }) {
  const addPackage = () => {
    setField("pythonPackages", [...form.pythonPackages, { name: "", version: "" }]);
  };
  const updatePackage = (index, key, value) => {
    const updated = form.pythonPackages.map((p, i) => i === index ? { ...p, [key]: value } : p);
    setField("pythonPackages", updated);
  };
  const removePackage = (index) => {
    setField("pythonPackages", form.pythonPackages.filter((_, i) => i !== index));
  };

  const addEnvReq = () => {
    setField("envVarRequirements", [...form.envVarRequirements, { name: "", type: "string", required: true, description: "" }]);
  };
  const updateEnvReq = (index, key, value) => {
    const updated = form.envVarRequirements.map((v, i) => i === index ? { ...v, [key]: value } : v);
    setField("envVarRequirements", updated);
  };
  const removeEnvReq = (index) => {
    setField("envVarRequirements", form.envVarRequirements.filter((_, i) => i !== index));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Runtime requirement */}
      <InputField
        label="运行时要求"
        value={form.runtimeRequirement}
        onChange={v => setField("runtimeRequirement", v)}
        placeholder="例如：Python >= 3.11"
        mono
      />

      {/* Info box: Skill declares, Agent provides */}
      <div style={{
        padding: "10px 14px", background: T.blueGlow, borderRadius: T.radius.md,
        border: `1px solid ${T.blue}25`, display: "flex", alignItems: "flex-start", gap: 8,
      }}>
        {Icons.info(14, T.blue)}
        <span style={{ fontSize: 11, color: T.text2, lineHeight: 1.5 }}>
          Skill 仅声明运行时需求和依赖包。容器环境（基础镜像、网络策略、资源限制）由 Agent 的 Environment 统一提供。
        </span>
      </div>

      {/* Python packages */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
            Python 依赖包 <span style={{ color: T.blue, fontFamily: T.font.mono }}>({form.pythonPackages.length})</span>
          </label>
          <Btn small onClick={addPackage}>
            {Icons.plus(12)} 添加
          </Btn>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {form.pythonPackages.map((pkg, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 12px", background: T.bg3, borderRadius: T.radius.md,
              border: `1px solid ${T.border1}`,
            }}>
              {Icons.box(13, T.blue)}
              <input
                value={pkg.name}
                onChange={e => updatePackage(i, "name", e.target.value)}
                placeholder="包名，如 pandas"
                style={{
                  flex: 1, background: "none", border: "none", outline: "none",
                  color: T.text0, fontSize: 13, fontFamily: T.font.mono,
                }}
              />
              <input
                value={pkg.version}
                onChange={e => updatePackage(i, "version", e.target.value)}
                placeholder="版本，如 >=2.0.0"
                style={{
                  width: 120, background: T.bg4, border: "none", outline: "none",
                  color: T.text2, fontSize: 11, fontFamily: T.font.mono,
                  padding: "3px 8px", borderRadius: T.radius.sm,
                }}
              />
              <span style={{ cursor: "pointer", display: "inline-flex" }} onClick={() => removePackage(i)}>
                {Icons.x(14, T.text3)}
              </span>
            </div>
          ))}
          {form.pythonPackages.length === 0 && (
            <div style={{
              padding: "20px 0", textAlign: "center", color: T.text3, fontSize: 12,
            }}>
              点击「添加」按钮来声明 Python 依赖包
            </div>
          )}
        </div>
      </div>

      {/* System dependencies */}
      <InputField
        label="系统级依赖（逗号分隔）"
        value={form.systemDeps}
        onChange={v => setField("systemDeps", v)}
        placeholder="例如：libpq-dev, build-essential, chromium"
        mono
      />

      {/* Environment variable requirements */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
            环境变量要求 <span style={{ color: T.yellow, fontFamily: T.font.mono }}>({form.envVarRequirements.length})</span>
          </label>
          <Btn small onClick={addEnvReq}>
            {Icons.plus(12)} 添加
          </Btn>
        </div>
        <div style={{ fontSize: 10, color: T.text3, marginBottom: 4 }}>
          声明 Skill 所需的环境变量（具体值由 Agent 环境提供）
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {form.envVarRequirements.map((v, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "8px 12px", background: T.bg3, borderRadius: T.radius.md,
              border: `1px solid ${T.border1}`,
            }}>
              <input
                value={v.name}
                onChange={e => updateEnvReq(i, "name", e.target.value)}
                placeholder="变量名"
                style={{
                  width: 130, background: "none", border: "none", outline: "none",
                  color: T.yellow, fontSize: 12, fontFamily: T.font.mono, fontWeight: 600,
                }}
              />
              <select
                value={v.type}
                onChange={e => updateEnvReq(i, "type", e.target.value)}
                style={{
                  width: 80, background: T.bg4, border: "none", outline: "none",
                  color: T.text2, fontSize: 11, fontFamily: T.font.mono,
                  padding: "3px 6px", borderRadius: T.radius.sm,
                }}
              >
                <option value="string">string</option>
                <option value="secret">secret</option>
                <option value="url">url</option>
                <option value="number">number</option>
              </select>
              <label style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer", fontSize: 11, color: T.text3 }}>
                <input
                  type="checkbox"
                  checked={v.required}
                  onChange={e => updateEnvReq(i, "required", e.target.checked)}
                  style={{ width: 14, height: 14 }}
                />
                必填
              </label>
              <input
                value={v.description}
                onChange={e => updateEnvReq(i, "description", e.target.value)}
                placeholder="说明"
                style={{
                  flex: 1, background: "none", border: "none", outline: "none",
                  color: T.text1, fontSize: 12, fontFamily: T.font.mono,
                }}
              />
              <span style={{ cursor: "pointer", display: "inline-flex" }} onClick={() => removeEnvReq(i)}>
                {Icons.x(14, T.text3)}
              </span>
            </div>
          ))}
          {form.envVarRequirements.length === 0 && (
            <div style={{ padding: "20px 0", textAlign: "center", color: T.text3, fontSize: 12 }}>
              点击「添加」按钮来声明环境变量要求
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
// MAIN: CreateSkillPage
// ═════════════════════════════════════════════════════════════
export default function CreateSkillPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    // Step 0 - Basic
    name: "",
    version: "1.0.0",
    description: "",
    category: "data",
    risk: "low",
    author: "",
    license: "MIT",
    customLicense: "",
    // Step 1 - Tools
    selectedTools: [],
    // Step 2 - Package
    skillMd: `---
name: my-skill
description: Skill 简述
allowed-tools: Read, Write
---

# Skill 名称

## 概述
描述这个 Skill 的功能...
`,
    files: [
      { name: "main.py", content: "", category: "script" },
      { name: "config.yaml", content: "", category: "resource" },
    ],
    // Step 2 - Dependencies
    runtimeRequirement: "Python >= 3.11",
    pythonPackages: [],
    systemDeps: "",
    envVarRequirements: [],
  });

  const setField = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  const isLastStep = step === STEPS.length - 1;

  const handleNext = () => {
    if (step === 0) {
      let text = form.skillMd;
      const frontmatter = parseSkillFrontmatter(text);
      if (frontmatter.exists) {
        const lines = text.split("\n");
        const endIdx = lines.slice(1).findIndex(l => l.trim() === "---") + 1;
        if (endIdx > 0) {
          const fm = lines.slice(1, endIdx);

          let nameIdx = fm.findIndex(l => l.trim().startsWith("name:"));
          if (nameIdx !== -1) fm[nameIdx] = `name: ${form.name || "untitled"}`;
          else fm.push(`name: ${form.name || "untitled"}`);

          let descIdx = fm.findIndex(l => l.trim().startsWith("description:"));
          const safeDesc = (form.description || "").replace(/\n/g, "  ");
          if (descIdx !== -1) fm[descIdx] = `description: ${safeDesc}`;
          else fm.push(`description: ${safeDesc}`);

          lines.splice(1, endIdx - 1, ...fm);
          setField("skillMd", lines.join("\n"));
        }
      }
    }

    if (step === 1) {
      let text = form.skillMd;
      const frontmatter = parseSkillFrontmatter(text);
      if (frontmatter.exists) {
        const lines = text.split("\\n");
        const endIdx = lines.slice(1).findIndex(l => l.trim() === "---") + 1;
        if (endIdx > 0) {
          const fm = lines.slice(1, endIdx);

          let toolsIdx = fm.findIndex(l => l.trim().startsWith("allowed-tools:"));

          let toolsString = "";
          if (form.selectedTools.length > 0) {
            // Map selected tool IDs to their first claudeToolAlias if available, otherwise use ID
            const aliases = form.selectedTools.map(id => {
              const tool = getToolById(id);
              if (tool && tool.claudeToolAliases && tool.claudeToolAliases.length > 0) {
                // If the first alias ends with \`__*\`, we might want to just output the prefix or we can output the first specific alias.
                // Let's find the first specific alias (doesn't end with *) to be safe, or just use the first one.
                const specificAlias = tool.claudeToolAliases.find(a => !a.endsWith("*")) || tool.claudeToolAliases[0];
                return specificAlias;
              }
              return id;
            });
            toolsString = aliases.join(", ");
          }

          if (toolsIdx !== -1) {
            if (toolsString) fm[toolsIdx] = `allowed-tools: ${toolsString}`;
            else fm.splice(toolsIdx, 1);
          }
          else if (toolsString) fm.push(`allowed-tools: ${toolsString}`);

          lines.splice(1, endIdx - 1, ...fm);
          setField("skillMd", lines.join("\n"));
        }
      }
    }

    if (isLastStep) {
      navigate("/skills");
    } else {
      setStep(s => s + 1);
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const handleCancel = () => navigate("/skills");

  const stepIcons = [Icons.info, Icons.tool, Icons.folder, Icons.box];
  const stepDescs = [
    "- 定义 Skill 基本信息和分类",
    "- 从平台上已配置的工具池中勾选 Skill 需要的能力",
    "- 编写 SKILL.md 与管理包文件",
    "- 声明运行时依赖（容器环境由 Agent 提供）",
  ];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
        <div
          onClick={handleCancel}
          style={{
            width: 36, height: 36, borderRadius: T.radius.md,
            background: T.bg3, border: `1px solid ${T.border2} `,
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", transition: "all 0.15s",
          }}
        >
          {Icons.arrowLeft(18, T.text2)}
        </div>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em", margin: 0 }}>创建新 Skill</h1>
          <p style={{ fontSize: 12, color: T.text3, marginTop: 2 }}>定义 Skill 的信息、文档、依赖声明和权限</p>
        </div>
      </div>

      {/* Stepper */}
      <Stepper current={step} />

      {/* Step content */}
      <div style={{ ...card, marginBottom: 24, minHeight: 320 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <div style={{
            width: 28, height: 28, borderRadius: T.radius.sm,
            background: T.blueGlow, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {stepIcons[step](16, T.blue)}
          </div>
          <span style={{ fontSize: 15, fontWeight: 600, color: T.text0 }}>{STEPS[step].label}</span>
          <span style={{ fontSize: 12, color: T.text3 }}>{stepDescs[step]}</span>
        </div>
        <div style={{ height: 1, background: T.border1, marginBottom: 20 }} />

        {step === 0 && <StepBasic form={form} setField={setField} />}
        {step === 1 && <StepTools form={form} setField={setField} />}
        {step === 2 && <StepPackage form={form} setField={setField} />}
        {step === 3 && <StepDependencies form={form} setField={setField} />}
      </div>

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
              <>创建 Skill {Icons.check(12, "#fff")}</>
            ) : (
              <>下一步 {Icons.chevRight(14, "#fff")}</>
            )}
          </Btn>
        </div>
      </div>
    </div>
  );
}
