import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { CHANNEL_CONFIGS, AGENTS } from "../../data/agents";

const Card = ({ children, style }) => (
  <div style={{
    background: T.bg2, border: `1px solid ${T.border1}`,
    borderRadius: T.radius.lg, padding: 20, ...style,
  }}>{children}</div>
);

const SectionLabel = ({ children, icon }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 14 }}>
    {icon && icon(15, T.text2)}
    {children}
  </div>
);

// Channel type icons and colors
const channelMeta = {
  feishu: { label: "飞书", color: "#3370FF", icon: Icons.zap },
  dingtalk: { label: "钉钉", color: "#0089FF", icon: Icons.bell },
  slack: { label: "Slack", color: "#E01E5A", icon: Icons.link },
  web: { label: "Web", color: "#06B6D4", icon: Icons.globe },
  whatsapp: { label: "WhatsApp", color: "#25D366", icon: Icons.mail },
};

const KV = ({ label, value, mono }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
    <span style={{ fontSize: 10, color: T.text3, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
    <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, fontFamily: mono ? T.font.mono : T.font.sans }}>{value}</span>
  </div>
);

export default function ChannelSettingsPage() {
  const [expandedChannel, setExpandedChannel] = useState(null);

  const activeCount = CHANNEL_CONFIGS.filter(c => c.status === "active").length;
  const totalMessages = CHANNEL_CONFIGS.reduce((sum, c) => sum + c.messageCount, 0);
  const totalBoundAgents = new Set(CHANNEL_CONFIGS.flatMap(c => c.boundAgents)).size;

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>渠道管理</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            管理飞书、钉钉、Slack、WhatsApp、Web 等消息渠道的接入配置
          </p>
        </div>
        <Btn small onClick={() => {}}>
          {Icons.plus(13, T.text1)} 添加渠道
        </Btn>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "渠道总数", value: CHANNEL_CONFIGS.length, icon: Icons.link, color: T.blue },
          { label: "活跃渠道", value: activeCount, icon: Icons.zap, color: T.green },
          { label: "消息总量", value: totalMessages.toLocaleString(), icon: Icons.activity, color: T.purple },
          { label: "接入 Agent", value: totalBoundAgents, icon: Icons.bot, color: T.yellow },
        ].map((s, i) => (
          <Card key={i} style={{
            display: "flex", alignItems: "center", gap: 14,
            animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: T.radius.md,
              background: s.color + "15", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {s.icon(18, s.color)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 11, color: T.text3 }}>{s.label}</span>
              <span style={{ fontSize: 20, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>{s.value}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Channel type overview */}
      <Card style={{ marginBottom: 16, animation: "fadeUp 0.4s ease 0.3s both" }}>
        <SectionLabel icon={Icons.layers}>渠道类型分布</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
          {Object.entries(channelMeta).map(([type, meta]) => {
            const count = CHANNEL_CONFIGS.filter(c => c.type === type).length;
            const active = CHANNEL_CONFIGS.filter(c => c.type === type && c.status === "active").length;
            return (
              <div key={type} style={{
                padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md,
                border: `1px solid ${T.border1}`, display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = meta.color + "40"}
              onMouseLeave={e => e.currentTarget.style.borderColor = T.border1}
              >
                <div style={{
                  width: 40, height: 40, borderRadius: T.radius.md,
                  background: meta.color + "15", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {meta.icon(18, meta.color)}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{meta.label}</span>
                <div style={{ display: "flex", gap: 8, fontSize: 11 }}>
                  <span style={{ color: T.text3 }}>{count} 个</span>
                  <span style={{ color: active > 0 ? T.green : T.text3 }}>{active} 活跃</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Channel list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {CHANNEL_CONFIGS.map((channel, i) => {
          const isExpanded = expandedChannel === channel.id;
          const meta = channelMeta[channel.type] || channelMeta.web;
          const boundAgentList = AGENTS.filter(a => channel.boundAgents.includes(a.id));

          return (
            <Card key={channel.id} style={{
              padding: 0, overflow: "hidden",
              border: `1px solid ${isExpanded ? meta.color + "40" : T.border1}`,
              transition: "border-color 0.2s",
              animation: `fadeUp 0.4s ease ${0.35 + i * 0.06}s both`,
            }}>
              {/* Header row */}
              <div
                onClick={() => setExpandedChannel(isExpanded ? null : channel.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 14, padding: "16px 20px",
                  cursor: "pointer", transition: "background 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                {/* Channel icon */}
                <div style={{
                  width: 42, height: 42, borderRadius: T.radius.md,
                  background: meta.color + "15", border: `1px solid ${meta.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {meta.icon(20, meta.color)}
                </div>

                {/* Info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: T.text0 }}>{channel.name}</span>
                    <Badge color={meta.color}>{meta.label}</Badge>
                    {channel.status === "active" ? (
                      <Badge color={T.green}>Active</Badge>
                    ) : (
                      <Badge color={T.text3}>Inactive</Badge>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: T.text3, marginTop: 3 }}>
                    <span style={{ fontFamily: T.font.mono }}>{channel.id}</span>
                    <span> · </span>
                    <span>{channel.boundAgents.length} Agent 接入</span>
                    <span> · </span>
                    <span>最近活跃 {channel.lastActive}</span>
                  </div>
                </div>

                {/* Quick stats */}
                <div style={{ display: "flex", gap: 20, marginRight: 8 }}>
                  <KV label="消息总量" value={channel.messageCount.toLocaleString()} mono />
                  <KV label="绑定 Agent" value={channel.boundAgents.length} mono />
                </div>

                {/* Expand */}
                <div style={{
                  transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
                  transition: "transform 0.2s",
                }}>
                  {Icons.chevDown(14, T.text3)}
                </div>
              </div>

              {/* Expanded details */}
              {isExpanded && (
                <div style={{
                  padding: "0 20px 20px",
                  borderTop: `1px solid ${T.border1}`,
                  paddingTop: 16,
                  animation: "fadeUp 0.2s ease",
                }}>
                  {/* Connection config */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
                    <div style={{
                      padding: "12px 14px", background: T.bg3, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`,
                    }}>
                      <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>Webhook URL</div>
                      <div style={{ fontSize: 11, color: T.text1, fontFamily: T.font.mono, wordBreak: "break-all", lineHeight: 1.5 }}>
                        {channel.webhook}
                      </div>
                    </div>
                    <div style={{
                      padding: "12px 14px", background: T.bg3, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`,
                    }}>
                      <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>App ID</div>
                      <div style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>
                        {channel.appId}
                      </div>
                    </div>
                    <div style={{
                      padding: "12px 14px", background: T.bg3, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`,
                    }}>
                      <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>Secret</div>
                      <div style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>
                        {channel.secret}
                      </div>
                    </div>
                  </div>

                  {/* Bound agents */}
                  <div style={{
                    padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`, marginBottom: 14,
                  }}>
                    <div style={{ fontSize: 11, color: T.text3, marginBottom: 8 }}>
                      绑定的 Agent ({boundAgentList.length})
                    </div>
                    {boundAgentList.length > 0 ? (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {boundAgentList.map(a => (
                          <div key={a.id} style={{
                            display: "flex", alignItems: "center", gap: 8,
                            padding: "6px 12px", background: T.bg3, borderRadius: T.radius.sm,
                            border: `1px solid ${T.border1}`,
                          }}>
                            <div style={{
                              width: 24, height: 24, borderRadius: T.radius.sm,
                              background: a.color + "18", display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                              {Icons.bot(12, a.color)}
                            </div>
                            <span style={{ fontSize: 12, color: T.text1 }}>{a.name}</span>
                            <Badge color={a.status === "running" ? T.green : a.status === "suspended" ? T.yellow : T.text3}>
                              {a.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span style={{ fontSize: 12, color: T.text3 }}>暂无绑定的 Agent</span>
                    )}
                  </div>

                  {/* Channel stats */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 14 }}>
                    {[
                      { label: "消息总量", value: channel.messageCount.toLocaleString(), color: T.blue, icon: Icons.activity },
                      { label: "最近活跃", value: channel.lastActive, color: T.green, icon: Icons.clock },
                      { label: "渠道状态", value: channel.status === "active" ? "运行中" : "已停用", color: channel.status === "active" ? T.green : T.text3, icon: Icons.zap },
                    ].map((s, j) => (
                      <div key={j} style={{
                        padding: "10px 12px", background: T.bg1, borderRadius: T.radius.md,
                        border: `1px solid ${T.border1}`, display: "flex", alignItems: "center", gap: 10,
                      }}>
                        <div style={{
                          width: 30, height: 30, borderRadius: T.radius.sm,
                          background: s.color + "15", display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {s.icon(14, s.color)}
                        </div>
                        <div>
                          <div style={{ fontSize: 10, color: T.text3 }}>{s.label}</div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, fontFamily: T.font.mono }}>{s.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    <Btn small onClick={() => {}}>
                      {Icons.refresh(12, T.text1)} 测试连接
                    </Btn>
                    {channel.status === "active" ? (
                      <Btn small danger onClick={() => {}}>
                        {Icons.pause(11, T.red)} 停用
                      </Btn>
                    ) : (
                      <Btn small onClick={() => {}}>
                        {Icons.play(11, T.green)} 启用
                      </Btn>
                    )}
                    <Btn small onClick={() => {}}>
                      {Icons.settings(12, T.text1)} 编辑配置
                    </Btn>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
