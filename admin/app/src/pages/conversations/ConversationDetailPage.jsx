import { useState, useRef, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge, StatusBadge } from "../../components/Badge";
import SubAgentBlock from "../../components/SubAgentBlock";
import { CONVERSATION_RUNS, CONVERSATIONS, TENANT_POLICY, AGENT_POLICIES, SKILL_BINDINGS } from "../../data/agents";
import { MCP_SERVERS, AGENT_TOOL_BINDINGS } from "../../data/tools";
import { evaluateToolInvocation, checkUserContextRequirements, BINDING_REASON_CODES } from "../../utils/policyEngine";

// ── Tool icon mapping (支持新旧 skill 名称) ───────────────────────
const TOOL_ICONS = {
  // 新格式 tool id
  "file-read": Icons.file,
  "file_read": Icons.file,
  "data-analysis": Icons.activity,
  "data_analysis": Icons.activity,
  "data-viz": Icons.chart,
  "data_viz": Icons.chart,
  "report-gen": Icons.file,
  "report_generation": Icons.file,
  "bloomberg-api": Icons.zap,
  "bloomberg_api": Icons.zap,
  "code-review": Icons.terminal,
  "security-scan": Icons.shield,
  "web-search": Icons.globe,
  "web_search": Icons.globe,
  "web-fetch": Icons.globe,
  "web_fetch": Icons.globe,
  "git-ops": Icons.layers,
  "email-send": Icons.mail,
  "file-ops": Icons.folder,
  "sql-query": Icons.db,
};

function extractTargetDomain(input) {
  if (!input) return null;
  const text = String(input).trim();
  if (!text) return null;

  const urlMatch = text.match(/https?:\/\/[^\s]+/i);
  if (urlMatch) {
    try {
      return new URL(urlMatch[0]).hostname.toLowerCase();
    } catch {
      // ignore malformed URL and fall back to domain-like extraction
    }
  }

  const domainLikeMatch = text.match(/([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?::\d+)?/i);
  return domainLikeMatch ? domainLikeMatch[1].toLowerCase() : null;
}

function toolLabelFromId(toolId) {
  const id = toolId || "unknown-tool";
  return { id, name: id.replace(/-/g, "_") };
}

// ── Text formatting helper ──────────────────────────────────
function formatText(content) {
  if (!content) return null;
  const lines = content.split("\n");
  return lines.map((line, li) => {
    // Process bold: **text**
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const rendered = parts.map((part, pi) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={pi} style={{ color: T.text0, fontWeight: 600 }}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });

    // Bullet points
    if (line.startsWith("- ")) {
      return (
        <div key={li} style={{ paddingLeft: 12, display: "flex", gap: 6, marginBottom: 2 }}>
          <span style={{ color: T.text3 }}>•</span>
          <span>{rendered.map((r) => typeof r === "string" ? r.replace(/^- /, "") : r)}</span>
        </div>
      );
    }
    // Numbered list
    const numMatch = line.match(/^(\d+)\.\s/);
    if (numMatch) {
      return (
        <div key={li} style={{ paddingLeft: 12, display: "flex", gap: 6, marginBottom: 2 }}>
          <span style={{ color: T.text3, fontWeight: 500, minWidth: 16 }}>{numMatch[1]}.</span>
          <span>{rendered.map((r) => typeof r === "string" ? r.replace(/^\d+\.\s/, "") : r)}</span>
        </div>
      );
    }
    // Empty line
    if (line === "") return <div key={li} style={{ height: 8 }} />;
    return <div key={li}>{rendered}</div>;
  });
}

