import { useState } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge, RiskBadge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import { Card, SectionLabel, SubTabBar } from "./shared";
import { SKILLS } from "../../../data/skills";
import { TOOLS, AGENT_TOOL_BINDINGS, getToolById } from "../../../data/tools";
import { COMMANDS, COMMAND_CATEGORIES, AGENT_POLICIES, TENANT_POLICY } from "../../../data/agents";
import {
  preflightSkillBinding,
  getAvailableCommands,
} from "../../../utils/policyEngine";

/* ── Sub-tabs ─────────────────────────────────────────────── */

const SKILL_SUB_TABS = [
  { id: "skills", label: "已绑定技能", icon: Icons.puzzle },
  { id: "commands", label: "可用命令", icon: Icons.terminal },
];

const SKILL_SOURCE_LABELS = {
  platform: "平台",
  enterprise: "企业",
  community: "社区",
};

/* ── BindSkillModal ──────────────────────────────────────── */

function BindSkillModal({ agent, agentAllowedToolIds, onClose, onBind }) {
  const [selectedSkillId, setSelectedSkillId] = useState(null);

  const selectedSkill = SKILLS.find(s => s.id === selectedSkillId) || null;

  // Budget Preflight Calculation
  const boundSkillsData = agent.skills?.map(id => SKILLS.find(s => s.id === id)) || [];
  const existingSchemaBudget = boundSkillsData.reduce((acc, s) => acc + (s?.description?.length || 0), 0);
  const potentialSchemaBudget = selectedSkill ? existingSchemaBudget + (selectedSkill.description?.length || 0) : existingSchemaBudget;
  const isSchemaOverload = potentialSchemaBudget > 15000;

  const preflight = selectedSkill
    ? {
      ...preflightSkillBinding({
        skill: selectedSkill,
        agentId: agent.id,
        tenantPolicy: TENANT_POLICY,
        agentPolicy: AGENT_POLICIES.find(p => p.agentId === agent.id) || {},
        agentAllowedToolIds,
        toolCatalog: TOOLS,
      }),
      // Overwrite canBindActive if schema goes over budget
      canBindActive: !isSchemaOverload && preflightSkillBinding({
        skill: selectedSkill,
        agentId: agent.id,
        tenantPolicy: TENANT_POLICY,
        agentPolicy: AGENT_POLICIES.find(p => p.agentId === agent.id) || {},
        agentAllowedToolIds,
        toolCatalog: TOOLS,
      }).canBindActive
    }
    : null;

  const skillToolIds = preflight?.skillToolIds || [];
  const missingToolIds = preflight?.missingToolIds || [];

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
      display: "flex", alignItems: "center", justifyContent: "center",
      zIndex: 1000,
    }}>
      <div style={{
        background: T.bg2, borderRadius: T.radius.lg, border: `1px solid ${T.border1}`,
        width: 760, maxHeight: "85vh", display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}>
        {/* Modal header */}
        <div style={{
          padding: "20px 24px 16px", borderBottom: `1px solid ${T.border1}`,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {Icons.puzzle(18, T.blue)}
            <span style={{ fontSize: 16, fontWeight: 700, color: T.text0 }}>绑定技能</span>
          </div>
          <div onClick={onClose} style={{ cursor: "pointer", padding: 4 }}>
            {Icons.x(16, T.text2)}
          </div>
        </div>

        <div style={{ flex: 1, overflow: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Skill selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: T.text2 }}>选择要绑定的技能</label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, maxHeight: 200, overflow: "auto" }}>
              {SKILLS.map(sk => {
                const sel = selectedSkillId === sk.id;
                return (
                  <div
                    key={sk.id}
                    onClick={() => setSelectedSkillId(sk.id)}
                    style={{
                      padding: "10px 14px", borderRadius: T.radius.md, cursor: "pointer",
                      background: sel ? T.blueDim : T.bg3,
                      border: `1px solid ${sel ? T.blue : T.border2}`,
                      transition: "all 0.15s",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {sk.iconFn(14, sel ? T.blue : T.text3)}
                      <span style={{ fontSize: 12, fontWeight: 600, color: sel ? T.text0 : T.text1 }}>{sk.name}</span>
                      <RiskBadge level={sk.risk} />
                    </div>
                    <div style={{ fontSize: 10, color: T.text3, marginTop: 4, marginLeft: 22, lineHeight: 1.4 }}>
                      {sk.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preflight result panel */}
          {selectedSkill && preflight && (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {/* Left: Skill declared tools */}
                <div style={{ background: T.bg3, borderRadius: T.radius.md, padding: "14px 16px", border: `1px solid ${T.border2}` }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: T.text2, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                    {Icons.puzzle(12, T.text3)} 技能声明工具 ({skillToolIds.length})
                  </div>
                  {skillToolIds.length === 0 ? (
                    <span style={{ fontSize: 11, color: T.text3 }}>未声明任何工具</span>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      {skillToolIds.map(toolId => {
                        const tool = getToolById(toolId);
                        const isMissing = missingToolIds.includes(toolId);
                        const needsApproval = tool?.approvalRequired;
                        const color = isMissing ? T.red : needsApproval ? T.orange : T.green;
                        return (
                          <div key={toolId} style={{
                            display: "flex", alignItems: "center", gap: 6,
                            padding: "6px 10px", borderRadius: T.radius.sm,
                            background: isMissing ? T.red + "10" : needsApproval ? T.orange + "10" : T.green + "10",
                            border: `1px solid ${color}25`,
                          }}>
                            {isMissing ? Icons.x(12, T.red) : needsApproval ? Icons.alertTriangle(12, T.orange) : Icons.check(12, T.green)}
                            <span style={{ fontSize: 11, color: T.text1, fontWeight: 500 }}>{tool?.name || toolId}</span>
                            {needsApproval && <Badge color={T.orange} style={{ fontSize: 9 }}>需审批</Badge>}
                            {isMissing && <Badge color={T.red} style={{ fontSize: 9 }}>缺失</Badge>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Right: Agent current tools */}
                <div style={{ background: T.bg3, borderRadius: T.radius.md, padding: "14px 16px", border: `1px solid ${T.border2}` }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: T.text2, marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                    {Icons.bot(12, T.text3)} 智能体当前工具 ({agentAllowedToolIds.length})
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {agentAllowedToolIds.map(toolId => {
                      const tool = getToolById(toolId);
                      const isSkillRequired = skillToolIds.includes(toolId);
                      return (
                        <span key={toolId} style={{
                          padding: "3px 8px", borderRadius: T.radius.sm, fontSize: 10,
                          background: isSkillRequired ? T.green + "18" : T.bg4,
                          border: `1px solid ${isSkillRequired ? T.green + "40" : T.border2}`,
                          color: isSkillRequired ? T.green : T.text3,
                          fontWeight: isSkillRequired ? 600 : 400,
                        }}>
                          {tool?.name || toolId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Schema Overload Blocking Warning */}
              {isSchemaOverload && (
                <div style={{ padding: "14px 18px", background: T.red + "10", borderRadius: T.radius.md, border: `1px solid ${T.red}30` }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: T.red, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                    {Icons.alertTriangle(16, T.red)} 无法绑定 Skill: Schema 声明超载
                  </div>
                  <div style={{ fontSize: 12, color: T.text1, lineHeight: 1.6 }}>
                    当前 Agent 已挂载的 Skill Schema 描述总量将达 <span style={{ fontFamily: T.font.mono, fontWeight: 700, color: T.red }}>{potentialSchemaBudget.toLocaleString()}</span> 字符（硬上限为 15,000）。
                    强行装载将导致底层模型发生截断，部分 Skill 会永久失效不可用。
                  </div>
                  <div style={{ fontSize: 12, color: T.text2, marginTop: 10 }}>
                    建议治理措施：
                    <ul style={{ margin: "4px 0 0 20px", padding: 0 }}>
                      <li>卸载当前 Agent 中使用率较低的其他 Skill</li>
                      <li>修改本 Skill 的 description 为更精简的版本</li>
                      <li>分割 Agent 职责，避免单一 Agent 拥有过多超级 Skill</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Blockers */}
              {preflight.blockers.length > 0 && (
                <div style={{ padding: "12px 16px", background: T.red + "0C", borderRadius: T.radius.md, border: `1px solid ${T.red}25` }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.red, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                    {Icons.xCircle(14, T.red)} 拦截项 ({preflight.blockers.length})
                  </div>
                  {preflight.blockers.map((b, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 11, color: T.red, marginTop: i > 0 ? 6 : 0 }}>
                      <span style={{ flexShrink: 0, padding: "1px 5px", borderRadius: 3, background: T.red + "20", fontSize: 9, fontFamily: T.font.mono, fontWeight: 600, color: T.red, marginTop: 1 }}>
                        {b.code}
                      </span>
                      {b.message}
                    </div>
                  ))}
                </div>
              )}

              {/* Warnings */}
              {preflight.warnings.length > 0 && (
                <div style={{ padding: "12px 16px", background: T.orange + "0C", borderRadius: T.radius.md, border: `1px solid ${T.orange}25` }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.orange, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                    {Icons.alertTriangle(14, T.orange)} 警告项 ({preflight.warnings.length})
                  </div>
                  {preflight.warnings.map((w, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 11, color: T.orange, marginTop: i > 0 ? 6 : 0 }}>
                      <span style={{ flexShrink: 0, padding: "1px 5px", borderRadius: 3, background: T.orange + "20", fontSize: 9, fontFamily: T.font.mono, fontWeight: 600, color: T.orange, marginTop: 1 }}>
                        {w.code}
                      </span>
                      {w.message}
                    </div>
                  ))}
                </div>
              )}

              {/* Suggested actions */}
              {preflight.suggestedActions.length > 0 && (
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {preflight.suggestedActions.map((action, i) => (
                    <div key={i} style={{ padding: "6px 12px", borderRadius: T.radius.md, background: T.blue + "12", border: `1px solid ${T.blue}30`, fontSize: 11, color: T.blue, display: "flex", alignItems: "center", gap: 6 }}>
                      {Icons.info(12, T.blue)}
                      建议操作：{action.label}
                    </div>
                  ))}
                </div>
              )}

              {/* All clear */}
              {!isSchemaOverload && preflight.blockers.length === 0 && preflight.warnings.length === 0 && (
                <div style={{ padding: "10px 14px", background: T.green + "0C", borderRadius: T.radius.md, border: `1px solid ${T.green}25`, display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: T.green }}>
                  {Icons.check(14, T.green)} 预检通过，可以直接激活绑定
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal footer */}
        <div style={{ padding: "16px 24px", borderTop: `1px solid ${T.border1}`, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 10 }}>
          <Btn small onClick={onClose}>取消</Btn>
          {preflight && (
            <Btn primary small
              disabled={!preflight.canBindActive}
              onClick={() => preflight.canBindActive && onBind(selectedSkill, "active")}
              style={{ opacity: preflight.canBindActive ? 1 : 0.4, cursor: preflight.canBindActive ? "pointer" : "not-allowed" }}
            >
              {Icons.check(12, preflight.canBindActive ? "#fff" : T.text3)}{" "}立即激活绑定
            </Btn>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   CommandsPanel — 可用命令子 Tab
   ═══════════════════════════════════════════════════════════ */

function CommandsPanel({ agent, onGoBindSkill }) {
  const agentToolIds = AGENT_TOOL_BINDINGS[agent.id]?.tools || [];
  const commandResults = getAvailableCommands(agent, agentToolIds, COMMANDS);

  // Separate available vs unavailable
  const available = commandResults.filter(r => r.canExecute);
  const unavailable = commandResults.filter(r => !r.canExecute);

  const renderRow = ({ command: cmd, canExecute, missingSkills, missingTools }) => {
    const cat = COMMAND_CATEGORIES.find(c => c.id === cmd.category);
    const catIconFn = cat ? (Icons[cat.icon] || Icons.info) : Icons.info;

    return (
      <div
        key={cmd.id}
        style={{
          display: "flex", alignItems: "flex-start", gap: 12,
          padding: "13px 20px",
          borderBottom: `1px solid ${T.border1}`,
        }}
      >
        {/* slash */}
        <span style={{
          fontFamily: T.font.mono, fontSize: 13, fontWeight: 600,
          color: canExecute ? cmd.color : T.text3,
          minWidth: 100, paddingTop: 1,
        }}>
          {cmd.slash}
        </span>

        {/* name + description + issues */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: canExecute ? T.text0 : T.text2 }}>
            {cmd.name}
          </span>
          <span style={{ fontSize: 11, color: T.text3 }}>
            {cmd.description}
          </span>

          {/* Missing skills row */}
          {!canExecute && missingSkills.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginTop: 2 }}>
              <span style={{ fontSize: 10, color: T.red, fontWeight: 500 }}>缺少技能：</span>
              {missingSkills.map(sid => (
                <span key={sid} style={{
                  fontSize: 10, fontFamily: T.font.mono, color: T.red,
                  padding: "1px 6px", borderRadius: 3,
                  background: T.red + "18", border: `1px solid ${T.red}30`,
                }}>
                  {sid}
                </span>
              ))}
              {/* 去绑定 CTA */}
              <button
                onClick={onGoBindSkill}
                style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  padding: "2px 8px", borderRadius: 4,
                  background: T.blue + "18", border: `1px solid ${T.blue}40`,
                  color: T.blue, fontSize: 10, fontWeight: 600,
                  cursor: "pointer", fontFamily: "inherit",
                  transition: "all 0.12s",
                }}
              >
                {Icons.plus(9, T.blue)} 去绑定技能
              </button>
            </div>
          )}

          {/* Missing tools row */}
          {!canExecute && missingTools && missingTools.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              <span style={{ fontSize: 10, color: T.orange, fontWeight: 500 }}>缺少工具：</span>
              {missingTools.map(tid => (
                <span key={tid} style={{
                  fontSize: 10, fontFamily: T.font.mono, color: T.orange,
                  padding: "1px 6px", borderRadius: 3,
                  background: T.orange + "18", border: `1px solid ${T.orange}30`,
                }}>
                  {tid}
                </span>
              ))}
              <span style={{ fontSize: 10, color: T.text3 }}>→ 工具 Tab 中启用</span>
            </div>
          )}
        </div>

        {/* category badge */}
        {cat && (
          <Badge color={canExecute ? T.blue : T.text3} style={{ flexShrink: 0 }}>
            {catIconFn(10, canExecute ? T.blue : T.text3)} {cat.label}
          </Badge>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* Available commands */}
      {available.length > 0 && (
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
            可执行 ({available.length})
          </div>
          <Card style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {available.map(r => renderRow(r))}
            </div>
          </Card>
        </div>
      )}

      {/* Unavailable commands */}
      {unavailable.length > 0 && (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              条件未满足 ({unavailable.length})
            </div>
            <Badge color={T.red}>{unavailable.length} 个命令不可用</Badge>
          </div>
          <Card style={{ padding: 0, overflow: "hidden", opacity: 0.85 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {unavailable.map(r => renderRow(r))}
            </div>
          </Card>
        </div>
      )}

      {commandResults.length === 0 && (
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: 44 }}>
          {Icons.terminal(40, T.text3)}
          <span style={{ fontSize: 13, color: T.text2 }}>暂无可用命令</span>
        </Card>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   AgentSkillsTab — main export
   ═══════════════════════════════════════════════════════════ */

export default function AgentSkillsTab({ agent, boundSkills }) {
  const navigate = useNavigate();
  const [subTab, setSubTab] = useState("skills");
  const [showBindModal, setShowBindModal] = useState(false);
  const [localBindings, setLocalBindings] = useState({});

  const agentAllowedToolIds = AGENT_TOOL_BINDINGS[agent.id]?.tools || [];

  const skillBindings = boundSkills.map(skill => {
    const fullSkill = SKILLS.find(s => s.id === skill.id) || skill;
    const bindingStatus = localBindings[skill.id] || "active";
    return { skill, fullSkill, bindingStatus };
  });

  const handleBind = (skill, status) => {
    setLocalBindings(prev => ({ ...prev, [skill.id]: status }));
    setShowBindModal(false);
  };

  // Called from CommandsPanel when user clicks "去绑定技能"
  const handleGoBindSkill = () => {
    setSubTab("skills");
    setShowBindModal(true);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

      {/* Sub-tab bar */}
      <SubTabBar tabs={SKILL_SUB_TABS} active={subTab} onChange={setSubTab} />

      {/* ═══ 已绑技能 sub-tab ═══ */}
      {subTab === "skills" && (
        <>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <SectionLabel>已绑定技能</SectionLabel>
              <Badge color={T.blue}>{boundSkills.length} 个</Badge>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn small onClick={() => navigate("/skills")}>
                {Icons.list(12, T.text2)} 技能列表
              </Btn>
              <Btn primary small onClick={() => setShowBindModal(true)}>
                {Icons.plus(12, "#fff")} 绑定技能
              </Btn>
            </div>
          </div>

          {/* Skill cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {skillBindings.map(({ skill, fullSkill, bindingStatus }) => {
              const isPending = bindingStatus === "pending";
              const statusColor = isPending ? T.orange : T.green;
              const statusLabel = isPending ? "待审批" : "已绑定";
              return (
                <Card key={skill.id} style={{ padding: 0, overflow: "hidden", borderLeft: `3px solid ${statusColor}` }}>
                  <div style={{ padding: "16px 20px" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 34, height: 34, borderRadius: T.radius.sm, background: T.bg4, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {skill.iconFn(16, T.text2)}
                        </div>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: 14, fontWeight: 700, color: T.text0 }}>{skill.name}</span>
                            {fullSkill.version && (
                              <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>v{fullSkill.version}</span>
                            )}
                            {skill.missing && <Badge color={T.yellow}>目录缺失</Badge>}
                            <RiskBadge level={skill.risk} />
                            <Badge color={statusColor}>{statusLabel}</Badge>
                          </div>
                          <span style={{ fontSize: 12, color: T.text2 }}>{skill.desc || fullSkill.description}</span>
                          <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 10, color: T.text3 }}>
                              来源：{SKILL_SOURCE_LABELS[fullSkill.source] || fullSkill.source || "未知"}
                            </span>
                            <span style={{ fontSize: 10, color: T.text3 }}>·</span>
                            <span style={{ fontSize: 10, color: T.text3 }}>分类：{fullSkill.category || skill.cat || "未分类"}</span>
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <Btn small onClick={() => navigate(`/skills/${skill.id}`)}>
                          {Icons.eye(12, T.text2)} 查看详情
                        </Btn>
                        <Btn small onClick={() => { }}>{Icons.x(12, T.text2)} 解绑</Btn>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {/* ═══ 可用命令 sub-tab ═══ */}
      {subTab === "commands" && (
        <CommandsPanel agent={agent} onGoBindSkill={handleGoBindSkill} />
      )}

      {/* Bind Skill Modal */}
      {showBindModal && (
        <BindSkillModal
          agent={agent}
          agentAllowedToolIds={agentAllowedToolIds}
          onClose={() => setShowBindModal(false)}
          onBind={handleBind}
        />
      )}
    </div>
  );
}
