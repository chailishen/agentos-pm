import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import { MCP_SERVERS, TOOLS } from "../../data/tools";
import { AGENTS } from "../../data/agents";

// ─── Sub-components ──────────────────────────────────────────
function StatusBadge({ status }) {
  const m = {
    connected: { color: T.green, bg: T.greenGlow, label: "已连接" },
    disconnected: { color: T.text3, bg: T.bg3, label: "已断开" },
    error: { color: T.red, bg: T.redGlow, label: "连接异常" },
  };
  const s = m[status] || m.disconnected;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: T.radius.sm,
      background: s.bg, color: s.color, fontSize: 11, fontWeight: 600,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: "50%", background: s.color }} />
      {s.label}
    </span>
  );
}

function MetaRow({ label, children }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
      <span style={{ fontSize: 12, color: T.text3, width: 80, flexShrink: 0, paddingTop: 1 }}>{label}</span>
      <span style={{ fontSize: 13, color: T.text1 }}>{children}</span>
    </div>
  );
}

function Section({ title, icon, children, style: sx }) {
  return (
    <div style={{
      background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
      padding: 0, overflow: "hidden", ...sx,
    }}>
      {title && (
        <div style={{
          padding: "14px 20px", borderBottom: `1px solid ${T.border1}`,
          display: "flex", alignItems: "center", gap: 8,
          fontSize: 14, fontWeight: 600, color: T.text0,
        }}>
          {icon}
          {title}
        </div>
      )}
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────
export default function McpServerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const server = MCP_SERVERS.find(s => s.id === id);
  const [tab, setTab] = useState("overview");

  if (!server) {
    return (
      <div style={{ padding: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 48, opacity: 0.15 }}>{Icons.server(64, T.text3)}</div>
        <div style={{ fontSize: 16, color: T.text1, fontWeight: 600 }}>MCP 服务器未找到</div>
        <div style={{ fontSize: 13, color: T.text3 }}>ID "{id}" 未匹配任何 MCP 服务器</div>
        <Btn onClick={() => navigate("/tools/mcp")} style={{ marginTop: 8 }}>
          {Icons.arrowLeft(14, T.text1)} 返回 MCP 列表
        </Btn>
      </div>
    );
  }

  const serverTools = server.tools.map(tid => TOOLS.find(t => t.id === tid)).filter(Boolean);
  const serverAgents = server.agents.map(aid => AGENTS.find(a => a.id === aid)).filter(Boolean);

  const TABS = [
    { id: "overview", label: "概览", icon: Icons.info },
    { id: "tools", label: `工具列表（${serverTools.length}）`, icon: Icons.zap },
    { id: "connection", label: "连接配置", icon: Icons.link },
  ];

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Back + Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <button
          onClick={() => navigate("/tools/mcp")}
          style={{
            background: T.bg3, border: `1px solid ${T.border2}`, borderRadius: T.radius.md,
            padding: "6px 10px", cursor: "pointer", display: "flex", alignItems: "center",
            color: T.text2, transition: "all 0.15s",
          }}
        >
          {Icons.arrowLeft(16, T.text2)}
        </button>

        <div style={{
          width: 42, height: 42, borderRadius: T.radius.md,
          background: server.color + "18", border: `1px solid ${server.color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {server.iconFn(22, server.color)}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: T.text0, letterSpacing: "-0.02em" }}>{server.name}</span>
            <span style={{
              fontSize: 11, fontFamily: T.font.mono, color: T.text3,
              padding: "2px 8px", background: T.bg3, borderRadius: 4,
            }}>
              v{server.version}
            </span>
            <StatusBadge status={server.status} />
          </div>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 4 }}>{server.id}</p>
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          {server.status === "connected" ? (
            <Btn small onClick={() => { }}>
              {Icons.refresh(12, T.text1)} 检查健康
            </Btn>
          ) : (
            <Btn small primary onClick={() => { }}>
              {Icons.plug(12, "#fff")} 重新连接
            </Btn>
          )}
        </div>
      </div>

      {/* Tab Bar */}
      <div style={{
        display: "flex", gap: 0, borderBottom: `1px solid ${T.border1}`, marginBottom: 24,
      }}>
        {TABS.map(t => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "10px 20px", border: "none", cursor: "pointer",
                background: "transparent", fontFamily: T.font.sans,
                fontSize: 13, fontWeight: active ? 600 : 400,
                color: active ? T.text0 : T.text3,
                borderBottom: active ? `2px solid ${T.blue}` : "2px solid transparent",
                transition: "all 0.15s", marginBottom: -1,
              }}
            >
              {t.icon(14, active ? T.blue : T.text3)}
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ── Overview Tab ── */}
      {tab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Description */}
            <Section title="描述" icon={Icons.file(16, T.text2)}>
              <p style={{ fontSize: 13, color: T.text1, lineHeight: 1.8 }}>{server.description}</p>
            </Section>

            {/* Provided Tools Summary */}
            <Section title={`提供的工具（${serverTools.length}）`} icon={Icons.zap(16, T.text2)}>
              {serverTools.length === 0 ? (
                <p style={{ fontSize: 13, color: T.text3 }}>此 MCP Server 暂未暴露任何工具</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {serverTools.map(tool => (
                    <div
                      key={tool.id}
                      onClick={(e) => { e.stopPropagation(); navigate(`/tools/${tool.id}`); }}
                      style={{
                        display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                        borderRadius: T.radius.md, cursor: "pointer", transition: "background 0.12s",
                        border: `1px solid ${T.border1}`,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                    >
                      <div style={{
                        width: 32, height: 32, borderRadius: T.radius.sm,
                        background: tool.color + "15",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {tool.iconFn(16, tool.color)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{tool.name}</div>
                        <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>{tool.description.slice(0, 60)}...</div>
                      </div>
                      <span style={{
                        fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                        padding: "1px 6px", background: T.bg3, borderRadius: 3,
                      }}>
                        {tool.permission}
                      </span>
                      {Icons.chevRight(14, T.text3)}
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {/* Connected Agents */}
            <Section title={`关联的 Agent（${serverAgents.length}）`} icon={Icons.bot(16, T.text2)}>
              {serverAgents.length === 0 ? (
                <p style={{ fontSize: 13, color: T.text3 }}>暂无 Agent 连接此 MCP Server</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {serverAgents.map(agent => (
                    <div
                      key={agent.id}
                      onClick={() => navigate(`/agents/${agent.id}`)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                        borderRadius: T.radius.md, cursor: "pointer", transition: "background 0.12s",
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                    >
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: agent.color }} />
                      <span style={{ fontSize: 13, color: T.text0, fontWeight: 500 }}>{agent.name}</span>
                      <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{agent.id}</span>
                      <span style={{ marginLeft: "auto" }}>{Icons.chevRight(14, T.text3)}</span>
                    </div>
                  ))}
                </div>
              )}
            </Section>
          </div>

          {/* Right sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Section title="元数据" icon={Icons.info(16, T.text2)}>
              <MetaRow label="ID"><span style={{ fontFamily: T.font.mono, fontSize: 12 }}>{server.id}</span></MetaRow>
              <MetaRow label="版本"><span style={{ fontFamily: T.font.mono }}>{server.version}</span></MetaRow>
              <MetaRow label="作者">{server.author}</MetaRow>
              <MetaRow label="传输协议">
                <span style={{
                  padding: "2px 7px", borderRadius: T.radius.sm,
                  background: T.cyan + "15", border: `1px solid ${T.cyan}30`,
                  color: T.cyan, fontSize: 10, fontFamily: T.font.mono, fontWeight: 500,
                }}>
                  {server.transport}
                </span>
              </MetaRow>
              <MetaRow label="运行时间">
                <span style={{ fontFamily: T.font.mono }}>{server.uptime}</span>
              </MetaRow>
              <MetaRow label="健康检查">
                <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text2 }}>{server.lastHealthCheck}</span>
              </MetaRow>
            </Section>

            <Section title="认证信息" icon={Icons.lock(16, T.text2)}>
              <MetaRow label="认证方式">
                <span style={{
                  padding: "2px 7px", borderRadius: T.radius.sm,
                  background: T.bg3, color: T.text1, fontSize: 11, fontWeight: 500,
                }}>
                  {server.auth.type}
                </span>
              </MetaRow>
              <MetaRow label="状态">
                {server.auth.configured ? (
                  <span style={{ color: T.green, fontSize: 12, fontWeight: 500 }}>{Icons.check(11, T.green)} 已配置</span>
                ) : (
                  <span style={{ color: T.red, fontSize: 12, fontWeight: 500 }}>{Icons.x(11, T.red)} 未配置</span>
                )}
              </MetaRow>
              {server.auth.tokenMasked && (
                <MetaRow label="凭证">
                  <span style={{ fontFamily: T.font.mono, fontSize: 12, color: T.text2 }}>{server.auth.tokenMasked}</span>
                </MetaRow>
              )}
            </Section>

            {/* UserContext 注入 */}
            <Section title="UserContext 注入" icon={Icons.shield(16, server.userContext?.required ? T.blue : T.text2)}>
              {server.userContext?.required ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{
                      fontSize: 10, fontWeight: 600, padding: "2px 8px",
                      borderRadius: T.radius.sm, background: T.blue + "15",
                      border: `1px solid ${T.blue}25`, color: T.blue,
                    }}>
                      需要注入
                    </span>
                    <span style={{
                      fontSize: 10, padding: "2px 8px", borderRadius: T.radius.sm,
                      background: T.bg3, color: T.text2,
                    }}>
                      {server.userContext.mechanism === "env" ? "环境变量" : "HTTP Header"}
                    </span>
                  </div>
                  <MetaRow label={server.userContext.mechanism === "env" ? "变量名" : "Header"}>
                    <code style={{ fontSize: 12, fontFamily: T.font.mono, color: T.cyan }}>
                      {server.userContext.mechanism === "env"
                        ? server.userContext.envVarName
                        : server.userContext.headerName}
                    </code>
                  </MetaRow>
                  {server.userContext.scopesHeader && (
                    <MetaRow label="Scopes">
                      <code style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text2 }}>
                        {server.userContext.scopesHeader}
                      </code>
                    </MetaRow>
                  )}
                  {server.status !== "connected" && (
                    <div style={{
                      padding: "8px 10px", borderRadius: T.radius.sm,
                      background: T.orange + "12", border: `1px solid ${T.orange}30`,
                      fontSize: 11, color: T.orange, display: "flex", gap: 6, alignItems: "flex-start",
                    }}>
                      {Icons.alertTriangle(12, T.orange)}
                      Server 当前离线，调用此 Server 工具的任务将因缺少用户身份而被拦截。
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: T.text2 }}>
                  {Icons.check(13, T.green)}
                  <span>无需用户 Token，使用固定服务凭据调用</span>
                </div>
              )}
            </Section>


            <Section title="调用统计" icon={Icons.activity(16, T.text2)}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div>
                  <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>总调用</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
                    {server.stats.totalInvocations.toLocaleString()}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>24h</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: T.blue, fontFamily: T.font.mono }}>
                      {server.stats.last24h}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>延迟</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: T.text1, fontFamily: T.font.mono }}>
                      {server.stats.avgLatency}
                    </div>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        </div>
      )}

      {/* ── Tools Tab ── */}
      {tab === "tools" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {serverTools.length === 0 ? (
            <Section title="暂无工具" icon={Icons.zap(16, T.text3)}>
              <p style={{ fontSize: 13, color: T.text3, textAlign: "center" }}>
                此 MCP Server 未暴露任何工具，请检查连接配置。
              </p>
            </Section>
          ) : (
            serverTools.map(tool => (
              <div
                key={tool.id}
                onClick={() => navigate(`/tools/${tool.id}`)}
                style={{
                  background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
                  padding: 20, cursor: "pointer", transition: "all 0.2s",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = tool.color + "50";
                  e.currentTarget.style.boxShadow = `0 0 20px ${tool.color}10`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = T.border1;
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: T.radius.md,
                    background: tool.color + "15",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {tool.iconFn(18, tool.color)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>{tool.name}</span>
                      <span style={{
                        fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                        padding: "1px 6px", background: T.bg3, borderRadius: 3,
                      }}>
                        {tool.id}
                      </span>
                    </div>
                    <p style={{ fontSize: 12, color: T.text2, lineHeight: 1.6, marginBottom: 10 }}>
                      {tool.description}
                    </p>
                    {/* Schema preview */}
                    {tool.inputSchema?.properties && (
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {Object.entries(tool.inputSchema.properties).map(([key, prop]) => (
                          <span key={key} style={{
                            fontSize: 10, fontFamily: T.font.mono, color: T.text2,
                            padding: "2px 7px", background: T.bg3, borderRadius: 3,
                            border: `1px solid ${T.border1}`,
                          }}>
                            {key}: <span style={{ color: T.text3 }}>{prop.type}</span>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                    <span style={{
                      fontSize: 10, fontFamily: T.font.mono, color: T.yellow,
                      padding: "2px 7px", background: T.yellow + "12",
                      borderRadius: 3, border: `1px solid ${T.yellow}25`,
                    }}>
                      {tool.permission}
                    </span>
                    <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>
                      {tool.stats.invocations24h}/24h
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── Connection Tab ── */}
      {tab === "connection" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Section title="连接配置" icon={Icons.link(16, T.text2)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 6 }}>Endpoint</div>
                <div style={{
                  padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                  border: `1px solid ${T.border1}`, fontFamily: T.font.mono, fontSize: 13,
                  color: T.text1,
                }}>
                  {server.endpoint}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 6 }}>传输协议</div>
                <div style={{
                  padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                  border: `1px solid ${T.border1}`, fontSize: 13, color: T.text1,
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                  <span style={{
                    padding: "2px 8px", borderRadius: T.radius.sm,
                    background: T.cyan + "15", color: T.cyan,
                    fontSize: 11, fontFamily: T.font.mono, fontWeight: 500,
                  }}>
                    {server.transport}
                  </span>
                  <span style={{ fontSize: 12, color: T.text3 }}>
                    {server.transport === "stdio" ? "通过标准输入/输出通信" : "通过 HTTP 流式传输通信"}
                  </span>
                </div>
              </div>
            </div>
          </Section>

          <Section title="服务认证" icon={Icons.lock(16, T.text2)}>
            <div style={{ fontSize: 12, color: T.text3, marginBottom: 12 }}>
              平台与 MCP Server 之间的连接级认证，与用户身份无关。
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 6 }}>认证方式</div>
                  <div style={{
                    padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`, fontSize: 13, color: T.text1,
                  }}>
                    {server.auth.type}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 6 }}>配置状态</div>
                  <div style={{
                    padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`, fontSize: 13,
                    color: server.auth.configured ? T.green : T.red,
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                    {server.auth.configured ? Icons.check(13, T.green) : Icons.x(13, T.red)}
                    {server.auth.configured ? "已配置" : "未配置"}
                  </div>
                </div>
              </div>
              {server.auth.tokenMasked && (
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 6 }}>凭证信息</div>
                  <div style={{
                    padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`, fontFamily: T.font.mono, fontSize: 13,
                    color: T.text2,
                  }}>
                    {server.auth.tokenMasked}
                  </div>
                </div>
              )}
            </div>
          </Section>

          <Section title="用户上下文注入" icon={Icons.shield(16, T.text2)}>
            {server.userContext?.required ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontSize: 12, color: T.text3 }}>
                  此 Server 的工具调用需要携带发起用户的 Token，由平台在运行时自动注入，工具实现代码直接读取，LLM 不可见。
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div style={{ padding: 14, background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>注入机制</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{
                        fontSize: 11, padding: "2px 8px", borderRadius: T.radius.sm, fontWeight: 500,
                        background: server.transport === "stdio" ? T.purple + "15" : T.blue + "15",
                        color: server.transport === "stdio" ? T.purple : T.blue,
                      }}>
                        {server.userContext.mechanism === "env" ? "环境变量" : "HTTP Header"}
                      </span>
                      <span style={{ fontSize: 12, color: T.text3 }}>
                        {server.userContext.mechanism === "env"
                          ? "进程启动时注入，按 session 隔离实例"
                          : "每次请求时注入，无需实例隔离"}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding: 14, background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>
                      {server.userContext.mechanism === "env" ? "环境变量名" : "Header 名称"}
                    </div>
                    <code style={{ fontSize: 13, fontFamily: T.font.mono, color: T.cyan }}>
                      {server.userContext.mechanism === "env"
                        ? server.userContext.envVarName
                        : server.userContext.headerName}
                    </code>
                    {server.userContext.scopesHeader && (
                      <div style={{ marginTop: 6 }}>
                        <span style={{ fontSize: 11, color: T.text3 }}>Scopes Header：</span>
                        <code style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text2 }}>{server.userContext.scopesHeader}</code>
                      </div>
                    )}
                  </div>
                </div>
                {server.userContext.description && (
                  <div style={{
                    padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`, fontSize: 12, color: T.text2, lineHeight: 1.6,
                  }}>
                    {server.userContext.description}
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
                {Icons.check(14, T.green)}
                <div>
                  <span style={{ fontSize: 13, color: T.text1 }}>无需用户上下文</span>
                  <span style={{ fontSize: 12, color: T.text3, marginLeft: 8 }}>
                    {server.transport === "stdio"
                      ? "使用固定服务凭据，所有调用共享同一身份"
                      : "使用应用凭据或服务账号，以系统身份操作"}
                  </span>
                </div>
              </div>
            )}
          </Section>

          <Section title="健康检查记录" icon={Icons.activity(16, T.text2)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { time: server.lastHealthCheck, status: server.status === "connected" ? "success" : "failed", latency: server.stats.avgLatency },
                { time: "2026-02-20 14:00:00", status: "success", latency: server.stats.avgLatency },
                { time: "2026-02-20 13:30:00", status: "success", latency: server.stats.avgLatency },
                { time: "2026-02-20 13:00:00", status: "success", latency: server.stats.avgLatency },
              ].map((check, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "8px 12px", borderRadius: T.radius.sm,
                  background: i === 0 ? (check.status === "success" ? T.greenGlow : T.redGlow) : "transparent",
                }}>
                  <span style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: check.status === "success" ? T.green : T.red,
                  }} />
                  <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text2, width: 160 }}>
                    {check.time}
                  </span>
                  <span style={{
                    fontSize: 11, color: check.status === "success" ? T.green : T.red, fontWeight: 500,
                  }}>
                    {check.status === "success" ? "正常" : "失败"}
                  </span>
                  <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3, marginLeft: "auto" }}>
                    {check.latency}
                  </span>
                </div>
              ))}
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}
