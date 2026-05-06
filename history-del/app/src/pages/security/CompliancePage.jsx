import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { COMPLIANCE_REPORTS, COMPLIANCE_ANOMALIES, AGENTS, SECURITY_AUDIT_LOGS, PLATFORM_SETTINGS } from "../../data/agents";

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

function RiskScoreGauge({ score, size = 120 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.38;
  const sw = 8;
  const circumference = 2 * Math.PI * r;
  const pct = Math.min(Math.max(score, 0), 100) / 100;
  const dashOffset = circumference * (1 - pct);
  const color = score >= 80 ? T.green : score >= 60 ? T.yellow : T.red;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={T.bg3} strokeWidth={sw} />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={sw}
            strokeDasharray={circumference} strokeDashoffset={dashOffset} strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 0.8s ease", filter: `drop-shadow(0 0 6px ${color}55)` }}
          />
        </svg>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
        }}>
          <span style={{ fontSize: 28, fontWeight: 700, color: T.text0, fontFamily: T.font.mono, lineHeight: 1 }}>{score}</span>
          <span style={{ fontSize: 10, color: T.text3, marginTop: 2, lineHeight: 1.1 }}>/ 100</span>
        </div>
      </div>
    </div>
  );
}

function MiniBar({ data, width = 280, height = 50 }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data, 1);
  const barW = Math.max(4, (width / data.length) - 2);

  return (
    <svg width={width} height={height}>
      {data.map((v, i) => {
        const barH = (v / max) * (height - 4);
        return (
          <rect key={i}
            x={i * (barW + 2)} y={height - barH}
            width={barW} height={barH}
            rx={2} fill={T.blue} opacity={0.6 + (i / data.length) * 0.4}
          />
        );
      })}
    </svg>
  );
}

