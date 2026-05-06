import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { TENANT_POLICY, AGENT_POLICIES, AGENTS, POLICY_CHANGE_REQUESTS } from "../../data/agents";
import { AGENT_TOOL_BINDINGS, getToolById } from "../../data/tools";
import { computeEffectivePolicy, validateAgentPolicy, DATA_ACCESS_MODES } from "../../utils/policyEngine";

const Card = ({ children, style }) => (
  <div style={{
    background: T.bg2, border: `1px solid ${T.border1}`,
    borderRadius: T.radius.lg, padding: 20, ...style,
  }}>{children}</div>
);

const SectionLabel = ({ children, icon, right }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 14 }}>
    {icon && icon(15, T.text2)}
    <span style={{ flex: 1 }}>{children}</span>
    {right}
  </div>
);

const PolicyRow = ({ label, children }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md,
    border: `1px solid ${T.border1}`,
  }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ fontSize: 13, color: T.text0, fontWeight: 500 }}>{label}</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {children}
    </div>
  </div>
);

const DomainTag = ({ domain, violation }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 4,
    padding: "3px 10px", borderRadius: T.radius.sm,
    background: violation ? T.redDim : T.bg4,
    border: `1px solid ${violation ? T.red + "40" : T.border2}`,
    color: violation ? T.red : T.text1,
    fontSize: 12, fontFamily: T.font.mono, whiteSpace: "nowrap",
  }}>
    {violation && Icons.alertTriangle(10, T.red)}
    {domain}
    {violation && <span style={{ fontSize: 9, fontWeight: 600 }}>不在租户白名单</span>}
  </span>
);

const ModeBadge = ({ mode }) => {
  const m = {
    whitelist: { color: T.green, label: "Whitelist" },
    blacklist: { color: T.yellow, label: "Blacklist" },
    open: { color: T.red, label: "Open" },
  };
  const s = m[mode] || m.whitelist;
  return <Badge color={s.color}>{s.label}</Badge>;
};

const AuditBadge = ({ level }) => {
  const m = {
    minimal: { color: T.text2, label: "Minimal" },
    standard: { color: T.blue, label: "Standard" },
    full: { color: T.purple, label: "Full" },
  };
  const s = m[level] || m.standard;
  return <Badge color={s.color}>{s.label}</Badge>;
};

const ViolationBanner = ({ count }) => {
  if (count === 0) return null;
  return (
    <div style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: T.radius.sm,
      background: T.redDim, border: `1px solid ${T.red}30`,
      color: T.red, fontSize: 10, fontWeight: 600,
    }}>
      {Icons.alertTriangle(10, T.red)} {count} 项违规
    </div>
  );
};

