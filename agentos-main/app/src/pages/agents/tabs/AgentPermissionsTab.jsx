import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import SSOConsentModal from "./SSOConsentModal";
import { Card, SectionLabel, KV, SubTabBar } from "./shared";
import { AGENT_POLICIES, TENANT_POLICY, POLICY_CHANGE_REQUESTS } from "../../../data/agents";
import { AGENT_TOOL_BINDINGS, getToolById } from "../../../data/tools";
import { computeEffectivePolicy, computeEffectiveDataAccess, validateAgentPolicy, DATA_ACCESS_MODES } from "../../../utils/policyEngine";

const SOURCE_BADGE_COLORS = { tenant: T.purple, agent: T.blue, computed: T.cyan, "tenant-enforced": T.red };
const SOURCE_BADGE_LABELS = { tenant: "租户继承", agent: "智能体覆盖", computed: "计算结果", "tenant-enforced": "租户强制" };

const NETWORK_MODE_LABELS = { whitelist: "白名单", blacklist: "黑名单", open: "开放" };
const AUDIT_LEVEL_LABELS = { minimal: "基础", standard: "标准", full: "完整" };

function SourceBadge({ source }) {
  return <Badge color={SOURCE_BADGE_COLORS[source] || T.text3}>{SOURCE_BADGE_LABELS[source] || source}</Badge>;
}

const RISK_TAG_CONFIG = {
  "file-read": { label: "文件读取", color: T.green, icon: "eye" },
  "file-write": { label: "文件写入", color: T.blue, icon: "file" },
  "code-execution": { label: "代码执行", color: T.red, icon: "terminal" },
  "network-external": { label: "外部网络", color: T.cyan, icon: "globe" },
  "database-read": { label: "数据库查询", color: T.purple, icon: "db" },
  "messaging": { label: "消息发送", color: T.orange, icon: "mail" },
  "code-write": { label: "代码写入", color: T.yellow, icon: "code" },
};

// ─── Mock token status (in production this comes from runtime session) ─────
const TOKEN_STATES = {
  "agt-001": { status: "active", user: "zhangwei@company.com", name: "张伟", dept: "财务分析部", expiresIn: "43 min", grantedAt: "今天 14:32" },
  "agt-002": { status: "expiring", user: "liming@company.com", name: "李明", dept: "工程部", expiresIn: "4 min", grantedAt: "今天 14:11" },
  "agt-003": { status: "none", user: null, name: null, dept: null, expiresIn: null, grantedAt: null },
  "agt-005": { status: "active", user: "chenjing@company.com", name: "陈静", dept: "合规部", expiresIn: "1h 15min", grantedAt: "今天 13:58" },
};

