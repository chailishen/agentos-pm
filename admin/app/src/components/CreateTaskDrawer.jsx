import { useState, useRef, useEffect, useCallback } from "react";
import T from "../styles/tokens";
import Icons from "./Icons";
import { AGENTS, CONVERSATION_LIST, CONVERSATIONS, COMMANDS, COMMAND_CATEGORIES } from "../data/agents";
import CommandPalette from "./CommandPalette";
import CommandParamForm from "./CommandParamForm";

const toClockTime = (timestamp) => {
  if (!timestamp) return "--:--";
  if (timestamp.includes("T")) return timestamp.slice(11, 16);
  const match = timestamp.match(/\d{2}:\d{2}/);
  return match ? match[0] : timestamp;
};

const toListTime = (timestamp) => {
  if (!timestamp) return "--";
  if (timestamp.includes("T")) return timestamp.replace("T", " ").replace("Z", "").slice(0, 16);
  return timestamp.slice(0, 16);
};

const extractMessageText = (message) => {
  const blocks = message?.content || [];
  const texts = blocks
    .filter((block) => block.type === "text")
    .map((block) => block.data?.content || block.content)
    .filter((text) => typeof text === "string" && text.trim());
  return texts.join("\n\n");
};

const normalizeBlockData = (block) => (block?.data !== undefined ? block.data : block);

const toDrawerBlock = (block) => {
  const blockData = normalizeBlockData(block);

  if (block.type === "text") {
    const content = blockData?.content || block.content;
    if (typeof content === "string" && content.trim()) {
      return { type: "text", content };
    }
    return null;
  }

  if (block.type === "thinking") {
    const content = blockData?.content || block.content;
    if (typeof content === "string" && content.trim()) {
      return { type: "thinking", content };
    }
    return null;
  }

  if (block.type === "canvas") {
    const canvas = blockData || block.canvas || {
      title: block.title,
      columns: block.columns,
      rows: block.rows,
    };
    if (canvas?.title && Array.isArray(canvas.columns) && Array.isArray(canvas.rows)) {
      return { type: "canvas", canvas };
    }
    return null;
  }

  if (block.type === "approval" || block.type === "approval_request") {
    const approval = blockData || block.approval || block;
    if (approval?.title && Array.isArray(approval.actions)) {
      return {
        type: "approval",
        content: null,
        approval: {
          ...approval,
          status: approval.status || block.status || "pending",
        },
      };
    }
    return null;
  }

  if (block.type === "approval_response") {
    return {
      type: "approval_response",
      approvalResponse: blockData || {},
    };
  }

  if (block.type === "tool_use" || block.type === "tool_result") {
    return {
      type: block.type,
      tool: blockData?.tool || {},
      input: blockData?.input,
      output: blockData?.output,
      status: block.status || (block.type === "tool_result" ? "completed" : "pending"),
      resources: block.resources,
      tokens: block.tokens,
    };
  }

  if (block.type === "tool_error") {
    return {
      type: "tool_error",
      tool: blockData?.tool || {},
      error: blockData?.error || "工具执行失败",
      suggestion: blockData?.suggestion,
    };
  }

  if (block.type === "resource" || block.type === "file") {
    const resource = blockData?.type === "resource" ? blockData?.data : blockData;
    if (resource) {
      return {
        type: "resource",
        resource,
      };
    }
    return null;
  }

  if (block.type === "subagent_invocation") {
    return {
      type: "subagent_invocation",
      subagent: blockData || {},
    };
  }

  return {
    type: "structured",
    blockType: block.type,
    data: blockData,
  };
};

const toDrawerTurns = (conversation) => {
  const turns = [];

  (conversation.messages || []).forEach((message) => {
    const timestamp = toClockTime(message.timestamp);

    if (message.role === "user") {
      const content = extractMessageText(message) || "（此消息包含结构化内容）";
      turns.push({
        id: message.id,
        role: "user",
        content,
        timestamp,
      });
      return;
    }

    const blocks = (message.content || []).map(toDrawerBlock).filter(Boolean);
    if (blocks.length === 0) {
      blocks.push({
        type: "text",
        content: extractMessageText(message) || "（此消息包含结构化内容）",
      });
    }

    turns.push({
      id: message.id,
      role: "agent",
      agentName: conversation.agentName,
      agentColor: conversation.agentColor,
      timestamp,
      blocks,
    });
  });

  return turns;
};

const initialDrawerTurns = Object.fromEntries(
  Object.values(CONVERSATIONS).map((conversation) => [conversation.id, toDrawerTurns(conversation)])
);