export default function SecurityPoliciesPage() {
  const [editingTenant, setEditingTenant] = useState(false);
  const [expandedAgent, setExpandedAgent] = useState(null);
  const [showChangeRequests, setShowChangeRequests] = useState(false);

  // Pre-compute effective policies for all agents
  const agentEffectivePolicies = AGENT_POLICIES.map(ap => ({
    ...ap,
    effective: computeEffectivePolicy(TENANT_POLICY, ap),
    validation: validateAgentPolicy(TENANT_POLICY, ap),
  }));

  const totalViolations = agentEffectivePolicies.reduce((sum, a) => sum + a.effective.totalViolations, 0);
  const pendingChanges = POLICY_CHANGE_REQUESTS.filter(r => r.status === "pending").length;

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>安全策略管理</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            三层安全模型：资源可在租户允许范围内自定义，网络域名取交集
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {totalViolations > 0 && <ViolationBanner count={totalViolations} />}
          {pendingChanges > 0 && (
            <Btn small onClick={() => setShowChangeRequests(!showChangeRequests)}>
              {Icons.clock(13, T.yellow)} {pendingChanges} 待审批
            </Btn>
          )}
        </div>
      </div>

      {/* Policy Change Requests */}
      {showChangeRequests && (
        <Card style={{ marginBottom: 20, border: `1px solid ${T.yellow}30` }}>
          <SectionLabel icon={Icons.clock}>策略变更审批队列</SectionLabel>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {POLICY_CHANGE_REQUESTS.map(req => {
              const statusColors = { pending: T.yellow, approved: T.green, rejected: T.red };
              const statusLabels = { pending: "待审批", approved: "已批准", rejected: "已拒绝" };
              return (
                <div key={req.id} style={{
                  padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md,
                  border: `1px solid ${req.status === "pending" ? T.yellow + "30" : T.border1}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text3 }}>{req.id}</span>
                      <Badge color={statusColors[req.status]}>{statusLabels[req.status]}</Badge>
                      <span style={{ fontSize: 12, fontWeight: 500, color: T.text0 }}>{req.agentName}</span>
                    </div>
                    <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{req.requestedAt}</span>
                  </div>
                  <div style={{ fontSize: 12, color: T.text2, marginBottom: 6 }}>
                    变更字段: <span style={{ fontFamily: T.font.mono, color: T.text1 }}>{req.field}</span>
                  </div>
                  <div style={{ fontSize: 12, color: T.text2, marginBottom: 6 }}>
                    原因: {req.reason}
                  </div>
                  {req.changeType === "resource" && (
                    <div style={{ fontSize: 11, color: T.green, marginTop: 4, marginBottom: 6 }}>
                      └── {req.to} 在租户允许范围内 [max: {TENANT_POLICY.resources.max[req.field.split(".")[1]]}] ✓ 可直接批准
                    </div>
                  )}
                  {req.status === "pending" && (
                    <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                      <Btn small onClick={() => { }}>{Icons.check(12)} 批准</Btn>
                      <Btn small onClick={() => { }}>{Icons.x(12)} 拒绝</Btn>
                    </div>
                  )}
                  {req.status === "approved" && req.comment && (
                    <div style={{ fontSize: 11, color: T.text3, marginTop: 4, fontStyle: "italic" }}>
                      审批意见: {req.comment} — {req.reviewedBy}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Tenant-level policies */}
      <Card style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <SectionLabel icon={Icons.shield}>租户级默认策略（全局）</SectionLabel>
          <Btn small onClick={() => setEditingTenant(!editingTenant)}>
            {Icons.settings(13, T.text1)} {editingTenant ? "取消编辑" : "编辑策略"}
          </Btn>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {/* Network policy */}
          <PolicyRow label="默认网络策略">
            <ModeBadge mode={TENANT_POLICY.network.mode} />
          </PolicyRow>
          <div style={{
            padding: "12px 16px", background: T.bg1, borderRadius: T.radius.md,
            border: `1px solid ${T.border1}`,
          }}>
            <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 8 }}>允许的域名</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {TENANT_POLICY.network.domains.map(d => <DomainTag key={d} domain={d} />)}
            </div>
          </div>

          {/* Resource limits */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10 }}>
            {[
              { label: "CPU (默认值 / 最大值)", default: TENANT_POLICY.resources.default.cpu, max: TENANT_POLICY.resources.max.cpu, min: "0", unit: "核" },
              { label: "内存 (默认值 / 最大值)", default: TENANT_POLICY.resources.default.memory, max: TENANT_POLICY.resources.max.memory, min: "0", unit: "" },
              { label: "超时 (默认值 / 最大值)", default: TENANT_POLICY.resources.default.timeout, max: TENANT_POLICY.resources.max.timeout, min: "0", unit: "" },
              { label: "磁盘 (默认值 / 最大值)", default: TENANT_POLICY.resources.default.disk, max: TENANT_POLICY.resources.max.disk, min: "0", unit: "" },
            ].map((item, i) => (
              <div key={i} style={{
                padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md,
                border: `1px solid ${T.border1}`, display: "flex", flexDirection: "column", gap: 4,
              }}>
                <span style={{ fontSize: 11, color: T.text3, fontWeight: 500 }}>{item.label}</span>

                {/* Visual Range Bar */}
                <div style={{ position: "relative", height: 6, background: T.border1, borderRadius: 3, marginTop: 12, marginBottom: 12 }}>
                  <div style={{ position: "absolute", left: '30%', top: -2, width: 4, height: 10, background: T.blue, borderRadius: 2 }} />
                  <div style={{ position: "absolute", left: '30%', top: -16, fontSize: 10, color: T.blue, fontWeight: 600, transform: "translateX(-50%)" }}>默认</div>
                  <div style={{ position: "absolute", right: 0, top: -2, width: 4, height: 10, background: T.text2, borderRadius: 2 }} />
                  <div style={{ position: "absolute", right: 0, top: -16, fontSize: 10, color: T.text2, fontWeight: 600, transform: "translateX(50%)" }}>Max</div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>
                  <span>{item.min}</span>
                  <span style={{ color: T.blue, fontWeight: 500 }}>{item.default} {item.unit}</span>
                  <span>{item.max} {item.unit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Audit level & LLM rate limit */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <PolicyRow label="审计级别 (默认 / 最低要求)">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <AuditBadge level={TENANT_POLICY.auditLevel.default} />
                <span style={{ color: T.text3 }}>/</span>
                <AuditBadge level={TENANT_POLICY.auditLevel.min} />
              </div>
            </PolicyRow>
            <PolicyRow label="LLM 频率 (默认 / 上限)">
              <span style={{ fontSize: 14, fontWeight: 600, color: T.text0, fontFamily: T.font.mono }}>
                {TENANT_POLICY.llmRateLimit.default} / {TENANT_POLICY.llmRateLimit.max} <span style={{ fontSize: 11, color: T.text3, fontWeight: 400 }}>次/小时</span>
              </span>
            </PolicyRow>
          </div>

          {/* Blocked risk tags */}
          <div style={{
            padding: "12px 16px", background: T.bg1, borderRadius: T.radius.md,
            border: `1px solid ${T.border1}`,
          }}>
            <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 8 }}>屏蔽的风险标签</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(TENANT_POLICY.tools?.blockedRiskTags || []).length > 0
                ? (TENANT_POLICY.tools.blockedRiskTags).map(tag => (
                  <span key={tag} style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    padding: "3px 10px", borderRadius: T.radius.sm,
                    background: T.redDim, border: `1px solid ${T.red}30`,
                    color: T.red, fontSize: 12, fontFamily: T.font.mono, whiteSpace: "nowrap",
                  }}>
                    {Icons.x(10, T.red)} {tag}
                  </span>
                ))
                : <span style={{ fontSize: 12, color: T.text3 }}>无屏蔽风险标签（全部工具类型均可用）</span>
              }
            </div>
          </div>

          {/* Data Access Policy (global) */}
          {TENANT_POLICY.dataAccessPolicy && (() => {
            const dap = TENANT_POLICY.dataAccessPolicy;
            const classColors = { public: T.green, internal: T.blue, confidential: T.yellow, restricted: T.red };
            const classLabels = { public: "Public 公开", internal: "Internal 内部", confidential: "Confidential 机密", restricted: "Restricted 受限" };
            return (
              <div style={{
                padding: "14px 16px", background: T.bg1, borderRadius: T.radius.md,
                border: `1px solid ${T.purple}25`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: T.purple, marginBottom: 12 }}>
                  {Icons.shield(13, T.purple)} 数据访问策略（全局）
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
                  <div style={{
                    padding: "10px 12px", background: T.bg3, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`,
                  }}>
                    <div style={{ fontSize: 10, color: T.text3, marginBottom: 4 }}>默认访问模式</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>
                      {DATA_ACCESS_MODES[dap.defaultMode] || dap.defaultMode}
                    </div>
                  </div>
                  <div style={{
                    padding: "10px 12px", background: T.bg3, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`,
                  }}>
                    <div style={{ fontSize: 10, color: T.text3, marginBottom: 4 }}>数据分级天花板</div>
                    <Badge color={classColors[dap.dataClassificationCeiling] || T.text2}>
                      {classLabels[dap.dataClassificationCeiling] || dap.dataClassificationCeiling || "未设置"}
                    </Badge>
                  </div>
                  <div style={{
                    padding: "10px 12px", background: T.bg3, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`,
                  }}>
                    <div style={{ fontSize: 10, color: T.text3, marginBottom: 4 }}>允许服务账号</div>
                    <Badge color={dap.allowServiceAccount ? T.yellow : T.green}>
                      {dap.allowServiceAccount ? "允许" : "禁止"}
                    </Badge>
                  </div>
                </div>

                {dap.tokenPassthroughConfig && (
                  <div style={{
                    padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`,
                  }}>
                    <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 8 }}>Token 透传配置</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
                      {[
                        { label: "Token 类型", value: dap.tokenPassthroughConfig.requiredTokenType?.toUpperCase() },
                        { label: "验证模式", value: dap.tokenPassthroughConfig.tokenValidation },
                        { label: "Scope 升级", value: dap.tokenPassthroughConfig.maxScopeEscalation },
                        { label: "允许签发方", value: (dap.tokenPassthroughConfig.allowedIssuers || []).length + " 个" },
                      ].map((item, i) => (
                        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span style={{ fontSize: 10, color: T.text3 }}>{item.label}</span>
                          <span style={{ fontSize: 12, fontWeight: 500, color: T.text0, fontFamily: T.font.mono }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                    {dap.tokenPassthroughConfig.allowedIssuers?.length > 0 && (
                      <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {dap.tokenPassthroughConfig.allowedIssuers.map(issuer => (
                          <span key={issuer} style={{
                            padding: "2px 8px", borderRadius: T.radius.sm,
                            background: T.bg4, border: `1px solid ${T.border2}`,
                            fontSize: 11, fontFamily: T.font.mono, color: T.text1,
                          }}>{issuer}</span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </Card>

      {/* Agent-level policy overrides */}
      <Card>
        <SectionLabel icon={Icons.bot}>
          Agent 级策略覆盖
        </SectionLabel>
        <p style={{ fontSize: 12, color: T.text3, marginBottom: 16, marginTop: -8 }}>
          Agent 资源请求不可超出租户上限；网络域名不可超出租户白名单。{totalViolations > 0 && (
            <span style={{ color: T.red, fontWeight: 600 }}>
              当前有 {totalViolations} 项策略违规需要处理。
            </span>
          )}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {agentEffectivePolicies.map((ap, i) => {
            const isExpanded = expandedAgent === ap.agentId;
            const hasViolations = ap.effective.totalViolations > 0;
            const effectiveNetwork = ap.effective.network;
            const effectiveResources = ap.effective.resources;

            return (
              <div key={ap.agentId} style={{
                background: T.bg3, borderRadius: T.radius.md,
                border: `1px solid ${hasViolations ? T.red + "40" : isExpanded ? ap.agentColor + "40" : T.border1}`,
                overflow: "hidden", transition: "border-color 0.2s",
                animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
              }}>
                {/* Header row */}
                <div
                  onClick={() => setExpandedAgent(isExpanded ? null : ap.agentId)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
                    cursor: "pointer", transition: "background 0.15s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = T.bg4}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: T.radius.sm,
                    background: ap.agentColor + "18", border: `1px solid ${ap.agentColor}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {Icons.bot(16, ap.agentColor)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{ap.agentName}</div>
                    <div style={{ fontSize: 11, color: T.text3, marginTop: 1 }}>{ap.agentId}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {hasViolations && <ViolationBanner count={ap.effective.totalViolations} />}
                    <ModeBadge mode={ap.network.mode} />
                    <AuditBadge level={ap.effective.auditLevel.level} />
                    <Badge color={effectiveResources.violations?.find(v => v.field === 'cpu') ? T.red : T.text2}>CPU {effectiveResources.cpu}{effectiveResources.violations?.find(v => v.field === 'cpu') ? " ⚠" : ""}</Badge>
                    <Badge color={effectiveResources.violations?.find(v => v.field === 'memory') ? T.red : T.text2}>{effectiveResources.memory}{effectiveResources.violations?.find(v => v.field === 'memory') ? " ⚠" : ""}</Badge>
                  </div>
                  <div style={{
                    transform: isExpanded ? "rotate(180deg)" : "rotate(0)",
                    transition: "transform 0.2s",
                  }}>
                    {Icons.chevDown(14, T.text3)}
                  </div>
                </div>

                {/* Expanded detail */}
                {isExpanded && (
                  <div style={{
                    padding: "0 16px 16px", display: "flex", flexDirection: "column", gap: 10,
                    borderTop: `1px solid ${T.border1}`,
                    paddingTop: 14,
                    animation: "fadeUp 0.2s ease",
                  }}>
                    {/* Violations banner */}
                    {hasViolations && (
                      <div style={{
                        padding: "10px 14px", background: T.redDim, borderRadius: T.radius.md,
                        border: `1px solid ${T.red}30`, display: "flex", flexDirection: "column", gap: 6,
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: T.red }}>
                          {Icons.alertTriangle(14, T.red)} 策略违规 — 以下声明超出租户策略范围
                        </div>
                        {ap.validation.violations.map((v, vi) => (
                          <div key={vi} style={{ fontSize: 12, color: T.red, paddingLeft: 20 }}>
                            • {v.message}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Domains: declared vs effective */}
                    <div style={{
                      padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md,
                      border: `1px solid ${T.border1}`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ fontSize: 11, color: T.text3, fontWeight: 500 }}>
                          网络白名单域名（声明 {ap.network.domains.length} / 生效 {effectiveNetwork.domains?.length || 0}）
                        </span>
                        {effectiveNetwork.violations?.length > 0 && (
                          <span style={{ fontSize: 10, color: T.red, fontWeight: 600 }}>
                            {effectiveNetwork.violations.length} 个域名不在租户白名单中
                          </span>
                        )}
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {ap.network.domains.map(d => {
                          const isViolation = effectiveNetwork.violations?.includes(d);
                          return <DomainTag key={d} domain={d} violation={isViolation} />;
                        })}
                      </div>
                    </div>

                    {/* Resources grid - showing effective values */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                      {[
                        { label: "CPU", field: "cpu", enforced: effectiveResources.cpu, requested: effectiveResources.requestedCpu, unit: " 核", icon: Icons.cpu, color: T.blue, source: effectiveResources.source },
                        { label: "内存", field: "memory", enforced: effectiveResources.memory, requested: effectiveResources.requestedMemory, unit: "", icon: Icons.mem, color: T.purple, source: effectiveResources.source },
                        { label: "超时", field: "timeout", enforced: effectiveResources.timeout, requested: effectiveResources.requestedTimeout, unit: "", icon: Icons.clock, color: T.yellow, source: effectiveResources.source },
                        { label: "LLM 频率", field: "rateLimit", enforced: ap.effective.rateLimit.limit, requested: ap.effective.rateLimit.requestedLimit, unit: "/h", icon: Icons.zap, color: T.green, source: ap.effective.rateLimit.source },
                      ].map((item, j) => {
                        const isEnforced = item.source === "tenant-enforced";
                        const isInherited = item.source === "tenant" || !ap.resources;
                        const badgeColor = isEnforced ? T.red : (isInherited ? T.purple : T.blue);
                        const badgeLabel = isEnforced ? "租户强制" : (isInherited ? "租户继承" : "智能体覆盖");
                        const violation = effectiveResources.violations?.find(v => v.field === item.field) || (item.field === 'rateLimit' ? ap.effective.rateLimit.violation : null);

                        return (
                          <div key={j} style={{
                            padding: "12px", background: T.bg1, borderRadius: T.radius.md,
                            border: `1px solid ${isEnforced ? T.red + "40" : T.border1}`,
                            display: "flex", flexDirection: "column", gap: 10,
                          }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                                {item.icon(14, item.color)}
                                <span style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{item.label}</span>
                              </div>
                              {isEnforced ? (
                                <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: badgeColor + "20", color: badgeColor, fontWeight: 600 }}>
                                  租户强制 ●
                                </span>
                              ) : isInherited ? (
                                <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: badgeColor + "20", color: badgeColor, fontWeight: 600 }}>
                                  租户继承 ●
                                </span>
                              ) : null}
                            </div>

                            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                                <span style={{ color: T.text3 }}>声明:</span>
                                <span style={{ fontFamily: T.font.mono, color: T.text1 }}>
                                  {isInherited ? "未设置" : `${item.requested}${item.unit}`}
                                </span>
                              </div>
                              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                                <span style={{ color: T.text3 }}>生效:</span>
                                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                  <span style={{ fontFamily: T.font.mono, fontWeight: 600, color: isEnforced ? T.red : T.text0 }}>
                                    {item.enforced}{item.unit}
                                  </span>
                                  {isEnforced && <span style={{ color: T.red, fontSize: 10, whiteSpace: "nowrap" }}>⚠ 已压制</span>}
                                  {isInherited && <span style={{ color: T.text3, fontSize: 10 }}>(继承默认)</span>}
                                </div>
                              </div>
                            </div>
                            {violation && (
                              <div style={{ fontSize: 9, color: T.red, marginTop: 2, lineHeight: 1.4 }}>
                                {violation.message}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Audit level + difference indicator */}
                    <div style={{
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                      padding: "10px 14px", background: T.bg1, borderRadius: T.radius.md,
                      border: `1px solid ${ap.effective.auditLevel.violation ? T.red + "30" : T.border1}`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 12, color: T.text2 }}>审计级别（生效）</span>
                        <AuditBadge level={ap.effective.auditLevel.level} />
                      </div>
                      {ap.effective.auditLevel.violation ? (
                        <span style={{ fontSize: 11, color: T.red }}>
                          {Icons.alertTriangle(12, T.red)} 声明的审计级别低于租户最低要求 "{TENANT_POLICY.auditLevel.min}"，已产生违规
                        </span>
                      ) : ap.auditLevel && ap.auditLevel !== TENANT_POLICY.auditLevel.default ? (
                        <span style={{ fontSize: 11, color: T.green }}>
                          {Icons.check(12, T.green)} 配置不同于租户默认值 "{TENANT_POLICY.auditLevel.default}"
                        </span>
                      ) : null}
                    </div>

                    {/* Tool allowlist for this agent */}
                    {(() => {
                      const agentTools = AGENT_TOOL_BINDINGS[ap.agentId]?.tools || [];
                      if (agentTools.length === 0) return null;
                      return (
                        <div style={{
                          padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md,
                          border: `1px solid ${T.border1}`,
                        }}>
                          <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 8 }}>
                            Agent 工具白名单 ({agentTools.length} 个工具)
                          </div>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                            {agentTools.map(toolId => {
                              const tool = getToolById(toolId);
                              const needsApproval = tool?.approvalRequired;
                              return (
                                <span key={toolId} style={{
                                  display: "inline-flex", alignItems: "center", gap: 4,
                                  padding: "3px 8px", borderRadius: T.radius.sm,
                                  background: needsApproval ? T.yellowGlow : T.bg4,
                                  border: `1px solid ${needsApproval ? T.yellowDim : T.border2}`,
                                  color: needsApproval ? T.yellow : T.text1,
                                  fontSize: 11, fontFamily: T.font.mono,
                                }}>
                                  {needsApproval ? Icons.alertTriangle(9, T.yellow) : Icons.check(9, T.text3)}
                                  {" "}{tool?.name || toolId}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}

                    {/* Data access configuration for this agent */}
                    {ap.dataAccess && (() => {
                      const da = ap.dataAccess;
                      return (
                        <div style={{
                          padding: "12px 14px", background: T.bg1, borderRadius: T.radius.md,
                          border: `1px solid ${T.purple}20`,
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 600, color: T.purple, marginBottom: 8 }}>
                            {Icons.shield(11, T.purple)} 数据访问配置
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 8 }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                              <span style={{ fontSize: 10, color: T.text3 }}>访问模式</span>
                              <span style={{ fontSize: 12, fontWeight: 500, color: T.text0 }}>
                                {DATA_ACCESS_MODES[da.mode] || da.mode}
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                              <span style={{ fontSize: 10, color: T.text3 }}>Token 类型</span>
                              <span style={{ fontSize: 12, fontWeight: 500, color: T.text0, fontFamily: T.font.mono }}>
                                {da.tokenConfig?.tokenType?.toUpperCase() || "—"}
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                              <span style={{ fontSize: 10, color: T.text3 }}>有效期</span>
                              <span style={{ fontSize: 12, fontWeight: 500, color: T.text0, fontFamily: T.font.mono }}>
                                {da.tokenConfig?.maxTokenLifetime || "—"}
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                              <span style={{ fontSize: 10, color: T.text3 }}>失效策略</span>
                              <Badge color={da.fallbackPolicy === "deny" ? T.green : T.yellow}>
                                {da.fallbackPolicy === "deny" ? "拒绝" : da.fallbackPolicy}
                              </Badge>
                            </div>
                          </div>
                          {da.tokenConfig?.scopeRestriction?.length > 0 && (
                            <div>
                              <div style={{ fontSize: 10, color: T.text3, marginBottom: 4 }}>允许的 Scope</div>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                                {da.tokenConfig.scopeRestriction.map(s => (
                                  <span key={s} style={{
                                    padding: "2px 8px", borderRadius: T.radius.sm,
                                    background: T.purple + "12", border: `1px solid ${T.purple}25`,
                                    fontSize: 11, fontFamily: T.font.mono, color: T.purple,
                                  }}>{s}</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, paddingTop: 4 }}>
                      <Btn small onClick={() => { }}>
                        {Icons.settings(12, T.text1)} 编辑策略
                      </Btn>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Agents without override */}
        {(() => {
          const overriddenIds = AGENT_POLICIES.map(ap => ap.agentId);
          const noOverride = AGENTS.filter(a => !overriddenIds.includes(a.id));
          if (noOverride.length === 0) return null;
          return (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 12, color: T.text3, marginBottom: 10 }}>
                以下 Agent 使用租户默认策略（无覆盖）
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {noOverride.map(a => (
                  <div key={a.id} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "8px 12px", background: T.bg3, borderRadius: T.radius.md,
                    border: `1px solid ${T.border1}`,
                  }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: T.radius.sm,
                      background: a.color + "18", display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {Icons.bot(12, a.color)}
                    </div>
                    <span style={{ fontSize: 12, color: T.text1 }}>{a.name}</span>
                    <Badge color={T.text3}>默认</Badge>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </Card>
    </div>
  );
}
