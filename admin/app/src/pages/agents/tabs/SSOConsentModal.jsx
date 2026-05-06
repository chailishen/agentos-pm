import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import Btn from "../../../components/Button";

// ── Per-agent: which backend systems this agent will access as the user ──────
const AGENT_RESOURCE_MAP = {
    "agt-001": [
        { icon: "activity", color: "#4A8CFF", name: "Wind 金融数据 API", desc: "以您的身份查询您可见范围内的市场行情与研报数据", host: "api.wind.com.cn" },
        { icon: "db", color: "#A78BFA", name: "内部交易数据库", desc: "读取您所在部门有权限的交易记录（只读）", host: "db.internal.company.com" },
        { icon: "file", color: "#34D399", name: "报告文件系统", desc: "代您在工作区生成并保存分析报告", host: "files.internal.company.com" },
    ],
    "agt-002": [
        { icon: "terminal", color: "#A78BFA", name: "GitHub 代码仓库", desc: "以您的 GitHub 身份读取您有权限的仓库与 PR", host: "api.github.com" },
        { icon: "shield", color: "#F87171", name: "安全漏洞数据库", desc: "查询 CVE 数据库，无需用户身份（公开数据）", host: "nvd.nist.gov" },
    ],
    "agt-003": [
        { icon: "mail", color: "#FBBF24", name: "内部 CRM 系统", desc: "以您的身份读写您负责的客户工单", host: "internal-crm.company.com" },
        { icon: "globe", color: "#06B6D4", name: "邮件服务", desc: "通过您的企业邮箱发送客户回复", host: "smtp.company.com" },
    ],
    "agt-005": [
        { icon: "db", color: "#F87171", name: "合规交易数据库", desc: "以您的审计员身份扫描您有权查看的交易记录", host: "db.internal.company.com" },
        { icon: "file", color: "#34D399", name: "合规报告文件系统", desc: "生成并归档合规报告至您的工作目录", host: "compliance.internal.company.com" },
    ],
};

const DEFAULT_RESOURCES = [
    { icon: "db", color: "#8E8EA0", name: "内部业务系统", desc: "以您的身份访问您有权限的业务数据", host: "internal.company.com" },
];

// ── Icon helper ───────────────────────────────────────────────────────────────
function ResourceIcon({ name, color, size = 18 }) {
    const fn = Icons[name] || Icons.info;
    return fn(size, color);
}

// ── Mock user session ─────────────────────────────────────────────────────────
const MOCK_USER = {
    name: "张伟",
    email: "zhangwei@company.com",
    dept: "财务分析部 · 高级分析师",
    avatar: "张",
};

