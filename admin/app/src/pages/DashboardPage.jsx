import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import T from "../styles/tokens";
import Icons from "../components/Icons";
import { StatusBadge } from "../components/Badge";

// ─── Mock Data ───────────────────────────────────────────────
const METRICS = [
  { label: "活跃 Agent", value: "8", sub: "/ 12 总计", icon: "bot", trend: "+2", trendUp: true, color: "#3B82F6" },
  { label: "今日任务", value: "1,247", sub: "执行次数", icon: "zap", trend: "+18%", trendUp: true, color: "#22C55E" },
  { label: "资源使用", value: "67%", sub: "CPU · 54% 内存", icon: "cpu", trend: "正常", trendUp: null, color: "#A78BFA" },
  { label: "今日费用", value: "¥842", sub: "Token ¥612 · 计算 ¥230", icon: "coins", trend: "-5%", trendUp: false, color: "#F59E0B" },
];

const AGENTS_STATUS = [
  { status: "Running", count: 8, color: "#22C55E" },
  { status: "Suspended", count: 2, color: "#EAB308" },
  { status: "Stopped", count: 2, color: "#3F3F46" },
];

const RECENT_TASKS = [
  { id: "T-4821", agent: "金融研究助手", agentColor: "#3B82F6", summary: "分析Q4销售数据并生成异常报告", status: "success", duration: "3m 24s", time: "2 分钟前", steps: 4, tokens: "12.4K" },
  { id: "T-4820", agent: "代码审查Agent", agentColor: "#A78BFA", summary: "审查 PR #392 中的安全漏洞", status: "success", duration: "1m 52s", time: "8 分钟前", steps: 3, tokens: "8.1K" },
  { id: "T-4819", agent: "金融研究助手", agentColor: "#3B82F6", summary: "获取Bloomberg终端实时行情数据", status: "running", duration: "0m 47s", time: "进行中", steps: 2, tokens: "3.2K" },
  { id: "T-4818", agent: "客服助理", agentColor: "#F59E0B", summary: "处理工单 #1102 退款申请流程", status: "success", duration: "2m 11s", time: "15 分钟前", steps: 5, tokens: "9.7K" },
  { id: "T-4817", agent: "数据分析Agent", agentColor: "#22C55E", summary: "ETL Pipeline 日常数据质量检查", status: "failed", duration: "4m 02s", time: "23 分钟前", steps: 6, tokens: "15.3K" },
  { id: "T-4816", agent: "合规检查Agent", agentColor: "#EF4444", summary: "扫描交易记录中的异常模式", status: "success", duration: "5m 38s", time: "31 分钟前", steps: 7, tokens: "21.0K" },
];

const ALERTS = [
  { level: "critical", agent: "数据分析Agent", message: "ETL Pipeline 执行失败：连接超时", time: "23 分钟前", action: "查看日志" },
  { level: "warning", agent: "金融研究助手", message: "访问未授权域名 api.unknown.com（已拦截）", time: "1 小时前", action: "查看详情" },
  { level: "warning", agent: "代码审查Agent", message: "内存使用率达 89%，接近上限", time: "2 小时前", action: "调整配置" },
];

const HOURLY_DATA = [
  { hour: "00", tasks: 12, cost: 18 }, { hour: "01", tasks: 8, cost: 12 },
  { hour: "02", tasks: 5, cost: 7 }, { hour: "03", tasks: 3, cost: 4 },
  { hour: "04", tasks: 4, cost: 6 }, { hour: "05", tasks: 7, cost: 10 },
  { hour: "06", tasks: 22, cost: 31 }, { hour: "07", tasks: 58, cost: 72 },
  { hour: "08", tasks: 89, cost: 98 }, { hour: "09", tasks: 124, cost: 112 },
  { hour: "10", tasks: 156, cost: 128 }, { hour: "11", tasks: 142, cost: 119 },
  { hour: "12", tasks: 98, cost: 89 }, { hour: "13", tasks: 134, cost: 108 },
  { hour: "14", tasks: 148, cost: 124 }, { hour: "15", tasks: 112, cost: 96 },
  { hour: "16", tasks: 87, cost: 78 }, { hour: "17", tasks: 42, cost: 52 },
];

