import { useState } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import { MCP_SERVERS, TOOLS } from "../../data/tools";
import { AGENTS } from "../../data/agents";

// ─── Sub-components ──────────────────────────────────────────
function StatusDot({ status }) {
  const colors = { connected: T.green, disconnected: T.text3, error: T.red };
  const c = colors[status] || T.text3;
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 12, height: 12, flexShrink: 0 }}>
      {status === "connected" && (
        <span style={{ position: "absolute", width: 12, height: 12, borderRadius: "50%", background: c, opacity: 0.2, animation: "pulse 2s ease infinite" }} />
      )}
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: c, position: "relative", zIndex: 1 }} />
    </span>
  );
}

function StatusBadge({ status }) {
  const m = {
    connected: { color: T.green, bg: T.greenGlow, label: "已连接" },
    disconnected: { color: T.text3, bg: T.bg3, label: "已断开" },
    error: { color: T.red, bg: T.redGlow, label: "连接异常" },
  };
  const s = m[status] || m.disconnected;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: T.radius.sm,
      background: s.bg, color: s.color, fontSize: 10, fontWeight: 600,
    }}>
      <StatusDot status={status} />
      {s.label}
    </span>
  );
}

function TransportBadge({ transport }) {
  const m = {
    "stdio": { color: T.cyan, label: "stdio" },
    "streamable-http": { color: T.blue, label: "HTTP" },
  };
  const s = m[transport] || { color: T.text3, label: transport };
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      padding: "2px 7px", borderRadius: T.radius.sm,
      background: s.color + "15", border: `1px solid ${s.color}30`,
      color: s.color, fontSize: 10, fontFamily: T.font.mono, fontWeight: 500,
    }}>
      {s.label}
    </span>
  );
}

// ─── Status filter tabs ──────────────────────────────────────
const STATUS_TABS = [
  { key: "all", label: "全部" },
  { key: "connected", label: "已连接" },
  { key: "disconnected", label: "已断开" },
  { key: "error", label: "异常" },
];