// ═══════════════════════════════════════════════════════════
// Sub-tab 1: 安全策略 — policy summary + sandbox + rules + tool access
// ═══════════════════════════════════════════════════════════
function SecurityPoliciesPanel({ effectivePolicy, agentPolicy, policyValidation, pendingRequests, allowedTools, disabledTools, toolsByRiskTag, blockedRiskTags }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Policy status banner */}
      {effectivePolicy.totalViolations > 0 && (
        <Card style={{
          display: "flex", alignItems: "center", gap: 14,
          background: T.yellowDim,
          border: `1px solid ${T.yellow + "30"}`,
        }}>
          {Icons.alertTriangle(20, T.yellow)}
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.yellow }}>
              触发租户策略干预 (Tenant Policy Enforced)
            </div>
            <div style={{ fontSize: 12, color: T.text2, marginTop: 2 }}>
              该智能体的部分配置超出了租户最大权限，运行时将自动受到租户安全策略的严格限制（取最严交集）。
            </div>
          </div>
        </Card>
      )}

      <Card>
        <SectionLabel>运行时生效策略</SectionLabel>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Network */}
          <div style={{
            padding: "16px", background: T.bg3, borderRadius: T.radius.md,
            border: `1px solid ${effectivePolicy.network.violations?.length > 0 ? T.red + "40" : T.border1}`,
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {Icons.globe(14, T.blue)}
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>网络策略</span>
              </div>
              <SourceBadge source={effectivePolicy.network.source} />
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 12, color: T.text3 }}>模式:</span>
                <Badge color={T.yellow}>{NETWORK_MODE_LABELS[effectivePolicy.network.mode] || effectivePolicy.network.mode}</Badge>
              </div>
              <div style={{ fontSize: 12, color: T.text3 }}>
                声明 <span style={{ color: T.text1, fontWeight: 500, fontFamily: T.font.mono }}>{agentPolicy?.network?.domains?.length || 0}</span> / 生效 <span style={{ color: T.text1, fontWeight: 500, fontFamily: T.font.mono }}>{(effectivePolicy.network.domains || []).length}</span> 个域名
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {(agentPolicy?.network?.domains || []).map(d => {
                const isViolated = effectivePolicy.network.violations?.includes(d);
                return (
                  <span key={d} style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    padding: "3px 10px", borderRadius: T.radius.sm,
                    background: isViolated ? T.redDim : T.bg4,
                    border: `1px solid ${isViolated ? T.red + "40" : T.border2}`,
                    color: isViolated ? T.red : T.text1,
                    fontSize: 12, fontFamily: T.font.mono, whiteSpace: "nowrap",
                  }}>
                    {isViolated && Icons.alertTriangle(10, T.red)}
                    <span style={{ textDecoration: isViolated ? "line-through" : "none" }}>{d}</span>
                    {isViolated && <span style={{ fontSize: 9, fontWeight: 600 }}>被拦截</span>}
                  </span>
                );
              })}
            </div>

            {effectivePolicy.network.violations?.length > 0 && (
              <div style={{ fontSize: 11, color: T.red, marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
                {Icons.alertTriangle(11, T.red)} 包含不在租户白名单中的域名，连接将被网关拦截。
              </div>
            )}
          </div>

          {/* Resources */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
            {[
              { label: "CPU", field: "cpu", enforced: effectivePolicy.resources.cpu, requested: effectivePolicy.resources.requestedCpu, unit: " 核", icon: Icons.cpu, color: T.purple, source: effectivePolicy.resources.source },
              { label: "内存", field: "memory", enforced: effectivePolicy.resources.memory, requested: effectivePolicy.resources.requestedMemory, unit: "", icon: Icons.mem, color: T.blue, source: effectivePolicy.resources.source },
              { label: "超时", field: "timeout", enforced: effectivePolicy.resources.timeout, requested: effectivePolicy.resources.requestedTimeout, unit: "", icon: Icons.clock, color: T.yellow, source: effectivePolicy.resources.source },
              { label: "LLM 频率", field: "rateLimit", enforced: effectivePolicy.rateLimit.limit, requested: effectivePolicy.rateLimit.requestedLimit, unit: "/h", icon: Icons.zap, color: T.orange, source: effectivePolicy.rateLimit.source },
            ].map((item, j) => {
              const isEnforced = item.source === "tenant-enforced";
              const isInherited = item.source === "tenant";
              const violation = effectivePolicy.resources.violations?.find(v => v.field === item.field) || (item.field === 'rateLimit' ? effectivePolicy.rateLimit.violation : null);

              return (
                <div key={j} style={{
                  padding: "16px", background: T.bg3, borderRadius: T.radius.md,
                  border: `1px solid ${isEnforced ? T.red + "40" : T.border1}`,
                  display: "flex", flexDirection: "column", gap: 12,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      {item.icon(14, item.color)}
                      <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{item.label}</span>
                    </div>
                    {isEnforced && <SourceBadge source={item.source} />}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 4 }}>
                    {isEnforced && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                        <span style={{ color: T.text3 }}>声明超限:</span>
                        <span style={{ fontFamily: T.font.mono, color: T.text2, textDecoration: "line-through" }}>
                          {item.requested}{item.unit}
                        </span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, alignItems: "center" }}>
                      <span style={{ color: T.text3 }}>{isEnforced ? "压制生效:" : isInherited ? "默认生效:" : "覆盖生效:"}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <span style={{ fontFamily: T.font.mono, fontWeight: 600, color: isEnforced ? T.red : T.text0, fontSize: 14 }}>
                          {item.enforced}{item.unit}
                        </span>
                      </div>
                    </div>
                  </div>

                  {isEnforced && (
                    <div style={{ display: "flex", alignItems: "center", gap: 4, color: T.red, fontSize: 10, marginTop: "auto" }}>
                      {Icons.alertTriangle(10, T.red)} 已被租户策略限制
                    </div>
                  )}
                  {isInherited && (
                    <div style={{ display: "flex", alignItems: "center", gap: 4, color: T.text3, fontSize: 10, marginTop: "auto" }}>
                      {Icons.shield(10, T.text3)} 继承租户默认配置
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {/* Audit Level */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "16px", background: T.bg3, borderRadius: T.radius.md,
              border: `1px solid ${effectivePolicy.auditLevel.violation ? T.red + "30" : T.border1}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {Icons.shield(14, T.green)}
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>审计级别</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                {effectivePolicy.auditLevel.violation ? (
                  <span style={{ fontSize: 11, color: T.red }}>
                    {Icons.alertTriangle(12, T.red)} 声明的级别太低，已覆盖
                  </span>
                ) : null}
                <Badge color={
                  effectivePolicy.auditLevel.level === "full" ? T.green :
                    effectivePolicy.auditLevel.level === "standard" ? T.yellow : T.text3
                }>{AUDIT_LEVEL_LABELS[effectivePolicy.auditLevel.level] || effectivePolicy.auditLevel.level}</Badge>
                {effectivePolicy.auditLevel.violation && <SourceBadge source={effectivePolicy.auditLevel.source} />}
              </div>
            </div>

            {/* Vault Access */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "16px", background: T.bg3, borderRadius: T.radius.md,
              border: `1px solid ${T.border1}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {Icons.key(14, T.yellow)}
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>凭据访问</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Badge color={pendingRequests.some(r => r.type === "vault_access") ? T.orange : (effectivePolicy.vaultAccess ? T.green : T.text3)}>
                  {effectivePolicy.vaultAccess ? "凭据库已启用" : "未启用"}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>


      {/* Tool Allowlist - migrated from ResourceAccessPanel */}
      <Card>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <SectionLabel style={{ marginBottom: 0 }}>工具合规视图</SectionLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 11, color: T.text3 }}>
              {allowedTools.length} 个工具已授权
            </span>
            {disabledTools.length > 0 && (
              <Badge color={T.red}>{disabledTools.length} 个已禁用</Badge>
            )}
          </div>
        </div>

        {blockedRiskTags.length > 0 && (
          <div style={{ marginBottom: 14, padding: "8px 12px", background: T.redDim, borderRadius: T.radius.md, display: "flex", alignItems: "center", gap: 8 }}>
            {Icons.alertTriangle(13, T.red)}
            <span style={{ fontSize: 12, color: T.red }}>
              租户策略屏蔽以下风险标签：{blockedRiskTags.map(t => <Badge key={t} color={T.red} style={{ marginLeft: 4 }}>{t}</Badge>)}
            </span>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {Object.entries(toolsByRiskTag).map(([tag, tools]) => {
            const tagConf = RISK_TAG_CONFIG[tag] || { label: tag, color: T.text3 };
            const isBlocked = blockedRiskTags.includes(tag);
            return (
              <div key={tag}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <Badge color={isBlocked ? T.red : tagConf.color}>{tagConf.label}</Badge>
                  {isBlocked && <Badge color={T.red}>租户屏蔽</Badge>}
                  <span style={{ fontSize: 11, color: T.text3 }}>{tools.length} 个工具</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {tools.map(tool => (
                    <div key={tool.id} style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "6px 10px", background: T.bg3, borderRadius: T.radius.md,
                      border: `1px solid ${tool.approvalRequired ? T.orange + "40" : T.border1}`,
                      opacity: isBlocked ? 0.5 : 1,
                    }}>
                      {tool.iconFn(13, tool.color)}
                      <span style={{ fontSize: 12, color: T.text0 }}>{tool.name}</span>
                      {tool.approvalRequired && (
                        <Badge color={T.orange} style={{ fontSize: 10, padding: "1px 5px" }}>需审批</Badge>
                      )}
                      <span style={{ fontSize: 10, fontFamily: T.font.mono, color: T.text3 }}>{tool.id}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {disabledTools.length > 0 && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                <Badge color={T.red}>已禁用</Badge>
                <span style={{ fontSize: 11, color: T.text3 }}>在白名单中但被显式禁用</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {disabledTools.map(tool => (
                  <div key={tool.id} style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "6px 10px", background: T.bg3, borderRadius: T.radius.md,
                    border: `1px solid ${T.red}30`, opacity: 0.6,
                  }}>
                    {tool.iconFn(13, T.text3)}
                    <span style={{ fontSize: 12, color: T.text3, textDecoration: "line-through" }}>{tool.name}</span>
                    <span style={{ fontSize: 10, fontFamily: T.font.mono, color: T.text3 }}>{tool.id}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {allowedTools.length === 0 && (
            <div style={{ padding: 20, textAlign: "center", color: T.text3, fontSize: 13 }}>
              未为此智能体配置工具白名单
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// Sub-tab 2: 身份鉴权 — token passthrough + SSO consent
// ═══════════════════════════════════════════════════════════
function IdentityAuthPanel({ agent, effectiveDataAccess, onOpenConsent }) {
  const tok = TOKEN_STATES[agent.id] || { status: "none" };
  const isActive = tok.status === "active";
  const isExpiring = tok.status === "expiring";
  const isNone = tok.status === "none";
  const statusColor = isActive ? T.green : isExpiring ? T.orange : T.red;
  const statusLabel = isActive ? "已授权" : isExpiring ? "即将过期" : "未授权";
  const statusIcon = isActive ? Icons.checkCircle : isExpiring ? Icons.clock : Icons.xCircle;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* User Identity Injection */}
      <Card>
        <SectionLabel>用户身份注入策略</SectionLabel>
        <div style={{ fontSize: 12, color: T.text3, marginBottom: 16, lineHeight: 1.6 }}>
          Agent 以<strong style={{ color: T.text1 }}>触发任务的用户身份</strong>访问后端数据，平台负责将用户 JWT 注入 HTTP Header，具体数据权限由各业务系统自行校验，平台仅审计配置合规性。
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {/* Token config */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: 16, background: T.bg3, borderRadius: T.radius.md }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {Icons.key(14, T.blue)}
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>Token 透传配置</span>
              </div>
              <Badge color={effectiveDataAccess.mode === "user_token_passthrough" ? T.green : effectiveDataAccess.mode === "hybrid" ? T.yellow : T.text3}>
                {DATA_ACCESS_MODES[effectiveDataAccess.mode] || effectiveDataAccess.mode || "未配置"}
              </Badge>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <KV label="Token 来源" value="登录会话" mono />
              <KV label="Token 类型" value={effectiveDataAccess.tokenType || "—"} mono />
              <KV label="最长有效期" value={effectiveDataAccess.maxTokenLifetime || "—"} mono />
              <KV label="自动续期" value={effectiveDataAccess.refreshStrategy === "auto" ? "是" : "否"} mono />
            </div>
            <div style={{
              marginTop: 4, padding: "8px 10px",
              background: effectiveDataAccess.fallbackPolicy === "deny" ? T.redDim : T.yellowDim,
              borderRadius: T.radius.sm, fontSize: 11,
              color: effectiveDataAccess.fallbackPolicy === "deny" ? T.red : T.yellow,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              {effectiveDataAccess.fallbackPolicy === "deny"
                ? <>{Icons.x(10, T.red)} 身份透传违规时：租户策略已禁止使用服务账号(Service Account)兜底，所有任务必须携带真实用户上下文。</>
                : <>{Icons.alertTriangle(10, T.yellow)} 身份透传失效时：降级为服务账号（Hybrid 模式）</>
              }
            </div>
            {effectiveDataAccess.violations?.length > 0 && effectiveDataAccess.violations.map((v, i) => (
              <div key={i} style={{ fontSize: 11, color: T.red, display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
                {Icons.alertTriangle(10, T.red)} {v.message}
              </div>
            ))}
          </div>

          {/* Audit config */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: 16, background: T.bg3, borderRadius: T.radius.md }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {Icons.shield(14, T.green)}
              <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>身份审计配置</span>
            </div>
            {effectiveDataAccess.auditConfig ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { key: "logUserIdentity", label: "记录触发用户身份", desc: "审计日志中记录 userId / email" },
                ].map(({ key, label, desc }) => {
                  const on = effectiveDataAccess.auditConfig[key];
                  return (
                    <div key={key} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div style={{
                        marginTop: 2, width: 16, height: 16, borderRadius: 4, flexShrink: 0,
                        background: on ? T.green + "22" : T.bg2,
                        border: `1px solid ${on ? T.green : T.border1}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {on ? Icons.check(9, T.green) : null}
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: on ? T.text0 : T.text3, fontWeight: 500 }}>{label}</div>
                        <div style={{ fontSize: 11, color: T.text3 }}>{desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ fontSize: 12, color: T.text3 }}>未配置审计</div>
            )}
          </div>
        </div>
      </Card>

      {/* Token Authorization Status Panel */}
      <Card>
        <SectionLabel>用户 Token 授权状态</SectionLabel>
        <div style={{ padding: 16, background: T.bg3, borderRadius: T.radius.md }}>
          {/* Token status row */}
          <div style={{
            padding: "12px 14px", borderRadius: T.radius.md,
            background: T.bg2,
            border: `1px solid ${statusColor}40`,
            marginBottom: 12,
          }}>
            {isNone ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {statusIcon(16, statusColor)}
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: statusColor }}>尚未获得用户授权</div>
                    <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>
                      用户主动触发任务时，平台将自动注入当前会话 Token
                    </div>
                  </div>
                </div>
                <button
                  onClick={onOpenConsent}
                  style={{
                    padding: "8px 14px", borderRadius: T.radius.sm, cursor: "pointer",
                    background: "linear-gradient(135deg, #4A8CFF, #6C5CE7)",
                    border: "none", color: "#fff", fontSize: 12, fontWeight: 600,
                    fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6,
                    boxShadow: "0 2px 8px rgba(74,140,255,0.3)", flexShrink: 0,
                  }}
                >
                  {Icons.zap(12, "#fff")} 模拟授权
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {statusIcon(15, statusColor)}
                    <span style={{ fontSize: 13, fontWeight: 700, color: statusColor }}>{statusLabel}</span>
                    <span style={{
                      fontSize: 10, padding: "2px 7px", borderRadius: 4,
                      background: statusColor + "20", border: `1px solid ${statusColor}40`,
                      color: statusColor, fontFamily: T.font.mono, fontWeight: 600,
                    }}>
                      剩余 {tok.expiresIn}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      onClick={onOpenConsent}
                      style={{
                        padding: "6px 11px", borderRadius: T.radius.sm, cursor: "pointer",
                        background: T.bg3, border: `1px solid ${T.border1}`,
                        color: T.text1, fontSize: 11, fontWeight: 600, fontFamily: "inherit",
                        display: "flex", alignItems: "center", gap: 5,
                      }}
                    >
                      {Icons.zap(11, T.text2)} 重新授权
                    </button>
                    <button
                      style={{
                        padding: "6px 11px", borderRadius: T.radius.sm, cursor: "pointer",
                        background: T.redDim, border: `1px solid ${T.red}30`,
                        color: T.red, fontSize: 11, fontWeight: 600, fontFamily: "inherit",
                        display: "flex", alignItems: "center", gap: 5,
                      }}
                    >
                      {Icons.x(11, T.red)} 撤销授权
                    </button>
                  </div>
                </div>

                {/* User identity */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%", flexShrink: 0,
                    background: "linear-gradient(135deg, #4A8CFF, #A78BFA)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, color: "#fff",
                  }}>
                    {tok.name?.[0] || "?"}
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{tok.name}</div>
                    <div style={{ fontSize: 11, color: T.text2, fontFamily: T.font.mono }}>{tok.user}</div>
                    <div style={{ fontSize: 10, color: T.text3 }}>{tok.dept} · 授权于 {tok.grantedAt}</div>
                  </div>
                </div>

                {isExpiring && (
                  <div style={{
                    marginTop: 10, padding: "6px 10px", borderRadius: T.radius.sm,
                    background: T.yellowDim, border: `1px solid ${T.yellow}30`,
                    fontSize: 11, color: T.yellow, display: "flex", alignItems: "center", gap: 6,
                  }}>
                    {Icons.alertTriangle(11, T.yellow)} Token 即将过期，任务执行中将自动续期；若续期失败则依据失效策略处理
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: T.border1, margin: "4px 0 12px" }} />

          {/* Scheduled task fallback config */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: T.text1, display: "flex", alignItems: "center", gap: 6 }}>
                {Icons.clock(12, T.text3)} 无用户 Token 时的处理策略
              </div>
              <div style={{ fontSize: 11, color: T.text3, marginTop: 3 }}>
                适用于定时任务、Webhook 触发等无登录用户的场景
              </div>
            </div>
            <div style={{
              padding: "6px 12px", borderRadius: T.radius.sm,
              background: effectiveDataAccess.fallbackPolicy === "deny" ? T.redDim : T.yellowDim,
              border: `1px solid ${effectiveDataAccess.fallbackPolicy === "deny" ? T.red : T.yellow}30`,
              fontSize: 12, fontWeight: 600,
              color: effectiveDataAccess.fallbackPolicy === "deny" ? T.red : T.yellow,
              flexShrink: 0,
            }}>
              {effectiveDataAccess.fallbackPolicy === "deny" ? "🚫 拒绝执行" : "⬇️ 降级服务账号"}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// Root export
// ═══════════════════════════════════════════════════════════
const SUB_TABS = [
  { id: "security", label: "安全策略", icon: Icons.shield },
  { id: "identity", label: "身份鉴权", icon: Icons.key },
];

export default function AgentPermissionsTab({ agent }) {
  const [subTab, setSubTab] = useState("security");
  const [showConsentModal, setShowConsentModal] = useState(false);

  const agentPolicy = AGENT_POLICIES.find(p => p.agentId === agent.id);
  const effectivePolicy = computeEffectivePolicy(TENANT_POLICY, agentPolicy);
  const effectiveDataAccess = computeEffectiveDataAccess(TENANT_POLICY.dataAccessPolicy, agentPolicy?.dataAccess);
  const policyValidation = validateAgentPolicy(TENANT_POLICY, agentPolicy);
  const pendingRequests = POLICY_CHANGE_REQUESTS.filter(r => r.agentId === agent.id);

  const toolBinding = AGENT_TOOL_BINDINGS[agent.id] || { tools: [], disabledTools: [] };
  const allowedTools = toolBinding.tools.map(id => getToolById(id)).filter(Boolean);
  const disabledTools = toolBinding.disabledTools.map(id => getToolById(id)).filter(Boolean);

  const toolsByRiskTag = {};
  for (const tool of allowedTools) {
    const tags = tool.riskTags || ["other"];
    for (const tag of tags) {
      if (!toolsByRiskTag[tag]) toolsByRiskTag[tag] = [];
      if (!toolsByRiskTag[tag].find(t => t.id === tool.id)) {
        toolsByRiskTag[tag].push(tool);
      }
    }
  }

  const blockedRiskTags = TENANT_POLICY.tools?.blockedRiskTags || [];
  const envSecurity = agentPolicy?.environment?.security;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <SubTabBar tabs={SUB_TABS} active={subTab} onChange={setSubTab} />

      {subTab === "security" && (
        <SecurityPoliciesPanel
          effectivePolicy={effectivePolicy}
          agentPolicy={agentPolicy}
          policyValidation={policyValidation}
          pendingRequests={pendingRequests}
          allowedTools={allowedTools}
          disabledTools={disabledTools}
          toolsByRiskTag={toolsByRiskTag}
          blockedRiskTags={blockedRiskTags}
        />
      )}
      {subTab === "identity" && (
        <IdentityAuthPanel
          agent={agent}
          effectiveDataAccess={effectiveDataAccess}
          onOpenConsent={() => setShowConsentModal(true)}
        />
      )}

      {showConsentModal && (
        <SSOConsentModal
          agent={agent}
          onClose={() => setShowConsentModal(false)}
        />
      )}
    </div>
  );
}
