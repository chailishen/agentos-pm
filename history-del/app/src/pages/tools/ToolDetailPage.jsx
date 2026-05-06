import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import { TOOLS, MCP_SERVERS, AGENT_TOOL_BINDINGS } from "../../data/tools";
import { AGENTS } from "../../data/agents";
import { SKILLS } from "../../data/skills";



// ─── Sub-components ──────────────────────────────────────────
function SourceBadge({ source }) {
  const m = {
    builtin: { color: T.blue, label: "系统内置" },
    mcp: { color: T.purple, label: "MCP 协议" },
    skill: { color: T.cyan, label: "Skill 提供" },
  };
  const s = m[source] || m.builtin;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      padding: "2px 7px", borderRadius: T.radius.sm,
      background: s.color + "18", border: `1px solid ${s.color}30`,
      color: s.color, fontSize: 10, fontWeight: 500,
    }}>
      {source === "mcp" && Icons.plug(9, s.color)}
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
export default function ToolDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const tool = TOOLS.find(t => t.id === id);
  const [tab, setTab] = useState("overview");

  if (!tool) {
    return (
      <div style={{ padding: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 48, opacity: 0.15 }}>{Icons.zap(64, T.text3)}</div>
        <div style={{ fontSize: 16, color: T.text1, fontWeight: 600 }}>工具未找到</div>
        <div style={{ fontSize: 13, color: T.text3 }}>ID "{id}" 未匹配任何已注册工具</div>
        <Btn onClick={() => navigate("/tools/registry")} style={{ marginTop: 8 }}>
          {Icons.arrowLeft(14, T.text1)} 返回工具列表
        </Btn>
      </div>
    );
  }



  // Find agents using this tool
  const agentUsers = Object.entries(AGENT_TOOL_BINDINGS)
    .filter(([, binding]) => binding.tools.includes(tool.id))
    .map(([agentId]) => AGENTS.find(a => a.id === agentId))
    .filter(Boolean);

  // Find related MCP server
  const mcpServer = tool.mcpServerId ? MCP_SERVERS.find(s => s.id === tool.mcpServerId) : null;
  // Find related Skill
  const relatedSkill = tool.skillId ? SKILLS.find(s => s.id === tool.skillId) : null;

  const TABS = [
    { id: "overview", label: "概览", icon: Icons.info },
    { id: "schema", label: "参数定义", icon: Icons.code },
    { id: "usage", label: "使用情况", icon: Icons.activity },
  ];

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Back + Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
        <button
          onClick={() => navigate("/tools/registry")}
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
          background: tool.color + "18", border: `1px solid ${tool.color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {tool.iconFn(22, tool.color)}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontSize: 20, fontWeight: 700, color: T.text0, letterSpacing: "-0.02em" }}>{tool.name}</span>
            <span style={{
              fontSize: 11, fontFamily: T.font.mono, color: T.text3,
              padding: "2px 8px", background: T.bg3, borderRadius: 4,
            }}>
              v{tool.version}
            </span>
            <SourceBadge source={tool.source} />
            {tool.approvalRequired && (
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 3,
                padding: "2px 7px", borderRadius: T.radius.sm,
                background: T.orange + "15", border: `1px solid ${T.orange}30`,
                color: T.orange, fontSize: 10, fontWeight: 500,
              }}>
                需审批
              </span>
            )}
          </div>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 4 }}>{tool.id}</p>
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
              <p style={{ fontSize: 13, color: T.text1, lineHeight: 1.8 }}>{tool.description}</p>
            </Section>

            {/* Risk Tags */}
            <Section title="风险标签 (Risk Tags)" icon={Icons.shield(16, T.text2)}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {tool.riskTags?.map(tag => (
                    <span key={tag} style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      padding: "3px 8px", borderRadius: T.radius.sm,
                      background: T.bg3, border: `1px solid ${T.border1}`,
                      color: T.text1, fontSize: 11, fontFamily: T.font.mono
                    }}>
                      {Icons.tag(10, T.text3)} {tag}
                    </span>
                  ))}
                  {(!tool.riskTags || tool.riskTags.length === 0) && (
                    <span style={{ fontSize: 12, color: T.text3 }}>无高危标签</span>
                  )}
                </div>
                {tool.riskTags?.some(tag => tag.includes("write") || tag.includes("execute") || tag === "messaging") && (
                  <div style={{ fontSize: 12, color: T.orange, display: "flex", alignItems: "center", gap: 6 }}>
                    {Icons.alertTriangle(12, T.orange)}
                    此工具包含写入或执行风险，需要所在租户环境未屏蔽此类标签。
                  </div>
                )}
              </div>
            </Section>

            {/* Agents using this tool */}
            <Section title={`使用此工具的 Agent（${agentUsers.length}）`} icon={Icons.bot(16, T.text2)}>
              {agentUsers.length === 0 ? (
                <p style={{ fontSize: 13, color: T.text3 }}>暂无 Agent 使用此工具</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {agentUsers.map(agent => (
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
                      <div style={{
                        width: 8, height: 8, borderRadius: "50%", background: agent.color, flexShrink: 0,
                      }} />
                      <span style={{ fontSize: 13, color: T.text0, fontWeight: 500 }}>{agent.name}</span>
                      <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{agent.id}</span>
                      <span style={{ marginLeft: "auto" }}>{Icons.chevRight(14, T.text3)}</span>
                    </div>
                  ))}
                </div>
              )}
            </Section>

            {/* MCP Server info */}
            {mcpServer && (
              <Section title="MCP 服务器" icon={Icons.plug(16, T.purple)}>
                <div
                  onClick={() => navigate(`/tools/mcp/${mcpServer.id}`)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                    borderRadius: T.radius.md, cursor: "pointer", transition: "background 0.12s",
                    border: `1px solid ${T.border1}`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                >
                  <div style={{
                    width: 34, height: 34, borderRadius: T.radius.sm,
                    background: mcpServer.color + "15",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {mcpServer.iconFn(18, mcpServer.color)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{mcpServer.name}</div>
                    <div style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{mcpServer.endpoint}</div>
                  </div>
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    padding: "2px 8px", borderRadius: T.radius.sm,
                    background: mcpServer.status === "connected" ? T.greenGlow : T.redGlow,
                    color: mcpServer.status === "connected" ? T.green : T.red,
                    fontSize: 10, fontWeight: 500,
                  }}>
                    {mcpServer.status === "connected" ? "已连接" : "已断开"}
                  </span>
                  {Icons.chevRight(14, T.text3)}
                </div>
              </Section>
            )}

            {/* Related Skill */}
            {relatedSkill && (
              <Section title="所属 Skill" icon={Icons.puzzle(16, T.cyan)}>
                <div
                  onClick={() => navigate(`/skills/${relatedSkill.id}`)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                    borderRadius: T.radius.md, cursor: "pointer", transition: "background 0.12s",
                    border: `1px solid ${T.border1}`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                >
                  <div style={{
                    width: 34, height: 34, borderRadius: T.radius.sm,
                    background: (relatedSkill.color || T.cyan) + "15",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {relatedSkill.iconFn ? relatedSkill.iconFn(18, relatedSkill.color || T.cyan) : Icons.puzzle(18, T.cyan)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{relatedSkill.name}</div>
                    <div style={{ fontSize: 11, color: T.text3 }}>v{relatedSkill.version}</div>
                  </div>
                  {Icons.chevRight(14, T.text3)}
                </div>
              </Section>
            )}
          </div>

          {/* Right sidebar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Section title="元数据" icon={Icons.info(16, T.text2)}>
              <MetaRow label="ID"><span style={{ fontFamily: T.font.mono, fontSize: 12 }}>{tool.id}</span></MetaRow>
              <MetaRow label="版本"><span style={{ fontFamily: T.font.mono }}>{tool.version}</span></MetaRow>
              <MetaRow label="来源"><SourceBadge source={tool.source} /></MetaRow>
              <MetaRow label="分类">
                {TOOL_CATEGORIES_MAP[tool.category] || tool.category}
              </MetaRow>
              {tool.approvalRequired && (
                <MetaRow label="审批状态">
                  <span style={{
                    display: "inline-flex", alignItems: "center", gap: 3,
                    padding: "2px 7px", borderRadius: T.radius.sm,
                    background: T.orange + "15", border: `1px solid ${T.orange}30`,
                    color: T.orange, fontSize: 10, fontWeight: 500,
                  }}>
                    需审批
                  </span>
                </MetaRow>
              )}
              <MetaRow label="状态">
                <span style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  padding: "2px 8px", borderRadius: T.radius.sm,
                  background: T.greenGlow, color: T.green, fontSize: 10, fontWeight: 500,
                }}>
                  Active
                </span>
              </MetaRow>
            </Section>

            <Section title="24h 统计" icon={Icons.activity(16, T.text2)}>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div>
                  <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>调用次数</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
                    {tool.stats.invocations24h.toLocaleString()}
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>平均延迟</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: T.blue, fontFamily: T.font.mono }}>
                      {tool.stats.avgLatency}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 4 }}>错误率</div>
                    <div style={{
                      fontSize: 15, fontWeight: 600, fontFamily: T.font.mono,
                      color: parseFloat(tool.stats.errorRate) > 3 ? T.red : T.green,
                    }}>
                      {tool.stats.errorRate}
                    </div>
                  </div>
                </div>
              </div>
            </Section>
          </div>
        </div>
      )}

      {/* ── Schema Tab ── */}
      {tab === "schema" && (
        <Section title="输入参数定义（Input Schema）" icon={Icons.code(16, T.text2)}>
          {tool.inputSchema?.properties ? (
            <div style={{
              background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
              overflow: "hidden",
            }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${T.border1}` }}>
                    {["参数名", "类型", "必填", "描述"].map(h => (
                      <th key={h} style={{
                        padding: "10px 16px", textAlign: "left", fontSize: 11,
                        fontWeight: 600, color: T.text3, textTransform: "uppercase",
                        letterSpacing: "0.04em",
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(tool.inputSchema.properties).map(([key, prop]) => (
                    <tr
                      key={key}
                      style={{ borderBottom: `1px solid ${T.border1}` }}
                      onMouseEnter={e => { e.currentTarget.style.background = T.bg2; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                    >
                      <td style={{ padding: "10px 16px", fontFamily: T.font.mono, color: T.blue, fontWeight: 500 }}>
                        {key}
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        <span style={{
                          padding: "1px 6px", borderRadius: 3, background: T.bg3,
                          fontSize: 11, fontFamily: T.font.mono, color: T.text2,
                        }}>
                          {prop.type}
                        </span>
                      </td>
                      <td style={{ padding: "10px 16px" }}>
                        {(tool.inputSchema.required || []).includes(key) ? (
                          <span style={{ color: T.red, fontSize: 11, fontWeight: 600 }}>必填</span>
                        ) : (
                          <span style={{ color: T.text3, fontSize: 11 }}>可选</span>
                        )}
                      </td>
                      <td style={{ padding: "10px 16px", color: T.text2 }}>
                        {prop.description}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ fontSize: 13, color: T.text3, textAlign: "center", padding: 20 }}>
              无参数定义
            </p>
          )}
        </Section>
      )}

      {/* ── Usage Tab ── */}
      {tab === "usage" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Section title="Agent 使用情况" icon={Icons.bot(16, T.text2)}>
            {agentUsers.length === 0 ? (
              <p style={{ fontSize: 13, color: T.text3 }}>暂无 Agent 使用此工具</p>
            ) : (
              <div style={{
                background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
                overflow: "hidden",
              }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr style={{ borderBottom: `1px solid ${T.border1}` }}>
                      {["Agent", "ID", "状态", "模型"].map(h => (
                        <th key={h} style={{
                          padding: "10px 16px", textAlign: "left", fontSize: 11,
                          fontWeight: 600, color: T.text3, textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {agentUsers.map(agent => (
                      <tr
                        key={agent.id}
                        style={{ borderBottom: `1px solid ${T.border1}`, cursor: "pointer" }}
                        onClick={() => navigate(`/agents/${agent.id}`)}
                        onMouseEnter={e => { e.currentTarget.style.background = T.bg2; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                      >
                        <td style={{ padding: "10px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div style={{ width: 8, height: 8, borderRadius: "50%", background: agent.color }} />
                            <span style={{ fontWeight: 500, color: T.text0 }}>{agent.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: "10px 16px", fontFamily: T.font.mono, color: T.text3 }}>
                          {agent.id}
                        </td>
                        <td style={{ padding: "10px 16px" }}>
                          <span style={{
                            display: "inline-flex", alignItems: "center", gap: 4,
                            padding: "2px 8px", borderRadius: T.radius.sm,
                            background: agent.status === "running" ? T.greenGlow : T.yellowGlow,
                            color: agent.status === "running" ? T.green : T.yellow,
                            fontSize: 10, fontWeight: 500,
                          }}>
                            {agent.status === "running" ? "Running" : "Suspended"}
                          </span>
                        </td>
                        <td style={{ padding: "10px 16px", fontFamily: T.font.mono, fontSize: 12, color: T.text2 }}>
                          {agent.model}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Section>

          <Section title="调用统计" icon={Icons.activity(16, T.text2)}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
              <div style={{
                padding: 16, background: T.bg1, borderRadius: T.radius.md,
                border: `1px solid ${T.border1}`,
              }}>
                <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>24h 调用</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
                  {tool.stats.invocations24h.toLocaleString()}
                </div>
              </div>
              <div style={{
                padding: 16, background: T.bg1, borderRadius: T.radius.md,
                border: `1px solid ${T.border1}`,
              }}>
                <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>平均延迟</div>
                <div style={{ fontSize: 24, fontWeight: 700, color: T.blue, fontFamily: T.font.mono }}>
                  {tool.stats.avgLatency}
                </div>
              </div>
              <div style={{
                padding: 16, background: T.bg1, borderRadius: T.radius.md,
                border: `1px solid ${T.border1}`,
              }}>
                <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>错误率</div>
                <div style={{
                  fontSize: 24, fontWeight: 700, fontFamily: T.font.mono,
                  color: parseFloat(tool.stats.errorRate) > 3 ? T.red : T.green,
                }}>
                  {tool.stats.errorRate}
                </div>
              </div>
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}

// Category label map
const TOOL_CATEGORIES_MAP = {
  file: "文件操作", code: "代码执行", search: "搜索检索",
  web: "Web 访问", data: "数据查询", comm: "通信集成",
};
