import { useState } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import { CONVERSATION_LIST } from "../../data/agents";

// ── Conversation List Item ──────────────────────────────────────
function ConversationItem({ item, onClick }) {
  const statusColors = {
    completed: T.green,
    running: T.blue,
    waiting: T.yellow,
    failed: T.red,
  };

  const statusColor = statusColors[item.status] || T.text3;
  const statusLabel = item.status === "completed"
    ? "已完成"
    : item.status === "running"
      ? "进行中"
      : item.status === "failed"
        ? "失败"
        : "等待中";

  return (
    <div
      onClick={onClick}
      style={{
        padding: "16px 20px",
        background: T.bg2,
        borderBottom: `1px solid ${T.border1}`,
        cursor: "pointer",
        transition: "all 0.15s",
      }}
      onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
      onMouseLeave={e => { e.currentTarget.style.background = T.bg2; }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        {/* Agent Avatar */}
        <div style={{
          width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
          background: `linear-gradient(135deg, ${item.agentColor}, ${item.agentColor}88)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14, fontWeight: 600, color: "#fff",
        }}>
          {item.agentName[0]}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: T.text0, flex: 1 }}>
              {item.title}
            </span>
            {item.unread > 0 && (
              <span style={{
                minWidth: 18, height: 18, borderRadius: 9,
                background: T.blue, color: "#fff", fontSize: 11, fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {item.unread}
              </span>
            )}
          </div>

          <div style={{ fontSize: 12, color: T.text3, marginBottom: 6, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {item.lastMessage}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 11 }}>
            <span style={{ color: item.agentColor, fontWeight: 500 }}>{item.agentName}</span>
            <span style={{ color: T.text3 }}>·</span>
            <span style={{ color: T.text2 }}>{item.user}</span>
            <span style={{ color: T.text3 }}>·</span>
            <span style={{ color: T.text2 }}>{item.updatedAt}</span>
            <div style={{ flex: 1 }} />
            <Badge color={statusColor}>{statusLabel}</Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────
export default function ConversationListPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all"); // all / running / completed / waiting / failed

  const stats = {
    all: CONVERSATION_LIST.length,
    running: CONVERSATION_LIST.filter(c => c.status === "running").length,
    completed: CONVERSATION_LIST.filter(c => c.status === "completed").length,
    waiting: CONVERSATION_LIST.filter(c => c.status === "waiting").length,
    failed: CONVERSATION_LIST.filter(c => c.status === "failed").length,
  };

  const tabs = [
    { id: "all", label: "全部", count: stats.all },
    { id: "running", label: "进行中", count: stats.running },
    { id: "completed", label: "已完成", count: stats.completed },
    { id: "waiting", label: "等待中", count: stats.waiting },
    { id: "failed", label: "失败", count: stats.failed },
  ];

  const filteredList = filter === "all"
    ? CONVERSATION_LIST
    : CONVERSATION_LIST.filter(c => c.status === filter);

  return (
    <div style={{ animation: "fadeUp 0.4s ease", height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ padding: "20px 24px", borderBottom: `1px solid ${T.border1}`, background: T.bg2 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: T.text0, marginBottom: 16 }}>
          对话列表
        </h1>

        {/* Filter Tabs */}
        <div style={{ display: "flex", gap: 8 }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "6px 16px",
                borderRadius: T.radius.md,
                border: "none",
                background: filter === tab.id ? T.blue + "20" : "transparent",
                color: filter === tab.id ? T.blue : T.text2,
                fontSize: 13,
                fontWeight: filter === tab.id ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s",
              }}
            >
              <span>{tab.label}</span>
              <span style={{
                marginLeft: 6,
                fontSize: 12,
                fontWeight: 600,
                color: filter === tab.id ? T.blue : T.text3,
                fontFamily: T.font.mono,
              }}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {filteredList.length === 0 ? (
          <div style={{ padding: 48, textAlign: "center" }}>
            {Icons.chat(48, T.text3)}
            <div style={{ fontSize: 14, color: T.text2, marginTop: 16 }}>暂无对话</div>
          </div>
        ) : (
          filteredList.map(item => (
            <ConversationItem
              key={item.id}
              item={item}
              onClick={() => navigate(`/conversations/${item.id}`)}
            />
          ))
        )}
      </div>
    </div>
  );
}
