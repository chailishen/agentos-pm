import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { MODEL_CONFIGS, AGENTS } from "../../data/agents";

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

const StatusDot = ({ active }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 8, height: 8, borderRadius: "50%",
    background: active ? T.green : T.text3,
    boxShadow: active ? `0 0 6px ${T.green}55` : "none",
  }} />
);

const KV = ({ label, value, mono, color }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
    <span style={{ fontSize: 10, color: T.text3, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
    <span style={{ fontSize: 13, fontWeight: 600, color: color || T.text0, fontFamily: mono ? T.font.mono : T.font.sans }}>{value}</span>
  </div>
);

export default function ModelSettingsPage() {
  const [expandedModel, setExpandedModel] = useState(null);
  const [showApiKey, setShowApiKey] = useState({});

  const providerColors = {
    Anthropic: "#D97706",
    "阿里云": "#FF6A00",
    DeepSeek: "#06B6D4",
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>模型配置</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            管理 LLM 模型接入配置，包括 API Key、模型参数、调用频率限制
          </p>
        </div>
        <Btn small onClick={() => {}}>
          {Icons.plus(13, T.text1)} 添加模型
        </Btn>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "已配置模型", value: MODEL_CONFIGS.length, icon: Icons.cpu, color: T.blue },
          { label: "活跃模型", value: MODEL_CONFIGS.filter(m => m.status === "active").length, icon: Icons.zap, color: T.green },
          { label: "本月 Token", value: "4.1M", icon: Icons.activity, color: T.purple },
          { label: "本月费用", value: "¥9,020", icon: Icons.coins, color: T.yellow },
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

      {/* Model list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {MODEL_CONFIGS.map((model, i) => {
          const isExpanded = expandedModel === model.id;
          const pc = providerColors[model.provider] || T.blue;
          const usedByAgents = AGENTS.filter(a => a.model === model.id);

          return (
            <Card key={model.id} style={{
              padding: 0, overflow: "hidden",
              border: `1px solid ${isExpanded ? pc + "40" : T.border1}`,
              transition: "border-color 0.2s",
              animation: `fadeUp 0.4s ease ${0.3 + i * 0.08}s both`,
            }}>
              {/* Header row */}
              <div
                onClick={() => setExpandedModel(isExpanded ? null : model.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "16px 20px",
                  cursor: "pointer", transition: "background 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                {/* Model icon */}
                <div style={{
                  width: 42, height: 42, borderRadius: T.radius.md,
                  background: pc + "15", border: `1px solid ${pc}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {Icons.cpu(20, pc)}
                </div>

                {/* Model info */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, color: T.text0 }}>{model.name}</span>
                    <Badge color={pc}>{model.provider}</Badge>
                    {model.status === "active" ? (
                      <Badge color={T.green}>Active</Badge>
                    ) : (
                      <Badge color={T.text3}>Inactive</Badge>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: T.text3, marginTop: 3, fontFamily: T.font.mono }}>
                    {model.id} · {model.usedBy} Agent 使用
                  </div>
                </div>

                {/* Quick stats */}
                <div style={{ display: "flex", gap: 20, marginRight: 8 }}>
                  <KV label="月 Tokens" value={model.monthlyTokens} mono />
                  <KV label="月费用" value={`¥${model.monthlyCost.toLocaleString()}`} mono color={model.monthlyCost > 0 ? T.text0 : T.text3} />
                  <KV label="频率限制" value={`${model.rateLimit}/h`} mono />
                </div>

                {/* Expand icon */}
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
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                    <div style={{
                      padding: "12px 14px", background: T.bg3, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`,
                    }}>
                      <div style={{ fontSize: 11, color: T.text3, marginBottom: 6 }}>API Endpoint</div>
                      <div style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono, wordBreak: "break-all" }}>
                        {model.endpoint}
                      </div>
                    </div>
                    <div style={{
                      padding: "12px 14px", background: T.bg3, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`,
                    }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                        <span style={{ fontSize: 11, color: T.text3 }}>API Key</span>
                        <span
                          onClick={() => setShowApiKey(prev => ({ ...prev, [model.id]: !prev[model.id] }))}
                          style={{ fontSize: 10, color: T.blue, cursor: "pointer" }}
                        >
                          {showApiKey[model.id] ? "隐藏" : "显示"}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: model.apiKey ? T.text1 : T.text3, fontFamily: T.font.mono }}>
                        {model.apiKey ? (showApiKey[model.id] ? model.apiKey : "••••••••••••••••") : "未配置"}
                      </div>
                    </div>
                  </div>

                  {/* Model parameters */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 14 }}>
                    {[
                      { label: "最大 Tokens", value: model.maxTokens.toLocaleString(), icon: Icons.activity, color: T.blue },
                      { label: "Temperature", value: model.temperature, icon: Icons.zap, color: T.orange },
                      { label: "输入价格", value: `$${model.costPer1kInput}/1K`, icon: Icons.coins, color: T.green },
                      { label: "输出价格", value: `$${model.costPer1kOutput}/1K`, icon: Icons.coins, color: T.yellow },
                    ].map((p, j) => (
                      <div key={j} style={{
                        padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md,
                        border: `1px solid ${T.border1}`, display: "flex", alignItems: "center", gap: 10,
                      }}>
                        <div style={{
                          width: 30, height: 30, borderRadius: T.radius.sm,
                          background: p.color + "15", display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {p.icon(14, p.color)}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                          <span style={{ fontSize: 10, color: T.text3 }}>{p.label}</span>
                          <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, fontFamily: T.font.mono }}>{p.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Used by agents */}
                  {usedByAgents.length > 0 && (
                    <div style={{
                      padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`, marginBottom: 14,
                    }}>
                      <div style={{ fontSize: 11, color: T.text3, marginBottom: 8 }}>使用此模型的 Agent</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                        {usedByAgents.map(a => (
                          <div key={a.id} style={{
                            display: "flex", alignItems: "center", gap: 8,
                            padding: "6px 10px", background: T.bg3, borderRadius: T.radius.sm,
                            border: `1px solid ${T.border1}`,
                          }}>
                            <div style={{
                              width: 22, height: 22, borderRadius: T.radius.sm,
                              background: a.color + "18", display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                              {Icons.bot(11, a.color)}
                            </div>
                            <span style={{ fontSize: 12, color: T.text1 }}>{a.name}</span>
                            <Badge color={a.status === "running" ? T.green : a.status === "suspended" ? T.yellow : T.text3}>
                              {a.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
                    {model.status === "active" ? (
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