// ─────────────────────────────────────────────────────────────────────────────
// SSOConsentModal
// Simulates the enterprise SSO OAuth user consent screen.
// Props:
//   agent     – current agent object
//   onClose   – called when modal is dismissed
// ─────────────────────────────────────────────────────────────────────────────
export default function SSOConsentModal({ agent, onClose }) {
    // state: "idle" | "loading" | "granted" | "denied"
    const [authState, setAuthState] = useState("idle");

    const resources = AGENT_RESOURCE_MAP[agent?.id] || DEFAULT_RESOURCES;

    const handleGrant = () => {
        setAuthState("loading");
        setTimeout(() => setAuthState("granted"), 1600);
    };

    const handleDeny = () => {
        setAuthState("denied");
    };

    return (
        <div style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1200,
            backdropFilter: "blur(3px)",
        }}>
            <div style={{
                background: T.bg1,
                borderRadius: 16,
                border: `1px solid ${T.border1}`,
                width: 460,
                boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
                overflow: "hidden",
                animation: "fadeInScale 0.2s ease",
            }}>

                {/* ── Header bar — company SSO branding ── */}
                <div style={{
                    padding: "14px 20px",
                    background: T.bg2,
                    borderBottom: `1px solid ${T.border1}`,
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{
                            width: 22, height: 22, borderRadius: 6,
                            background: "linear-gradient(135deg, #4A8CFF, #A78BFA)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            {Icons.shield(11, "#fff")}
                        </div>
                        <span style={{ fontSize: 12, fontWeight: 700, color: T.text1, fontFamily: T.font.mono }}>
                            sso.company.com
                        </span>
                        <span style={{
                            fontSize: 10, padding: "1px 6px", borderRadius: 4,
                            background: T.green + "22", border: `1px solid ${T.green}40`,
                            color: T.green, fontWeight: 600,
                        }}>🔒 安全连接</span>
                    </div>
                    <div onClick={onClose} style={{ cursor: "pointer", padding: 4, opacity: 0.6 }}>
                        {Icons.x(14, T.text2)}
                    </div>
                </div>

                {/* ── Body ── */}
                <div style={{ padding: "28px 28px 0" }}>

                    {authState === "loading" && (
                        <div style={{ textAlign: "center", padding: "40px 0 36px" }}>
                            <div style={{ fontSize: 32, marginBottom: 16 }}>⏳</div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>正在建立授权会话…</div>
                            <div style={{ fontSize: 12, color: T.text3, marginTop: 6 }}>AgentOS 正在为此次任务注入您的身份 Token</div>
                        </div>
                    )}

                    {authState === "granted" && (
                        <div style={{ textAlign: "center", padding: "32px 0 28px" }}>
                            <div style={{
                                width: 56, height: 56, borderRadius: "50%",
                                background: T.green + "20", border: `2px solid ${T.green}`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                margin: "0 auto 16px",
                            }}>
                                {Icons.checkCircle(28, T.green)}
                            </div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: T.green, marginBottom: 6 }}>授权成功</div>
                            <div style={{ fontSize: 12, color: T.text2, lineHeight: 1.7 }}>
                                <strong style={{ color: T.text0 }}>{agent?.name}</strong> 已获得您的身份授权。<br />
                                本次任务将以 <strong style={{ color: T.text0 }}>{MOCK_USER.email}</strong> 的身份执行，<br />
                                数据范围受您账号的 RBAC 权限约束。
                            </div>
                            <div style={{ marginTop: 20 }}>
                                <Btn primary small onClick={onClose}>关闭</Btn>
                            </div>
                        </div>
                    )}

                    {authState === "denied" && (
                        <div style={{ textAlign: "center", padding: "32px 0 28px" }}>
                            <div style={{
                                width: 56, height: 56, borderRadius: "50%",
                                background: T.red + "20", border: `2px solid ${T.red}`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                                margin: "0 auto 16px",
                            }}>
                                {Icons.xCircle(28, T.red)}
                            </div>
                            <div style={{ fontSize: 16, fontWeight: 700, color: T.red, marginBottom: 6 }}>已拒绝授权</div>
                            <div style={{ fontSize: 12, color: T.text2, lineHeight: 1.7 }}>
                                Agent 将无法以您的身份访问业务数据。<br />
                                依据 <span style={{ fontFamily: T.font.mono, color: T.text1 }}>fallbackPolicy: deny</span> 配置，<br />
                                本次任务将被终止。
                            </div>
                            <div style={{ marginTop: 20 }}>
                                <Btn small onClick={onClose}>关闭</Btn>
                            </div>
                        </div>
                    )}

                    {authState === "idle" && (
                        <>
                            {/* Agent requesting block */}
                            <div style={{ textAlign: "center", marginBottom: 24 }}>
                                <div style={{
                                    width: 52, height: 52, borderRadius: 14,
                                    background: agent?.color + "22" || T.bg3,
                                    border: `1.5px solid ${agent?.color || T.border1}`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    margin: "0 auto 12px",
                                }}>
                                    {Icons.bot(24, agent?.color || T.text2)}
                                </div>
                                <div style={{ fontSize: 15, fontWeight: 700, color: T.text0 }}>{agent?.name || "智能体"}</div>
                                <div style={{ fontSize: 12, color: T.text3, marginTop: 2 }}>请求以您的身份访问以下资源</div>
                            </div>

                            {/* Divider with arrow */}
                            <div style={{
                                display: "flex", alignItems: "center", gap: 10, marginBottom: 18,
                            }}>
                                <div style={{ flex: 1, height: 1, background: T.border1 }} />
                                <span style={{ fontSize: 10, color: T.text3, flexShrink: 0 }}>通过企业 SSO 身份验证</span>
                                <div style={{ flex: 1, height: 1, background: T.border1 }} />
                            </div>

                            {/* User identity */}
                            <div style={{
                                display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                                background: T.bg3, borderRadius: 10,
                                border: `1px solid ${T.border1}`,
                                marginBottom: 18,
                            }}>
                                <div style={{
                                    width: 36, height: 36, borderRadius: "50%",
                                    background: "linear-gradient(135deg, #4A8CFF, #A78BFA)",
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: 14, fontWeight: 700, color: "#fff", flexShrink: 0,
                                }}>
                                    {MOCK_USER.avatar}
                                </div>
                                <div>
                                    <div style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{MOCK_USER.name}</div>
                                    <div style={{ fontSize: 11, color: T.text2, fontFamily: T.font.mono }}>{MOCK_USER.email}</div>
                                    <div style={{ fontSize: 10, color: T.text3 }}>{MOCK_USER.dept}</div>
                                </div>
                                <div style={{ marginLeft: "auto" }}>
                                    <span style={{
                                        fontSize: 10, padding: "2px 7px", borderRadius: 4,
                                        background: T.green + "20", border: `1px solid ${T.green}40`, color: T.green, fontWeight: 600,
                                    }}>已登录</span>
                                </div>
                            </div>

                            {/* Resources list */}
                            <div style={{ marginBottom: 20 }}>
                                <div style={{ fontSize: 11, fontWeight: 600, color: T.text3, marginBottom: 10, letterSpacing: "0.04em" }}>
                                    AGENT 将以您的身份执行
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                    {resources.map((res, i) => (
                                        <div key={i} style={{
                                            display: "flex", alignItems: "flex-start", gap: 12,
                                            padding: "10px 14px", background: T.bg3,
                                            borderRadius: 10, border: `1px solid ${T.border2}`,
                                        }}>
                                            <div style={{
                                                width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                                                background: res.color + "18",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                            }}>
                                                <ResourceIcon name={res.icon} color={res.color} size={15} />
                                            </div>
                                            <div style={{ flex: 1, minWidth: 0 }}>
                                                <div style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{res.name}</div>
                                                <div style={{ fontSize: 11, color: T.text3, marginTop: 1, lineHeight: 1.5 }}>{res.desc}</div>
                                                <div style={{ fontSize: 10, fontFamily: T.font.mono, color: T.text3, marginTop: 2 }}>{res.host}</div>
                                            </div>
                                            <div style={{ flexShrink: 0, marginTop: 2 }}>
                                                {Icons.check(12, T.green)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Note */}
                            <div style={{
                                padding: "9px 12px", background: T.yellowDim,
                                borderRadius: 8, border: `1px solid ${T.yellow}30`,
                                fontSize: 11, color: T.yellow, lineHeight: 1.6, marginBottom: 20,
                            }}>
                                ⚠️ 授权后，Agent 可在本次任务生命周期内以您的身份访问上述系统；数据范围受您账号 RBAC 权限约束，AgentOS 不存储您的 Token 明文。
                            </div>
                        </>
                    )}
                </div>

                {/* ── Footer buttons ── */}
                {authState === "idle" && (
                    <div style={{
                        padding: "16px 28px 24px",
                        display: "flex", gap: 10,
                    }}>
                        <button
                            onClick={handleDeny}
                            style={{
                                flex: 1, padding: "10px 0", borderRadius: 10, cursor: "pointer",
                                background: "transparent", border: `1px solid ${T.border1}`,
                                color: T.text2, fontSize: 13, fontWeight: 600, fontFamily: "inherit",
                                transition: "all 0.15s",
                            }}
                            onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                        >
                            拒绝
                        </button>
                        <button
                            onClick={handleGrant}
                            style={{
                                flex: 2, padding: "10px 0", borderRadius: 10, cursor: "pointer",
                                background: "linear-gradient(135deg, #4A8CFF, #6C5CE7)",
                                border: "none",
                                color: "#fff", fontSize: 13, fontWeight: 700, fontFamily: "inherit",
                                boxShadow: "0 4px 12px rgba(74,140,255,0.35)",
                                transition: "all 0.15s",
                            }}
                            onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
                            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
                        >
                            授权 {agent?.name} 访问
                        </button>
                    </div>
                )}
            </div>

            <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.95); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>
        </div>
    );
}
