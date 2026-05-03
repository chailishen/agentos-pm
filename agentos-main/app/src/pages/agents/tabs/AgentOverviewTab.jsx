import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import { Card, SectionLabel, KV } from "./shared";
import { CHANNELS } from "../../../data/agents";

export default function AgentOverviewTab({ agent }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Agent info card */}
      <Card>
        <SectionLabel>智能体信息</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 }}>
          <KV label="智能体 ID" value={agent.id} mono />
          <KV label="模型" value={agent.model} mono />
          <KV label="模板" value={agent.environment.template} />
          <KV label="运行时长" value={agent.uptime} mono />
          <KV label="创建时间" value={agent.created} mono />
        </div>
      </Card>


      {/* 24h stats + concurrency */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
        {[
          { label: "任务数（24小时）", value: agent.tasks24h, icon: Icons.zap, color: T.blue },
          { label: "Token 用量（24小时）", value: agent.tokens24h, icon: Icons.activity, color: T.purple },
          { label: "成本（24小时）", value: agent.cost24h, icon: Icons.coins, color: T.yellow },
          {
            label: "活跃任务 / 最大并发",
            value: `${agent.concurrency?.activeTasks || 0} / ${agent.concurrency?.maxConcurrentTasks || 1}`,
            icon: Icons.layers, color: T.cyan,
          },
          { label: "活跃渠道", value: String((agent.channels || []).length), icon: Icons.link, color: T.green },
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

      {/* Channels detail */}
      {(agent.channels || []).length > 0 && (
        <Card>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <SectionLabel style={{ marginBottom: 0 }}>
              <span style={{ marginBottom: 0 }}>已绑定渠道</span>
            </SectionLabel>
            <span style={{ fontSize: 11, color: T.text3 }}>在“设置”页签编辑</span>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {agent.channels.map((ch, i) => {
              const chDef = CHANNELS.find(c => c.label === ch);
              return (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "10px 16px",
                  background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
                }}>
                  <span style={{ fontSize: 16 }}>{chDef?.emoji || ""}</span>
                  <span style={{ fontSize: 13, color: T.text0, fontWeight: 500 }}>{ch}</span>
                  <Badge color={T.green}>已启用</Badge>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}