export default function CompliancePage() {
  const [selectedReport, setSelectedReport] = useState(COMPLIANCE_REPORTS[0]);

  // Agent behavior stats
  const agentStats = AGENTS.filter(a => a.status !== "stopped").map(a => {
    const logs = SECURITY_AUDIT_LOGS.filter(l => l.agentId === a.id);
    const blocked = logs.filter(l => l.result === "blocked").length;
    const total = logs.length;
    return { ...a, logCount: total, blockedCount: blocked };
  }).sort((a, b) => b.logCount - a.logCount);

  // Daily task mock data for chart
  const dailyTasks = [120, 145, 98, 178, 210, 156, 189, 134, 167, 203, 145, 178, 192, 165, 210, 187, 143, 198, 215, 178, 156, 201, 189, 167, 198, 210, 178, 192, 156, 143];

  const severityColors = {
    high: { color: T.red, bg: T.redDim, label: "高" },
    medium: { color: T.yellow, bg: T.yellowDim, label: "中" },
    low: { color: T.blue, bg: T.blueDim, label: "低" },
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>合规报告</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            月度安全摘要、Agent 行为统计、异常事件追踪
          </p>
        </div>
        <Btn small onClick={() => {}}>
          {Icons.download(13, T.text1)} 导出 PDF 报告
        </Btn>
      </div>

      {/* Report selector */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        {COMPLIANCE_REPORTS.map((r, i) => (
          <button key={r.id} onClick={() => setSelectedReport(r)} style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "10px 16px", borderRadius: T.radius.md,
            background: selectedReport.id === r.id ? T.blue + "18" : T.bg2,
            border: `1px solid ${selectedReport.id === r.id ? T.blue + "40" : T.border1}`,
            color: selectedReport.id === r.id ? T.blue : T.text2,
            cursor: "pointer", fontSize: 13, fontWeight: selectedReport.id === r.id ? 600 : 400,
            fontFamily: T.font.sans, transition: "all 0.15s",
            animation: `fadeUp 0.3s ease ${i * 0.05}s both`,
          }}>
            {Icons.file(14, selectedReport.id === r.id ? T.blue : T.text3)}
            {r.month}
          </button>
        ))}
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "总任务数", value: selectedReport.totalTasks.toLocaleString(), icon: Icons.zap, color: T.blue },
          { label: "活跃 Agent", value: selectedReport.totalAgents, icon: Icons.bot, color: T.green },
          { label: "拦截请求", value: selectedReport.blockedRequests, icon: Icons.shield, color: T.red },
          { label: "权限变更", value: selectedReport.permissionChanges, icon: Icons.lock, color: T.yellow },
          { label: "异常事件", value: selectedReport.anomalies, icon: Icons.alertTriangle, color: T.orange },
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

      {/* Main content: Risk score + Daily trends */}
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 14, marginBottom: 20 }}>
        {/* Risk score */}
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <SectionLabel icon={Icons.shield}>安全评分</SectionLabel>
          <RiskScoreGauge score={selectedReport.riskScore} />
          <div style={{ textAlign: "center", marginTop: 4 }}>
            <span style={{
              fontSize: 12, fontWeight: 600,
              color: selectedReport.riskScore >= (PLATFORM_SETTINGS?.compliance?.riskScoreThresholds?.good ?? 80) ? T.green
                : selectedReport.riskScore >= (PLATFORM_SETTINGS?.compliance?.riskScoreThresholds?.warning ?? 60) ? T.yellow : T.red,
            }}>
              {selectedReport.riskScore >= (PLATFORM_SETTINGS?.compliance?.riskScoreThresholds?.good ?? 80) ? "良好"
                : selectedReport.riskScore >= (PLATFORM_SETTINGS?.compliance?.riskScoreThresholds?.warning ?? 60) ? "需关注" : "风险较高"}
            </span>
            <div style={{ fontSize: 11, color: T.text3, marginTop: 4 }}>
              综合评估网络安全、权限合规、异常频率
            </div>
          </div>

          {/* Risk Score Breakdown (P1-5) */}
          {selectedReport.riskBreakdown && (
            <div style={{ width: "100%", marginTop: 8 }}>
              <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 8, textAlign: "left" }}>评分分项</div>
              {[
                { label: "网络安全", score: selectedReport.riskBreakdown.networkScore, weight: PLATFORM_SETTINGS?.compliance?.riskScoreWeights?.network ?? 0.3, color: T.blue },
                { label: "权限合规", score: selectedReport.riskBreakdown.permissionScore, weight: PLATFORM_SETTINGS?.compliance?.riskScoreWeights?.permissions ?? 0.3, color: T.purple },
                { label: "异常频率", score: selectedReport.riskBreakdown.anomalyScore, weight: PLATFORM_SETTINGS?.compliance?.riskScoreWeights?.anomalies ?? 0.4, color: T.cyan },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: T.text2, width: 56, textAlign: "right" }}>{item.label}</span>
                  <div style={{ flex: 1, height: 6, background: T.bg3, borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      width: `${item.score}%`, height: "100%",
                      background: item.color, borderRadius: 3, transition: "width 0.5s ease",
                    }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: item.color, fontFamily: T.font.mono, width: 28, textAlign: "right" }}>{item.score}</span>
                  <span style={{ fontSize: 9, color: T.text3, width: 28 }}>x{item.weight}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Daily task trends */}
        <Card>
          <SectionLabel icon={Icons.activity}>每日任务趋势</SectionLabel>
          <div style={{ marginTop: 8 }}>
            <MiniBar data={dailyTasks} width={600} height={80} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
              <span style={{ fontSize: 10, color: T.text3 }}>1 日</span>
              <span style={{ fontSize: 10, color: T.text3 }}>30 日</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 16 }}>
            <div style={{ padding: "10px 12px", background: T.bg3, borderRadius: T.radius.md }}>
              <div style={{ fontSize: 10, color: T.text3 }}>日均任务</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
                {Math.round(dailyTasks.reduce((a, b) => a + b, 0) / dailyTasks.length)}
              </div>
            </div>
            <div style={{ padding: "10px 12px", background: T.bg3, borderRadius: T.radius.md }}>
              <div style={{ fontSize: 10, color: T.text3 }}>峰值</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: T.blue, fontFamily: T.font.mono }}>
                {Math.max(...dailyTasks)}
              </div>
            </div>
            <div style={{ padding: "10px 12px", background: T.bg3, borderRadius: T.radius.md }}>
              <div style={{ fontSize: 10, color: T.text3 }}>总量</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>
                {dailyTasks.reduce((a, b) => a + b, 0).toLocaleString()}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Agent behavior statistics */}
      <Card style={{ marginBottom: 20 }}>
        <SectionLabel icon={Icons.bot}>Agent 行为统计</SectionLabel>
        <div style={{
          background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
          overflow: "hidden",
        }}>
          {/* Header */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 100px 100px 100px 160px",
            padding: "10px 16px", borderBottom: `1px solid ${T.border1}`,
            fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase", letterSpacing: "0.05em",
          }}>
            <span>Agent</span><span>操作次数</span><span>拦截次数</span><span>拦截率</span><span>合规状态</span>
          </div>

          {agentStats.map((a, i) => {
            const blockRate = a.logCount > 0 ? ((a.blockedCount / a.logCount) * 100).toFixed(1) : "0.0";
            const threshold = PLATFORM_SETTINGS?.compliance?.blockRateThreshold ?? 10;
            const isCompliant = parseFloat(blockRate) < threshold;
            return (
              <div key={a.id} style={{
                display: "grid", gridTemplateColumns: "1fr 100px 100px 100px 160px",
                padding: "12px 16px", alignItems: "center",
                borderBottom: i < agentStats.length - 1 ? `1px solid ${T.border1}` : "none",
                animation: `slideRight 0.3s ease ${i * 0.04}s both`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: T.radius.sm,
                    background: a.color + "18", border: `1px solid ${a.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {Icons.bot(14, a.color)}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{a.name}</div>
                    <div style={{ fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>{a.id}</div>
                  </div>
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, fontFamily: T.font.mono }}>{a.logCount}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: a.blockedCount > 0 ? T.red : T.text2, fontFamily: T.font.mono }}>{a.blockedCount}</span>
                <span style={{ fontSize: 13, fontWeight: 600, color: parseFloat(blockRate) > 5 ? T.yellow : T.text2, fontFamily: T.font.mono }}>{blockRate}%</span>
                <Badge color={isCompliant ? T.green : T.yellow}>
                  {isCompliant ? "合规" : "需关注"}
                </Badge>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Anomaly events list */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <SectionLabel icon={Icons.alertTriangle}>异常事件列表</SectionLabel>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 4,
              padding: "3px 8px", borderRadius: T.radius.sm,
              background: T.redDim, color: T.red, fontSize: 11, fontWeight: 500,
            }}>
              {COMPLIANCE_ANOMALIES.filter(a => !a.resolved).length} 未解决
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {COMPLIANCE_ANOMALIES.map((anomaly, i) => {
            const sev = severityColors[anomaly.severity] || severityColors.low;
            return (
              <div key={anomaly.id} style={{
                display: "flex", alignItems: "flex-start", gap: 14,
                padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md,
                border: `1px solid ${anomaly.resolved ? T.border1 : sev.color + "30"}`,
                animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
                opacity: anomaly.resolved ? 0.7 : 1,
              }}>
                {/* Severity indicator */}
                <div style={{
                  width: 36, height: 36, borderRadius: T.radius.sm, flexShrink: 0,
                  background: sev.bg, display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {Icons.alertTriangle(16, sev.color)}
                </div>

                {/* Content */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{anomaly.agentName}</span>
                    <Badge color={sev.color}>{sev.label}</Badge>
                    <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{anomaly.id}</span>
                  </div>
                  <p style={{ fontSize: 12, color: T.text2, margin: 0, lineHeight: 1.5 }}>
                    {anomaly.description}
                  </p>
                  <div style={{ fontSize: 11, color: T.text3, marginTop: 6, fontFamily: T.font.mono }}>
                    {anomaly.timestamp}
                  </div>
                </div>

                {/* Status */}
                <div style={{ flexShrink: 0 }}>
                  {anomaly.resolved ? (
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      padding: "4px 10px", borderRadius: T.radius.sm,
                      background: T.greenDim, color: T.green,
                      fontSize: 11, fontWeight: 500,
                    }}>
                      {Icons.check(11, T.green)} 已解决
                    </span>
                  ) : (
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      padding: "4px 10px", borderRadius: T.radius.sm,
                      background: T.redDim, color: T.red,
                      fontSize: 11, fontWeight: 500,
                    }}>
                      待处理
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
