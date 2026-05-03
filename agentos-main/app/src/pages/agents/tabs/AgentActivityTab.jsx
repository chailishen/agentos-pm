import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import { Card, SectionLabel, SparkLine, SubTabBar } from "./shared";
import { CONVERSATION_RUNS, CONVERSATIONS, SECURITY_AUDIT_LOGS } from "../../../data/agents";

export default function AgentActivityTab({ agent }) {
  const [subTab, setSubTab] = useState("runs");
  const [expandedRun, setExpandedRun] = useState(null);
  const [logFilter, setLogFilter] = useState("all");

  const agentRuns = Object.values(CONVERSATION_RUNS)
    .filter((run) => run.agentId === agent.id)
    .map((run) => {
      // For cron/system runs, the conversation might just be a string or undefined.
      // We fallback to the run.summary.title if CONVERSATIONS fails.
      const conversation = CONVERSATIONS[run.conversationId];
      const title = conversation?.title || run.summary?.title || "未命名会话";

      const normalizedStatus = run.status === "completed"
        ? "success"
        : run.status === "waiting"
          ? "blocked"
          : run.status;

      return {
        id: run.id,
        time: run.startedAt ? run.startedAt.slice(11, 16) : "--:--",
        user: run.user || "—",
        summary: title,
        status: normalizedStatus,
        steps: run.summary?.toolCallCount || 0,
        duration: run.usage?.duration || "-",
        tokens: run.usage?.totalTokens ? run.usage.totalTokens.toLocaleString() : "0",
        cost: run.usage?.cost || "-",
        trigger: run.trigger || "user",
        sequence: run.sequence || null
      };
    })
    .sort((a, b) => b.id.localeCompare(a.id));
  const agentLogs = SECURITY_AUDIT_LOGS.filter(l => l.agentId === agent.id);

  const subTabs = [
    { id: "runs", label: "执行", icon: Icons.zap },
    { id: "audit", label: "审计日志", icon: Icons.shield },
    { id: "metrics", label: "指标", icon: Icons.chart },
  ];

  const statusColors = {
    success: { bg: T.greenDim, color: T.green, label: "成功" },
    running: { bg: T.blueDim, color: T.blue, label: "运行中" },
    failed: { bg: T.redDim, color: T.red, label: "失败" },
    blocked: { bg: T.redDim, color: T.red, label: "阻塞" },
  };

  const actionTypeLabels = {
    skill_exec: "技能执行",
    file_op: "文件操作",
    network_req: "网络请求",
    permission_change: "权限变更",
    config_change: "配置变更",
  };

  const actionTypeColors = {
    skill_exec: T.blue,
    file_op: T.green,
    network_req: T.cyan,
    permission_change: T.yellow,
    config_change: T.purple,
  };

  // Mock trace data for expanded run
  const traceSteps = [
    { type: "llm", label: "LLM 规划", duration: "1.2s", tokens: 840, status: "success" },
    { type: "skill", label: "data-analysis", detail: "analyze.py", duration: "3.2s", tokens: 1240, status: "success" },
    { type: "file", label: "file_write", detail: "analysis.json", duration: "0.1s", tokens: 0, status: "success" },
    { type: "skill", label: "data-viz", detail: "gen_charts.py", duration: "2.8s", tokens: 860, status: "success" },
    { type: "llm", label: "LLM 总结", duration: "0.9s", tokens: 620, status: "success" },
    { type: "skill", label: "report-gen", detail: "gen_report.py", duration: "1.9s", tokens: 620, status: "success" },
    { type: "file", label: "file_write", detail: "report.pdf", duration: "0.5s", tokens: 0, status: "success" },
  ];

  // Mock metrics data
  const runThroughput = [12, 15, 8, 20, 18, 14, 10, 22, 16, 19, 13, 17, 21, 15, 25, 18, 14, 20, 16, 22];
  const tokenUsage = [45, 52, 38, 68, 55, 48, 42, 72, 58, 64, 47, 56, 70, 51, 80, 62, 49, 67, 54, 73];

  const mockSkills = [
    { name: "data-analysis", count: 45, pct: 100 },
    { name: "report-gen", count: 28, pct: 62 },
    { name: "bloomberg-api", count: 18, pct: 40 },
    { name: "web-search", count: 12, pct: 27 },
  ];

  const mockTools = [
    { name: "file-read", count: 120, pct: 100 },
    { name: "mcp-db-query", count: 85, pct: 70 },
    { name: "file-write", count: 42, pct: 35 },
    { name: "code-exec", count: 18, pct: 15 },
  ];

  const mockSubAgents = [
    { name: "sub-explore", count: 32, pct: 100 },
    { name: "sub-plan", count: 24, pct: 75 },
    { name: "sub-execute", count: 15, pct: 46 },
    { name: "sub-general", count: 5, pct: 15 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <SubTabBar tabs={subTabs} active={subTab} onChange={setSubTab} />

      {/* ── Runs sub-tab ── */}
      {subTab === "runs" && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border1}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>执行历史</span>
            <Badge color={T.blue}>{agentRuns.length} 次执行</Badge>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {agentRuns.map((run, i) => {
              const sc = statusColors[run.status] || statusColors.success;
              const isExpanded = expandedRun === run.id;

              // 1. Determine Identity/Trigger UI (0-interaction logic)
              const isSystemProcess = run.trigger === "cron" || run.trigger === "webhook" || run.user === "System";
              const avatarChar = isSystemProcess ? Icons.clock(18, "#fff") : (run.user !== "—" ? run.user[0].toUpperCase() : Icons.user(20, "#fff"));
              let triggerTag = null;
              if (run.trigger === "cron") triggerTag = <span style={{ color: T.purple, fontSize: 11, background: T.purple + "15", padding: "2px 6px", borderRadius: 4 }}>定时任务</span>;
              else if (run.trigger === "webhook") triggerTag = <span style={{ color: T.cyan, fontSize: 11, background: T.cyan + "15", padding: "2px 6px", borderRadius: 4 }}>Webhook</span>;
              else if (run.trigger === "approval") triggerTag = <span style={{ color: T.blue, fontSize: 11, background: T.blue + "15", padding: "2px 6px", borderRadius: 4 }}>授权恢复</span>;

              // 2. Determine Threading UI (Multi-run logic)
              const isContinuation = run.sequence && run.sequence.current > 1;
              const hasSuccessor = run.sequence && run.sequence.current < run.sequence.total;

              return (
                <div key={run.id} style={{ display: "flex", flexDirection: "column" }}>
                  {/* Card Row */}
                  <div
                    onClick={() => setExpandedRun(isExpanded ? null : run.id)}
                    style={{
                      padding: "16px 20px",
                      background: isExpanded ? T.blue + "08" : (i % 2 === 0 ? "transparent" : T.bg3A30),
                      cursor: "pointer", transition: "all 0.15s",
                      display: "flex", alignItems: "flex-start", gap: 12,
                      borderBottom: isContinuation ? "none" : `1px solid ${T.border1}`,
                      borderTop: isContinuation ? `1px dashed ${T.border1A08}` : "none",
                      position: "relative"
                    }}
                    onMouseEnter={e => { if (!isExpanded) e.currentTarget.style.background = T.bg2; }}
                    onMouseLeave={e => { if (!isExpanded) e.currentTarget.style.background = i % 2 === 0 ? "transparent" : T.bg3A30; }}
                  >
                    {/* Visual linking line for multi-runs */}
                    {hasSuccessor && (
                      <div style={{ position: "absolute", left: 40, top: 48, bottom: -16, width: 2, background: T.border2, zIndex: 0 }} />
                    )}

                    {/* User / Agent Avatar */}
                    <div style={{ zIndex: 1 }}>
                      {isContinuation ? (
                        <div style={{
                          width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
                          color: T.text3
                        }}>
                          {Icons.cornerDownRight(18, T.text3)}
                        </div>
                      ) : (
                        <div style={{
                          width: 40, height: 40, borderRadius: "50%", flexShrink: 0,
                          background: isSystemProcess ? T.text2 : `linear-gradient(135deg, ${agent.color}, ${agent.color}88)`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 14, fontWeight: 600, color: "#fff",
                        }}>
                          {avatarChar}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 14, fontWeight: 600, color: isContinuation ? T.text1 : T.text0, flex: 1, display: "flex", alignItems: "center", gap: 6 }}>
                          {isExpanded ? Icons.chevDown(14, T.blue) : Icons.chevRight(14, T.text3)}
                          {run.summary}
                          {triggerTag}
                        </span>
                      </div>

                      <div style={{ fontSize: 12, color: T.text2, marginBottom: 6, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", fontFamily: T.font.mono }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, color: T.blue }}>
                          {Icons.activity(12, T.blue)} {run.id}
                        </span>
                        {run.sequence && (
                          <>
                            <span style={{ color: T.text3 }}>·</span>
                            <span style={{ color: T.text2 }}>回合 {run.sequence.current}/{run.sequence.total}</span>
                          </>
                        )}
                        <span style={{ color: T.text3 }}>·</span>
                        <span>{run.steps} 步</span>
                        <span style={{ color: T.text3 }}>·</span>
                        <span>{run.duration}</span>
                        <span style={{ color: T.text3 }}>·</span>
                        <span>{run.tokens} tokens</span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 11 }}>
                        <span style={{ color: agent.color, fontWeight: 500 }}>{agent.name}</span>
                        <span style={{ color: T.text3 }}>·</span>
                        <span style={{ color: isSystemProcess ? T.purple : T.text2 }}>
                          {isSystemProcess ? "系统" : run.user}
                        </span>
                        <span style={{ color: T.text3 }}>·</span>
                        <span style={{ color: T.text2 }}>{run.time}</span>
                        <div style={{ flex: 1 }} />
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: 4,
                          padding: "2px 8px", borderRadius: T.radius.sm,
                          background: sc.bg, color: sc.color, fontSize: 11, fontWeight: 500,
                        }}>{sc.label}</span>
                      </div>
                    </div>
                  </div>

                  {/* Expanded trace view */}
                  {isExpanded && (
                    <div style={{ padding: "16px 24px", background: T.bg1 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                        {Icons.activity(14, T.blue)} 运行详情 — {run.id}
                      </div>
                      {/* Trace timeline */}
                      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        {traceSteps.map((step, j) => {
                          const typeColors = { llm: T.purple, skill: T.blue, file: T.green, network: T.cyan };
                          const typeIcons = { llm: Icons.brain, skill: Icons.zap, file: Icons.file, network: Icons.globe };
                          const barWidth = Math.max(20, Math.min(200, parseFloat(step.duration) * 30));
                          return (
                            <div key={j} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div style={{ width: 24, display: "flex", justifyContent: "center" }}>
                                {(typeIcons[step.type] || Icons.zap)(12, typeColors[step.type] || T.text3)}
                              </div>
                              <span style={{ width: 120, fontSize: 11, fontFamily: T.font.mono, color: T.text1 }}>
                                {step.label}
                              </span>
                              {step.detail && (
                                <span style={{ width: 120, fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>
                                  {step.detail}
                                </span>
                              )}
                              <div style={{
                                width: barWidth, height: 16, borderRadius: 3,
                                background: `linear-gradient(90deg, ${typeColors[step.type]}40, ${typeColors[step.type]}18)`,
                                border: `1px solid ${typeColors[step.type]}30`,
                                display: "flex", alignItems: "center", paddingLeft: 6,
                              }}>
                                <span style={{ fontSize: 9, fontFamily: T.font.mono, color: typeColors[step.type] }}>{step.duration}</span>
                              </div>
                              {step.tokens > 0 && (
                                <span style={{ fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>{step.tokens} Token</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      {/* Context usage summary */}
                      <div style={{
                        marginTop: 12, padding: "8px 12px", background: T.bg2, borderRadius: T.radius.md,
                        display: "flex", gap: 20, fontSize: 11, color: T.text2,
                        flexWrap: "wrap",
                      }}>
                        <span>上下文已用：<strong style={{ color: T.text0 }}>8,240 / 10,240 Token</strong> (80%)</span>
                        <span>系统：2,048</span>
                        <span>会话：3,200</span>
                        <span>工具：1,480</span>
                        <span>记忆：1,512</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {agentRuns.length === 0 && (
              <div style={{ padding: 48, textAlign: "center" }}>
                <div style={{ fontSize: 14, color: T.text2, marginTop: 16 }}>该智能体暂无执行记录</div>
              </div>
            )}
          </div>
        </Card>
      )}

      {/* ── Audit Log sub-tab ── */}
      {subTab === "audit" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Filters */}
          <div style={{ display: "flex", gap: 6 }}>
            {["all", "skill_exec", "file_op", "network_req", "permission_change", "config_change"].map(f => (
              <button key={f} onClick={() => setLogFilter(f)} style={{
                padding: "5px 12px", borderRadius: T.radius.md, border: `1px solid ${logFilter === f ? T.blue : T.border2}`,
                background: logFilter === f ? T.blue + "18" : T.bg3, color: logFilter === f ? T.blue : T.text2,
                fontSize: 11, cursor: "pointer", fontFamily: T.font.sans, fontWeight: 500,
              }}>
                {f === "all" ? "全部" : actionTypeLabels[f] || f.replace("_", " ")}
              </button>
            ))}
          </div>

          <Card style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${T.border1}` }}>
                    {["时间", "执行 ID", "类型", "详情", "结果", "风险"].map(h => (
                      <th key={h} style={{
                        padding: "10px 14px", textAlign: "left", fontSize: 11, color: T.text3,
                        fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap",
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {agentLogs
                    .filter(l => logFilter === "all" || l.actionType === logFilter)
                    .map((log, i) => {
                      const sc = statusColors[log.result] || statusColors.success;
                      const typeColor = actionTypeColors[log.actionType] || T.text3;
                      return (
                        <tr key={log.id} style={{
                          borderBottom: `1px solid ${T.border1A08}`,
                          background: i % 2 === 0 ? "transparent" : T.bg3A30,
                          borderLeft: log.riskFlag ? `3px solid ${T.red}` : "3px solid transparent",
                        }}>
                          <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text2, whiteSpace: "nowrap" }}>{log.timestamp}</td>
                          <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: log.taskId ? T.blue : T.text3 }}>{log.taskId || "—"}</td>
                          <td style={{ padding: "9px 14px" }}>
                            <Badge color={typeColor}>{actionTypeLabels[log.actionType] || log.actionType.replace("_", " ")}</Badge>
                          </td>
                          <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text2, maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {log.detail.target || log.detail.path || log.detail.skill || log.detail.field || "—"}
                            {log.detail.reason && <span style={{ color: T.text3 }}> — {log.detail.reason}</span>}
                          </td>
                          <td style={{ padding: "9px 14px" }}>
                            <span style={{
                              display: "inline-flex", alignItems: "center", gap: 4,
                              padding: "2px 8px", borderRadius: T.radius.sm,
                              background: sc.bg, color: sc.color, fontSize: 11, fontWeight: 500,
                            }}>{sc.label}</span>
                          </td>
                          <td style={{ padding: "9px 14px" }}>
                            {log.riskFlag ? Icons.alertTriangle(14, T.red) : <span style={{ color: T.text3 }}>—</span>}
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* ── Metrics sub-tab ── */}
      {subTab === "metrics" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Summary cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
            {[
              { label: "执行总数", value: agentRuns.length, icon: Icons.zap, color: T.blue },
              { label: "成功率", value: agentRuns.length > 0 ? `${Math.round(agentRuns.filter(t => t.status === "success").length / agentRuns.length * 100)}%` : "—", icon: Icons.checkCircle, color: T.green },
              { label: "Token 总量", value: agent.tokens24h, icon: Icons.activity, color: T.purple },
              { label: "总成本", value: agent.cost24h, icon: Icons.coins, color: T.yellow },
            ].map((s, i) => (
              <Card key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 40, height: 40, borderRadius: T.radius.md,
                  background: s.color + "15", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {s.icon(18, s.color)}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontSize: 11, color: T.text3 }}>{s.label}</span>
                  <span style={{ fontSize: 18, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>{s.value}</span>
                </div>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Card>
              <SparkLine data={runThroughput} color={T.blue} label="执行吞吐（24小时）" width={400} height={100} />
            </Card>
            <Card>
              <SparkLine data={tokenUsage} color={T.purple} label="Token 使用量（24小时）" width={400} height={100} />
            </Card>
          </div>

          {/* Top skills / tools / subagents */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {/* Skills */}
            <Card>
              <SectionLabel>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {Icons.zap(14, T.blue)}
                  技能调用排行
                </div>
              </SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                {mockSkills.map(s => (
                  <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 100, fontSize: 12, fontFamily: T.font.mono, color: T.text1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={s.name}>{s.name}</span>
                    <div style={{ flex: 1, height: 20, background: T.bg3, borderRadius: T.radius.sm, overflow: "hidden" }}>
                      <div style={{
                        width: `${s.pct}%`, height: "100%",
                        background: `linear-gradient(90deg, ${T.blue}60, ${T.blue}20)`,
                        borderRadius: T.radius.sm,
                        display: "flex", alignItems: "center", paddingLeft: 8,
                      }}>
                        <span style={{ fontSize: 10, fontFamily: T.font.mono, color: T.blue, fontWeight: 600 }}>{s.count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Tools */}
            <Card>
              <SectionLabel>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {Icons.terminal(14, T.cyan)}
                  独立工具调用
                </div>
              </SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                {mockTools.map(s => (
                  <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 100, fontSize: 12, fontFamily: T.font.mono, color: T.text1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={s.name}>{s.name}</span>
                    <div style={{ flex: 1, height: 20, background: T.bg3, borderRadius: T.radius.sm, overflow: "hidden" }}>
                      <div style={{
                        width: `${s.pct}%`, height: "100%",
                        background: `linear-gradient(90deg, ${T.cyan}60, ${T.cyan}20)`,
                        borderRadius: T.radius.sm,
                        display: "flex", alignItems: "center", paddingLeft: 8,
                      }}>
                        <span style={{ fontSize: 10, fontFamily: T.font.mono, color: T.cyan, fontWeight: 600 }}>{s.count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* SubAgents */}
            <Card>
              <SectionLabel>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {Icons.bot(14, T.purple)}
                  SubAgent 调度
                </div>
              </SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                {mockSubAgents.map(s => (
                  <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ width: 100, fontSize: 12, fontFamily: T.font.mono, color: T.text1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={s.name}>{s.name}</span>
                    <div style={{ flex: 1, height: 20, background: T.bg3, borderRadius: T.radius.sm, overflow: "hidden" }}>
                      <div style={{
                        width: `${s.pct}%`, height: "100%",
                        background: `linear-gradient(90deg, ${T.purple}60, ${T.purple}20)`,
                        borderRadius: T.radius.sm,
                        display: "flex", alignItems: "center", paddingLeft: 8,
                      }}>
                        <span style={{ fontSize: 10, fontFamily: T.font.mono, color: T.purple, fontWeight: 600 }}>{s.count}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
