import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge, StatusDot } from "../../components/Badge";
import Btn from "../../components/Button";
import TabBar from "../../components/TabBar";
import { AGENTS, AGENT_MEMORY, DEFAULT_MEMORY, AGENT_AUTOMATIONS, AUTOMATION_HISTORY, SUBAGENT_HISTORY } from "../../data/agents";
import { SKILLS_CATALOG } from "../../data/skills";

// Tab components
import AgentOverviewTab from "./tabs/AgentOverviewTab";
import AgentSkillsTab from "./tabs/AgentSkillsTab";
import AgentMemoryTab from "./tabs/AgentMemoryTab";
import AgentEnvironmentTab from "./tabs/AgentEnvironmentTab";
import AgentPermissionsTab from "./tabs/AgentPermissionsTab";
import AgentActivityTab from "./tabs/AgentActivityTab";
import AgentAutomationTab from "./tabs/AgentAutomationTab";
import AgentOrchestrationTab from "./tabs/AgentOrchestrationTab";
import AgentSettingsTab from "./tabs/AgentSettingsTab";
import AgentToolsTab from "./tabs/AgentToolsTab";
import { getToolsForAgent } from "../../data/tools";

// ═════════════════════════════════════════════════════════════
// AgentDetailPage — Thin shell: header + tab bar + tab router
// ═════════════════════════════════════════════════════════════
export default function AgentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const agent = AGENTS.find(a => a.id === id);
  const [tab, setTab] = useState("overview");

  // ── Not found ────────────────────────────────────────────
  if (!agent) {
    return (
      <div style={{ padding: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ fontSize: 48, opacity: 0.15 }}>{Icons.bot(64, T.text3)}</div>
        <div style={{ fontSize: 16, color: T.text1, fontWeight: 600 }}>未找到智能体</div>
        <div style={{ fontSize: 13, color: T.text3 }}>ID "{id}" 未匹配任何已知智能体。</div>
        <Btn onClick={() => navigate("/agents")} style={{ marginTop: 8 }}>
          {Icons.arrowLeft(14, T.text1)} 返回智能体列表
        </Btn>
      </div>
    );
  }

  // ── Derived data ─────────────────────────────────────────
  const boundSkills = (agent.skills || []).map((sid) => {
    const skill = SKILLS_CATALOG.find((s) => s.id === sid);
    if (skill) return skill;
    return {
      id: sid,
      name: sid,
      desc: "技能定义在目录中缺失",
      risk: "medium",
      cat: "unknown",
      iconFn: Icons.puzzle,
      source: "unknown",
      reviewStatus: "unknown",
      permissions: [],
      missing: true,
    };
  });
  const memoryData = AGENT_MEMORY[agent.id] || DEFAULT_MEMORY;
  const automations = AGENT_AUTOMATIONS[agent.id] || [];
  const agentAutoHistory = AUTOMATION_HISTORY.filter(h => h.agentId === agent.id);
  const subAgentHistory = SUBAGENT_HISTORY[agent.id] || [];

  const statusColors = { running: T.green, suspended: T.yellow, stopped: T.text3 };
  const statusLabels = { running: "运行中", suspended: "已暂停", stopped: "已停止" };

  const agentToolData = getToolsForAgent(agent.id);
  const agentToolCount = agentToolData.enabled.length;

  // ── Tabs definition (9+1 tabs) ──────────────────────────────
  const tabs = [
    { id: "overview", label: "概览", icon: Icons.info },
    { id: "skills", label: "技能", icon: Icons.puzzle, badge: boundSkills.length || null },
    { id: "tools", label: "工具", icon: Icons.zap, badge: agentToolCount || null },
    { id: "orchestration", label: "SubAgent", icon: Icons.layers, badge: agent.orchestration?.allowedSubAgentTypes?.length || null },
    { id: "memory", label: "记忆", icon: Icons.brain, badge: memoryData.fileCount || null },
    { id: "environment", label: "环境", icon: Icons.box },
    { id: "permissions", label: "安全", icon: Icons.shield },
    { id: "automation", label: "定时任务", icon: Icons.calendar, badge: automations.filter(a => a.enabled).length || null },
    { id: "activity", label: "活动", icon: Icons.activity },
    { id: "settings", label: "设置", icon: Icons.settings },
  ];

  // ═════════════════════════════════════════════════════════
  // RENDER
  // ═════════════════════════════════════════════════════════
  return (
    <div style={{ fontFamily: T.font.sans, color: T.text1, minHeight: "100vh" }}>
      {/* ── Header ──────────────────────────────────────── */}
      <div style={{ padding: "20px 28px", display: "flex", alignItems: "center", gap: 14, borderBottom: `1px solid ${T.border1}`, flexWrap: "wrap" }}>
        <button
          onClick={() => navigate("/agents")}
          style={{
            background: T.bg3, border: `1px solid ${T.border2}`, borderRadius: T.radius.md,
            padding: "6px 10px", cursor: "pointer", display: "flex", alignItems: "center",
            color: T.text2, transition: "all 0.15s",
          }}
          title="返回智能体列表"
        >
          {Icons.arrowLeft(16, T.text2)}
        </button>

        <div style={{
          width: 38, height: 38, borderRadius: T.radius.md,
          background: agent.color + "18", border: `1px solid ${agent.color}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          {Icons.bot(20, agent.color)}
        </div>

        <div style={{ flex: "1 1 280px", minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minWidth: 0 }}>
            <span style={{ fontSize: 17, fontWeight: 700, color: T.text0 }}>{agent.name}</span>
            <StatusDot status={agent.status} size={8} />
            <Badge color={statusColors[agent.status]}>{statusLabels[agent.status]}</Badge>
          </div>
          <span style={{ fontSize: 12, color: T.text3, overflowWrap: "anywhere" }}>{agent.desc}</span>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {agent.status === "running" && (
            <Btn small onClick={() => { }}>
              {Icons.pause(12, T.text1)} 暂停
            </Btn>
          )}
          {agent.status === "suspended" && (
            <Btn small primary onClick={() => { }}>
              {Icons.play(11, "#fff")} 恢复
            </Btn>
          )}
          {agent.status === "stopped" && (
            <Btn small primary onClick={() => { }}>
              {Icons.play(11, "#fff")} 启动
            </Btn>
          )}
          <Btn small onClick={() => { }}>
            {Icons.refresh(12, T.text1)} 重启
          </Btn>
        </div>
      </div>

      {/* ── Tab Bar ─────────────────────────────────────── */}
      <TabBar tabs={tabs} active={tab} onChange={setTab} />

      {/* ── Tab Content ─────────────────────────────────── */}
      <div style={{ padding: "24px 28px", overflowX: "auto" }}>
        {tab === "overview" && <AgentOverviewTab agent={agent} />}
        {tab === "skills" && <AgentSkillsTab agent={agent} boundSkills={boundSkills} />}
        {tab === "tools" && <AgentToolsTab agent={agent} />}
        {tab === "memory" && <AgentMemoryTab agent={agent} memoryData={memoryData} />}
        {tab === "environment" && <AgentEnvironmentTab agent={agent} />}
        {tab === "permissions" && <AgentPermissionsTab agent={agent} boundSkills={boundSkills} />}
        {tab === "activity" && <AgentActivityTab agent={agent} />}
        {tab === "automation" && <AgentAutomationTab agent={agent} automations={automations} automationHistory={agentAutoHistory} />}
        {tab === "orchestration" && <AgentOrchestrationTab agent={agent} subAgentHistory={subAgentHistory} />}
        {tab === "settings" && <AgentSettingsTab agent={agent} />}
      </div>
    </div>
  );
}