// ─── Main Page ───────────────────────────────────────────────
export default function McpServersPage() {
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState("all");

  const filtered = MCP_SERVERS.filter(s => {
    if (activeStatus !== "all" && s.status !== activeStatus) return false;
    return true;
  });

  const connectedCount = MCP_SERVERS.filter(s => s.status === "connected").length;
  const totalTools = MCP_SERVERS.reduce((acc, s) => acc + s.tools.length, 0);

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>
            MCP 服务器
          </h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            共 {MCP_SERVERS.length} 个 MCP 服务器 · {connectedCount} 个已连接 · 暴露 {totalTools} 个工具 ·
            {" "}<span style={{ color: T.blue }}>{MCP_SERVERS.filter(s => s.userContext?.required).length} 个需 UserContext</span>
          </p>
        </div>
        <Btn primary onClick={() => { }}>
          {Icons.plus(14, "#fff")} 添加 MCP 服务器
        </Btn>
      </div>

      {/* Protocol Introduction */}
      <div style={{
        display: "flex", alignItems: "center", gap: 12, padding: "14px 20px",
        background: T.purpleGlow, border: `1px solid ${T.purpleDim}`,
        borderRadius: T.radius.lg, marginBottom: 20,
      }}>
        {Icons.plug(18, T.purple)}
        <div style={{ flex: 1 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>Model Context Protocol (MCP)</span>
          <span style={{ fontSize: 12, color: T.text2, marginLeft: 8 }}>
            标准化协议，连接 AI 模型与外部工具和数据源。每个 MCP Server 通过 stdio 或 HTTP 暴露一组工具供 Agent 调用。
          </span>
        </div>
      </div>

      {/* Status Filter */}
      <div style={{
        display: "flex", gap: 4, marginBottom: 20, padding: 3,
        background: T.bg2, borderRadius: T.radius.md,
        border: `1px solid ${T.border1}`, width: "fit-content",
      }}>
        {STATUS_TABS.map(st => (
          <button
            key={st.key}
            onClick={() => setActiveStatus(st.key)}
            style={{
              padding: "6px 16px", borderRadius: T.radius.sm, border: "none",
              background: activeStatus === st.key ? T.bg4 : "transparent",
              color: activeStatus === st.key ? T.text0 : T.text3,
              fontSize: 12, fontWeight: activeStatus === st.key ? 600 : 400,
              cursor: "pointer", fontFamily: T.font.sans, transition: "all 0.15s",
            }}
          >
            {st.label}
          </button>
        ))}
      </div>

      {/* Server Cards */}
      {filtered.length === 0 ? (
        <div style={{
          textAlign: "center", padding: "60px 0", color: T.text3, fontSize: 14,
        }}>
          {Icons.server(24, T.text3)}
          <p style={{ marginTop: 12 }}>未找到匹配的 MCP 服务器</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(440px, 1fr))", gap: 16 }}>
          {filtered.map((server, i) => {
            const serverTools = server.tools.map(tid => TOOLS.find(t => t.id === tid)).filter(Boolean);
            const serverAgents = server.agents.map(aid => AGENTS.find(a => a.id === aid)).filter(Boolean);

            return (
              <div
                key={server.id}
                onClick={() => navigate(`/tools/mcp/${server.id}`)}
                style={{
                  background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
                  padding: 0, cursor: "pointer", transition: "all 0.2s",
                  animation: `fadeUp 0.35s ease ${i * 0.05}s both`,
                  position: "relative", overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = server.color + "50";
                  e.currentTarget.style.boxShadow = `0 0 30px ${server.color}12`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = T.border1;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                {/* Glow accent */}
                <div style={{
                  position: "absolute", top: -30, right: -30,
                  width: 100, height: 100, borderRadius: "50%",
                  background: `radial-gradient(circle, ${server.color}0A, transparent)`,
                }} />

                {/* Main content */}
                <div style={{ padding: 20 }}>
                  {/* Top: icon + name + status */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
                    <div style={{
                      width: 42, height: 42, borderRadius: T.radius.md, flexShrink: 0,
                      background: server.color + "15", border: `1px solid ${server.color}25`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {server.iconFn(20, server.color)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 15, fontWeight: 600, color: T.text0 }}>{server.name}</span>
                        <span style={{
                          fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                          padding: "1px 6px", background: T.bg3, borderRadius: 3,
                        }}>
                          v{server.version}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                        <StatusBadge status={server.status} />
                        <TransportBadge transport={server.transport} />
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{
                    fontSize: 12, color: T.text2, lineHeight: 1.6, marginBottom: 14,
                    display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}>
                    {server.description}
                  </p>

                  {/* Endpoint */}
                  <div style={{
                    display: "flex", alignItems: "center", gap: 6, marginBottom: 14,
                    padding: "6px 10px", background: T.bg1, borderRadius: T.radius.sm,
                    border: `1px solid ${T.border1}`,
                  }}>
                    {Icons.terminal(12, T.text3)}
                    <span style={{
                      fontSize: 11, fontFamily: T.font.mono, color: T.text2,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>
                      {server.endpoint}
                    </span>
                  </div>

                  {/* Tools provided */}
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                    <span style={{ fontSize: 11, color: T.text3, display: "flex", alignItems: "center", gap: 4 }}>
                      {Icons.zap(12, T.text3)} 提供工具:
                    </span>
                    {serverTools.map(tool => (
                      <span key={tool.id} style={{
                        fontSize: 10, fontFamily: T.font.mono, color: tool.color,
                        padding: "2px 7px", background: tool.color + "12",
                        borderRadius: 3, border: `1px solid ${tool.color}25`,
                      }}>
                        {tool.name}
                      </span>
                    ))}
                    {server.tools.length === 0 && (
                      <span style={{ fontSize: 10, color: T.text3 }}>暂无工具</span>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "12px 20px", borderTop: `1px solid ${T.border1}`,
                  background: T.bg1,
                }}>
                  <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                      {Icons.zap(12, T.text3)}
                      <span style={{ fontFamily: T.font.mono }}>{server.stats.last24h}</span>/24h
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                      {Icons.clock(12, T.text3)}
                      <span style={{ fontFamily: T.font.mono }}>{server.stats.avgLatency}</span>
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                      {Icons.bot(12, T.text3)}
                      <span style={{ fontFamily: T.font.mono }}>{serverAgents.length}</span> Agents
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {/* UserContext badge */}
                    {server.userContext?.required ? (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        fontSize: 10, fontWeight: 600, padding: "2px 8px",
                        borderRadius: T.radius.sm, background: T.blue + "15",
                        border: `1px solid ${T.blue}30`, color: T.blue,
                      }}>
                        {Icons.shield(10, T.blue)} 需用户 Token
                      </span>
                    ) : (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        fontSize: 10, fontWeight: 500, padding: "2px 8px",
                        borderRadius: T.radius.sm, background: T.bg3,
                        border: `1px solid ${T.border1}`, color: T.text3,
                      }}>
                        {Icons.key(10, T.text3)} 服务凭据
                      </span>
                    )}
                    <span style={{ fontSize: 11, color: T.text3 }}>
                      {server.uptime !== "—" ? `运行 ${server.uptime}` : "离线"}
                    </span>
                    {Icons.chevRight(14, T.text3)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