// ─── Conversation List (Left Panel) ─────────────────────────────
function ConversationListPanel({ conversations, activeId, onSelect, onNew }) {
  const statusDot = (s) => {
    const c = s === "running" ? T.green : s === "waiting" ? T.yellow : s === "failed" ? T.red : T.text3;
    return <span style={{ width: 6, height: 6, borderRadius: "50%", background: c, flexShrink: 0 }} />;
  };

  return (
    <div style={{
      width: 260, minWidth: 260, borderRight: `1px solid ${T.border1}`, display: "flex",
      flexDirection: "column", background: T.bg1, flexShrink: 0,
    }}>
      <div style={{
        padding: "16px 14px 12px", borderBottom: `1px solid ${T.border1}`,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>对话列表</span>
        <button
          onClick={onNew}
          style={{
            width: 28, height: 28, borderRadius: T.radius.sm, border: `1px solid ${T.border2}`,
            background: T.bg3, cursor: "pointer", display: "flex", alignItems: "center",
            justifyContent: "center",
          }}
          title="新建对话"
        >
          {Icons.plus(13, T.text2)}
        </button>
      </div>
      <div style={{ flex: 1, overflow: "auto", padding: "6px 6px" }}>
        {conversations.map((s) => {
          const active = s.id === activeId;
          return (
            <div
              key={s.id}
              onClick={() => onSelect(s.id)}
              style={{
                padding: "10px 12px", borderRadius: T.radius.md, cursor: "pointer",
                background: active ? T.blue + "14" : "transparent",
                border: `1px solid ${active ? T.blue + "30" : "transparent"}`,
                marginBottom: 2, transition: "all 0.15s",
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = T.bg2; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = active ? T.blue + "14" : "transparent"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                {statusDot(s.status)}
                <span style={{
                  fontSize: 13, fontWeight: active ? 600 : 500,
                  color: active ? T.text0 : T.text1, flex: 1,
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}>{s.title}</span>
                {s.unread > 0 && (
                  <span style={{
                    minWidth: 16, height: 16, borderRadius: 8, background: T.red,
                    fontSize: 10, fontWeight: 700, color: "#fff", display: "flex",
                    alignItems: "center", justifyContent: "center", padding: "0 4px",
                  }}>{s.unread}</span>
                )}
              </div>
              <div style={{
                fontSize: 11, color: T.text3,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                <span style={{ color: s.agentColor, fontWeight: 500 }}>{s.agentName}</span>
                {" · "}{s.createdAt}
              </div>
              <div style={{
                fontSize: 11, color: T.text3, marginTop: 3,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>{s.lastMessage}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Agent Mention Dropdown ────────────────────────────────
function AgentDropdown({ query, onSelect, style }) {
  const filtered = AGENTS.filter(
    (a) => a.status === "running" && (query === "" || a.name.toLowerCase().includes(query.toLowerCase()))
  );
  if (filtered.length === 0) return null;

  return (
    <div style={{
      position: "absolute", bottom: "100%", left: 0, right: 0,
      marginBottom: 4, background: T.bg2, border: `1px solid ${T.border2}`,
      borderRadius: T.radius.md, overflow: "hidden",
      boxShadow: "0 -8px 30px rgba(0,0,0,0.4)", zIndex: 10, ...style,
    }}>
      <div style={{ padding: "8px 12px", fontSize: 11, color: T.text3, borderBottom: `1px solid ${T.border1}` }}>
        选择 Agent
      </div>
      {filtered.map((a) => (
        <div
          key={a.id}
          onClick={() => onSelect(a)}
          style={{
            padding: "8px 12px", cursor: "pointer", display: "flex",
            alignItems: "center", gap: 10, transition: "background 0.1s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = T.bg3; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
        >
          <div style={{
            width: 28, height: 28, borderRadius: "50%",
            background: `linear-gradient(135deg, ${a.color}, ${a.color}88)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 600, color: "#fff", flexShrink: 0,
          }}>{a.name[0]}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: T.text0 }}>{a.name}</div>
            <div style={{ fontSize: 11, color: T.text3 }}>{a.model}</div>
          </div>
          <span style={{
            fontSize: 10, padding: "2px 6px", borderRadius: 4,
            background: T.greenGlow, color: T.green, fontWeight: 500,
          }}>在线</span>
        </div>
      ))}
    </div>
  );
}

// ─── Canvas Block (data table) ─────────────────────────────
function CanvasBlock({ canvas }) {
  return (
    <div style={{
      margin: "8px 0", borderRadius: T.radius.md, overflow: "hidden",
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
                {row.map((cell, ci) => {
                  let cellStyle = {
                    padding: "7px 12px", color: T.text1,
                    borderBottom: ri < canvas.rows.length - 1 ? `1px solid ${T.border1}` : "none",
                    fontFamily: ci === 1 ? T.font.mono : T.font.sans, whiteSpace: "nowrap",
                  };
                  // risk level coloring
                  if (canvas.columns[ci] === "风险等级") {
                    const riskColor = cell === "高" ? T.red : cell === "中" ? T.yellow : T.green;
                    return (
                      <td key={ci} style={cellStyle}>
                        <span style={{
                          padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 600,
                          background: riskColor + "18", color: riskColor,
                        }}>{cell}</span>
                      </td>
                    );
                  }
                  return <td key={ci} style={cellStyle}>{cell}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Approval Block (human-in-the-loop) ────────────────────
const resolveApprovalActionId = (approval) => {
  if (!approval) return null;
  const explicitActionId = approval.actionId || approval.chosenId || approval.selectedActionId || approval.decision;
  if (explicitActionId) return explicitActionId;
  if (approval.status === "pending") return null;
  if (approval.status === "approved") {
    return approval.actions?.find((action) => action.id === "approve")?.id || approval.actions?.[0]?.id || null;
  }
  if (approval.status === "rejected") {
    return approval.actions?.find((action) => action.id === "reject")?.id || approval.actions?.[0]?.id || null;
  }
  return approval.actions?.[0]?.id || null;
};

function ApprovalBlock({ approval, onAction }) {
  const [decided, setDecided] = useState(approval.status !== "pending");
  const [chosenId, setChosenId] = useState(() => resolveApprovalActionId(approval));

  useEffect(() => {
    setDecided(approval.status !== "pending");
    setChosenId(resolveApprovalActionId(approval));
  }, [approval]);

  const handleAction = (actionId) => {
    setDecided(true);
    setChosenId(actionId);
    onAction?.(approval.id, actionId);
  };

  const variantStyle = (v) => {
    if (v === "primary") return { background: T.blue, color: "#fff", border: "none" };
    if (v === "danger") return { background: "transparent", color: T.red, border: `1px solid ${T.red}40` };
    return { background: T.bg3, color: T.text1, border: `1px solid ${T.border2}` };
  };

  return (
    <div style={{
      margin: "8px 0", padding: 16, borderRadius: T.radius.md,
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

const stringifyData = (value) => {
  if (value === undefined || value === null) return "";
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
};

function ThinkingBlock({ content }) {
  return (
    <div style={{
      margin: "8px 0",
      padding: "10px 14px",
      borderRadius: T.radius.md,
      background: T.purpleGlow,
      border: `1px solid ${T.purple}30`,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        {Icons.brain(14, T.purple)}
        <span style={{ fontSize: 11, fontWeight: 700, color: T.purple }}>思考过程</span>
      </div>
      <div style={{ fontSize: 12, color: T.text1, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{content}</div>
    </div>
  );
}

function ToolExecutionBlock({ msg }) {
  const toolName = msg.tool?.name || msg.tool?.id || "unknown";
  const isResult = msg.type === "tool_result";
  const status = msg.status || (isResult ? "completed" : "pending");
  const statusColor = status === "failed" ? T.red : status === "completed" ? T.green : T.blue;
  const payload = isResult ? msg.output : msg.input;
  const payloadLabel = isResult ? "输出" : "输入";
  const payloadText = stringifyData(payload);

  return (
    <div style={{
      margin: "8px 0",
      borderRadius: T.radius.md,
      border: `1px solid ${T.border2}`,
      background: T.bg1,
      overflow: "hidden",
    }}>
      <div style={{
        padding: "8px 12px",
        display: "flex",
        alignItems: "center",
        gap: 8,
        borderBottom: payloadText ? `1px solid ${T.border1}` : "none",
        background: T.bg3,
      }}>
        {Icons.terminal(13, statusColor)}
        <span style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{toolName}</span>
        <span style={{
          marginLeft: "auto",
          fontSize: 10,
          fontWeight: 600,
          color: statusColor,
          background: statusColor + "18",
          borderRadius: 10,
          padding: "2px 8px",
        }}>{status}</span>
      </div>
      {payloadText && (
        <div style={{ padding: 12 }}>
          <div style={{ fontSize: 10, color: T.text3, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            {payloadLabel}
          </div>
          <pre style={{
            margin: 0,
            fontSize: 11,
            color: T.text1,
            fontFamily: T.font.mono,
            lineHeight: 1.5,
            whiteSpace: "pre-wrap",
            overflowX: "auto",
          }}>{payloadText}</pre>
        </div>
      )}
    </div>
  );
}

function ToolErrorBlock({ msg }) {
  const toolName = msg.tool?.name || msg.tool?.id || "unknown";
  return (
    <div style={{
      margin: "8px 0",
      padding: "12px 14px",
      borderRadius: T.radius.md,
      background: T.redGlow,
      border: `1px solid ${T.red}40`,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        {Icons.xCircle(14, T.red)}
        <span style={{ fontSize: 12, fontWeight: 700, color: T.red }}>工具执行错误</span>
      </div>
      <div style={{ fontSize: 12, color: T.text1, lineHeight: 1.6 }}>
        <strong>{toolName}</strong>: {msg.error}
      </div>
      {msg.suggestion && (
        <div style={{ marginTop: 6, fontSize: 11, color: T.text2 }}>建议: {msg.suggestion}</div>
      )}
    </div>
  );
}

function ResourceBlock({ resource }) {
  const name = resource?.name || resource?.path || "资源文件";
  const meta = [resource?.size, resource?.pages ? `${resource.pages} 页` : null].filter(Boolean).join(" · ");
  return (
    <div style={{
      margin: "8px 0",
      padding: "10px 12px",
      borderRadius: T.radius.md,
      border: `1px solid ${T.border2}`,
      background: T.bg1,
      display: "flex",
      alignItems: "center",
      gap: 10,
    }}>
      <div style={{
        width: 26,
        height: 26,
        borderRadius: T.radius.sm,
        background: T.blueGlow,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        {Icons.file(13, T.blue)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 12,
          fontWeight: 600,
          color: T.text0,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}>{name}</div>
        <div style={{ fontSize: 11, color: T.text3 }}>{meta || "已生成资源"}</div>
      </div>
      {Icons.download(13, T.text3)}
    </div>
  );
}

function SubagentInvocationBlock({ subagent }) {
  const status = subagent?.status || "pending";
  const statusColor = status === "completed" ? T.green : status === "failed" ? T.red : T.blue;
  const summary = subagent?.result?.summary || subagent?.prompt || "子 Agent 已启动";

  return (
    <div style={{
      margin: "8px 0",
      padding: "12px 14px",
      borderRadius: T.radius.md,
      border: `1px solid ${T.cyan}40`,
      background: T.blueGlow,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
        {Icons.bot(14, T.cyan)}
        <span style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>
          {subagent?.subagentName || subagent?.subagentType || "子 Agent"}
        </span>
        <span style={{
          marginLeft: "auto",
          fontSize: 10,
          fontWeight: 600,
          color: statusColor,
          background: statusColor + "18",
          borderRadius: 10,
          padding: "2px 8px",
        }}>{status}</span>
      </div>
      <div style={{ fontSize: 12, color: T.text2, lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
        {summary}
      </div>
    </div>
  );
}

function ApprovalResponseBlock({ response }) {
  const actionId = response?.actionId || "已处理";
  const at = toClockTime(response?.timestamp);
  return (
    <div style={{
      margin: "8px 0",
      padding: "10px 12px",
      borderRadius: T.radius.md,
      background: T.greenGlow,
      border: `1px solid ${T.green}30`,
      display: "flex",
      alignItems: "center",
      gap: 8,
    }}>
      {Icons.checkCircle(14, T.green)}
      <span style={{ fontSize: 12, color: T.green, fontWeight: 600 }}>
        已响应审批: {actionId}
      </span>
      {at && at !== "--:--" && (
        <span style={{ marginLeft: "auto", fontSize: 11, color: T.text3 }}>{at}</span>
      )}
    </div>
  );
}

function StructuredFallbackBlock({ msg }) {
  return (
    <div style={{
      margin: "8px 0",
      borderRadius: T.radius.md,
      border: `1px solid ${T.border2}`,
      background: T.bg1,
      overflow: "hidden",
    }}>
      <div style={{
        padding: "8px 12px",
        fontSize: 11,
        fontWeight: 600,
        color: T.text2,
        background: T.bg3,
        borderBottom: `1px solid ${T.border1}`,
      }}>
        结构化消息 · {msg.blockType || msg.type}
      </div>
      <pre style={{
        margin: 0,
        padding: 12,
        fontSize: 11,
        color: T.text2,
        fontFamily: T.font.mono,
        lineHeight: 1.5,
        whiteSpace: "pre-wrap",
        overflowX: "auto",
      }}>{stringifyData(msg.data)}</pre>
    </div>
  );
}

// ─── Typing indicator ──────────────────────────────────────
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

function AgentBlockRenderer({ block, onApprovalAction }) {
  if (block.type === "thinking" && block.content) return <ThinkingBlock content={block.content} />;
  if (block.type === "tool_use" || block.type === "tool_result") return <ToolExecutionBlock msg={block} />;
  if (block.type === "tool_error") return <ToolErrorBlock msg={block} />;
  if (block.type === "canvas" && block.canvas) return <CanvasBlock canvas={block.canvas} />;
  if (block.type === "resource" && block.resource) return <ResourceBlock resource={block.resource} />;
  if (block.type === "subagent_invocation" && block.subagent) return <SubagentInvocationBlock subagent={block.subagent} />;
  if (block.type === "approval_response" && block.approvalResponse) return <ApprovalResponseBlock response={block.approvalResponse} />;
  if (block.type === "approval" && block.approval) {
    return (
      <>
        {block.content && (
          <div style={{
            padding: "10px 14px", background: T.bg2, borderRadius: "4px 12px 12px 12px",
            border: `1px solid ${T.border1}`, fontSize: 13, color: T.text0,
            lineHeight: 1.6, whiteSpace: "pre-wrap", marginBottom: 8,
          }}>{block.content}</div>
        )}
        <ApprovalBlock approval={block.approval} onAction={onApprovalAction} />
      </>
    );
  }
  if (block.type === "text" && block.content) {
    return (
      <div style={{
        padding: "10px 14px", background: T.bg2, borderRadius: "4px 12px 12px 12px",
        border: `1px solid ${T.border1}`, fontSize: 13, color: T.text0,
        lineHeight: 1.6, whiteSpace: "pre-wrap",
      }}>{block.content}</div>
    );
  }
  if (block.type === "structured") return <StructuredFallbackBlock msg={block} />;
  return null;
}

function UserTurn({ turn }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", padding: "4px 0", minWidth: 0 }}>
      <div style={{
        maxWidth: "75%", minWidth: 0, padding: "10px 14px", borderRadius: "12px 12px 4px 12px",
        background: T.blue + "20", border: `1px solid ${T.blue}30`,
        fontSize: 13, color: T.text0, lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "break-word",
      }}>{turn.content}</div>
    </div>
  );
}

function AgentTurn({ turn, onApprovalAction }) {
  return (
    <div style={{ display: "flex", gap: 10, padding: "4px 0", alignItems: "flex-start" }}>
      <div style={{
        width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
        background: `linear-gradient(135deg, ${turn.agentColor}, ${turn.agentColor}88)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 12, fontWeight: 600, color: "#fff",
      }}>{turn.agentName[0]}</div>
      <div style={{ flex: 1, minWidth: 0, maxWidth: "calc(100% - 50px)" }}>
        <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>
          <span style={{ color: turn.agentColor, fontWeight: 500 }}>{turn.agentName}</span>
          {" · "}{turn.timestamp}
        </div>
        <div style={{ borderLeft: `2px solid ${turn.agentColor}20`, paddingLeft: 12 }}>
          {turn.blocks.map((block, index) => (
            <AgentBlockRenderer
              key={`${turn.id}-block-${index}`}
              block={block}
              onApprovalAction={onApprovalAction}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Chat Panel (Right Panel) ──────────────────────────────
function ChatPanel({ conversation, turns, onSend }) {
  const [input, setInput] = useState("");
  const [showMention, setShowMention] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const [selectedAgent, setSelectedAgent] = useState(
    () => (conversation ? AGENTS.find((a) => a.id === conversation.agentId) : null)
  );
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [selectedCommand, setSelectedCommand] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const isTyping = Boolean(selectedAgent && turns.length > 0 && turns[turns.length - 1]?.role === "user");

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [turns, isTyping]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setInput(val);
    // detect @ mention
    const atIdx = val.lastIndexOf("@");
    if (atIdx >= 0 && (atIdx === 0 || val[atIdx - 1] === " ")) {
      setShowMention(true);
      setMentionQuery(val.slice(atIdx + 1));
    } else {
      setShowMention(false);
    }
    // detect / command
    const slashIdx = val.lastIndexOf("/");
    if (slashIdx >= 0 && (slashIdx === 0 || val[slashIdx - 1] === " ")) {
      setShowCommandPalette(true);
      setCommandQuery(val.slice(slashIdx + 1));
    } else {
      setShowCommandPalette(false);
    }
  };

  const handleAgentSelect = (agent) => {
    setSelectedAgent(agent);
    setShowMention(false);
    // replace @query with @agentName
    const atIdx = input.lastIndexOf("@");
    setInput(input.slice(0, atIdx) + `@${agent.name} `);
    inputRef.current?.focus();
  };

  const handleCommandSelect = (cmd) => {
    setShowCommandPalette(false);
    setInput("");
    if (cmd.params.length > 0) {
      setSelectedCommand(cmd);
    } else {
      // No-param commands: send immediately
      const userMsg = {
        id: `msg-${Date.now()}`,
        role: "user",
        content: cmd.slash,
        timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
      };
      onSend?.(userMsg, { selectedAgentId: selectedAgent?.id });
    }
  };

  const handleCommandSubmit = ({ prompt }) => {
    setSelectedCommand(null);
    const userMsg = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: prompt,
      timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
    };
    onSend?.(userMsg, { selectedAgentId: selectedAgent?.id });
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
    };
    setInput("");
    setShowMention(false);
    setShowCommandPalette(false);
    onSend?.(userMsg, { selectedAgentId: selectedAgent?.id });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isNewConversation = !conversation;

  return (
    <div style={{
      flex: 1, minWidth: 0, display: "flex", flexDirection: "column",
      background: T.bg0, overflow: "hidden",
    }}>
      {/* Chat header */}
      <div style={{
        padding: "14px 20px", borderBottom: `1px solid ${T.border1}`,
        display: "flex", alignItems: "center", gap: 10, minWidth: 0,
      }}>
        {selectedAgent ? (
          <>
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              background: `linear-gradient(135deg, ${selectedAgent.color}, ${selectedAgent.color}88)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 13, fontWeight: 600, color: "#fff",
            }}>{selectedAgent.name[0]}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{
                fontSize: 14, fontWeight: 600, color: T.text0,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
              }}>
                {conversation?.title || "新对话"}
              </div>
              <div style={{ fontSize: 11, color: T.text3 }}>
                <span style={{ color: selectedAgent.color }}>{selectedAgent.name}</span>
                {" · "}{selectedAgent.model}
              </div>
            </div>
          </>
        ) : (
          <>
            {Icons.sparkle(20, T.blue)}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>新对话</div>
              <div style={{ fontSize: 11, color: T.text3 }}>输入 @ 选择 Agent 开始对话</div>
            </div>
          </>
        )}
      </div>

      {/* Messages area */}
      <div style={{
        flex: 1, overflow: "auto", padding: "16px 20px",
        display: "flex", flexDirection: "column", gap: 8,
      }}>
        {isNewConversation && turns.length === 0 && (
          <div style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            justifyContent: "center", gap: 16, color: T.text3,
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: T.blue + "12", border: `1px solid ${T.blue}25`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {Icons.sparkle(28, T.blue)}
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: T.text1, marginBottom: 6 }}>发起新对话</div>
              <div style={{ fontSize: 12, color: T.text3, lineHeight: 1.6 }}>
                输入 <span style={{ color: T.blue, fontFamily: T.font.mono, fontWeight: 600 }}>@</span> 选择一个 Agent，然后描述您的任务
              </div>
            </div>
            <div style={{
              display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 8,
            }}>
              {AGENTS.filter((a) => a.status === "running").slice(0, 4).map((a) => (
                <button
                  key={a.id}
                  onClick={() => {
                    handleAgentSelect(a);
                    setInput(`@${a.name} `);
                  }}
                  style={{
                    padding: "6px 14px", borderRadius: 20, border: `1px solid ${T.border2}`,
                    background: T.bg2, cursor: "pointer", display: "flex", alignItems: "center",
                    gap: 6, transition: "all 0.15s", fontFamily: T.font.sans,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = a.color + "60";
                    e.currentTarget.style.background = a.color + "12";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = T.border2;
                    e.currentTarget.style.background = T.bg2;
                  }}
                >
                  <span style={{
                    width: 18, height: 18, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${a.color}, ${a.color}88)`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 700, color: "#fff",
                  }}>{a.name[0]}</span>
                  <span style={{ fontSize: 12, color: T.text1 }}>{a.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {turns.map((turn) => (
          turn.role === "user" ? (
            <UserTurn key={turn.id} turn={turn} />
          ) : (
            <AgentTurn
              key={turn.id}
              turn={turn}
              onApprovalAction={() => {
                // approval handled in the component itself
              }}
            />
          )
        ))}
        {isTyping && selectedAgent && (
          <TypingIndicator agentName={selectedAgent.name} agentColor={selectedAgent.color} />
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={{
        padding: "12px 16px", borderTop: `1px solid ${T.border1}`,
        background: T.bg1, position: "relative",
      }}>
        {showMention && <AgentDropdown query={mentionQuery} onSelect={handleAgentSelect} />}
        {showCommandPalette && !selectedCommand && (
          <CommandPalette
            query={commandQuery}
            commands={COMMANDS}
            categories={COMMAND_CATEGORIES}
            onSelect={handleCommandSelect}
            onClose={() => setShowCommandPalette(false)}
          />
        )}
        {selectedCommand && (
          <CommandParamForm
            command={selectedCommand}
            onSubmit={handleCommandSubmit}
            onCancel={() => setSelectedCommand(null)}
          />
        )}
        <div style={{
          display: "flex", alignItems: "center", gap: 8,
          background: T.bg2, borderRadius: T.radius.md,
          border: `1px solid ${T.border2}`, padding: "8px 12px",
        }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={selectedAgent ? `给 ${selectedAgent.name} 发送指令... (输入 / 使用命令)` : "输入 @ 选择 Agent，/ 使用命令..."}
            rows={1}
            style={{
              flex: 1, background: "none", border: "none", outline: "none",
              color: T.text0, fontSize: 13, fontFamily: T.font.sans,
              resize: "none", lineHeight: 1.5, maxHeight: 120,
              padding: "10px 0", minHeight: 20,
            }}
            onInput={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            style={{
              width: 32, height: 32, borderRadius: T.radius.sm,
              background: input.trim() ? T.blue : T.bg3,
              border: "none", cursor: input.trim() ? "pointer" : "default",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 0.15s", flexShrink: 0,
            }}
          >
            {Icons.send(14, input.trim() ? "#fff" : T.text3)}
          </button>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 6, paddingLeft: 4 }}>
          <span style={{ fontSize: 11, color: T.text3 }}>
            <kbd style={{
              padding: "1px 4px", borderRadius: 3, background: T.bg3,
              border: `1px solid ${T.border2}`, fontSize: 10, marginRight: 3,
            }}>Enter</kbd>
            发送
          </span>
          <span style={{ fontSize: 11, color: T.text3 }}>
            <kbd style={{
              padding: "1px 4px", borderRadius: 3, background: T.bg3,
              border: `1px solid ${T.border2}`, fontSize: 10, marginRight: 3,
            }}>@</kbd>
            选择 Agent
          </span>
          <span style={{ fontSize: 11, color: T.text3 }}>
            <kbd style={{
              padding: "1px 4px", borderRadius: 3, background: T.bg3,
              border: `1px solid ${T.border2}`, fontSize: 10, marginRight: 3,
            }}>/</kbd>
            命令
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Drawer Component ─────────────────────────────────
export default function CreateTaskDrawer({ open, onClose }) {
  const [conversations, setConversations] = useState(() => [...CONVERSATION_LIST]);
  const [conversationTurns, setConversationTurns] = useState(() => ({ ...initialDrawerTurns }));
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [closing, setClosing] = useState(false);

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onClose();
    }, 250);
  }, [onClose]);

  const handleNewConversation = () => {
    setActiveConversationId(null);
  };

  const handleSelectConversation = (id) => {
    setActiveConversationId(id);
  };

  const scheduleAgentReply = useCallback((conversationId, agent, userInput = "") => {
    const targetAgent = agent || AGENTS[0];
    const topSkills = (targetAgent.skills || [])
      .slice(0, 3)
      .map((skill) => `• ${skill}`)
      .join("\n");
    const isCodeReview = /pr\s*#?\d+|\/review|代码|漏洞|安全/i.test(userInput || "");
    const blocks = isCodeReview
      ? [
          { type: "thinking", content: "需求已识别：获取 PR 变更、执行漏洞扫描、汇总代码质量风险并生成结论。" },
          { type: "text", content: "收到，开始扫描该 PR，先拉取变更并执行安全规则集。" },
          {
            type: "tool_use",
            tool: { id: "git-ops", name: "git_operations" },
            input: { action: "get_diff", target: userInput || "PR" },
            status: "completed",
          },
          {
            type: "tool_result",
            tool: { id: "git-ops", name: "git_operations" },
            output: { filesChanged: 12, additions: 456, deletions: 78 },
            status: "completed",
          },
          {
            type: "tool_use",
            tool: { id: "security-scan", name: "security_scanner" },
            input: { checks: ["sql_injection", "xss", "csrf"] },
            status: "completed",
          },
          {
            type: "tool_result",
            tool: { id: "security-scan", name: "security_scanner" },
            output: { high: 2, medium: 3, low: 5 },
            status: "completed",
          },
          {
            type: "canvas",
            canvas: {
              title: "PR 扫描结果摘要",
              columns: ["级别", "数量", "说明"],
              rows: [
                ["高风险", "2", "需优先修复"],
                ["中风险", "3", "建议本迭代处理"],
                ["低风险", "5", "可排期优化"],
              ],
            },
          },
          { type: "text", content: "扫描完成，已输出漏洞与代码质量摘要。需要我继续生成修复建议吗？" },
        ]
      : [
          { type: "thinking", content: "正在拆解需求并规划执行路径，优先选择可复用技能链。" },
          {
            type: "text",
            content: `收到您的指令，正在处理中...\n\n我将使用以下 Skills 来处理：\n${
              topSkills || "• 通用执行能力"
            }\n\n预计很快完成，请稍候。`,
          },
        ];

    setTimeout(() => {
      const now = toListTime(new Date().toISOString());
      const agentTurn = {
        id: `msg-${Date.now()}`,
        role: "agent",
        agentName: targetAgent.name,
        agentColor: targetAgent.color,
        timestamp: new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }),
        blocks,
      };
      const firstText = blocks.find((block) => block.type === "text" && typeof block.content === "string" && block.content.trim());
      const lastMessageText = firstText?.content || "（结构化输出）";

      setConversationTurns((prev) => ({
        ...prev,
        [conversationId]: [...(prev[conversationId] || []), agentTurn],
      }));

      setConversations((prev) => {
        const updated = prev.map((conversation) => {
          if (conversation.id !== conversationId) return conversation;
          return {
            ...conversation,
            status: "running",
            updatedAt: now,
            lastMessage: lastMessageText,
            messageCount: (conversation.messageCount || 0) + 1,
          };
        });

        const index = updated.findIndex((conversation) => conversation.id === conversationId);
        if (index <= 0) return updated;
        const [activeConversation] = updated.splice(index, 1);
        return [activeConversation, ...updated];
      });
    }, 2000);
  }, []);

  const handleSend = (turn, options = {}) => {
    const now = toListTime(new Date().toISOString());
    const preferredAgent = options.selectedAgentId
      ? AGENTS.find((agent) => agent.id === options.selectedAgentId)
      : null;

    if (!activeConversationId) {
      // create new conversation from first message
      const mention = turn.content.match(/@(\S+)/);
      const agent = mention ? AGENTS.find((a) => a.name === mention[1]) : (preferredAgent || AGENTS[0]);
      const newConversation = {
        id: `conv-local-${Date.now()}`,
        title: turn.content.replace(/@\S+\s*/, "").slice(0, 30) || "新对话",
        agentId: agent?.id || "agt-001",
        agentName: agent?.name || "金融研究助手",
        agentColor: agent?.color || "#4A8CFF",
        status: "running",
        createdAt: now,
        updatedAt: now,
        lastMessage: turn.content,
        unread: 0,
        messageCount: 1,
        taskCount: 0,
      };
      setConversations((prev) => [newConversation, ...prev]);
      setConversationTurns((prev) => ({ ...prev, [newConversation.id]: [turn] }));
      setActiveConversationId(newConversation.id);
      scheduleAgentReply(newConversation.id, agent, turn.content);
      return;
    }

    setConversationTurns((prev) => ({
      ...prev,
      [activeConversationId]: [...(prev[activeConversationId] || []), turn],
    }));

    setConversations((prev) => {
      const updated = prev.map((conversation) => {
        if (conversation.id !== activeConversationId) return conversation;
        return {
          ...conversation,
          status: "running",
          updatedAt: now,
          lastMessage: turn.content,
          messageCount: (conversation.messageCount || 0) + 1,
        };
      });

      const index = updated.findIndex((conversation) => conversation.id === activeConversationId);
      if (index <= 0) return updated;
      const [activeConversation] = updated.splice(index, 1);
      return [activeConversation, ...updated];
    });

    const activeConversation = conversations.find((conversation) => conversation.id === activeConversationId);
    const activeAgent = AGENTS.find((agent) => agent.id === activeConversation?.agentId) || preferredAgent || AGENTS[0];
    scheduleAgentReply(activeConversationId, activeAgent, turn.content);
  };

  const currentConversation = activeConversationId
    ? conversations.find((conversation) => conversation.id === activeConversationId)
    : null;
  const currentTurns = activeConversationId ? (conversationTurns[activeConversationId] || []) : [];

  if (!open && !closing) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={handleClose}
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 999,
          animation: `${closing ? "overlayOut" : "overlayIn"} 0.25s ease forwards`,
        }}
      />
      {/* Drawer */}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0,
        width: "min(920px, 85vw)",
        background: T.bg0, zIndex: 1000,
        display: "flex", flexDirection: "column",
        boxShadow: "-8px 0 40px rgba(0,0,0,0.5)",
        animation: `${closing ? "slideDrawerOut" : "slideDrawerIn"} 0.3s cubic-bezier(0.4,0,0.2,1) forwards`,
      }}>
        {/* Drawer Header */}
        <div style={{
          height: 52, padding: "0 16px", display: "flex", alignItems: "center",
          justifyContent: "space-between", borderBottom: `1px solid ${T.border1}`,
          flexShrink: 0,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {Icons.sparkle(18, T.blue)}
            <span style={{ fontSize: 15, fontWeight: 700, color: T.text0 }}>对话中心</span>
            <span style={{
              fontSize: 11, padding: "2px 8px", borderRadius: 10,
              background: T.blue + "18", color: T.blue, fontWeight: 500,
            }}>{conversations.length} 对话</span>
          </div>
          <button
            onClick={handleClose}
            style={{
              width: 32, height: 32, borderRadius: T.radius.sm,
              background: T.bg2, border: `1px solid ${T.border2}`,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            {Icons.x(14, T.text2)}
          </button>
        </div>

        {/* Body: Conversation List + Chat */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <ConversationListPanel
            conversations={conversations}
            activeId={activeConversationId}
            onSelect={handleSelectConversation}
            onNew={handleNewConversation}
          />
          <ChatPanel
            key={currentConversation?.id || "new-conversation"}
            conversation={currentConversation}
            turns={currentTurns}
            onSend={handleSend}
          />
        </div>
      </div>
    </>
  );
}