// ─── Donut Chart Component ───────────────────────────────────
function DonutChart({ data, size = 160 }) {
  const total = data.reduce((s, d) => s + d.count, 0);
  const cx = size / 2, cy = size / 2, r = size * 0.38, sw = size * 0.12;
  const segments = data.reduce((acc, d) => {
    const start = acc.cumulative;
    const cumulative = start + d.count / total;
    const startAngle = start * 2 * Math.PI - Math.PI / 2;
    const endAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    const largeArc = d.count / total > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    return {
      cumulative,
      segments: [...acc.segments, { ...d, path: `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}` }],
    };
  }, { cumulative: 0, segments: [] }).segments;
  return (
    <svg width={size} height={size} style={{ overflow: "visible" }}>
      {segments.map((seg, i) => (
        <path key={i} d={seg.path} fill="none" stroke={seg.color} strokeWidth={sw} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 6px ${seg.color}33)` }} />
      ))}
      <text x={cx} y={cy - 6} textAnchor="middle" fill={T.text0} fontSize="28" fontWeight="700" fontFamily="'JetBrains Mono', monospace">{total}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill={T.text3} fontSize="11" fontFamily="system-ui">总 Agents</text>
    </svg>
  );
}

// ─── Mini Bar Chart ──────────────────────────────────────────
function MiniBarChart({ data, height = 120 }) {
  const maxVal = Math.max(...data.map(d => d.tasks));
  const [hovered, setHovered] = useState(null);
  return (
    <div style={{ position: "relative", height, width: "100%" }}>
      <svg width="100%" height={height} preserveAspectRatio="none" viewBox={`0 0 ${data.length * 24} ${height}`}>
        {data.map((d, i) => {
          const barH = (d.tasks / maxVal) * (height - 20);
          const isHov = hovered === i;
          return (
            <g key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer" }}>
              <rect x={i * 24 + 4} y={height - barH - 2} width={16} height={barH} rx={3}
                fill={isHov ? T.blue : T.blueDim} style={{ transition: "all 0.2s" }} />
              {isHov && (
                <>
                  <rect x={i * 24 - 14} y={height - barH - 28} width={50} height={22} rx={4} fill={T.bg3} stroke={T.border2} strokeWidth="1" />
                  <text x={i * 24 + 11} y={height - barH - 13} textAnchor="middle" fill={T.text0} fontSize="10" fontFamily="'JetBrains Mono', monospace">{d.tasks}次</text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", position: "absolute", bottom: -18, left: 0, right: 0, padding: "0 4px" }}>
        {data.filter((_, i) => i % 3 === 0).map((d, i) => (
          <span key={i} style={{ fontSize: 9, color: T.text3, fontFamily: "'JetBrains Mono', monospace" }}>{d.hour}:00</span>
        ))}
      </div>
    </div>
  );
}

// ─── Alert Level Badge ───────────────────────────────────────
function AlertBadge({ level }) {
  const m = {
    critical: { bg: T.redDim, color: T.red, border: T.redDim, label: "严重" },
    warning: { bg: T.yellowDim, color: T.yellow, border: T.yellowDim, label: "警告" },
  };
  const s = m[level];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 7px", borderRadius: 4, background: s.bg, border: `1px solid ${s.border}`, color: s.color, fontSize: 10, fontWeight: 600, letterSpacing: "0.03em" }}>
      {Icons.alertTriangle(11, s.color)} {s.label}
    </span>
  );
}

// ─── Main Dashboard ──────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  const iconMap = { bot: Icons.bot, zap: Icons.zap, cpu: Icons.cpu, coins: Icons.coins };

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28, animation: loaded ? "fadeIn 0.5s ease" : "none" }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", color: T.text0 }}>控制台概览</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 4 }}>2026年2月10日 · 周二 · 最后更新 30秒前</p>
        </div>
        <button onClick={() => navigate("/agents/new")} style={{
          padding: "8px 18px", borderRadius: 8,
          background: `linear-gradient(135deg, ${T.blue}, #2563EB)`,
          border: "none", color: "#fff", fontSize: 13, fontWeight: 600,
          cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
          boxShadow: `0 0 20px ${T.blueGlow}`, fontFamily: "inherit",
        }}>
          <span style={{ fontSize: 15 }}>+</span> 创建 Agent
        </button>
      </div>

      {/* Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {METRICS.map((m, i) => (
          <div key={i} style={{
            background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: 12,
            padding: "20px 22px", position: "relative", overflow: "hidden",
            animation: loaded ? `fadeIn 0.5s ease ${i * 0.08}s both` : "none",
            transition: "border-color 0.2s, box-shadow 0.2s", cursor: "default",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = m.color + "44"; e.currentTarget.style.boxShadow = `0 0 30px ${m.color}11`; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border1; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${m.color}08, transparent)` }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: m.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {iconMap[m.icon]?.(18, m.color)}
              </div>
              {m.trendUp !== null && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 2, fontSize: 11, fontWeight: 500, color: m.trendUp ? T.green : T.yellow, fontFamily: "'JetBrains Mono', monospace" }}>
                  {m.trendUp ? Icons.arrowUp(10, T.green) : Icons.arrowDown(10, T.yellow)}
                  {m.trend}
                </span>
              )}
              {m.trendUp === null && (
                <span style={{ fontSize: 11, color: T.green, fontWeight: 500, fontFamily: "'JetBrains Mono', monospace" }}>{m.trend}</span>
              )}
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: "-0.03em", color: T.text0 }}>{m.value}</div>
            <div style={{ fontSize: 12, color: T.text3, marginTop: 2 }}>
              <span style={{ color: T.text2 }}>{m.label}</span> · {m.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Mid Section: Donut + Hourly Chart */}
      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 16, marginBottom: 24 }}>
        {/* Agent Status */}
        <div style={{ background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: 12, padding: 24, animation: loaded ? "fadeIn 0.5s ease 0.35s both" : "none" }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 20, color: T.text1 }}>Agent 状态分布</div>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
            <DonutChart data={AGENTS_STATUS} size={150} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {AGENTS_STATUS.map((a, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {Icons.dot(8, a.color)}
                  <span style={{ fontSize: 13, color: T.text2 }}>{a.status}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: T.text1 }}>{a.count}</span>
                  <div style={{ width: 60, height: 4, borderRadius: 2, background: T.border1, overflow: "hidden" }}>
                    <div style={{ width: `${(a.count / 12) * 100}%`, height: "100%", borderRadius: 2, background: a.color, transition: "width 1s ease" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Tasks */}
        <div style={{ background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: 12, padding: 24, animation: loaded ? "fadeIn 0.5s ease 0.4s both" : "none" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.text1 }}>今日任务趋势</div>
            <div style={{ display: "flex", gap: 6 }}>
              {["今日", "7日", "30日"].map((label, i) => (
                <button key={i} style={{
                  padding: "4px 10px", borderRadius: 5, border: `1px solid ${i === 0 ? T.border2 : "transparent"}`,
                  background: i === 0 ? T.bg3 : "transparent",
                  color: i === 0 ? T.text1 : T.text3,
                  fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                }}>{label}</button>
              ))}
            </div>
          </div>
          <div style={{ padding: "10px 0 24px" }}>
            <MiniBarChart data={HOURLY_DATA} height={140} />
          </div>
        </div>
      </div>

      {/* Bottom Section: Tasks + Alerts */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 16 }}>
        {/* Recent Tasks */}
        <div style={{ background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: 12, padding: 0, animation: loaded ? "fadeIn 0.5s ease 0.45s both" : "none", overflow: "hidden" }}>
          <div style={{ padding: "18px 22px", borderBottom: `1px solid ${T.border1}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.text1 }}>最近任务</div>
            <span onClick={() => navigate("/conversations")} style={{ fontSize: 12, color: T.blue, cursor: "pointer", fontWeight: 500 }}>查看全部 →</span>
          </div>
          <div>
            {RECENT_TASKS.map((task, i) => (
              <div key={i}
                onClick={() => navigate(`/conversations/${task.id}`)}
                style={{
                  display: "flex", alignItems: "center", gap: 14,
                  padding: "14px 22px",
                  borderBottom: i < RECENT_TASKS.length - 1 ? `1px solid ${T.border1}` : "none",
                  cursor: "pointer",
                  transition: "background 0.15s",
                  animation: loaded ? `slideIn 0.4s ease ${0.5 + i * 0.06}s both` : "none",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = T.bg3; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <div style={{
                  width: 34, height: 34, borderRadius: 8, flexShrink: 0,
                  background: task.agentColor + "18",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {Icons.bot(16, task.agentColor)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: T.text1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{task.summary}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, color: T.text3 }}>
                    <span style={{ color: task.agentColor, fontWeight: 500 }}>{task.agent}</span>
                    <span>·</span>
                    <span>{task.steps} 步</span>
                    <span>·</span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{task.tokens}</span>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
                  <StatusBadge status={task.status} />
                  <span style={{ fontSize: 10, color: T.text3, fontFamily: "'JetBrains Mono', monospace" }}>{task.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div style={{ background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: 12, padding: 0, animation: loaded ? "fadeIn 0.5s ease 0.5s both" : "none", overflow: "hidden" }}>
          <div style={{ padding: "18px 22px", borderBottom: `1px solid ${T.border1}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: T.text1 }}>异常告警</span>
              <span style={{ padding: "1px 7px", borderRadius: 9, background: T.redDim, color: T.red, fontSize: 11, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace" }}>{ALERTS.length}</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {ALERTS.map((alert, i) => (
              <div key={i} style={{
                padding: "16px 22px",
                borderBottom: i < ALERTS.length - 1 ? `1px solid ${T.border1}` : "none",
                borderLeft: `3px solid ${alert.level === "critical" ? T.red : T.yellow}`,
                animation: loaded ? `slideIn 0.4s ease ${0.55 + i * 0.08}s both` : "none",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <AlertBadge level={alert.level} />
                  <span style={{ fontSize: 12, color: T.text3 }}>{alert.time}</span>
                </div>
                <div style={{ fontSize: 12, color: T.text2, marginBottom: 4 }}>
                  <span style={{ color: T.text1, fontWeight: 500 }}>{alert.agent}</span>
                </div>
                <div style={{ fontSize: 12, color: T.text2, marginBottom: 10, lineHeight: 1.5 }}>{alert.message}</div>
                <button style={{
                  padding: "4px 10px", borderRadius: 5,
                  background: "transparent", border: `1px solid ${T.border2}`,
                  color: T.text2, fontSize: 11, cursor: "pointer", fontFamily: "inherit",
                  transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.blue; e.currentTarget.style.color = T.blue; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border2; e.currentTarget.style.color = T.text2; }}
                >{alert.action}</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
