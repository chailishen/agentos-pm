import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import InputField from "../../../components/InputField";
import { Card, SectionLabel } from "./shared";
import { MODELS, MODEL_CONFIGS, CHANNELS, AGENT_POLICIES } from "../../../data/agents";

export default function AgentSettingsTab({ agent }) {
  const [settingsName, setSettingsName] = useState(agent?.name || "");
  const [settingsDesc, setSettingsDesc] = useState(agent?.desc || "");
  const [settingsModel, setSettingsModel] = useState(agent?.model || "");
  const [settingsIdentity, setSettingsIdentity] = useState(agent?.identity || "");
  const [settingsChannels, setSettingsChannels] = useState(agent?.channels || []);

  const agentPolicy = AGENT_POLICIES.find(p => p.agentId === agent.id) || {};
  const [settingsResources, setSettingsResources] = useState({
    cpu: agentPolicy.resources?.cpu || "",
    memory: agentPolicy.resources?.memory || "",
    timeout: agentPolicy.resources?.timeout || "",
    disk: agentPolicy.resources?.disk || ""
  });
  const [settingsAuditLevel, setSettingsAuditLevel] = useState(agentPolicy.auditLevel || "");
  const [settingsRateLimit, setSettingsRateLimit] = useState(agentPolicy.llmRateLimit || "");
  const [settingsNetwork, setSettingsNetwork] = useState(agentPolicy.network || { mode: "whitelist", domains: [] });
  const [settingsVaultAccess, setSettingsVaultAccess] = useState(agentPolicy?.environment?.security?.credentials?.vaultAccess ?? false);

  const toggleChannel = (label) => {
    setSettingsChannels(prev =>
      prev.includes(label) ? prev.filter(c => c !== label) : [...prev, label]
    );
  };

  const modelConfig = MODEL_CONFIGS.find(m => m.id === agent.model);
  const agentOverrides = agent.modelConfig?.overrides || {};
  const contextConfig = agent.contextConfig || {};
  const concurrency = agent.concurrency || {};

  const envVars = [
    { key: "AGENT_ID", value: agent.id },
    { key: "MODEL", value: agent.model },
    { key: "TEMPLATE", value: agent.environment.template },
    { key: "MAX_TOKENS", value: String(agentOverrides.maxTokens || modelConfig?.maxTokens || 8192) },
    { key: "TIMEOUT_S", value: "300" },
    { key: "LOG_LEVEL", value: "info" },
  ];
  const twoColResponsiveGrid = "repeat(auto-fit, minmax(min(220px, 100%), 1fr))";
  const channelResponsiveGrid = "repeat(auto-fit, minmax(min(140px, 100%), 1fr))";
  const modelButtonMinWidth = 168;
  const compressionStrategyLabel = {
    summary: "摘要压缩",
    diff: "差异压缩",
    keypoints: "关键点提取",
  };
  const sessionIsolationLabel = {
    isolated: "隔离",
    shared: "共享",
  };
  const queuePriorityLabel = {
    fifo: "先进先出",
    priority: "优先级队列",
  };
  const memorySyncModeLabel = {
    post_task: "任务后同步",
    realtime: "实时同步",
  };
  const conflictResolutionLabel = {
    last_write: "后写覆盖",
    merge: "自动合并",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
      {/* Identity */}
      <Card>
        <SectionLabel>身份信息</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <InputField label="名称" value={settingsName} onChange={setSettingsName} placeholder="智能体名称" />
          <InputField label="描述" value={settingsDesc} onChange={setSettingsDesc} placeholder="智能体描述" area />
          <InputField label="身份 / 系统提示词" value={settingsIdentity} onChange={setSettingsIdentity} placeholder="定义智能体角色、行为和约束..." area mono />
          <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 4 }}>
            <Btn primary onClick={() => { }}>保存修改</Btn>
          </div>
        </div>
      </Card>

      {/* Model Configuration */}
      <Card>
        <SectionLabel>模型配置</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Model selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>模型</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", minWidth: 0 }}>
              {MODELS.map(m => (
                <button key={m.id} onClick={() => setSettingsModel(m.id)} style={{
                  padding: "8px 14px", borderRadius: T.radius.md,
                  border: `1px solid ${settingsModel === m.id ? T.blue : T.border2}`,
                  background: settingsModel === m.id ? T.blue + "18" : T.bg3,
                  color: settingsModel === m.id ? T.blue : T.text2,
                  fontSize: 12, cursor: "pointer", fontFamily: T.font.sans, fontWeight: 500,
                  display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 2,
                  flex: `1 1 ${modelButtonMinWidth}px`, minWidth: `min(${modelButtonMinWidth}px, 100%)`,
                }}>
                  <span style={{ fontWeight: 600 }}>{m.label}</span>
                  <span style={{ fontSize: 10, opacity: 0.7 }}>{m.provider}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Per-agent overrides */}
          <div style={{ padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
              <span>智能体级覆盖配置</span>
              <button style={{ background: "none", border: "none", color: T.text3, fontSize: 11, cursor: "pointer", fontFamily: T.font.sans }}>
                重置为全局默认
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: twoColResponsiveGrid, gap: 12 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label style={{ fontSize: 11, color: T.text3 }}>
                  最大 Token <span style={{ color: T.text3 }}>(全局: {modelConfig?.maxTokens || "—"})</span>
                </label>
                <input
                  value={agentOverrides.maxTokens || ""}
                  readOnly
                  style={{
                    padding: "7px 12px", borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
                    background: T.bg1, color: T.text0, fontSize: 12, fontFamily: T.font.mono,
                  }}
                  placeholder={String(modelConfig?.maxTokens || "")}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label style={{ fontSize: 11, color: T.text3 }}>
                  温度 <span style={{ color: T.text3 }}>(全局: {modelConfig?.temperature || "—"})</span>
                </label>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input
                    type="range" min="0" max="1" step="0.1"
                    value={agentOverrides.temperature ?? modelConfig?.temperature ?? 0.7}
                    readOnly
                    style={{ flex: 1, accentColor: T.blue }}
                  />
                  <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text0, minWidth: 24 }}>
                    {agentOverrides.temperature ?? modelConfig?.temperature ?? 0.7}
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label style={{ fontSize: 11, color: T.text3 }}>
                  成本 <span style={{ color: T.text3 }}>(每 1K Token 输入/输出)</span>
                </label>
                <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text2, padding: "7px 0" }}>
                  ${modelConfig?.costPer1kInput || "—"} / ${modelConfig?.costPer1kOutput || "—"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Context & Token Budget */}
      <Card>
        <SectionLabel>上下文与 Token 预算</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ display: "grid", gridTemplateColumns: twoColResponsiveGrid, gap: 12 }}>
            {[
              { label: "系统提示词", key: "system", value: contextConfig.tokenBudget?.system || 2048 },
              { label: "会话上下文", key: "conversation", value: contextConfig.tokenBudget?.conversation || 4096 },
              { label: "工具结果", key: "tools", value: contextConfig.tokenBudget?.tools || 2048 },
              { label: "记忆 / RAG", key: "memory", value: contextConfig.tokenBudget?.memory || 2048 },
            ].map(b => (
              <div key={b.key} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <label style={{ fontSize: 11, color: T.text3 }}>{b.label}</label>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{
                    flex: 1, height: 8, background: T.bg3, borderRadius: 4, overflow: "hidden",
                  }}>
                    <div style={{
                      width: `${Math.min(100, (b.value / 8192) * 100)}%`,
                      height: "100%", background: T.blue, borderRadius: 4,
                    }} />
                  </div>
                  <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text0, minWidth: 48, textAlign: "right" }}>
                    {b.value.toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
            gap: 8, flexWrap: "wrap",
          }}>
            <span style={{ fontSize: 12, color: T.text2 }}>总预算</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
              {Object.values(contextConfig.tokenBudget || {}).reduce((a, b) => a + b, 0).toLocaleString()} Token
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: twoColResponsiveGrid, gap: 12 }}>
            <div>
              <label style={{ fontSize: 11, color: T.text3, display: "block", marginBottom: 4 }}>压缩策略</label>
              <Badge color={T.blue}>
                {compressionStrategyLabel[contextConfig.compression?.strategy] || contextConfig.compression?.strategy || "摘要压缩"}
              </Badge>
            </div>
            <div>
              <label style={{ fontSize: 11, color: T.text3, display: "block", marginBottom: 4 }}>RAG</label>
              <Badge color={contextConfig.rag?.enabled ? T.green : T.text3}>
                {contextConfig.rag?.enabled ? `已启用（Top-${contextConfig.rag?.topK || 5}）` : "已禁用"}
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Security & Resources Allocation */}
      <Card>
        <SectionLabel>资源与安全策略</SectionLabel>
        <div style={{ fontSize: 12, color: T.text3, marginBottom: 16 }}>
          配置此智能体运行时的专属资源请求与网络限制。若留空，则在运行时自动继承全局（租户）的默认配置。如果请求值超出全局上限，实际运行以全局上限为准。
        </div>
        <div style={{ display: "grid", gridTemplateColumns: twoColResponsiveGrid, gap: 16 }}>
          <InputField
            label="CPU (vCPU)"
            placeholder="例如 4，留空则继承默认"
            value={settingsResources.cpu}
            onChange={(val) => setSettingsResources({ ...settingsResources, cpu: val })}
            mono
          />
          <InputField
            label="内存 (Memory)"
            placeholder="例如 8Gi，留空则继承默认"
            value={settingsResources.memory}
            onChange={(val) => setSettingsResources({ ...settingsResources, memory: val })}
            mono
          />
          <InputField
            label="超时时间 (Timeout)"
            placeholder="例如 1h 或 30m"
            value={settingsResources.timeout}
            onChange={(val) => setSettingsResources({ ...settingsResources, timeout: val })}
            mono
          />
          <InputField
            label="磁盘配额 (Disk)"
            placeholder="例如 20Gi"
            value={settingsResources.disk}
            onChange={(val) => setSettingsResources({ ...settingsResources, disk: val })}
            mono
          />
          <InputField
            label="LLM 速率限制 (次/小时)"
            placeholder="例如 1000，留空则继承默认"
            value={settingsRateLimit}
            onChange={setSettingsRateLimit}
            mono
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>审计级别 (Audit Level)</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["", "minimal", "standard", "full"].map(al => (
                <button key={al || "default"} onClick={() => setSettingsAuditLevel(al)} style={{
                  padding: "8px 12px", borderRadius: T.radius.md,
                  border: `1px solid ${settingsAuditLevel === al ? T.blue : T.border2}`,
                  background: settingsAuditLevel === al ? T.blue + "18" : T.bg3,
                  color: settingsAuditLevel === al ? T.blue : T.text2,
                  fontSize: 12, cursor: "pointer", fontFamily: T.font.mono, fontWeight: 500,
                  flex: 1
                }}>
                  {al === "" && "自动继承"}
                  {al === "minimal" && "基础"}
                  {al === "standard" && "标准"}
                  {al === "full" && "完整"}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, gridColumn: "1 / -1", marginTop: 8, paddingTop: 16, borderTop: `1px solid ${T.border1}` }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>环境凭据访问 (Vault Access)</label>
            <div style={{ fontSize: 12, color: T.text3, marginBottom: 4 }}>
              配置该智能体对平台环境变量和私密凭据库的访问权限。（此项为 Agent 独立配置，不随租户级策略继承或覆盖）
            </div>
            <div style={{ display: "flex", gap: 8, maxWidth: 400 }}>
              <button onClick={() => setSettingsVaultAccess(true)} style={{
                padding: "8px 12px", borderRadius: T.radius.md,
                border: `1px solid ${settingsVaultAccess ? T.green : T.border2}`,
                background: settingsVaultAccess ? T.green + "18" : T.bg3,
                color: settingsVaultAccess ? T.green : T.text2,
                fontSize: 12, cursor: "pointer", fontFamily: T.font.mono, fontWeight: 500,
                flex: 1
              }}>
                ● 允许访问凭据库
              </button>
              <button onClick={() => setSettingsVaultAccess(false)} style={{
                padding: "8px 12px", borderRadius: T.radius.md,
                border: `1px solid ${!settingsVaultAccess ? T.blue : T.border2}`,
                background: !settingsVaultAccess ? T.blue + "18" : T.bg3,
                color: !settingsVaultAccess ? T.blue : T.text2,
                fontSize: 12, cursor: "pointer", fontFamily: T.font.mono, fontWeight: 500,
                flex: 1
              }}>
                ○ 禁止访问凭据库
              </button>
            </div>
            <div style={{ fontSize: 11, color: T.text3, marginTop: 4 }}>
              开启后，允许智能体读取平台所绑定的全局凭据（如 API Keys、数据库账密等）
            </div>
          </div>
        </div>

        {/* Network section inside the same card */}
        <div style={{ marginTop: 24, paddingTop: 20, borderTop: `1px solid ${T.border1}` }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 16 }}>网络策略覆盖 (Network Override)</div>
          <div style={{ display: "grid", gridTemplateColumns: twoColResponsiveGrid, gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>网络拦截模式</label>
              <div style={{ display: "flex", gap: 8 }}>
                {["whitelist", "blacklist", "open"].map(m => (
                  <button key={m} onClick={() => setSettingsNetwork({ ...settingsNetwork, mode: m })} style={{
                    padding: "8px 12px", borderRadius: T.radius.md,
                    border: `1px solid ${settingsNetwork.mode === m ? T.blue : T.border2}`,
                    background: settingsNetwork.mode === m ? T.blue + "18" : T.bg3,
                    color: settingsNetwork.mode === m ? T.blue : T.text2,
                    fontSize: 12, cursor: "pointer", fontFamily: T.font.mono, fontWeight: 500,
                    flex: 1
                  }}>
                    {m === "whitelist" && "白名单"}
                    {m === "blacklist" && "黑名单"}
                    {m === "open" && "完全开放"}
                  </button>
                ))}
              </div>
            </div>

            <InputField
              label="请求域名 (逗号分隔)"
              placeholder="例如 api.github.com, example.com"
              value={(settingsNetwork.domains || []).join(", ")}
              onChange={(val) => setSettingsNetwork({ ...settingsNetwork, domains: val.split(',').map(s => s.trim()).filter(Boolean) })}
              mono
            />
          </div>
        </div >

        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 16 }}>
          <Btn primary onClick={() => { }}>保存配置</Btn>
        </div>
      </Card >

      {/* Concurrency & Execution */}
      < Card >
        <SectionLabel>并发与执行</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: twoColResponsiveGrid, gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.text3 }}>最大并发任务</label>
            <span style={{ fontSize: 18, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>{concurrency.maxConcurrentTasks || 1}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.text3 }}>会话隔离</label>
            <Badge color={concurrency.sessionIsolation === "isolated" ? T.green : T.yellow}>
              {sessionIsolationLabel[concurrency.sessionIsolation] || concurrency.sessionIsolation || "共享"}
            </Badge>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.text3 }}>队列优先级</label>
            <Badge color={T.purple}>
              {queuePriorityLabel[concurrency.taskQueue?.priority] || concurrency.taskQueue?.priority || "先进先出"}
            </Badge>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.text3 }}>记忆同步模式</label>
            <Badge color={T.blue}>
              {memorySyncModeLabel[concurrency.memorySync?.mode] || concurrency.memorySync?.mode || "任务后同步"}
            </Badge>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.text3 }}>最大队列深度</label>
            <span style={{ fontSize: 13, color: T.text1, fontFamily: T.font.mono }}>{concurrency.taskQueue?.maxDepth || 10}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <label style={{ fontSize: 11, color: T.text3 }}>冲突处理策略</label>
            <Badge color={T.orange}>
              {conflictResolutionLabel[concurrency.memorySync?.conflictResolution] || concurrency.memorySync?.conflictResolution || "后写覆盖"}
            </Badge>
          </div>
        </div>
      </Card >

      {/* Environment variables */}
      < Card >
        <SectionLabel>环境配置</SectionLabel>
        <div style={{
          background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
          overflow: "hidden",
        }}>
          {envVars.map((ev, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", padding: "8px 14px",
              gap: 10, flexWrap: "wrap",
              borderBottom: i < envVars.length - 1 ? `1px solid ${T.border1}` : "none",
              fontSize: 12, fontFamily: T.font.mono,
            }}>
              <span style={{ color: T.text2, fontWeight: 600, flex: "0 1 160px", minWidth: 0, overflowWrap: "anywhere" }}>{ev.key}</span>
              <span style={{ color: T.text1, flex: "1 1 180px", minWidth: 0, overflowWrap: "anywhere" }}>{ev.value}</span>
            </div>
          ))}
        </div>
      </Card >

      {/* Bound Channels */}
      < Card >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <SectionLabel style={{ marginBottom: 0 }}>
            <span style={{ marginBottom: 0 }}>已绑定渠道</span>
          </SectionLabel>
          <span style={{ fontSize: 11, color: T.text3 }}>
            {settingsChannels.length}/{CHANNELS.length} 已启用
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: channelResponsiveGrid, gap: 10 }}>
          {CHANNELS.map(ch => {
            const sel = settingsChannels.includes(ch.label);
            return (
              <div key={ch.id}
                onClick={() => toggleChannel(ch.label)}
                style={{
                  padding: "16px 12px", borderRadius: T.radius.md, cursor: "pointer",
                  background: sel ? T.blue + "12" : T.bg3,
                  border: `1px solid ${sel ? T.blue : T.border2}`,
                  textAlign: "center", transition: "all 0.15s",
                  boxShadow: sel ? `0 0 12px ${T.blue}15` : "none",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 6 }}>{ch.emoji}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: sel ? T.blue : T.text2, marginBottom: 8 }}>{ch.label}</div>
                <div style={{
                  width: 18, height: 18, borderRadius: 4, margin: "0 auto",
                  border: `2px solid ${sel ? T.blue : T.border3}`,
                  background: sel ? T.blue : "transparent",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.15s",
                }}>
                  {sel && Icons.check(12, "#fff")}
                </div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: 14 }}>
          <Btn primary onClick={() => { }}>保存渠道配置</Btn>
        </div>
      </Card >

      {/* Danger zone */}
      < Card style={{ border: `1px solid ${T.red}25` }}>
        <SectionLabel>
          <span style={{ color: T.red }}>高风险操作</span>
        </SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
            gap: 10, flexWrap: "wrap",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>重建运行环境</span>
              <span style={{ fontSize: 11, color: T.text3 }}>删除并按当前模板重建沙箱容器</span>
            </div>
            <Btn danger small onClick={() => { }}>
              {Icons.refresh(12, T.red)} 重建
            </Btn>
          </div>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 16px", background: T.redDimA40, borderRadius: T.radius.md, border: `1px solid ${T.red}20`,
            gap: 10, flexWrap: "wrap",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>删除智能体</span>
              <span style={{ fontSize: 11, color: T.text3 }}>永久删除该智能体及其关联数据</span>
            </div>
            <Btn danger small onClick={() => { }}>
              {Icons.trash(12, T.red)} 删除
            </Btn>
          </div>
        </div>
      </Card >
    </div >
  );
}
