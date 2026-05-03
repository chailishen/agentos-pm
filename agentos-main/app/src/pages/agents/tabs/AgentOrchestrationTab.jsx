import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import Btn from "../../../components/Button";
import { Badge } from "../../../components/Badge";
import { Card, SectionLabel, KV, SubTabBar } from "./shared";
import { SUBAGENT_TYPES, MODELS } from "../../../data/agents";
import { AGENT_TOOL_BINDINGS, getToolById, TOOL_CATEGORIES } from "../../../data/tools";

/* ── Duration helpers ─────────────────────────────────────── */

function parseDurationToSeconds(dur) {
  if (!dur) return 0;
  let total = 0;
  const m = dur.match(/(\d+)\s*m/);
  const s = dur.match(/(\d+)\s*s/);
  if (m) total += parseInt(m[1], 10) * 60;
  if (s) total += parseInt(s[1], 10);
  return total;
}

function fmtAvgDuration(seconds) {
  if (seconds <= 0) return "—";
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return m > 0 ? `${m}分 ${String(s).padStart(2, "0")}秒` : `${s}秒`;
}

/* ── Constants ────────────────────────────────────────────── */

const STATUS_COLORS = { completed: T.green, running: T.blue, failed: T.red };
const STATUS_LABELS = { completed: "已完成", running: "运行中", failed: "失败" };

const PERMISSION_MODES = [
  { id: "default", label: "标准审批", desc: "敏感操作需用户确认" },
  { id: "acceptEdits", label: "自动接受编辑", desc: "自动接受文件编辑操作" },
  { id: "dontAsk", label: "自动拒绝", desc: "所有权限请求自动拒绝" },
  { id: "bypassPermissions", label: "跳过审批", desc: "跳过所有权限检查（高风险）" },
];

const MEMORY_MODES = [
  { id: "isolated", label: "独立记忆", desc: "每次调用拥有全新的空白上下文" },
  { id: "shared", label: "共享记忆", desc: "继承并共享父智能体的完整对话上下文" },
  { id: "summary", label: "摘要记忆", desc: "仅包含父智能体上下文的关键提炼摘要" },
];

const ICON_KEYS = ["bot", "search", "layers", "terminal", "zap", "brain", "shield", "code", "globe", "activity"];

const COLOR_SWATCHES = ["#06B6D4", "#A78BFA", "#34D399", "#4A8CFF", "#F59E0B", "#EF4444", "#EC4899", "#10B981"];



/* ── Sub-tabs ─────────────────────────────────────────────── */

const SUB_TABS = [
  { id: "subagent", label: "子智能体", icon: Icons.bot },
  { id: "history", label: "历史", icon: Icons.clock },
];

/* ── Shared form style ────────────────────────────────────── */

const inputSt = {
  background: T.bg3,
  border: `1px solid ${T.border2}`,
  borderRadius: T.radius.sm,
  color: T.text0,
  fontSize: 13,
  padding: "7px 11px",
  fontFamily: "inherit",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
};

/* ── Pencil/edit SVG (not in Icons.jsx) ───────────────────── */

const EditSVG = (s = 13, c = "currentColor") => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

/* ═══════════════════════════════════════════════════════════
   SubAgentDrawer — right-side slide-in panel for add / edit
   ═══════════════════════════════════════════════════════════ */

