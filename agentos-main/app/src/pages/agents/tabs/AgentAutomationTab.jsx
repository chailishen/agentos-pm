import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import { Card, SectionLabel, SubTabBar } from "./shared";
import { SKILLS_CATALOG } from "../../../data/skills";

export default function AgentAutomationTab({ automations, automationHistory }) {
  const [subTab, setSubTab] = useState("tasks");

  const runStatusLabel = {
    success: "成功",
    failed: "失败",
    running: "运行中",
    pending: "待执行",
  };

  const subTabs = [
    { id: "tasks", label: "定时任务", icon: Icons.calendar },
    { id: "history", label: "执行历史", icon: Icons.activity },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <SubTabBar tabs={subTabs} active={subTab} onChange={setSubTab} />

      {subTab === "tasks" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <SectionLabel>定时任务</SectionLabel>
              <Badge color={T.green}>{automations.filter(a => a.enabled).length} 已启用</Badge>
              <Badge color={T.text3}>{automations.filter(a => !a.enabled).length} 已停用</Badge>
            </div>
            <Btn primary small onClick={() => { }}>
              {Icons.plus(12, "#fff")} 新建计划
            </Btn>
          </div>

          {automations.length === 0 ? (
            <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 48 }}>
              {Icons.calendar(48, T.text3)}
              <div style={{ fontSize: 15, color: T.text1, fontWeight: 600 }}>暂无自动化规则</div>
              <div style={{ fontSize: 12, color: T.text3, textAlign: "center", maxWidth: 400 }}>
                你可以创建定时任务，让该智能体按周期自动运行。
              </div>
              <Btn primary onClick={() => { }}>
                {Icons.plus(14, "#fff")} 创建首个计划
              </Btn>
            </Card>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {automations.map(auto => {
                const skillObj = SKILLS_CATALOG.find(s => s.id === auto.skill);
                const statusColor = auto.lastStatus === "success" ? T.green : auto.lastStatus === "failed" ? T.red : T.yellow;
                return (
                  <Card key={auto.id} style={{
                    padding: 0, overflow: "hidden",
                    border: `1px solid ${auto.enabled ? T.border1 : T.border1A60}`,
                    opacity: auto.enabled ? 1 : 0.65,
                  }}>
                    <div style={{ display: "flex", alignItems: "stretch" }}>
                      <div style={{ width: 4, background: auto.enabled ? T.green : T.text3, borderRadius: "4px 0 0 4px" }} />
                      <div style={{ flex: 1, padding: "16px 20px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <span style={{ fontSize: 14, fontWeight: 700, color: T.text0 }}>{auto.name}</span>
                            {auto.enabled ? <Badge color={T.green}>已启用</Badge> : <Badge color={T.text3}>已停用</Badge>}
                            {skillObj && <Badge color={T.blue}>{skillObj.name}</Badge>}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <Btn small onClick={() => { }}>{Icons.play(10, T.text1)} 立即运行</Btn>
                            <Btn small onClick={() => { }}>{Icons.settings(12, T.text2)} 编辑</Btn>
                            <button onClick={() => { }} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, display: "flex", alignItems: "center" }} title={auto.enabled ? "停用" : "启用"}>
                              {auto.enabled ? Icons.toggleOn(24, T.green) : Icons.toggleOff(24, T.text3)}
                            </button>
                          </div>
                        </div>
                        <div style={{ fontSize: 12, color: T.text2, marginBottom: 12 }}>{auto.description}</div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <span style={{ fontSize: 10, color: T.text3, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>计划</span>
                            <span style={{ fontSize: 11, color: T.cyan, fontFamily: T.font.mono, fontWeight: 500 }}>{auto.cron}</span>
                            <span style={{ fontSize: 10, color: T.text3 }}>{auto.cronLabel}</span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <span style={{ fontSize: 10, color: T.text3, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>上次运行</span>
                            <span style={{ fontSize: 11, color: T.text1, fontFamily: T.font.mono }}>{auto.lastRun}</span>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                              <span style={{ width: 6, height: 6, borderRadius: "50%", background: statusColor }} />
                              <span style={{ fontSize: 10, color: statusColor }}>{runStatusLabel[auto.lastStatus] || auto.lastStatus} ({auto.lastDuration})</span>
                            </span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <span style={{ fontSize: 10, color: T.text3, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>下次运行</span>
                            <span style={{ fontSize: 11, color: auto.enabled ? T.text1 : T.text3, fontFamily: T.font.mono }}>{auto.nextRun}</span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <span style={{ fontSize: 10, color: T.text3, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>累计运行</span>
                            <span style={{ fontSize: 11, color: T.text1, fontFamily: T.font.mono }}>{auto.totalRuns.toLocaleString()}</span>
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                            <span style={{ fontSize: 10, color: T.text3, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>成功率</span>
                            <span style={{ fontSize: 11, color: auto.successRate >= 95 ? T.green : auto.successRate >= 80 ? T.yellow : T.red, fontFamily: T.font.mono, fontWeight: 600 }}>
                              {auto.successRate}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subTab === "history" && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border1}` }}>
            <SectionLabel>执行历史</SectionLabel>
          </div>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: T.font.sans, fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.border1}` }}>
                  {["时间", "任务", "状态", "耗时", "Token", "成本", "输出"].map(h => (
                    <th key={h} style={{
                      padding: "10px 14px", textAlign: "left", fontSize: 11, color: T.text3,
                      fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px", whiteSpace: "nowrap",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {automationHistory.length === 0 ? (
                  <tr><td colSpan={7} style={{ padding: 32, textAlign: "center", color: T.text3, fontSize: 12 }}>暂无执行记录</td></tr>
                ) : (
                  automationHistory.map((run, i) => {
                    const sc = run.status === "success" ? { bg: T.greenDim, color: T.green } : { bg: T.redDim, color: T.red };
                    return (
                      <tr key={run.id} style={{
                        borderBottom: `1px solid ${T.border1A08}`,
                        background: i % 2 === 0 ? "transparent" : T.bg3A30,
                      }}>
                        <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text2, whiteSpace: "nowrap" }}>{run.timestamp}</td>
                        <td style={{ padding: "9px 14px" }}><Badge color={T.blue}>{run.automationName}</Badge></td>
                        <td style={{ padding: "9px 14px" }}>
                          <span style={{
                            display: "inline-flex", alignItems: "center", gap: 4,
                            padding: "2px 8px", borderRadius: T.radius.sm,
                            background: sc.bg, color: sc.color, fontSize: 11, fontWeight: 500,
                          }}>{runStatusLabel[run.status] || run.status}</span>
                        </td>
                        <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text2 }}>{run.duration}</td>
                        <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text1 }}>{run.tokens}</td>
                        <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text1 }}>{run.cost}</td>
                        <td style={{ padding: "9px 14px", fontFamily: T.font.mono, color: T.text2, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{run.output}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