// ── ThinkingBlock ────────────────────────────────────────────
function ThinkingBlock({ content, expanded, onToggle }) {
  return (
    <div
      style={{
        margin: "6px 0", borderRadius: T.radius.md, overflow: "hidden",
        background: T.bg1, border: `1px dashed ${T.border2}`,
      }}
    >
      <div
        onClick={onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
          cursor: "pointer", transition: "background 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = T.bg2; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
      >
        {Icons.brain(14, T.text3)}
        <span style={{ fontSize: 12, color: T.text3, flex: 1 }}>思考过程</span>
        <span style={{ transition: "transform 0.2s", transform: expanded ? "rotate(90deg)" : "rotate(0deg)", display: "flex" }}>
          {Icons.chevRight(12, T.text3)}
        </span>
      </div>
      {expanded && (
        <div style={{ padding: "4px 12px 10px 34px", animation: "fadeIn 0.2s ease" }}>
          <div style={{ fontSize: 12, color: T.text3, fontStyle: "italic", lineHeight: 1.6 }}>{content}</div>
        </div>
      )}
    </div>
  );
}

// ── FileBlock ────────────────────────────────────────────────
function FileBlock({ file }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
      background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
      margin: "6px 0",
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: T.radius.md, background: T.blue + "15",
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        {Icons.file(18, T.blue)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{file.name}</div>
        <div style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>
          {file.size}{file.pages ? ` · ${file.pages} 页` : ""}
        </div>
      </div>
      <button
        style={{
          width: 32, height: 32, borderRadius: T.radius.sm, border: `1px solid ${T.border2}`,
          background: T.bg3, cursor: "pointer", display: "flex", alignItems: "center",
          justifyContent: "center", transition: "all 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = T.bg4; }}
        onMouseLeave={e => { e.currentTarget.style.background = T.bg3; }}
        title="下载文件"
      >
        {Icons.download(14, T.text2)}
      </button>
    </div>
  );
}

// ── CanvasBlock ──────────────────────────────────────────────
function CanvasBlock({ canvas }) {
  return (
    <div style={{
      margin: "6px 0", borderRadius: T.radius.md, overflow: "hidden",
      border: `1px solid ${T.border2}`, background: T.bg1,
    }}>
      <div style={{
        padding: "8px 14px", background: T.bg3, borderBottom: `1px solid ${T.border1}`,
        display: "flex", alignItems: "center", gap: 8,
      }}>
        {Icons.table(14, T.blue)}
        <span style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{canvas.title}</span>
      </div>
      <div style={{ overflow: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr>
              {canvas.columns.map((col, i) => (
                <th key={i} style={{
                  padding: "8px 12px", textAlign: "left", color: T.text3,
                  fontWeight: 600, borderBottom: `1px solid ${T.border1}`,
                  fontSize: 11, textTransform: "uppercase", letterSpacing: "0.03em",
                  whiteSpace: "nowrap",
                }}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {canvas.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci} style={{
                    padding: "7px 12px", color: T.text1,
                    borderBottom: ri < canvas.rows.length - 1 ? `1px solid ${T.border1}` : "none",
                    whiteSpace: "nowrap",
                  }}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ApprovalBlock ────────────────────────────────────────────
function ApprovalBlock({ approval }) {
  const [decided, setDecided] = useState(approval.status !== "pending");
  const [chosenId, setChosenId] = useState(approval.status === "approved" ? "approve" : null);

  const handleAction = (actionId) => {
    setDecided(true);
    setChosenId(actionId);
  };

  const variantStyle = (v) => {
    if (v === "primary") return { background: T.blue, color: "#fff", border: "none" };
    if (v === "danger") return { background: "transparent", color: T.red, border: `1px solid ${T.red}40` };
    return { background: T.bg3, color: T.text1, border: `1px solid ${T.border2}` };
  };

  return (
    <div style={{
      margin: "6px 0", padding: 16, borderRadius: T.radius.md,
      border: `1px solid ${T.yellow}40`, background: T.yellowGlow,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        {Icons.shield(14, T.yellow)}
        <span style={{ fontSize: 12, fontWeight: 700, color: T.yellow }}>需要您的确认</span>
      </div>
      <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 4 }}>{approval.title}</div>
      <div style={{ fontSize: 12, color: T.text2, marginBottom: 14, lineHeight: 1.5 }}>{approval.description}</div>
      {!decided ? (
        <div style={{ display: "flex", gap: 8 }}>
          {approval.actions.map((a) => (
            <button
              key={a.id}
              onClick={() => handleAction(a.id)}
              style={{
                padding: "7px 16px", borderRadius: T.radius.sm, fontSize: 12,
                fontWeight: 600, cursor: "pointer", fontFamily: T.font.sans,
                transition: "all 0.15s", ...variantStyle(a.variant),
              }}
            >{a.label}</button>
          ))}
        </div>
      ) : (
        <div style={{
          display: "flex", alignItems: "center", gap: 8, padding: "8px 12px",
          background: T.greenGlow, borderRadius: T.radius.sm,
        }}>
          {Icons.checkCircle(14, T.green)}
          <span style={{ fontSize: 12, color: T.green, fontWeight: 500 }}>
            已确认：{approval.actions.find((a) => a.id === chosenId)?.label || "已处理"}
          </span>
        </div>
      )}
    </div>
  );
}

// ── ToolBlock (支持新旧两种格式) ───────────────────────────────
// 旧格式: { type: "skill", skill: "data-analysis", status: "success", input: {...}, output: {...} }
// 新格式: { type: "tool_use"/"tool_result", data: { tool: {...}, input: {...}, output: {...} } }
function ToolBlock({ block, expanded, activeTab, onToggle, onTabChange }) {
  // 兼容新旧格式
  const isNewFormat = block.data !== undefined;
  const isToolUse = block.type === "tool_use";
  const isToolResult = block.type === "tool_result";

  // 提取工具信息
  const toolName = isNewFormat
    ? (block.data.tool?.name || block.data.tool?.id || "unknown")
    : (block.skill || "unknown");

  const toolId = isNewFormat
    ? (block.data.tool?.id || toolName)
    : toolName;

  const status = isNewFormat
    ? (block.status || (isToolResult ? "completed" : "pending"))
    : (block.status || "pending");

  const input = isNewFormat ? block.data.input : block.input;
  const output = isNewFormat ? block.data.output : block.output;
  const resources = block.resources;
  const tokens = block.tokens;

  const statusColor = status === "success" || status === "completed" ? T.green :
    status === "failed" ? T.red : T.blue;
  const iconFn = TOOL_ICONS[toolId] || Icons.puzzle;
  const isRunning = status === "running";

  return (
    <div style={{
      margin: "6px 0", borderRadius: T.radius.md, overflow: "hidden",
      background: T.bg3, border: `1px solid ${T.border2}`,
    }}>
      {/* Collapsed header */}
      <div
        onClick={onToggle}
        style={{
          display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
          cursor: "pointer", transition: "background 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = T.bg4; }}
        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
      >
        <div style={{
          width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
          background: statusColor + "18", border: `2px solid ${statusColor}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          ...(isRunning ? { animation: "pulse 2s ease infinite" } : {}),
        }}>
          {status === "success" || status === "completed" ? Icons.check(10, statusColor) :
            status === "failed" ? Icons.x(10, statusColor) :
              Icons.loader(10, statusColor)}
        </div>
        <div style={{
          width: 22, height: 22, borderRadius: T.radius.sm, background: T.bg2,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          {iconFn(12, T.text2)}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, flex: 1 }}>
          {isToolUse ? "🔧 " : isToolResult ? "📥 " : ""}{toolName}
        </span>
        <StatusBadge status={status === "completed" ? "success" : status} />
        <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3 }}>
          {block.duration || (isNewFormat && resources?.duration) || ""}
        </span>
        <span style={{
          transition: "transform 0.2s", display: "flex",
          transform: expanded ? "rotate(90deg)" : "rotate(0deg)",
        }}>
          {Icons.chevRight(12, T.text3)}
        </span>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div style={{ borderTop: `1px solid ${T.border2}`, animation: "fadeIn 0.2s ease" }}>
          {/* Tab bar */}
          <div style={{
            display: "flex", gap: 0, padding: "0 14px",
            background: T.bg2, borderBottom: `1px solid ${T.border1}`,
          }}>
            {[
              { id: "io", label: "输入/输出" },
              { id: "logs", label: "日志" },
              { id: "resources", label: "资源" },
              { id: "llm", label: "LLM" },
            ].map(tab => {
              const active = (activeTab || "io") === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={(e) => { e.stopPropagation(); onTabChange(tab.id); }}
                  style={{
                    padding: "8px 14px", fontSize: 11, fontWeight: active ? 600 : 400,
                    color: active ? T.blue : T.text3, border: "none", cursor: "pointer",
                    background: "transparent",
                    borderBottom: active ? `2px solid ${T.blue}` : "2px solid transparent",
                    transition: "all 0.15s", fontFamily: T.font.sans,
                  }}
                >{tab.label}</button>
              );
            })}
          </div>

          {/* Tab content */}
          <div style={{ padding: 14 }}>
            {(activeTab || "io") === "io" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div style={{ padding: 12, background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: T.text3, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>输入</div>
                  <pre style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text1, lineHeight: 1.5, whiteSpace: "pre-wrap", margin: 0 }}>
                    {JSON.stringify(input, null, 2)}
                  </pre>
                </div>
                <div style={{ padding: 12, background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: T.text3, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.05em" }}>输出</div>
                  <pre style={{ fontSize: 11, fontFamily: T.font.mono, color: output ? T.green : T.text3, lineHeight: 1.5, whiteSpace: "pre-wrap", margin: 0 }}>
                    {output ? JSON.stringify(output, null, 2) : "执行中..."}
                  </pre>
                </div>
              </div>
            )}

            {(activeTab || "io") === "logs" && (
              <div style={{ background: "#000", borderRadius: T.radius.md, overflow: "hidden" }}>
                <div style={{
                  padding: "6px 12px", background: "#111", borderBottom: `1px solid ${T.border1}`,
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FF5F57" }} />
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#FFBD2E" }} />
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#28C840" }} />
                  </div>
                  <span style={{ fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>{toolName}</span>
                </div>
                <pre style={{
                  padding: 12, fontSize: 11, fontFamily: T.font.mono, color: T.text2,
                  lineHeight: 1.6, whiteSpace: "pre-wrap", margin: 0, maxHeight: 160, overflow: "auto",
                }}>{block.logs || (isNewFormat ? `Tool: ${toolName}\nStatus: ${status}` : "")}</pre>
              </div>
            )}

            {(activeTab || "io") === "resources" && resources && (
              <div>
                {[
                  { l: "CPU 时间", v: resources.duration ? `${resources.cpu}s` : `${resources.cpu || 0}s`, c: T.blue },
                  { l: "内存峰值", v: `${resources.mem || 0} MB`, c: T.purple },
                ].map((r, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between", padding: "8px 0",
                    borderBottom: i < 1 ? `1px solid ${T.border1}` : "none",
                  }}>
                    <span style={{ fontSize: 12, color: T.text3 }}>{r.l}</span>
                    <span style={{ fontSize: 12, fontFamily: T.font.mono, color: r.c, fontWeight: 600 }}>{r.v}</span>
                  </div>
                ))}
              </div>
            )}

            {(activeTab || "io") === "llm" && tokens && (
              <div>
                {[
                  { l: "模型", v: tokens.model || "-" },
                  { l: "Prompt Tokens", v: tokens.prompt?.toLocaleString() || "0" },
                  { l: "Completion Tokens", v: tokens.completion?.toLocaleString() || "0" },
                ].map((r, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between", padding: "8px 0",
                    borderBottom: i < 2 ? `1px solid ${T.border1}` : "none",
                  }}>
                    <span style={{ fontSize: 12, color: T.text3 }}>{r.l}</span>
                    <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text1 }}>{r.v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── TypingIndicator ─────────────────────────────────────────
function TypingIndicator({ agentName, agentColor }) {
  return (
    <div style={{ display: "flex", gap: 10, padding: "8px 0", alignItems: "flex-start" }}>
      <div style={{
        width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
        background: `linear-gradient(135deg, ${agentColor}, ${agentColor}88)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, fontWeight: 600, color: "#fff",
      }}>{agentName[0]}</div>
      <div style={{
        padding: "10px 14px", background: T.bg2, borderRadius: "4px 12px 12px 12px",
        border: `1px solid ${T.border1}`, display: "flex", gap: 4, alignItems: "center",
      }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{
            width: 5, height: 5, borderRadius: "50%", background: T.text3,
            animation: `typingDot 1.2s infinite ${i * 0.2}s`,
          }} />
        ))}
      </div>
    </div>
  );
}

// ── Block Renderer ──────────────────────────────────────────
// 支持新旧两种数据格式:
// 旧格式: { type: "text", content: "..." }
// 新格式: { type: "text", data: { content: "..." } }
function BlockRenderer({ block, blockId, expandedSkills, skillTabs, expandedThinking, setExpandedSkills, setSkillTabs, setExpandedThinking }) {
  // 兼容新旧格式 - 提取数据
  const getBlockData = () => {
    if (block.data !== undefined) return block.data;
    // 旧格式直接返回 block
    return block;
  };

  const data = getBlockData();

  switch (block.type) {
    case "text":
      return (
        <div style={{ fontSize: 13, color: T.text0, lineHeight: 1.7, margin: "4px 0" }}>
          {formatText(data.content)}
        </div>
      );
    case "thinking":
      return (
        <ThinkingBlock
          content={data.content}
          expanded={!!expandedThinking[blockId]}
          onToggle={() => setExpandedThinking(prev => ({ ...prev, [blockId]: !prev[blockId] }))}
        />
      );
    // 支持旧格式 skill 和新格式 tool_use/tool_result
    case "skill":
    case "tool_use":
    case "tool_result":
      return (
        <ToolBlock
          block={block}
          expanded={!!expandedSkills[blockId]}
          activeTab={skillTabs[blockId] || "io"}
          onToggle={() => setExpandedSkills(prev => ({ ...prev, [blockId]: !prev[blockId] }))}
          onTabChange={(tab) => setSkillTabs(prev => ({ ...prev, [blockId]: tab }))}
        />
      );
    case "subagent_invocation":
      return (
        <SubAgentBlock
          block={block}
          blockId={blockId}
          expanded={!!expandedSkills[blockId]}
          activeTab={skillTabs[blockId] || "result"}
          onToggle={() => setExpandedSkills(prev => ({ ...prev, [blockId]: !prev[blockId] }))}
          onTabChange={(tab) => setSkillTabs(prev => ({ ...prev, [blockId]: tab }))}
        />
      );
    case "canvas":
      return <CanvasBlock canvas={data} />;
    case "approval":
    case "approval_request":
      return <ApprovalBlock approval={data} />;
    case "approval_response":
      // 审批响应块 - 简洁展示
      return (
        <div style={{
          margin: "6px 0", padding: "10px 14px", borderRadius: T.radius.md,
          background: T.greenGlow, border: `1px solid ${T.green}30`,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          {Icons.checkCircle(14, T.green)}
          <span style={{ fontSize: 12, color: T.green, fontWeight: 500 }}>
            已响应审批请求
          </span>
        </div>
      );
    case "tool_error":
      // 工具执行错误块
      return (
        <div style={{
          margin: "6px 0", padding: "12px 16px", borderRadius: T.radius.md,
          background: T.redGlow, border: `1px solid ${T.red}40`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            {Icons.xCircle(14, T.red)}
            <span style={{ fontSize: 12, fontWeight: 600, color: T.red }}>工具执行错误</span>
          </div>
          <div style={{ fontSize: 12, color: T.text1, marginBottom: 4 }}>
            <strong>{data.tool?.name || data.tool?.id}</strong>: {data.error}
          </div>
          {data.suggestion && (
            <div style={{ fontSize: 11, color: T.text3 }}>
              💡 建议: {data.suggestion}
            </div>
          )}
        </div>
      );
    case "file":
    case "resource":
      // 支持旧格式 file 和新格式 resource
      return <FileBlock file={data.type === "resource" ? data.data : data} />;
    default:
      return null;
  }
}

// ── UserTurn ────────────────────────────────────────────────
function UserTurn({ turn, index }) {
  return (
    <div style={{
      display: "flex", justifyContent: "flex-end", marginBottom: 24,
      animation: `fadeUp 0.3s ease ${index * 0.05}s both`,
    }}>
      <div style={{ maxWidth: "75%" }}>
        <div style={{ fontSize: 11, color: T.text3, marginBottom: 4, textAlign: "right" }}>
          {turn.timestamp}
        </div>
        {turn.blocks.map((block, bi) => (
          <div key={bi} style={{
            padding: "10px 14px", borderRadius: "12px 12px 4px 12px",
            background: T.blue + "20", border: `1px solid ${T.blue}30`,
            fontSize: 13, color: T.text0, lineHeight: 1.6, whiteSpace: "pre-wrap",
          }}>
            {block.content}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── AgentTurn ───────────────────────────────────────────────
function AgentTurn({ turn, run, index, expandedSkills, skillTabs, expandedThinking, setExpandedSkills, setSkillTabs, setExpandedThinking }) {
  return (
    <div style={{
      display: "flex", gap: 10, marginBottom: 24, alignItems: "flex-start",
      animation: `fadeUp 0.3s ease ${index * 0.05}s both`,
    }}>
      {/* Agent avatar */}
      <div style={{
        width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
        background: `linear-gradient(135deg, ${run.agentColor}, ${run.agentColor}88)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, fontWeight: 600, color: "#fff",
      }}>{run.agent[0]}</div>

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>
          <span style={{ color: run.agentColor, fontWeight: 500 }}>{run.agent}</span>
          {" · "}{turn.timestamp}
          {turn.inProgress && (
            <span style={{
              display: "inline-block", width: 6, height: 6, borderRadius: "50%",
              background: T.green, marginLeft: 6, animation: "pulse 2s ease infinite",
              verticalAlign: "middle",
            }} />
          )}
        </div>
        <div style={{
          borderLeft: `2px solid ${run.agentColor}20`, paddingLeft: 14,
        }}>
          {turn.blocks.map((block, bi) => {
            const blockId = `${turn.id}-${bi}`;
            return (
              <BlockRenderer
                key={blockId}
                block={block}
                blockId={blockId}
                expandedSkills={expandedSkills}
                skillTabs={skillTabs}
                expandedThinking={expandedThinking}
                setExpandedSkills={setExpandedSkills}
                setSkillTabs={setSkillTabs}
                setExpandedThinking={setExpandedThinking}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── Sidebar Cards ───────────────────────────────────────────
const cardStyle = {
  background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
  padding: 16, marginBottom: 12,
};
const cardTitle = { fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 12 };

const TRIGGER_TYPE_LABELS = {
  manual: "手动发起",
  scheduled: "定时触发（服务账号）",
  event: "事件触发（事件 Actor）",
};

function OverviewCard({ run, conversationData }) {
  // 对话消息总览
  const messages = conversationData?.messages || run.conversation || [];
  const turnCount = messages.length;

  // 判断该 run 的 agent 是否依赖 userContext.required 的 MCP Server
  const agentToolIds = (AGENT_TOOL_BINDINGS[run.agentId]?.tools || []);
  const ucResult = checkUserContextRequirements(agentToolIds, MCP_SERVERS, {});
  const isScheduled = run.triggerType === "scheduled";
  const showSchedUcWarn = isScheduled && ucResult.affectedServers.length > 0;

  return (
    <div style={cardStyle}>
      <div style={cardTitle}>执行概览</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 14 }}>
        {[
          { l: "总 Token", v: (run.totalTokens || run.usage?.totalTokens || 0).toLocaleString(), c: T.blue },
          { l: "总耗时", v: run.totalDuration || run.usage?.duration || "-", c: T.purple },
          { l: "总费用", v: run.totalCost || run.usage?.cost || "-", c: T.green },
          { l: "对话轮次", v: `${turnCount} 轮`, c: T.yellow },
        ].map((s, i) => (
          <div key={i} style={{
            padding: 10, background: T.bg1, borderRadius: T.radius.md,
            border: `1px solid ${T.border1}`,
          }}>
            <div style={{ fontSize: 10, color: T.text3, marginBottom: 4 }}>{s.l}</div>
            <div style={{ fontSize: 15, fontWeight: 700, fontFamily: T.font.mono, color: s.c }}>{s.v}</div>
          </div>
        ))}
      </div>
      {[
        { l: "状态", v: run.status },
        { l: "模型", v: run.model || run.usage?.model || "-" },
        { l: "触发方式", v: TRIGGER_TYPE_LABELS[run.triggerType] || "手动发起" },
        { l: "开始时间", v: run.startedAt },
        { l: "完成时间", v: run.completedAt || "进行中" },
      ].map((r, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between", padding: "5px 0",
          borderBottom: i < 4 ? `1px solid ${T.border1}` : "none",
        }}>
          <span style={{ fontSize: 11, color: T.text3 }}>{r.l}</span>
          <span style={{ fontSize: 11, color: i === 2 && isScheduled ? T.yellow : T.text1, fontFamily: T.font.mono }}>{r.v}</span>
        </div>
      ))}
      {/* 定时任务 + 需 UserContext 的 MCP Server 警告 */}
      {showSchedUcWarn && (
        <div style={{
          marginTop: 10, padding: "8px 10px", borderRadius: T.radius.sm,
          background: T.yellow + "12", border: `1px solid ${T.yellow}30`,
          fontSize: 11, color: T.yellow, display: "flex", gap: 6, alignItems: "flex-start",
        }}>
          {Icons.alertTriangle(12, T.yellow)}
          <span>
            定时任务以服务账号身份执行，若 Agent 调用了{" "}
            <strong>{ucResult.affectedServers.map(s => s.name).join("、")}</strong>，
            该 Server 需要用户 Token，实际调用将被拦截。
          </span>
        </div>
      )}
      {isScheduled && run.serviceAccount && (
        <div style={{ marginTop: 8, fontSize: 11, color: T.text3 }}>
          服务账号：<code style={{ fontFamily: T.font.mono, fontSize: 11, color: T.text2 }}>{run.serviceAccount}</code>
        </div>
      )}
    </div>
  );
}

function SkillSummaryCard({ run, conversationData }) {
  // 从对话消息中汇总工具执行情况
  const messages = conversationData?.messages || run.conversation || [];
  const skills = [];

  // 从消息中提取 skill/tool 块
  messages.forEach(msg => {
    if (msg.role === "assistant") {
      const blocks = msg.content || msg.blocks || [];
      blocks.forEach(block => {
        // 兼容新旧格式
        const toolName = block.data?.tool?.name || block.data?.tool?.id || block.skill;
        const status = block.status || (block.type === "tool_result" ? "completed" : "pending");
        if (block.type === "skill" || block.type === "tool_use" || block.type === "tool_result") {
          skills.push({
            name: toolName,
            status: status,
            duration: block.duration || block.resources?.duration || "-"
          });
        }
      });
    }
  });

  // 去重
  const uniqueSkills = [];
  const seen = new Set();
  skills.forEach(s => {
    if (!seen.has(s.name)) {
      seen.add(s.name);
      uniqueSkills.push(s);
    }
  });

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={cardTitle}>技能执行</div>
        <span style={{ fontSize: 11, color: T.text3 }}>共 {uniqueSkills.length} 次</span>
      </div>
      {uniqueSkills.map((s, i) => {
        const iconFn = TOOL_ICONS[s.name] || Icons.puzzle;
        const statusColor = s.status === "success" || s.status === "completed" ? T.green : s.status === "failed" ? T.red : T.blue;
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 8, padding: "6px 0",
            borderBottom: i < uniqueSkills.length - 1 ? `1px solid ${T.border1}` : "none",
          }}>
            <div style={{
              width: 20, height: 20, borderRadius: T.radius.sm, background: T.bg3,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {iconFn(11, T.text2)}
            </div>
            <span style={{ fontSize: 12, color: T.text1, flex: 1 }}>{s.name}</span>
            <span style={{
              width: 6, height: 6, borderRadius: "50%", background: statusColor,
              ...(s.status === "running" ? { animation: "pulse 2s ease infinite" } : {}),
            }} />
            <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3 }}>{s.duration}</span>
          </div>
        );
      })}
    </div>
  );
}

function FileOpsCard({ run }) {
  // 执行审计：文件操作
  const fileOps = run.fileOps || run.audit?.fileOps || [];
  if (!fileOps || fileOps.length === 0) return null;
  return (
    <div style={cardStyle}>
      <div style={cardTitle}>文件操作</div>
      <div style={{ maxHeight: 180, overflow: "auto" }}>
        {fileOps.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 8, padding: "4px 0", fontSize: 11, alignItems: "center" }}>
            <Badge color={f.action === "read" ? T.blue : T.green}>{f.action}</Badge>
            <span style={{
              fontFamily: T.font.mono, color: T.text2, overflow: "hidden",
              textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1,
            }}>{f.path}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkReqsCard({ run }) {
  // 执行审计：网络请求
  const networkReqs = run.networkReqs || run.audit?.networkReqs || [];
  if (!networkReqs || networkReqs.length === 0) return null;
  return (
    <div style={cardStyle}>
      <div style={cardTitle}>网络请求</div>
      {networkReqs.map((n, i) => (
        <div key={i} style={{
          display: "flex", gap: 8, padding: "4px 0", fontSize: 11, alignItems: "center",
        }}>
          <Badge color={T.green}>{n.method}</Badge>
          <span style={{ fontFamily: T.font.mono, color: T.text2, flex: 1 }}>{n.domain}</span>
          <span style={{ fontFamily: T.font.mono, color: T.text3 }}>{n.status} · {n.size}</span>
        </div>
      ))}
    </div>
  );
}

// ── UserContextCard ──────────────────────────────────────────
// 展示当前 Run 所依赖的 userContext.required MCP Server 及注入状态
function UserContextCard({ run }) {
  const agentToolIds = AGENT_TOOL_BINDINGS[run.agentId]?.tools || [];
  // 找出所有需要 userContext 的 MCP Server
  const requiredServers = MCP_SERVERS.filter(srv =>
    srv.userContext?.required &&
    srv.tools.some(tid => agentToolIds.includes(tid))
  );

  if (requiredServers.length === 0) return null;

  // 模拟：scheduled run 无 token，manual run 有 token
  const hasUserToken = run.triggerType !== "scheduled";

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div style={cardTitle}>UserContext 注入状态</div>
        <span style={{
          fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 4,
          background: hasUserToken ? T.green + "15" : T.red + "15",
          border: `1px solid ${hasUserToken ? T.green : T.red}30`,
          color: hasUserToken ? T.green : T.red,
        }}>
          {hasUserToken ? "Token 已携带" : "无 Token"}
        </span>
      </div>
      {requiredServers.map((srv, i) => (
        <div key={srv.id} style={{
          display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 0",
          borderBottom: i < requiredServers.length - 1 ? `1px solid ${T.border1}` : "none",
        }}>
          <div style={{
            marginTop: 2, width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
            background: hasUserToken ? T.green : T.red,
          }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: T.text0 }}>{srv.name}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
              <span style={{
                fontSize: 10, padding: "1px 6px", borderRadius: 3,
                background: T.bg3, color: T.text3, fontFamily: T.font.mono,
              }}>
                {srv.userContext.mechanism === "env" ? "env" : "header"}
              </span>
              <code style={{ fontSize: 10, fontFamily: T.font.mono, color: T.cyan }}>
                {srv.userContext.mechanism === "env"
                  ? srv.userContext.envVarName
                  : srv.userContext.headerName}
              </code>
            </div>
          </div>
          {!hasUserToken && (
            <span style={{ fontSize: 10, color: T.red, display: "flex", alignItems: "center", gap: 3 }}>
              {Icons.xCircle(11, T.red)} 将拦截
            </span>
          )}
        </div>
      ))}
      {!hasUserToken && (
        <div style={{
          marginTop: 8, padding: "6px 8px", borderRadius: T.radius.sm,
          background: T.red + "10", border: `1px solid ${T.red}20`,
          fontSize: 10, color: T.red,
        }}>
          发送「测试uc拦截」可触发拦截模拟
        </div>
      )}
    </div>
  );
}

// ── Main Page Component ─────────────────────────────────────
export default function ConversationDetailPage() {
  const { id: routeId } = useParams();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const idCounterRef = useRef(1);

  const [expandedSkills, setExpandedSkills] = useState({});
  const [skillTabs, setSkillTabs] = useState({});
  const [expandedThinking, setExpandedThinking] = useState({});
  const [inputText, setInputText] = useState("");
  const [localConversation, setLocalConversation] = useState(null);
  const [isTyping, setIsTyping] = useState(false);

  // 统一入口：路由参数优先视为 Conversation ID，兼容旧 Run ID 深链
  const allRuns = Object.values(CONVERSATION_RUNS);
  const allConversations = Object.values(CONVERSATIONS);
  const runFromRoute = CONVERSATION_RUNS[routeId] || null;
  const conversationFromRoute = CONVERSATIONS[routeId] || null;

  const requestedConversationId = conversationFromRoute?.id || runFromRoute?.conversationId || null;
  const defaultConversation = allConversations[0] || null;
  let conversationData = (requestedConversationId ? CONVERSATIONS[requestedConversationId] : null) || defaultConversation;

  const linkedRuns = conversationData
    ? allRuns
      .filter((runItem) => runItem.conversationId === conversationData.id)
      .sort((a, b) => (b.startedAt || "").localeCompare(a.startedAt || ""))
    : [];

  let run = runFromRoute || linkedRuns[0] || null;

  // 对仅有 Conversation、没有 Run 的数据做降级兼容
  if (!run && conversationData) {
    const inProgress = (conversationData.messages || []).some((m) => m.inProgress);
    const startedAt = conversationData.createdAt
      ? conversationData.createdAt.replace("T", " ").replace("Z", "")
      : "-";
    const completedAt = inProgress
      ? null
      : (conversationData.updatedAt ? conversationData.updatedAt.replace("T", " ").replace("Z", "") : null);
    const inferredStatus = conversationData.status === "completed"
      ? "success"
      : (conversationData.status || (inProgress ? "running" : "success"));
    const firstMessageChannel = conversationData.messages?.[0]?.metadata?.channel;

    run = {
      id: `RUN-${conversationData.id}`,
      conversationId: conversationData.id,
      agentId: conversationData.agentId,
      agent: conversationData.agentName,
      agentColor: conversationData.agentColor,
      channel: firstMessageChannel || "Web",
      user: conversationData.user || "未知用户",
      status: inferredStatus,
      startedAt,
      completedAt,
      totalTokens: 0,
      totalCost: "-",
      totalDuration: "-",
      model: "-",
      fileOps: [],
      networkReqs: [],
      conversation: [],
      usage: { totalTokens: 0, cost: "-", duration: "-", model: "-" },
      audit: { fileOps: [], networkReqs: [] },
    };
  }

  const conversationId = conversationData?.id || run?.conversationId || requestedConversationId || routeId;
  const usesConversationModel = !!conversationData;

  // 获取消息列表
  const messages = useMemo(() => {
    if (localConversation) return localConversation;
    if (conversationData) return conversationData.messages;
    if (run?.conversation) return run.conversation;
    return [];
  }, [localConversation, conversationData, run]);

  useEffect(() => {
    const maxNumericId = messages.reduce((max, msg) => {
      if (typeof msg?.id !== "string") return max;
      const numericPart = Number(msg.id.split("-").pop());
      return Number.isFinite(numericPart) ? Math.max(max, numericPart) : max;
    }, 0);
    idCounterRef.current = Math.max(idCounterRef.current, maxNumericId + 1);
  }, [messages]);

  const nextLocalId = (prefix) => `${prefix}-${idCounterRef.current++}`;

  const isRunning = run?.status === "running";
  const lastMessage = messages[messages.length - 1];
  const showTyping = isRunning && (lastMessage?.inProgress || isTyping);

  // Auto-scroll on conversation change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, isTyping]);

  const handleSend = () => {
    const userInput = inputText.trim();
    if (!userInput) return;

    // 构建新消息
    const newMessage = {
      id: nextLocalId("msg"),
      role: "user",
      timestamp: new Date().toISOString(),
      content: [
        { type: "text", data: { content: userInput } }
      ],
      metadata: { channel: run.channel || "飞书" }
    };

    let nextConversation = null;

    // 根据格式添加消息
    if (usesConversationModel) {
      const baseMessages = localConversation || conversationData.messages || [];
      nextConversation = [...baseMessages, newMessage];
      setLocalConversation(nextConversation);
    } else {
      const baseTurns = localConversation || run.conversation || [];
      nextConversation = [
        ...baseTurns,
        {
          id: `turn-${baseTurns.length + 1}`,
          role: "user",
          timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
          blocks: [{ type: "text", content: userInput }],
        },
      ];
      setLocalConversation(nextConversation);
    }

    setInputText("");
    setIsTyping(true);

    // Simulate agent response
    setTimeout(() => {
      setIsTyping(false);

      // --- Runtime Gate Mock ---
      let gateResult = { allowed: true };
      let runtimeToolId = "data-analysis";
      const agentPolicy = AGENT_POLICIES.find(p => p.agentId === run.agentId);
      const agentAllowedToolIds = AGENT_TOOL_BINDINGS[run.agentId]?.tools || [];
      const bindingsForAgent = SKILL_BINDINGS[run.agentId] || {};
      const targetDomain = extractTargetDomain(userInput);
      const preferredNetworkToolId = ["web-fetch", "web-search"].find(tid => agentAllowedToolIds.includes(tid));

      if (userInput.includes("测试uc拦截") || userInput.includes("test uc block")) {
        // P1: 模拟 UserContext Token Missing 拦截
        const agentToolIds = AGENT_TOOL_BINDINGS[run.agentId]?.tools || [];
        const ucCheck = checkUserContextRequirements(agentToolIds, MCP_SERVERS, { userToken: null });
        const blockedServerName = ucCheck.affectedServers[0]?.name || "MCP Server";
        gateResult = {
          allowed: false,
          reasonCode: BINDING_REASON_CODES.USERCONTEXT_TOKEN_MISSING,
          reasonDetail: `调用 "${blockedServerName}" 需要用户 Token，但当前 session 未携带有效身份（定时任务或匿名触发）。请确认触发身份配置。`,
          affectedServer: ucCheck.affectedServers[0],
        };
      } else if (userInput.includes("测试拦截") || userInput.includes("test block")) {
        gateResult = {
          allowed: false,
          reasonCode: BINDING_REASON_CODES.AGENT_MISSING_TOOL,
          reasonDetail: "Tool \"data-analysis\" is not in Agent's allowlist (Mocked rejection)"
        };
      } else {
        runtimeToolId = (targetDomain && preferredNetworkToolId)
          ? preferredNetworkToolId
          : (agentAllowedToolIds[0] || "file-read");
        const bindingState = bindingsForAgent[runtimeToolId] || bindingsForAgent["data-analysis"] || { status: "active" };

        gateResult = evaluateToolInvocation({
          agentId: run.agentId,
          skillId: runtimeToolId,
          toolId: runtimeToolId,
          tenantPolicy: TENANT_POLICY,
          agentPolicy,
          agentAllowedToolIds,
          skillAllowedToolResolution: { requiredToolIds: [runtimeToolId] },
          bindingState,
          context: { targetDomain }
        });
      }

      if (!gateResult.allowed) {
        const toolLabel = toolLabelFromId(runtimeToolId);
        const errorBlock = {
          type: "tool_error",
          id: nextLocalId("error"),
          data: {
            tool: toolLabel,
            error: `Runtime blocked [${gateResult.reasonCode}]: ${gateResult.reasonDetail}`,
            suggestion: "Please check policy settings or request permissions."
          }
        };

        if (usesConversationModel) {
          const withAgent = [...(nextConversation || [])];
          withAgent.push({
            id: nextLocalId("msg"),
            role: "assistant",
            timestamp: new Date().toISOString(),
            content: [
              { type: "text", data: { content: "I encountered a policy block while trying to use the tool." } },
              errorBlock
            ]
          });
          setLocalConversation(withAgent);
        } else {
          const newConvo = [...(nextConversation || [])];
          newConvo.push({
            id: `turn-${newConvo.length + 1}`,
            role: "agent",
            timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
            blocks: [
              { type: "text", content: "I encountered a policy block while trying to use the tool." },
              {
                type: "skill", skill: runtimeToolId, status: "failed", duration: "0ms",
                input: { query: userInput }, output: { error: `Runtime blocked [${gateResult.reasonCode}]: ${gateResult.reasonDetail}` },
              },
            ],
          });
          setLocalConversation(newConvo);
        }
        return;
      }
      // --- End Runtime Gate Mock ---

      if (usesConversationModel) {
        // 新格式响应
        const withAgent = [...(nextConversation || [])];
        const toolLabel = toolLabelFromId(runtimeToolId);
        withAgent.push({
          id: nextLocalId("msg"),
          role: "assistant",
          timestamp: new Date().toISOString(),
          inProgress: true,
          content: [
            { type: "text", data: { content: "收到，正在处理您的请求..." } },
            {
              type: "tool_use",
              id: nextLocalId("tool"),
              data: {
                tool: toolLabel,
                input: { query: userInput }
              },
              status: "running"
            },
          ],
          metadata: { model: run.model || "claude-sonnet-4-5" }
        });
        setLocalConversation(withAgent);
      } else {
        // 旧格式响应
        const newConvo = [...(nextConversation || [])];
        newConvo.push({
          id: `turn-${newConvo.length + 1}`,
          role: "agent",
          timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
          inProgress: true,
          blocks: [
            { type: "text", content: "收到，正在处理您的请求..." },
            {
              type: "skill", skill: runtimeToolId, status: "running", duration: "...",
              input: { query: userInput }, output: null,
              logs: "Processing request...", resources: { cpu: 0.5, mem: 128 },
              tokens: { prompt: 500, completion: 0, model: "claude-sonnet-4-5" },
            },
          ],
        });
        setLocalConversation(newConvo);
      }
    }, 2000);
  };

  const completedLabel = run.completedAt
    ? (run.completedAt.includes(" ") ? run.completedAt.split(" ")[1] : run.completedAt.replace("T", " ").replace("Z", ""))
    : null;
  const durationLabel = run.totalDuration || run.usage?.duration;

  return (
    <div style={{ animation: "fadeUp 0.4s ease", height: "100%", display: "flex", flexDirection: "column" }}>
      {/* ── Page Header ── */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 20, flexShrink: 0 }}>
        <button
          onClick={() => navigate("/conversations")}
          style={{
            background: T.bg3, border: `1px solid ${T.border2}`, borderRadius: T.radius.md,
            padding: 7, cursor: "pointer", display: "flex", marginTop: 2,
          }}
        >
          {Icons.arrowLeft(16, T.text2)}
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <h1 style={{ fontSize: 20, fontWeight: 700, color: T.text0 }}>对话 {conversationId}</h1>
            <StatusBadge status={run.status} />
          </div>
          {conversationData?.title && (
            <div style={{ fontSize: 13, color: T.text2, marginBottom: 4 }}>{conversationData.title}</div>
          )}
          <p style={{ fontSize: 12, color: T.text3 }}>
            <span
              style={{ color: run.agentColor, fontWeight: 500, cursor: "pointer" }}
              onClick={() => navigate(`/agents/${run.agentId}`)}
            >{run.agent}</span>
            {" · "}{run.channel} · {run.user} · {run.startedAt}
            {completedLabel && ` ~ ${completedLabel}`}
            {durationLabel && ` (${durationLabel})`}
          </p>
        </div>
      </div>

      {/* ── Main Layout: Conversation + Sidebar ── */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 300px", gap: 16,
        flex: 1, minHeight: 0,
      }}>
        {/* Left: Conversation Panel */}
        <div style={{
          display: "flex", flexDirection: "column",
          background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
          overflow: "hidden",
        }}>
          {/* Scrollable conversation */}
          <div style={{ flex: 1, overflow: "auto", padding: 24 }}>
            {messages.map((msg, i) => {
              // 兼容新旧格式
              // 新格式: msg.content = ContentBlock[]
              // 旧格式: msg.blocks = ContentBlock[]
              const blocks = msg.content || msg.blocks || [];
              const timestamp = msg.timestamp;
              const role = msg.role;
              const inProgress = msg.inProgress;

              // 格式化时间戳
              let displayTime = timestamp;
              if (timestamp && timestamp.includes("T")) {
                try {
                  const date = new Date(timestamp);
                  displayTime = date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
                } catch {
                  displayTime = timestamp;
                }
              }

              if (role === "user") {
                return (
                  <div key={msg.id || i} style={{
                    display: "flex", justifyContent: "flex-end", marginBottom: 24,
                    animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
                  }}>
                    <div style={{ maxWidth: "75%" }}>
                      <div style={{ fontSize: 11, color: T.text3, marginBottom: 4, textAlign: "right" }}>
                        {displayTime}
                      </div>
                      {blocks.map((block, bi) => {
                        // 兼容新旧格式
                        const content = block.data?.content || block.content;
                        return (
                          <div key={bi} style={{
                            padding: "10px 14px", borderRadius: "12px 12px 4px 12px",
                            background: T.blue + "20", border: `1px solid ${T.blue}30`,
                            fontSize: 13, color: T.text0, lineHeight: 1.6, whiteSpace: "pre-wrap",
                          }}>
                            {content}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              // Assistant 消息
              return (
                <div key={msg.id || i} style={{
                  display: "flex", gap: 10, marginBottom: 24, alignItems: "flex-start",
                  animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
                }}>
                  {/* Agent avatar */}
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                    background: `linear-gradient(135deg, ${run.agentColor}, ${run.agentColor}88)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 600, color: "#fff",
                  }}>{run.agent[0]}</div>

                  {/* Content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>
                      <span style={{ color: run.agentColor, fontWeight: 500 }}>{run.agent}</span>
                      {" · "}{displayTime}
                      {inProgress && (
                        <span style={{
                          display: "inline-block", width: 6, height: 6, borderRadius: "50%",
                          background: T.green, marginLeft: 6, animation: "pulse 2s ease infinite",
                          verticalAlign: "middle",
                        }} />
                      )}
                    </div>
                    <div style={{
                      borderLeft: `2px solid ${run.agentColor}20`, paddingLeft: 14,
                    }}>
                      {blocks.map((block, bi) => {
                        const blockId = `${msg.id || i}-${bi}`;
                        return (
                          <BlockRenderer
                            key={blockId}
                            block={block}
                            blockId={blockId}
                            expandedSkills={expandedSkills}
                            skillTabs={skillTabs}
                            expandedThinking={expandedThinking}
                            setExpandedSkills={setExpandedSkills}
                            setSkillTabs={setSkillTabs}
                            setExpandedThinking={setExpandedThinking}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
            {showTyping && (
              <TypingIndicator agentName={run.agent} agentColor={run.agentColor} />
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input bar for running conversations */}
          {isRunning && (
            <div style={{
              padding: "12px 16px", borderTop: `1px solid ${T.border1}`, background: T.bg1,
              flexShrink: 0,
            }}>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <textarea
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="继续对话..."
                  rows={1}
                  style={{
                    flex: 1, resize: "none", border: `1px solid ${T.border2}`,
                    borderRadius: T.radius.md, padding: "10px 14px", background: T.bg2,
                    color: T.text0, fontSize: 13, fontFamily: T.font.sans,
                    outline: "none", lineHeight: 1.5,
                  }}
                  onInput={e => {
                    e.target.style.height = "auto";
                    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
                  }}
                />
                <button
                  onClick={handleSend}
                  disabled={!inputText.trim()}
                  style={{
                    width: 36, height: 36, borderRadius: T.radius.md, border: "none",
                    background: inputText.trim() ? T.blue : T.bg3,
                    cursor: inputText.trim() ? "pointer" : "default",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.15s", flexShrink: 0,
                  }}
                >
                  {Icons.send(14, inputText.trim() ? "#fff" : T.text3)}
                </button>
              </div>
              <div style={{ fontSize: 10, color: T.text3, marginTop: 4, paddingLeft: 2 }}>
                Enter 发送 · Shift+Enter 换行
              </div>
            </div>
          )}
        </div>

        {/* Right: Sidebar */}
        <div style={{ overflow: "auto", paddingBottom: 16 }}>
          <OverviewCard run={run} conversationData={conversationData} />
          <UserContextCard run={run} />
          <SkillSummaryCard run={run} conversationData={conversationData} />
          <FileOpsCard run={run} />
          <NetworkReqsCard run={run} />
        </div>
      </div>
    </div>
  );
}