function SubAgentDrawer({ mode, initial, unselectedPresets, parentTools, onSave, onClose }) {
  const blank = {
    id: "", name: "", description: "", icon: "bot", color: COLOR_SWATCHES[3],
    defaultModel: MODELS[0]?.id || "", permissionMode: "default",
    systemPrompt: "", memory: "isolated",
    maxDuration: "5m", maxTokens: 8192, allowedTools: [],
  };

  const [form, setForm] = useState(mode === "edit" ? { ...blank, ...initial } : blank);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleTool = id => set(
    "allowedTools",
    form.allowedTools.includes(id)
      ? form.allowedTools.filter(t => t !== id)
      : [...form.allowedTools, id],
  );

  const applyPreset = p => setForm(f => ({
    ...f,
    id: p.id, name: p.name, description: p.description,
    icon: p.icon || "bot", color: p.color || COLOR_SWATCHES[3],
    defaultModel: p.defaultModel || f.defaultModel,
    systemPrompt: p.systemPrompt || "",
    memory: p.memory || "isolated",
    allowedTools: p.allowedTools || [],
    maxDuration: p.maxDuration || "5m",
    maxTokens: p.maxTokens || 8192,
  }));

  const canSave = form.name.trim().length > 0;
  const handleSave = () => {
    if (!canSave) return;
    onSave({ ...form, id: form.id || `sub-custom-${Date.now()}` });
  };

  /* ── Preview icon badge ── */
  const PreviewIcon = Icons[form.icon] || Icons.bot;

  const availableGroups = [...new Set(parentTools.map(t => t.category))].map(cat => {
    return TOOL_CATEGORIES.find(c => c.key === cat) || { key: cat, label: cat };
  });

  return (
    <>
      {/* backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0,
          background: "rgba(0,0,0,0.5)", zIndex: 200,
          backdropFilter: "blur(2px)",
        }}
      />

      {/* panel */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 460,
        background: T.bg1, borderLeft: `1px solid ${T.border2}`,
        zIndex: 201, display: "flex", flexDirection: "column",
        fontFamily: "inherit", boxShadow: "-8px 0 40px rgba(0,0,0,0.35)",
      }}>

        {/* ── Header ── */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "18px 24px", borderBottom: `1px solid ${T.border1}`, flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* live preview badge */}
            <span style={{
              width: 32, height: 32, borderRadius: T.radius.sm,
              background: form.color + "20", border: `1px solid ${form.color}40`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {PreviewIcon(16, form.color)}
            </span>
            <span style={{ fontSize: 15, fontWeight: 700, color: T.text0 }}>
              {mode === "edit" ? "编辑子智能体类型" : "添加子智能体类型"}
            </span>
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: T.text3, padding: 4, display: "flex",
            }}
          >
            {Icons.x(18, T.text3)}
          </button>
        </div>

        {/* ── Scrollable body ── */}
        <div style={{
          flex: 1, overflowY: "auto", padding: "20px 24px",
          display: "flex", flexDirection: "column", gap: 28,
        }}>

          {/* ── Preset quick-select (add mode only) ── */}
          {mode === "add" && unselectedPresets.length > 0 && (
            <div>
              <div style={{
                fontSize: 11, fontWeight: 600, color: T.text3,
                textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10,
              }}>
                从预设快选
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {unselectedPresets.map(p => {
                  const iconFn = Icons[p.icon] || Icons.bot;
                  return (
                    <button
                      key={p.id}
                      onClick={() => applyPreset(p)}
                      style={{
                        display: "flex", alignItems: "center", gap: 7,
                        padding: "7px 12px", borderRadius: T.radius.md,
                        background: T.bg3, border: `1px solid ${T.border2}`,
                        cursor: "pointer", color: T.text1, fontSize: 12, fontWeight: 500,
                        fontFamily: "inherit", transition: "border-color 0.12s",
                      }}
                    >
                      {iconFn(13, p.color || T.text2)}
                      {p.name}
                    </button>
                  );
                })}
              </div>
              <div style={{ height: 1, background: T.border1, margin: "20px 0 0" }} />
            </div>
          )}

          {/* ═══════════ SECTION: 基本信息 ═══════════ */}
          <section>
            <div style={{
              fontSize: 11, fontWeight: 600, color: T.text3,
              textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16,
            }}>
              基本信息
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

              {/* Name */}
              <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>
                  名称 <span style={{ color: T.red }}>*</span>
                </span>
                <input
                  style={inputSt}
                  value={form.name}
                  onChange={e => set("name", e.target.value)}
                  placeholder="如：数据探索型智能体"
                />
              </label>

              {/* Description */}
              <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>
                  描述
                  <span style={{ color: T.text3, fontWeight: 400, marginLeft: 6 }}>
                    用于 AI 自动委派路由
                  </span>
                </span>
                <textarea
                  style={{ ...inputSt, resize: "vertical", minHeight: 68 }}
                  value={form.description}
                  onChange={e => set("description", e.target.value)}
                  placeholder="描述该子智能体擅长处理什么类型的任务…"
                />
              </label>

              {/* System Prompt */}
              <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>
                  系统提示词 (System Prompt)
                </span>
                <textarea
                  style={{ ...inputSt, resize: "vertical", minHeight: 80 }}
                  value={form.systemPrompt}
                  onChange={e => set("systemPrompt", e.target.value)}
                  placeholder="定义该子智能体的角色设定、行为准则和输出要求…"
                />
              </label>

              {/* Icon + Color on same row */}
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>

                {/* Icon picker */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: T.text2, fontWeight: 500, marginBottom: 8 }}>图标</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {ICON_KEYS.map(key => {
                      const iconFn = Icons[key] || Icons.bot;
                      const active = form.icon === key;
                      return (
                        <button
                          key={key}
                          onClick={() => set("icon", key)}
                          title={key}
                          style={{
                            width: 34, height: 34, borderRadius: T.radius.sm, cursor: "pointer",
                            background: active ? form.color + "22" : T.bg3,
                            border: `1.5px solid ${active ? form.color : T.border1}`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            transition: "all 0.12s",
                          }}
                        >
                          {iconFn(15, active ? form.color : T.text2)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Color swatches */}
                <div>
                  <div style={{ fontSize: 12, color: T.text2, fontWeight: 500, marginBottom: 8 }}>颜色</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 24px)", gap: 8 }}>
                    {COLOR_SWATCHES.map(c => (
                      <button
                        key={c}
                        onClick={() => set("color", c)}
                        style={{
                          width: 24, height: 24, borderRadius: "50%", background: c,
                          cursor: "pointer", border: "none",
                          outline: form.color === c ? `2px solid ${c}` : "2px solid transparent",
                          outlineOffset: 2,
                          transition: "outline 0.12s",
                        }}
                      />
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </section>

          {/* ═══════════ SECTION: 运行配置 ═══════════ */}
          <section>
            <div style={{
              fontSize: 11, fontWeight: 600, color: T.text3,
              textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16,
            }}>
              运行配置
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

              {/* Model & Memory */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>默认模型</span>
                  <select
                    style={{ ...inputSt, cursor: "pointer" }}
                    value={form.defaultModel}
                    onChange={e => set("defaultModel", e.target.value)}
                  >
                    <option value="inherit">继承父智能体模型</option>
                    {MODELS.map(m => (
                      <option key={m.id} value={m.id}>{m.label}</option>
                    ))}
                  </select>
                </label>

                <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>记忆模式</span>
                  <select
                    style={{ ...inputSt, cursor: "pointer" }}
                    value={form.memory}
                    onChange={e => set("memory", e.target.value)}
                  >
                    {MEMORY_MODES.map(m => (
                      <option key={m.id} value={m.id} title={m.desc}>{m.label}</option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Permission mode */}
              <div>
                <div style={{ fontSize: 12, color: T.text2, fontWeight: 500, marginBottom: 8 }}>权限模式</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {PERMISSION_MODES.map(pm => {
                    const active = form.permissionMode === pm.id;
                    const isDanger = pm.id === "bypassPermissions";
                    return (
                      <button
                        key={pm.id}
                        onClick={() => set("permissionMode", pm.id)}
                        style={{
                          display: "flex", flexDirection: "column", alignItems: "flex-start",
                          padding: "10px 12px", borderRadius: T.radius.md,
                          background: active ? (isDanger ? T.red + "15" : T.blue + "15") : T.bg3,
                          border: `1.5px solid ${active ? (isDanger ? T.red : T.blue) : T.border1}`,
                          cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                          transition: "all 0.12s",
                        }}
                      >
                        <span style={{
                          fontSize: 12, fontWeight: 600,
                          color: active ? (isDanger ? T.red : T.blue) : T.text1,
                        }}>
                          {pm.label}
                        </span>
                        <span style={{ fontSize: 10, color: T.text3, marginTop: 3 }}>{pm.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duration + Tokens */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>最大时长</span>
                  <input
                    style={inputSt}
                    value={form.maxDuration}
                    onChange={e => set("maxDuration", e.target.value)}
                    placeholder="如 5m, 10m"
                  />
                </label>
                <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>最大 Token</span>
                  <input
                    style={inputSt}
                    type="number"
                    value={form.maxTokens}
                    onChange={e => set("maxTokens", Number(e.target.value))}
                    min={512}
                    step={512}
                  />
                </label>
              </div>

            </div>
          </section>

          {/* ═══════════ SECTION: 工具权限 ═══════════ */}
          <section>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              marginBottom: 16,
            }}>
              <div style={{
                fontSize: 11, fontWeight: 600, color: T.text3,
                textTransform: "uppercase", letterSpacing: "0.06em",
              }}>
                工具权限（白名单）
              </div>
              <span style={{ fontSize: 11, color: T.text3 }}>
                {form.allowedTools.length === 0
                  ? "空 = 继承所有可用工具"
                  : `已选 ${form.allowedTools.length} 个`}
              </span>
            </div>

            {parentTools.length === 0 ? (
              <div style={{ fontSize: 12, color: T.text3 }}>父智能体当前无可委派工具</div>
            ) : (
              availableGroups.map(group => (
                <div key={group.key} style={{ marginBottom: 12 }}>
                  <div style={{
                    fontSize: 10, color: T.text3, fontWeight: 600,
                    textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 6,
                  }}>
                    {group.label}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    {parentTools.filter(t => t.category === group.key).map(tool => {
                      const checked = form.allowedTools.includes(tool.id);
                      return (
                        <label
                          key={tool.id}
                          style={{
                            display: "flex", alignItems: "center", gap: 8,
                            padding: "7px 10px", borderRadius: T.radius.sm, cursor: "pointer",
                            background: checked ? T.blue + "10" : T.bg3,
                            border: `1px solid ${checked ? T.blue + "40" : T.border1}`,
                            transition: "all 0.12s",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleTool(tool.id)}
                            style={{ accentColor: T.blue, margin: 0, flexShrink: 0 }}
                          />
                          {tool.iconFn && tool.iconFn(12, checked ? T.blue : T.text2)}
                          <span style={{
                            fontSize: 12, flex: 1,
                            color: checked ? T.text0 : T.text2,
                            fontWeight: checked ? 500 : 400,
                          }}>
                            {tool.name}
                          </span>
                          <span style={{ fontSize: 10, color: T.text3, fontFamily: "monospace" }}>
                            {tool.id}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </section>

        </div>

        {/* ── Footer ── */}
        <div style={{
          display: "flex", justifyContent: "flex-end", gap: 10,
          padding: "16px 24px", borderTop: `1px solid ${T.border1}`, flexShrink: 0,
        }}>
          <Btn small onClick={onClose}>取消</Btn>
          <Btn small primary disabled={!canSave} onClick={handleSave}>
            {Icons.check(12, "#fff")}
            {mode === "edit" ? "保存修改" : "添加"}
          </Btn>
        </div>

      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   SubAgentPanel
   ═══════════════════════════════════════════════════════════ */

function SubAgentPanel({ agent }) {
  const [orch, setOrch] = useState({
    ...agent.orchestration,
  });
  const [typeRegistry, setTypeRegistry] = useState([...SUBAGENT_TYPES]);
  const [drawer, setDrawer] = useState(null); // null | { mode, typeId }
  const [orchEditing, setOrchEditing] = useState(false);
  const [orchDraft, setOrchDraft] = useState({
    ...agent.orchestration,
  });

  const allowedTypeIds = orch.allowedSubAgentTypes || [];
  const allowedTypes = typeRegistry.filter(t => allowedTypeIds.includes(t.id));
  const unselectedPresets = typeRegistry.filter(t => !allowedTypeIds.includes(t.id));
  const drawerType = drawer?.typeId ? typeRegistry.find(t => t.id === drawer.typeId) : null;

  const parentToolsBinding = AGENT_TOOL_BINDINGS[agent.id] || { tools: [] };
  const parentTools = parentToolsBinding.tools.map(getToolById).filter(Boolean);

  const handleRemove = typeId =>
    setOrch(o => ({ ...o, allowedSubAgentTypes: o.allowedSubAgentTypes.filter(id => id !== typeId) }));

  const handleSaveType = typeData => {
    setTypeRegistry(reg => {
      const idx = reg.findIndex(t => t.id === typeData.id);
      if (idx >= 0) { const next = [...reg]; next[idx] = typeData; return next; }
      return [...reg, typeData];
    });
    setOrch(o => ({
      ...o,
      allowedSubAgentTypes: o.allowedSubAgentTypes.includes(typeData.id)
        ? o.allowedSubAgentTypes
        : [...o.allowedSubAgentTypes, typeData.id],
    }));
    setDrawer(null);
  };

  const handleSaveOrch = () => { setOrch({ ...orchDraft }); setOrchEditing(false); };
  const handleCancelOrch = () => { setOrchDraft({ ...orch }); setOrchEditing(false); };

  return (
    <>
      {/* ── Global Orchestration Settings ── */}
      <SectionLabel>全局编排设置</SectionLabel>
      <Card style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 6 }}>
        {!orchEditing ? (
          /* read view */
          <>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: orch.canSpawnSubAgents ? T.green : T.text3,
                  boxShadow: orch.canSpawnSubAgents ? `0 0 6px ${T.green}66` : "none",
                }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>
                  {orch.canSpawnSubAgents ? "允许生成子智能体" : "已禁用子智能体"}
                </span>
                {orch.canSpawnSubAgents && (
                  <Badge color={T.blue}>最多 {orch.maxConcurrentSubAgents} 个并发</Badge>
                )}
              </div>
              <Btn small onClick={() => { setOrchDraft({ ...orch }); setOrchEditing(true); }}>
                {EditSVG(12, T.text2)} 编辑设置
              </Btn>
            </div>
          </>
        ) : (
          /* edit view */
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* canSpawn toggle */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>允许生成子智能体</span>
              <button
                onClick={() => setOrchDraft(d => ({ ...d, canSpawnSubAgents: !d.canSpawnSubAgents }))}
                style={{
                  width: 44, height: 24, borderRadius: 12, cursor: "pointer", border: "none",
                  background: orchDraft.canSpawnSubAgents ? T.green : T.border2,
                  position: "relative", transition: "background 0.2s", flexShrink: 0,
                }}
              >
                <span style={{
                  position: "absolute", top: 3, width: 18, height: 18, borderRadius: "50%",
                  background: "#fff", transition: "left 0.2s",
                  left: orchDraft.canSpawnSubAgents ? 23 : 3,
                }} />
              </button>
            </div>

            {/* maxConcurrentSubAgents */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <span style={{ fontSize: 12, color: T.text2 }}>最大并发子智能体数</span>
              <input
                type="number" min={1} max={10}
                style={{ ...inputSt, width: 80, textAlign: "center" }}
                value={orchDraft.maxConcurrentSubAgents}
                onChange={e => setOrchDraft(d => ({ ...d, maxConcurrentSubAgents: Number(e.target.value) }))}
              />
            </div>

            {/* actions */}
            <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <Btn small onClick={handleCancelOrch}>取消</Btn>
              <Btn small primary onClick={handleSaveOrch}>{Icons.check(12, "#fff")} 保存</Btn>
            </div>

          </div>
        )}
      </Card>

      {/* ── Types section header ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", margin: "20px 0 14px" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>子智能体类型</span>
        <Btn small primary onClick={() => setDrawer({ mode: "add", typeId: null })}>
          {Icons.plus(12, "#fff")} 添加类型
        </Btn>
      </div>

      {/* ── Types grid ── */}
      {allowedTypes.length === 0 ? (
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 44 }}>
          {Icons.bot(44, T.text3)}
          <span style={{ fontSize: 14, color: T.text1, fontWeight: 600 }}>尚未配置子智能体类型</span>
          <span style={{ fontSize: 12, color: T.text3, textAlign: "center", maxWidth: 360 }}>
            启用子智能体编排后，添加允许生成的子智能体类型，主智能体将按需自动委派任务。
          </span>
          <Btn small onClick={() => setDrawer({ mode: "add", typeId: null })}>
            {Icons.plus(12, T.text1)} 添加第一个
          </Btn>
        </Card>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
          {allowedTypes.map(t => {
            const iconFn = Icons[t.icon] || Icons.bot;
            return (
              <div
                key={t.id}
                style={{
                  display: "flex", flexDirection: "column", gap: 12,
                  padding: "14px 16px", borderRadius: T.radius.md,
                  background: T.bg3, border: `1px solid ${T.border1}`,
                }}
              >
                {/* top row */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{
                    width: 34, height: 34, borderRadius: T.radius.sm,
                    background: t.color + "18", flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {iconFn(17, t.color)}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{t.name}</div>
                    <div style={{
                      fontSize: 11, color: T.text3,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>
                      {t.description}
                    </div>
                  </div>
                  {/* action buttons */}
                  <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                    <button
                      onClick={() => setDrawer({ mode: "edit", typeId: t.id })}
                      title="编辑"
                      style={{
                        width: 28, height: 28, borderRadius: T.radius.sm,
                        background: T.bg4, border: `1px solid ${T.border2}`,
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      {EditSVG(13, T.text2)}
                    </button>
                    <button
                      onClick={() => handleRemove(t.id)}
                      title="移除"
                      style={{
                        width: 28, height: 28, borderRadius: T.radius.sm,
                        background: T.bg4, border: `1px solid ${T.border2}`,
                        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      }}
                    >
                      {Icons.trash(13, T.red)}
                    </button>
                  </div>
                </div>

                {/* meta row */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  <Badge color={T.text3}>
                    {t.defaultModel === "inherit" || !t.defaultModel
                      ? "继承模型"
                      : t.defaultModel.split("-").slice(1, 3).join(" ")}
                  </Badge>
                  <Badge color={T.text3}>
                    {MEMORY_MODES.find(m => m.id === (t.memory || "isolated"))?.label || "独立记忆"}
                  </Badge>
                  {t.maxDuration && <Badge color={T.text3}>⏱ {t.maxDuration}</Badge>}
                  {(t.allowedTools || []).length > 0
                    ? <Badge color={T.cyan}>{t.allowedTools.length} 个工具</Badge>
                    : <Badge color={T.text3}>继承所有工具</Badge>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Drawer overlay ── */}
      {drawer && (
        <SubAgentDrawer
          mode={drawer.mode}
          initial={drawerType}
          unselectedPresets={unselectedPresets}
          parentTools={parentTools}
          onSave={handleSaveType}
          onClose={() => setDrawer(null)}
        />
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   HistoryPanel
   ═══════════════════════════════════════════════════════════ */

function HistoryPanel({ history }) {
  const totalInvocations = history.length;
  const completedCount = history.filter(h => h.status === "completed").length;
  const successRate = totalInvocations > 0
    ? Math.round((completedCount / totalInvocations) * 100)
    : 0;
  const durationsInSec = history.filter(h => h.duration).map(h => parseDurationToSeconds(h.duration));
  const avgDuration = durationsInSec.length > 0
    ? fmtAvgDuration(durationsInSec.reduce((a, b) => a + b, 0) / durationsInSec.length)
    : "—";

  if (history.length === 0) {
    return (
      <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 48 }}>
        {Icons.clock(48, T.text3)}
        <div style={{ fontSize: 15, color: T.text1, fontWeight: 600 }}>暂无编排记录</div>
        <div style={{ fontSize: 12, color: T.text3, textAlign: "center", maxWidth: 400 }}>
          当子智能体被调度执行任务后，执行记录将显示在此处。
        </div>
      </Card>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* statistics */}
      <Card style={{ padding: "16px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          <KV label="总调用次数" value={totalInvocations} mono />
          <KV label="成功率" value={
            <span style={{
              color: successRate >= 80 ? T.green : successRate >= 50 ? T.yellow : T.red,
              fontFamily: T.font.mono, fontWeight: 600,
            }}>
              {successRate}%
            </span>
          } />
          <KV label="平均耗时" value={avgDuration} mono />
        </div>
      </Card>

      {/* timeline */}
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {history.map((entry, i) => {
            const typeObj = SUBAGENT_TYPES.find(t => t.id === entry.subagentType);
            const iconFn = typeObj ? (Icons[typeObj.icon] || Icons.bot) : Icons.bot;
            const iconColor = typeObj?.color || T.text3;
            const sc = STATUS_COLORS[entry.status] || T.text3;
            const sl = STATUS_LABELS[entry.status] || entry.status;

            return (
              <div
                key={entry.id}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "12px 20px",
                  borderBottom: i < history.length - 1 ? `1px solid ${T.border1}` : "none",
                  background: i % 2 === 0 ? "transparent" : T.bg3A30,
                }}
              >
                <span style={{
                  width: 8, height: 8, borderRadius: "50%", background: sc, flexShrink: 0,
                  boxShadow: entry.status === "running" ? `0 0 8px ${sc}66` : "none",
                }} />
                <span style={{
                  fontSize: 11, fontFamily: T.font.mono, color: T.text2,
                  minWidth: 110, whiteSpace: "nowrap",
                }}>
                  {entry.timestamp}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 130 }}>
                  {iconFn(14, iconColor)}
                  <span style={{ fontSize: 12, fontWeight: 500, color: T.text1 }}>
                    {typeObj?.name || entry.subagentType}
                  </span>
                </div>
                <span style={{
                  flex: 1, fontSize: 11, color: T.text2,
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0,
                }}>
                  {entry.prompt}
                </span>
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  padding: "2px 8px", borderRadius: T.radius.sm,
                  background: sc + "18", color: sc, fontSize: 11, fontWeight: 500, whiteSpace: "nowrap",
                }}>
                  {sl}
                </span>
                <span style={{
                  fontSize: 11, fontFamily: T.font.mono, color: T.text2,
                  minWidth: 56, textAlign: "right",
                }}>
                  {entry.duration || "—"}
                </span>
                <span style={{
                  fontSize: 11, fontFamily: T.font.mono, color: T.text1,
                  minWidth: 52, textAlign: "right",
                }}>
                  {entry.tokens?.toLocaleString() || "—"}
                </span>
              </div>
            );
          })}
        </div>
      </Card>

    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AgentOrchestrationTab — main export
   ═══════════════════════════════════════════════════════════ */

export default function AgentOrchestrationTab({ agent, subAgentHistory }) {
  const [subTab, setSubTab] = useState("subagent");
  const history = subAgentHistory || [];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <SubTabBar tabs={SUB_TABS} active={subTab} onChange={setSubTab} />

      {subTab === "subagent" && <SubAgentPanel agent={agent} />}
      {subTab === "history" && <HistoryPanel history={history} />}
    </div>
  );
}
