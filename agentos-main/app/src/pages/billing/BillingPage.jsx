import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { BILLING_OVERVIEW, BILLING_DAILY, BILLING_BY_AGENT, BILLING_BY_SKILL, BUDGET_ALERTS } from "../../data/agents";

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

// ─── Donut Chart ────────────────────────────────────────────
function CostDonut({ data, total, size = 160 }) {
  const cx = size / 2, cy = size / 2, r = size * 0.38, sw = size * 0.13;
  const segments = data.reduce((acc, d) => {
    const start = acc.cumulative;
    const fraction = d.value / total;
    const cumulative = start + fraction;
    const startAngle = start * 2 * Math.PI - Math.PI / 2;
    const endAngle = cumulative * 2 * Math.PI - Math.PI / 2;
    const largeArc = fraction > 0.5 ? 1 : 0;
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
      <text x={cx} y={cy - 8} textAnchor="middle" fill={T.text0} fontSize="22" fontWeight="700" fontFamily={T.font.mono}>¥{(total / 1000).toFixed(1)}K</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill={T.text3} fontSize="10" fontFamily={T.font.sans}>本月总费用</text>
    </svg>
  );
}

// ─── Daily Trend Line Chart ─────────────────────────────────
function DailyTrendChart({ data, width = 600, height = 160 }) {
  const [hovered, setHovered] = useState(null);
  const padding = { top: 10, right: 20, bottom: 28, left: 40 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map(d => d.token + d.compute + d.storage)) * 1.1;

  const getX = (i) => padding.left + (i / (data.length - 1)) * chartW;
  const getY = (v) => padding.top + chartH - (v / maxVal) * chartH;

  // Build paths for stacked areas
  const totalLine = data.map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.token + d.compute + d.storage)}`).join(" ");
  const tokenLine = data.map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(d.token)}`).join(" ");

  // Area fill
  const totalArea = totalLine + ` L ${getX(data.length - 1)} ${getY(0)} L ${getX(0)} ${getY(0)} Z`;
  const tokenArea = tokenLine + ` L ${getX(data.length - 1)} ${getY(0)} L ${getX(0)} ${getY(0)} Z`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" style={{ overflow: "visible" }}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => (
        <g key={i}>
          <line x1={padding.left} y1={getY(pct * maxVal)} x2={width - padding.right} y2={getY(pct * maxVal)} stroke={T.border1} strokeWidth="1" strokeDasharray={i === 0 ? "none" : "3,3"} />
          <text x={padding.left - 6} y={getY(pct * maxVal) + 3} textAnchor="end" fill={T.text3} fontSize="9" fontFamily={T.font.mono}>
            {Math.round(pct * maxVal)}
          </text>
        </g>
      ))}

      {/* Area fills */}
      <path d={totalArea} fill={T.purple + "12"} />
      <path d={tokenArea} fill={T.blue + "12"} />

      {/* Lines */}
      <path d={totalLine} fill="none" stroke={T.purple} strokeWidth="1.5" opacity="0.6" />
      <path d={tokenLine} fill="none" stroke={T.blue} strokeWidth="2" />

      {/* X labels */}
      {data.map((d, i) => (
        <text key={i} x={getX(i)} y={height - 4} textAnchor="middle" fill={T.text3} fontSize="9" fontFamily={T.font.mono}>
          {d.date}
        </text>
      ))}

      {/* Hover regions */}
      {data.map((d, i) => {
        const total = d.token + d.compute + d.storage;
        return (
          <g key={`h-${i}`} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer" }}>
            <rect x={getX(i) - chartW / data.length / 2} y={padding.top} width={chartW / data.length} height={chartH} fill="transparent" />
            {hovered === i && (
              <>
                <line x1={getX(i)} y1={padding.top} x2={getX(i)} y2={padding.top + chartH} stroke={T.text3} strokeWidth="1" strokeDasharray="3,3" />
                <circle cx={getX(i)} cy={getY(total)} r="4" fill={T.purple} stroke={T.bg0} strokeWidth="2" />
                <circle cx={getX(i)} cy={getY(d.token)} r="4" fill={T.blue} stroke={T.bg0} strokeWidth="2" />
                <rect x={getX(i) - 48} y={getY(total) - 38} width={96} height={30} rx={4} fill={T.bg4} stroke={T.border2} strokeWidth="1" />
                <text x={getX(i)} y={getY(total) - 19} textAnchor="middle" fill={T.text0} fontSize="10" fontWeight="600" fontFamily={T.font.mono}>¥{total}</text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─── Horizontal Bar ─────────────────────────────────────────
function HorizontalBar({ items, maxValue }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {items.map((item, i) => {
        const pct = (item.totalCost / maxValue) * 100;
        return (
          <div key={i} style={{ animation: `fadeUp 0.4s ease ${i * 0.06}s both` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: T.radius.sm,
                  background: item.color + "18", border: `1px solid ${item.color}30`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {Icons.bot(14, item.color)}
                </div>
                <span style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{item.name}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
                ¥{item.totalCost.toLocaleString()}
              </span>
            </div>
            <div style={{ height: 6, background: T.bg3, borderRadius: 3, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 3,
                background: `linear-gradient(90deg, ${item.color}, ${item.color}88)`,
                width: `${pct}%`, transition: "width 0.8s ease",
                boxShadow: `0 0 8px ${item.color}33`,
              }} />
            </div>
            <div style={{ display: "flex", gap: 16, marginTop: 4, fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>
              <span>Token ¥{item.tokenCost.toLocaleString()}</span>
              <span>计算 ¥{item.computeCost.toLocaleString()}</span>
              <span>存储 ¥{item.storageCost.toLocaleString()}</span>
              <span style={{ marginLeft: "auto" }}>{item.tasks} 任务 · {item.tokens} tokens</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Budget Progress ────────────────────────────────────────
function BudgetGauge({ used, total }) {
  const pct = Math.min((used / total) * 100, 100);
  const color = pct >= 90 ? T.red : pct >= 75 ? T.yellow : T.blue;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ fontSize: 11, color: T.text3 }}>已使用</span>
        <span style={{ fontSize: 20, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
          {pct.toFixed(1)}<span style={{ fontSize: 12, color: T.text3 }}>%</span>
        </span>
      </div>
      <div style={{ height: 8, background: T.bg3, borderRadius: 4, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 4,
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          width: `${pct}%`, transition: "width 0.8s ease",
          boxShadow: `0 0 8px ${color}33`,
        }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>
        <span>¥{used.toLocaleString()}</span>
        <span>¥{total.toLocaleString()}</span>
      </div>
      {/* Alert thresholds */}
      <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
        {[
          { label: "80% 预警", threshold: 80, active: pct >= 80 },
          { label: "90% 严重", threshold: 90, active: pct >= 90 },
          { label: "100% 超限", threshold: 100, active: pct >= 100 },
        ].map((t, i) => (
          <div key={i} style={{
            flex: 1, padding: "8px 10px", borderRadius: T.radius.sm,
            background: t.active ? (t.threshold === 100 ? T.redDim : T.yellowDim) : T.bg3,
            border: `1px solid ${t.active ? (t.threshold === 100 ? T.red + "30" : T.yellow + "30") : T.border1}`,
            textAlign: "center",
          }}>
            <div style={{ fontSize: 10, color: t.active ? (t.threshold === 100 ? T.red : T.yellow) : T.text3, fontWeight: 500 }}>
              {t.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────
export default function BillingPage() {
  const overview = BILLING_OVERVIEW;
  const maxAgentCost = Math.max(...BILLING_BY_AGENT.map(a => a.totalCost));
  const maxSkillCost = Math.max(...BILLING_BY_SKILL.map(s => s.cost));

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>成本中心</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            {overview.month} · 费用概览与预算管理
          </p>
        </div>
        <Btn small onClick={() => {}}>
          {Icons.download(13, T.text1)} 导出账单
        </Btn>
      </div>

      {/* Top metric cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "本月总费用", value: `¥${overview.total.toLocaleString()}`, sub: "LLM + 计算 + 存储", icon: Icons.coins, color: T.blue, trend: "+12%", trendUp: true },
          { label: "LLM Token", value: `¥${overview.breakdown[0].value.toLocaleString()}`, sub: `${overview.breakdown[0].pct}% 占比`, icon: Icons.zap, color: "#4A8CFF", trend: "+8%", trendUp: true },
          { label: "计算资源", value: `¥${overview.breakdown[1].value.toLocaleString()}`, sub: `${overview.breakdown[1].pct}% 占比`, icon: Icons.cpu, color: "#A78BFA", trend: "-3%", trendUp: false },
          { label: "预算使用", value: `${overview.budgetUsedPct}%`, sub: `预算 ¥${overview.budget.toLocaleString()}`, icon: Icons.chart, color: T.green, trend: "正常", trendUp: null },
        ].map((m, i) => (
          <div key={i} style={{
            background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
            padding: "18px 20px", position: "relative", overflow: "hidden",
            animation: `fadeIn 0.5s ease ${i * 0.08}s both`,
            transition: "border-color 0.2s", cursor: "default",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.borderColor = m.color + "44"; }}
          onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border1; }}
          >
            <div style={{ position: "absolute", top: -20, right: -20, width: 70, height: 70, borderRadius: "50%", background: `radial-gradient(circle, ${m.color}08, transparent)` }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: T.radius.md, background: m.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {m.icon(16, m.color)}
              </div>
              {m.trendUp !== null && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 2, fontSize: 11, fontWeight: 500, color: m.trendUp ? T.green : T.yellow, fontFamily: T.font.mono }}>
                  {m.trendUp ? Icons.arrowUp(10, T.green) : Icons.arrowDown(10, T.yellow)}
                  {m.trend}
                </span>
              )}
              {m.trendUp === null && (
                <span style={{ fontSize: 11, color: T.green, fontWeight: 500, fontFamily: T.font.mono }}>{m.trend}</span>
              )}
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, fontFamily: T.font.mono, color: T.text0 }}>{m.value}</div>
            <div style={{ fontSize: 11, color: T.text3, marginTop: 2 }}>{m.label} · {m.sub}</div>
          </div>
        ))}
      </div>

      {/* Cost overview donut + Daily trend */}
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 14, marginBottom: 20 }}>
        {/* Donut breakdown */}
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", animation: "fadeUp 0.4s ease 0.3s both" }}>
          <SectionLabel icon={Icons.coins}>费用构成</SectionLabel>
          <div style={{ margin: "10px 0 20px" }}>
            <CostDonut data={overview.breakdown} total={overview.total} size={150} />
          </div>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            {overview.breakdown.map((b, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {Icons.dot(8, b.color)}
                  <span style={{ fontSize: 13, color: T.text2 }}>{b.label}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, fontFamily: T.font.mono, color: T.text0 }}>
                    ¥{b.value.toLocaleString()}
                  </span>
                  <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono, width: 42, textAlign: "right" }}>
                    {b.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Daily trend */}
        <Card style={{ animation: "fadeUp 0.4s ease 0.35s both" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <SectionLabel icon={Icons.activity}>日费用趋势</SectionLabel>
            <div style={{ display: "flex", gap: 14, fontSize: 11 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                {Icons.dot(6, T.blue)} Token
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                {Icons.dot(6, T.purple)} 总计
              </span>
            </div>
          </div>
          <DailyTrendChart data={BILLING_DAILY} width={580} height={160} />
        </Card>
      </div>

      {/* Agent cost ranking + Budget */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 14, marginBottom: 20 }}>
        {/* Agent cost ranking */}
        <Card style={{ animation: "fadeUp 0.4s ease 0.4s both" }}>
          <SectionLabel icon={Icons.bot}>按 Agent 拆分</SectionLabel>
          <HorizontalBar items={BILLING_BY_AGENT} maxValue={maxAgentCost} />
        </Card>

        {/* Budget */}
        <Card style={{ animation: "fadeUp 0.4s ease 0.45s both" }}>
          <SectionLabel icon={Icons.shield}>预算管理</SectionLabel>
          <BudgetGauge used={overview.total} total={overview.budget} />

          {/* Budget alerts */}
          <div style={{ marginTop: 16, borderTop: `1px solid ${T.border1}`, paddingTop: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text2, marginBottom: 10 }}>费用告警</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {BUDGET_ALERTS.map((alert, i) => {
                const alertColors = {
                  warning: { color: T.yellow, bg: T.yellowDim, border: T.yellow + "30" },
                  info: { color: T.blue, bg: T.blueDim, border: T.blue + "30" },
                  resolved: { color: T.green, bg: T.greenDim, border: T.green + "30" },
                };
                const ac = alertColors[alert.type] || alertColors.info;
                return (
                  <div key={alert.id} style={{
                    padding: "10px 12px", borderRadius: T.radius.sm,
                    background: ac.bg, border: `1px solid ${ac.border}`,
                    animation: `fadeUp 0.3s ease ${0.5 + i * 0.06}s both`,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                      {alert.type === "warning" && Icons.alertTriangle(12, ac.color)}
                      {alert.type === "info" && Icons.info(12, ac.color)}
                      {alert.type === "resolved" && Icons.check(12, ac.color)}
                      <span style={{ fontSize: 11, fontWeight: 500, color: ac.color }}>{alert.agent}</span>
                      <span style={{ fontSize: 10, color: T.text3, marginLeft: "auto" }}>{alert.time}</span>
                    </div>
                    <div style={{ fontSize: 11, color: T.text2, lineHeight: 1.5 }}>{alert.message}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </Card>
      </div>

      {/* Skill cost breakdown */}
      <Card style={{ animation: "fadeUp 0.4s ease 0.5s both" }}>
        <SectionLabel icon={Icons.puzzle}>按 Skill 拆分</SectionLabel>
        <div style={{
          background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
          overflow: "hidden",
        }}>
          {/* Table header */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 120px 120px 100px 1fr",
            padding: "10px 16px", borderBottom: `1px solid ${T.border1}`,
            fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase", letterSpacing: "0.05em",
          }}>
            <span>Skill</span><span>费用</span><span>调用次数</span><span>平均费用</span><span>占比</span>
          </div>

          {BILLING_BY_SKILL.map((skill, i) => {
            const pct = (skill.cost / overview.total * 100).toFixed(1);
            return (
              <div key={skill.skillId} style={{
                display: "grid", gridTemplateColumns: "1fr 120px 120px 100px 1fr",
                padding: "12px 16px", alignItems: "center",
                borderBottom: i < BILLING_BY_SKILL.length - 1 ? `1px solid ${T.border1}` : "none",
                animation: `slideRight 0.3s ease ${i * 0.04}s both`,
                cursor: "pointer", transition: "background 0.15s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = T.bg2}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 8, height: 8, borderRadius: "50%", background: skill.color, flexShrink: 0,
                  }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{skill.name}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, fontFamily: T.font.mono }}>
                  ¥{skill.cost.toLocaleString()}
                </span>
                <span style={{ fontSize: 13, color: T.text2, fontFamily: T.font.mono }}>
                  {skill.invocations.toLocaleString()}
                </span>
                <span style={{ fontSize: 12, color: T.text2, fontFamily: T.font.mono }}>
                  ¥{skill.avgCost}
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1, height: 4, background: T.bg3, borderRadius: 2, overflow: "hidden" }}>
                    <div style={{
                      width: `${(skill.cost / maxSkillCost) * 100}%`, height: "100%",
                      background: skill.color, borderRadius: 2, transition: "width 0.8s ease",
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono, width: 40, textAlign: "right" }}>
                    {pct}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
