import { useNavigate } from "react-router-dom";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import { Card, SectionLabel } from "./shared";
import { MCP_SERVERS, getToolsForAgent } from "../../../data/tools";

// ─── Sub-components ──────────────────────────────────────────
function SourceBadge({ source }) {
  const m = {
    builtin: { color: T.blue, label: "系统内置" },
    mcp: { color: T.purple, label: "MCP" },
  };
  const s = m[source] || m.builtin;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      padding: "2px 6px", borderRadius: T.radius.sm,
      background: s.color + "18", border: `1px solid ${s.color}30`,
      color: s.color, fontSize: 9, fontWeight: 500,
    }}>
      {source === "mcp" && Icons.plug(8, s.color)}
      {s.label}
    </span>
  );
}

function ToolRow({ tool, navigate }) {
  return (
    <div
      onClick={() => navigate(`/tools/${tool.id}`)}
      style={{
        display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
        borderRadius: T.radius.md, cursor: "pointer", transition: "background 0.12s",
      }}
      onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
    >
      <div style={{
        width: 30, height: 30, borderRadius: T.radius.sm, flexShrink: 0,
        background: tool.color + "12",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        {tool.iconFn(14, tool.color)}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{tool.name}</span>
          <SourceBadge source={tool.source} />
        </div>
        <div style={{ fontSize: 11, color: T.text3, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {tool.description}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3, flexShrink: 0 }}>
        <span style={{
          fontSize: 9, fontFamily: T.font.mono, color: T.text3,
          padding: "1px 5px", background: T.bg3, borderRadius: 3,
        }}>
          {tool.permission}
        </span>
        <span style={{ fontSize: 10, fontFamily: T.font.mono, color: T.text3 }}>
          {tool.stats.invocations24h.toLocaleString()}/24小时
        </span>
      </div>
      {Icons.chevRight(12, T.text3)}
    </div>
  );
}

function ToolGroupCard({ title, icon, color, tools, navigate, children }) {
  return (
    <Card style={{ padding: 0, overflow: "hidden" }}>
      <div style={{
        padding: "12px 16px", borderBottom: `1px solid ${T.border1}`,
        display: "flex", alignItems: "center", gap: 8,
      }}>
        <div style={{
          width: 26, height: 26, borderRadius: T.radius.sm,
          background: color + "15",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {icon}
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{title}</span>
        <Badge color={color}>{tools.length}</Badge>
      </div>
      <div style={{ padding: "6px 8px" }}>
        {tools.map(tool => (
          <ToolRow key={tool.id} tool={tool} navigate={navigate} />
        ))}
        {tools.length === 0 && (
          <div style={{ padding: "16px 10px", textAlign: "center", fontSize: 12, color: T.text3 }}>
            无此类工具
          </div>
        )}
        {children}
      </div>
    </Card>
  );
}

// ─── Main Tab ────────────────────────────────────────────────
export default function AgentToolsTab({ agent }) {
  const navigate = useNavigate();
  const { enabled, disabled } = getToolsForAgent(agent.id);

  const builtinTools = enabled.filter(t => t.source === "builtin");
  const mcpTools = enabled.filter(t => t.source === "mcp");

  // Group MCP tools by server
  const mcpGrouped = {};
  mcpTools.forEach(tool => {
    const serverId = tool.mcpServerId;
    if (!mcpGrouped[serverId]) {
      const server = MCP_SERVERS.find(s => s.id === serverId);
      mcpGrouped[serverId] = { server, tools: [] };
    }
    mcpGrouped[serverId].tools.push(tool);
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SectionLabel>已启用工具</SectionLabel>
          <Badge color={T.blue}>{enabled.length} 个工具</Badge>
          {disabled.length > 0 && (
            <Badge color={T.red}>{disabled.length} 已禁用</Badge>
          )}
        </div>
        <Btn primary small onClick={() => { }}>
          {Icons.plus(12, "#fff")} 配置工具
        </Btn>
      </div>

      {/* Concept formula */}
      <Card style={{
        background: T.blueGlow, borderColor: T.blueDim,
        padding: "14px 20px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>智能体有效工具集</span>
          <span style={{ fontSize: 12, color: T.text3 }}>=</span>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "3px 8px", borderRadius: T.radius.sm,
            background: T.blue + "20", color: T.blue, fontSize: 11, fontWeight: 500,
          }}>
            {Icons.zap(11, T.blue)} 系统内置 ({builtinTools.length})
          </span>
          <span style={{ fontSize: 12, color: T.text3 }}>∪</span>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "3px 8px", borderRadius: T.radius.sm,
            background: T.purple + "20", color: T.purple, fontSize: 11, fontWeight: 500,
          }}>
            {Icons.plug(11, T.purple)} MCP 工具 ({mcpTools.length})
          </span>
          <span style={{ fontSize: 12, color: T.text3 }}>，经策略过滤</span>
          {Icons.shield(12, T.yellow)}
        </div>
      </Card>

      {/* Built-in Tools */}
      <ToolGroupCard
        title="系统内置工具"
        icon={Icons.zap(14, T.blue)}
        color={T.blue}
        tools={builtinTools}
        navigate={navigate}
      />

      {/* MCP Tools — grouped by server */}
      {Object.keys(mcpGrouped).length > 0 ? (
        Object.entries(mcpGrouped).map(([serverId, { server, tools }]) => (
          <ToolGroupCard
            key={serverId}
            title={server ? `MCP: ${server.name}` : `MCP: ${serverId}`}
            icon={Icons.plug(14, T.purple)}
            color={T.purple}
            tools={tools}
            navigate={navigate}
          >
            {server && (
              <div
                onClick={() => navigate(`/tools/mcp/${server.id}`)}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  padding: "8px 10px", borderTop: `1px solid ${T.border1}`,
                  cursor: "pointer", transition: "background 0.12s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 11, color: T.purple, fontWeight: 500 }}>查看 MCP 服务器详情</span>
                {Icons.chevRight(12, T.purple)}
              </div>
            )}
          </ToolGroupCard>
        ))
      ) : (
        <ToolGroupCard
          title="MCP 工具"
          icon={Icons.plug(14, T.purple)}
          color={T.purple}
          tools={[]}
          navigate={navigate}
        />
      )}

      {/* Disabled Tools */}
      {disabled.length > 0 && (
        <Card style={{ padding: 0, overflow: "hidden", borderColor: T.redDim }}>
          <div style={{
            padding: "12px 16px", borderBottom: `1px solid ${T.border1}`,
            display: "flex", alignItems: "center", gap: 8,
            background: T.redGlow,
          }}>
            <div style={{
              width: 26, height: 26, borderRadius: T.radius.sm,
              background: T.red + "15",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {Icons.x(14, T.red)}
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>已禁用工具</span>
            <Badge color={T.red}>{disabled.length}</Badge>
            <span style={{ fontSize: 11, color: T.text3, marginLeft: 4 }}>由智能体安全策略限制</span>
          </div>
          <div style={{ padding: "6px 8px" }}>
            {disabled.map(tool => (
              <div
                key={tool.id}
                style={{
                  display: "flex", alignItems: "center", gap: 10, padding: "8px 10px",
                  borderRadius: T.radius.md, opacity: 0.6,
                }}
              >
                <div style={{
                  width: 30, height: 30, borderRadius: T.radius.sm,
                  background: T.bg3,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {tool.iconFn(14, T.text3)}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: T.text2, textDecoration: "line-through" }}>
                      {tool.name}
                    </span>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 3,
                      padding: "1px 6px", borderRadius: T.radius.sm,
                      background: T.redGlow, border: `1px solid ${T.redDim}`,
                      color: T.red, fontSize: 9, fontWeight: 600,
                    }}>
                      已禁用
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>
                    {tool.permission} — 策略不允许此权限
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
