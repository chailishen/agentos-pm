import { useState } from "react";
import T from "../styles/tokens";
import Icons from "../components/Icons";
import { Badge } from "../components/Badge";
import { SubTabBar, KV } from "../pages/agents/tabs/shared";

// ── Icon map for subagent types ─────────────────────────────
const SUBAGENT_ICONS = {
  "sub-explore": Icons.search,
  "sub-plan": Icons.layers,
  "sub-execute": Icons.terminal,
  "sub-general": Icons.bot,
};

// ── Status color map ────────────────────────────────────────
const STATUS_COLORS = {
  completed: T.green,
  running: T.blue,
  failed: T.red,
  cancelled: T.orange,
  pending: T.text3,
};

const STATUS_LABELS = {
  completed: "已完成",
  running: "运行中",
  failed: "失败",
  cancelled: "已取消",
  pending: "等待中",
};

// ── Tab definitions ─────────────────────────────────────────
const TABS = [
  { id: "result", label: "结果", icon: Icons.checkCircle },
  { id: "messages", label: "内部对话", icon: Icons.activity },
  { id: "permissions", label: "权限", icon: Icons.lock },
  { id: "resources", label: "资源", icon: Icons.zap },
];

// ── Inline message block renderer (simplified, no recursion) ─
function InlineBlock({ block }) {
  if (block.type === "text") {
    const content = block.data?.content || block.content || "";
    return (
      <div style={{ fontSize: 12, color: T.text1, lineHeight: 1.6, margin: "4px 0" }}>
        {content}
      </div>
    );
  }
  if (block.type === "tool_use") {
    const name = block.data?.tool?.name || block.data?.tool?.id || "tool";
    return (
      <div style={{
        display: "flex", alignItems: "center", gap: 8, margin: "4px 0",
        padding: "6px 10px", background: T.bg3, borderRadius: T.radius.sm,
        border: `1px solid ${T.border1}`,
      }}>
        {Icons.terminal(12, T.text3)}
        <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text2 }}>{name}</span>
        <Badge color={T.blue}>调用</Badge>
      </div>
    );
  }
  if (block.type === "tool_result") {
    const output = block.data?.output;
    return (
      <div style={{
        margin: "4px 0", padding: "6px 10px", background: T.bg1,
        borderRadius: T.radius.sm, border: `1px solid ${T.border1}`,
      }}>
        <div style={{ fontSize: 10, color: T.text3, fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.04em" }}>结果</div>
        <pre style={{ fontSize: 11, fontFamily: T.font.mono, color: T.green, lineHeight: 1.5, whiteSpace: "pre-wrap", margin: 0 }}>
          {output ? (typeof output === "string" ? output : JSON.stringify(output, null, 2)) : "—"}
        </pre>
      </div>
    );
  }
  return null;
}

// ── Result tab ──────────────────────────────────────────────
function ResultTab({ result, status, skillName, skillVersion, duration }) {
  if (!result) {
    return <div style={{ fontSize: 12, color: T.text3, fontStyle: "italic" }}>暂无结果</div>;
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 13, color: T.text1, lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
        {result.summary || "—"}
      </div>

      {status === "completed" && (
        <FeedbackEntry
          skillName={skillName || "未知 Skill"}
          skillVersion={skillVersion || "v1.0.0"}
          duration={duration || "—"}
        />
      )}
    </div>
  );
}

// ── Feedback Entry ──────────────────────────────────────────
function FeedbackEntry({ skillName, skillVersion, duration }) {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div style={{
        marginTop: 16, padding: "12px", background: T.greenGlow, border: `1px solid ${T.greenDim}`,
        borderRadius: T.radius.md, color: T.green, fontSize: 12, textAlign: "center",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8
      }}>
        {Icons.checkCircle(14, T.green)} 感谢您的反馈！正在反哺 Skill 自进化引擎...
      </div>
    );
  }

  return (
    <div style={{
      marginTop: 16, padding: "16px", background: T.bg1, border: `1px solid ${T.border1}`,
      borderRadius: T.radius.lg, animation: "fadeUp 0.3s ease"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: T.text0 }}>
            任务完成 <span style={{ color: T.green }}>✓</span>
          </div>
          <div style={{ fontSize: 11, color: T.text3 }}>
            {skillName} {skillVersion} · 耗时 {duration}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12, color: T.text2, marginBottom: 8 }}>结果符合预期吗?</div>
        <div style={{ display: "flex", gap: 4 }}>
          {[1, 2, 3, 4, 5].map(i => (
            <span
              key={i}
              onClick={() => setRating(i)}
              style={{ cursor: "pointer", transition: "transform 0.1s" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.2)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
              {i <= rating ? Icons.star(18, T.yellow) : Icons.starO(18, T.text3)}
            </span>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
        {["输出格式问题", "速度太慢", "结果有误", "缺少功能"].map(tag => (
          <span
            key={tag}
            style={{
              fontSize: 10, padding: "3px 10px", background: T.bg3, border: `1px solid ${T.border1}`,
              borderRadius: T.radius.full, color: T.text2, cursor: "pointer",
              transition: "all 0.15s"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = T.bg4; e.currentTarget.style.color = T.text0; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.bg3; e.currentTarget.style.color = T.text2; }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button style={{
          padding: "5px 12px", borderRadius: T.radius.sm, border: `1px solid ${T.border1}`,
          background: "transparent", color: T.text3, fontSize: 11, cursor: "pointer"
        }}>跳过</button>
        <button
          onClick={() => setSubmitted(true)}
          style={{
            padding: "5px 16px", borderRadius: T.radius.sm, border: "none",
            background: T.blue, color: "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer"
          }}
        >
          提交反馈
        </button>
      </div>
    </div>
  );
}

// ── Messages tab ────────────────────────────────────────────
function MessagesTab({ messages }) {
  if (!messages || messages.length === 0) {
    return <div style={{ fontSize: 12, color: T.text3, fontStyle: "italic" }}>暂无内部对话</div>;
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {messages.map((msg, mi) => {
        const blocks = msg.content || msg.blocks || [];
        return (
          <div key={mi} style={{
            padding: 10, background: T.bg1, borderRadius: T.radius.md,
            border: `1px solid ${T.border1}`,
          }}>
            <div style={{ fontSize: 10, fontWeight: 600, color: T.text3, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>
              {msg.role}
            </div>
            {blocks.map((block, bi) => <InlineBlock key={bi} block={block} />)}
          </div>
        );
      })}
    </div>
  );
}

// ── Permissions tab ─────────────────────────────────────────
function PermissionsTab({ inherited, restricted }) {
  const renderList = (items, color, label) => (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: T.text2, marginBottom: 8 }}>{label}</div>
      {(!items || items.length === 0) ? (
        <div style={{ fontSize: 12, color: T.text3, fontStyle: "italic" }}>无</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {items.map((perm, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text1 }}>{perm}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
  return (
    <div>
      {renderList(inherited, T.green, "继承权限")}
      {renderList(restricted, T.text3, "受限权限")}
    </div>
  );
}

// ── Resources tab ───────────────────────────────────────────
function ResourcesTab({ resources, steerHistory }) {
  const rows = [];
  if (resources) {
    if (resources.cpu != null) rows.push({ l: "CPU", v: `${resources.cpu}%`, c: T.blue });
    if (resources.mem != null) rows.push({ l: "内存", v: `${resources.mem} MB`, c: T.purple });
    if (resources.tokens) {
      rows.push({ l: "Prompt Tokens", v: (resources.tokens.prompt || 0).toLocaleString(), c: T.green });
      rows.push({ l: "Completion Tokens", v: (resources.tokens.completion || 0).toLocaleString(), c: T.green });
    }
  }
  return (
    <div>
      {rows.map((r, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between", padding: "8px 0",
          borderBottom: i < rows.length - 1 ? `1px solid ${T.border1}` : "none",
        }}>
          <span style={{ fontSize: 12, color: T.text3 }}>{r.l}</span>
          <span style={{ fontSize: 12, fontFamily: T.font.mono, color: r.c, fontWeight: 600 }}>{r.v}</span>
        </div>
      ))}
      {steerHistory && steerHistory.length > 0 && (
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: T.text2, marginBottom: 8 }}>引导历史</div>
          {steerHistory.map((entry, i) => (
            <div key={i} style={{
              padding: "6px 10px", background: T.bg1, borderRadius: T.radius.sm,
              border: `1px solid ${T.border1}`, marginBottom: 4, fontSize: 12, color: T.text1,
            }}>
              {typeof entry === "string" ? entry : JSON.stringify(entry)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main SubAgentBlock component ────────────────────────────
export default function SubAgentBlock({ block, expanded, activeTab, onToggle, onTabChange }) {
  const d = block.data || {};
  const status = d.status || "pending";
  const statusColor = STATUS_COLORS[status] || T.text3;
  const iconFn = SUBAGENT_ICONS[d.subagentType] || Icons.bot;
  const isRunning = status === "running";
  const currentTab = activeTab || "result";

  return (
    <div style={{
      margin: "6px 0", borderRadius: T.radius.md, overflow: "hidden",
      background: T.bg3, border: `1px solid ${T.border2}`,
    }}>
      {/* ── Collapsed header ── */}
      <div
        onClick={onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
          cursor: "pointer", transition: "background 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = T.bg4; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
      >
        {/* Agent type icon */}
        <div style={{
          width: 26, height: 26, borderRadius: T.radius.sm, flexShrink: 0,
          background: (d.subagentColor || T.blue) + "18",
          border: `1.5px solid ${d.subagentColor || T.blue}`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {iconFn(14, d.subagentColor || T.blue)}
        </div>

        {/* Name */}
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, flex: 1 }}>
          {d.subagentName || d.subagentType || "SubAgent"}
        </span>

        {/* Status badge */}
        <Badge color={statusColor}>{STATUS_LABELS[status] || status}</Badge>

        {/* Duration */}
        {d.duration && (
          <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3, display: "flex", alignItems: "center", gap: 4 }}>
            {Icons.clock(11, T.text3)}
            {d.duration}
          </span>
        )}

        {/* Steering buttons (only active when running) */}
        {isRunning && (
          <div style={{ display: "flex", gap: 4 }} onClick={e => e.stopPropagation()}>
            <button
              title="重启"
              style={{
                width: 24, height: 24, borderRadius: T.radius.sm, border: `1px solid ${T.border2}`,
                background: T.bg2, cursor: "pointer", display: "flex", alignItems: "center",
                justifyContent: "center", transition: "all 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = T.bg4; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.bg2; }}
            >
              {Icons.refresh(11, T.text2)}
            </button>
            <button
              title="取消"
              style={{
                width: 24, height: 24, borderRadius: T.radius.sm, border: `1px solid ${T.red}30`,
                background: T.bg2, cursor: "pointer", display: "flex", alignItems: "center",
                justifyContent: "center", transition: "all 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = T.redDim; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.bg2; }}
            >
              {Icons.x(11, T.red)}
            </button>
          </div>
        )}

        {/* Chevron */}
        <span style={{
          transition: "transform 0.2s", display: "flex",
          transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
        }}>
          {Icons.chevRight(12, T.text3)}
        </span>
      </div>

      {/* ── Expanded detail ── */}
      {expanded && (
        <div style={{ borderTop: `1px solid ${T.border2}`, animation: "fadeIn 0.2s ease" }}>
          {/* Prompt preview */}
          {d.prompt && (
            <div style={{ padding: "8px 14px", background: T.bg2, borderBottom: `1px solid ${T.border1}` }}>
              <div style={{ fontSize: 11, color: T.text3, lineHeight: 1.5 }}>
                <span style={{ fontWeight: 600 }}>Prompt:</span>{" "}
                {d.prompt.length > 120 ? d.prompt.slice(0, 120) + "..." : d.prompt}
              </div>
            </div>
          )}

          {/* Sub-tab bar */}
          <div style={{ padding: "10px 14px 0" }}>
            <SubTabBar tabs={TABS} active={currentTab} onChange={onTabChange} />
          </div>

          {/* Tab content */}
          <div style={{ padding: 14 }}>
            {currentTab === "result" && (
              <ResultTab
                result={d.result}
                status={status}
                skillName={d.subagentName}
                skillVersion={d.subagentVersion}
                duration={d.duration}
              />
            )}
            {currentTab === "messages" && <MessagesTab messages={d.messages} />}
            {currentTab === "permissions" && (
              <PermissionsTab
                inherited={d.inheritedPermissions}
                restricted={d.restrictedPermissions}
              />
            )}
            {currentTab === "resources" && (
              <ResourcesTab resources={d.resources} steerHistory={d.steerHistory} />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
