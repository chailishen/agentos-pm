import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { SECURITY_AUDIT_LOGS, AGENTS } from "../../data/agents";

const ACTION_TYPES = [
  { k: "all", l: "全部" },
  { k: "skill_exec", l: "Skill 执行" },
  { k: "file_op", l: "文件操作" },
  { k: "network_req", l: "网络请求" },
  { k: "permission_change", l: "权限变更" },
  { k: "config_change", l: "配置变更" },
];

const actionTypeLabels = {
  skill_exec: { label: "Skill 执行", color: T.blue, icon: Icons.zap },
  file_op: { label: "文件操作", color: T.purple, icon: Icons.file },
  network_req: { label: "网络请求", color: T.cyan, icon: Icons.globe },
  permission_change: { label: "权限变更", color: T.yellow, icon: Icons.lock },
  config_change: { label: "配置变更", color: T.orange, icon: Icons.settings },
};

const resultStyles = {
  success: { bg: T.greenDim, color: T.green, border: T.greenDim, label: "成功" },
  blocked: { bg: T.redDim, color: T.red, border: T.redDim, label: "已拦截" },
  failed: { bg: T.yellowDim, color: T.orange, border: T.yellowDim, label: "失败" },
};

function DetailPanel({ log, onClose }) {
  const at = actionTypeLabels[log.actionType] || actionTypeLabels.skill_exec;
  const rs = resultStyles[log.result] || resultStyles.success;

  return (
    <div style={{
      position: "fixed", top: 0, right: 0, bottom: 0, width: 480,
      background: T.bg1, borderLeft: `1px solid ${T.border1}`,
      zIndex: 1000, display: "flex", flexDirection: "column",
      animation: "slideIn 0.25s ease",
      boxShadow: `0 0 32px color-mix(in srgb, ${T.bg0} 80%, transparent)`,
    }}>
      {/* Panel header */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 20px", borderBottom: `1px solid ${T.border1}`,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: T.radius.sm,
            background: at.color + "18", display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {at.icon(16, at.color)}
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>日志详情</div>
            <div style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{log.id}</div>
          </div>
        </div>
        <button onClick={onClose} style={{
          background: T.bg3, border: `1px solid ${T.border2}`, borderRadius: T.radius.sm,
          padding: "6px 8px", cursor: "pointer", display: "flex", alignItems: "center",
        }}>
          {Icons.x(14, T.text2)}
        </button>
      </div>

      {/* Panel content */}
      <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Basic info */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10,
        }}>
          {[
            { label: "时间", value: log.timestamp },
            { label: "Agent", value: log.agentName },
            { label: "任务 ID", value: log.taskId || "—" },
            { label: "操作类型", value: at.label },
          ].map((item, i) => (
            <div key={i} style={{
              padding: "10px 12px", background: T.bg2, borderRadius: T.radius.md,
              border: `1px solid ${T.border1}`,
            }}>
              <div style={{ fontSize: 10, color: T.text3, fontWeight: 500, marginBottom: 3 }}>{item.label}</div>
              <div style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* Result */}
        <div style={{
          padding: "12px 14px", borderRadius: T.radius.md,
          background: rs.bg, border: `1px solid ${rs.border}`,
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            padding: "3px 10px", borderRadius: T.radius.sm,
            background: rs.color + "20", color: rs.color,
            fontSize: 12, fontWeight: 600,
          }}>{rs.label}</span>
          {log.riskFlag && (
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: T.red }}>
              {Icons.alertTriangle(12, T.red)} 风险标记
            </span>
          )}
        </div>

        {/* Detail JSON */}
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 8 }}>操作详情</div>
          <div style={{
            background: T.bg0, borderRadius: T.radius.md, border: `1px solid ${T.border1}`,
            padding: "14px 16px", fontFamily: T.font.mono, fontSize: 12, lineHeight: 1.8,
            color: T.text1, whiteSpace: "pre-wrap", wordBreak: "break-all",
          }}>
            {JSON.stringify(log.detail, null, 2)}
          </div>
        </div>

        {/* Contextual info based on action type */}
        {log.actionType === "skill_exec" && log.detail.tokens && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 8 }}>执行指标</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
              {[
                { label: "Skill", value: log.detail.skill, color: T.blue },
                { label: "耗时", value: log.detail.duration, color: T.yellow },
                { label: "Tokens", value: log.detail.tokens?.toLocaleString(), color: T.purple },
              ].map((m, i) => (
                <div key={i} style={{
                  padding: "10px 12px", background: T.bg2, borderRadius: T.radius.md,
                  border: `1px solid ${T.border1}`, textAlign: "center",
                }}>
                  <div style={{ fontSize: 10, color: T.text3, marginBottom: 3 }}>{m.label}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: m.color, fontFamily: T.font.mono }}>{m.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {log.actionType === "network_req" && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 8 }}>网络请求详情</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { label: "目标", value: log.detail.target },
                { label: "方法", value: log.detail.method },
                ...(log.detail.path ? [{ label: "路径", value: log.detail.path }] : []),
                ...(log.detail.reason ? [{ label: "拦截原因", value: log.detail.reason }] : []),
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center",
                  padding: "8px 12px", background: T.bg2, borderRadius: T.radius.sm,
                  border: `1px solid ${T.border1}`,
                }}>
                  <span style={{ width: 70, fontSize: 11, color: T.text3, fontWeight: 500, flexShrink: 0 }}>{item.label}</span>
                  <span style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {log.actionType === "file_op" && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 8 }}>文件操作详情</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                { label: "操作", value: log.detail.operation },
                { label: "路径", value: log.detail.path },
                ...(log.detail.size ? [{ label: "大小", value: log.detail.size }] : []),
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center",
                  padding: "8px 12px", background: T.bg2, borderRadius: T.radius.sm,
                  border: `1px solid ${T.border1}`,
                }}>
                  <span style={{ width: 50, fontSize: 11, color: T.text3, fontWeight: 500, flexShrink: 0 }}>{item.label}</span>
                  <span style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {(log.actionType === "permission_change" || log.actionType === "config_change") && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: T.text0, marginBottom: 8 }}>变更详情</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{
                display: "flex", alignItems: "center",
                padding: "8px 12px", background: T.bg2, borderRadius: T.radius.sm,
                border: `1px solid ${T.border1}`,
              }}>
                <span style={{ width: 60, fontSize: 11, color: T.text3, fontWeight: 500, flexShrink: 0 }}>字段</span>
                <span style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>{log.detail.field}</span>
              </div>
              <div style={{
                padding: "10px 12px", background: T.bg2, borderRadius: T.radius.sm,
                border: `1px solid ${T.border1}`,
              }}>
                <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 6 }}>变更前</div>
                <div style={{ fontSize: 12, color: T.red, fontFamily: T.font.mono }}>
                  {typeof log.detail.from === "object" ? JSON.stringify(log.detail.from) : String(log.detail.from)}
                </div>
              </div>
              <div style={{
                padding: "10px 12px", background: T.bg2, borderRadius: T.radius.sm,
                border: `1px solid ${T.border1}`,
              }}>
                <div style={{ fontSize: 11, color: T.text3, fontWeight: 500, marginBottom: 6 }}>变更后</div>
                <div style={{ fontSize: 12, color: T.green, fontFamily: T.font.mono }}>
                  {typeof log.detail.to === "object" ? JSON.stringify(log.detail.to) : String(log.detail.to)}
                </div>
              </div>
              {log.detail.operator && (
                <div style={{
                  display: "flex", alignItems: "center",
                  padding: "8px 12px", background: T.bg2, borderRadius: T.radius.sm,
                  border: `1px solid ${T.border1}`,
                }}>
                  <span style={{ width: 60, fontSize: 11, color: T.text3, fontWeight: 500, flexShrink: 0 }}>操作人</span>
                  <span style={{ fontSize: 12, color: T.text1, fontFamily: T.font.mono }}>{log.detail.operator}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuditLogPage() {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [agentFilter, setAgentFilter] = useState("all");
  const [riskOnly, setRiskOnly] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);

  const filtered = SECURITY_AUDIT_LOGS.filter(log => {
    if (actionFilter !== "all" && log.actionType !== actionFilter) return false;
    if (agentFilter !== "all" && log.agentId !== agentFilter) return false;
    if (riskOnly && !log.riskFlag) return false;
    if (search) {
      const s = search.toLowerCase();
      const match = log.id.toLowerCase().includes(s)
        || log.agentName.toLowerCase().includes(s)
        || (log.taskId && log.taskId.toLowerCase().includes(s))
        || JSON.stringify(log.detail).toLowerCase().includes(s);
      if (!match) return false;
    }
    return true;
  });

  const uniqueAgents = [...new Map(SECURITY_AUDIT_LOGS.map(l => [l.agentId, { id: l.agentId, name: l.agentName }])).values()];

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>审计日志</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            共 {SECURITY_AUDIT_LOGS.length} 条记录 · 筛选后 {filtered.length} 条
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn small onClick={() => {
            const headers = ["ID", "Timestamp", "Agent ID", "Agent", "Task ID", "Action Type", "Result", "Risk Flag", "Detail"];
            const rows = filtered.map(l => [
              l.id, l.timestamp, l.agentId, l.agentName, l.taskId || "",
              l.actionType, l.result, l.riskFlag ? "Y" : "N",
              JSON.stringify(l.detail).replace(/"/g, '""'),
            ]);
            const csv = [headers.join(","), ...rows.map(r => r.map(c => `"${c}"`).join(","))].join("\n");
            const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a"); a.href = url;
            a.download = `audit-log-${new Date().toISOString().slice(0, 10)}.csv`;
            a.click(); URL.revokeObjectURL(url);
          }}>
            {Icons.download(13, T.text1)} 导出 CSV
          </Btn>
          <Btn small onClick={() => {
            const json = JSON.stringify(filtered, null, 2);
            const blob = new Blob([json], { type: "application/json;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a"); a.href = url;
            a.download = `audit-log-${new Date().toISOString().slice(0, 10)}.json`;
            a.click(); URL.revokeObjectURL(url);
          }}>
            {Icons.download(13, T.text1)} 导出 JSON
          </Btn>
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
        {/* Search + risk toggle */}
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{
            flex: 1, maxWidth: 360, display: "flex", alignItems: "center", gap: 8,
            padding: "8px 14px", background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
          }}>
            {Icons.search(14, T.text3)}
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="搜索日志 ID、Agent、任务 ID..."
              style={{ background: "none", border: "none", outline: "none", color: T.text1, fontSize: 13, width: "100%", fontFamily: T.font.sans }}
            />
          </div>

          {/* Agent filter */}
          <select
            value={agentFilter} onChange={e => setAgentFilter(e.target.value)}
            style={{
              padding: "8px 12px", borderRadius: T.radius.md,
              background: T.bg2, border: `1px solid ${T.border1}`,
              color: T.text1, fontSize: 12, fontFamily: T.font.sans,
              outline: "none", cursor: "pointer",
            }}
          >
            <option value="all">全部 Agent</option>
            {uniqueAgents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>

          {/* Risk only toggle */}
          <button onClick={() => setRiskOnly(!riskOnly)} style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "7px 14px", borderRadius: T.radius.md,
            background: riskOnly ? T.redDim : T.bg2,
            border: `1px solid ${riskOnly ? T.red + "40" : T.border1}`,
            color: riskOnly ? T.red : T.text2, fontSize: 12, cursor: "pointer",
            fontFamily: T.font.sans, fontWeight: riskOnly ? 600 : 400, transition: "all 0.15s",
          }}>
            {Icons.alertTriangle(13, riskOnly ? T.red : T.text3)} 仅风险标记
          </button>
        </div>

        {/* Action type filters */}
        <div style={{ display: "flex", gap: 4, padding: 3, background: T.bg2, borderRadius: T.radius.md, border: `1px solid ${T.border1}`, width: "fit-content" }}>
          {ACTION_TYPES.map(f => (
            <button key={f.k} onClick={() => setActionFilter(f.k)} style={{
              padding: "5px 12px", borderRadius: 5, border: "none",
              background: actionFilter === f.k ? T.bg4 : "transparent",
              color: actionFilter === f.k ? T.text0 : T.text3,
              fontSize: 12, cursor: "pointer", fontFamily: T.font.sans,
              fontWeight: actionFilter === f.k ? 600 : 400, transition: "all 0.15s",
            }}>{f.l}</button>
          ))}
        </div>
      </div>

      {/* Audit Log Table */}
      <div style={{ background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg, overflow: "hidden" }}>
        {/* Table header */}
        <div style={{
          display: "grid", gridTemplateColumns: "140px 120px 100px 1fr 80px 60px 40px",
          padding: "10px 22px", borderBottom: `1px solid ${T.border1}`,
          fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase", letterSpacing: "0.05em",
        }}>
          <span>时间戳</span><span>Agent</span><span>操作类型</span><span>操作详情</span><span>结果</span><span>风险</span><span></span>
        </div>

        {/* Table rows */}
        {filtered.length === 0 ? (
          <div style={{ padding: "48px 22px", textAlign: "center", color: T.text3, fontSize: 13 }}>
            {Icons.search(24, T.text3)}
            <div style={{ marginTop: 12 }}>没有匹配的审计日志</div>
          </div>
        ) : filtered.map((log, i) => {
          const at = actionTypeLabels[log.actionType] || actionTypeLabels.skill_exec;
          const rs = resultStyles[log.result] || resultStyles.success;

          let summaryText = "";
          if (log.actionType === "skill_exec") summaryText = `${log.detail.skill} → ${log.detail.script}`;
          else if (log.actionType === "file_op") summaryText = `${log.detail.operation}: ${log.detail.path}`;
          else if (log.actionType === "network_req") summaryText = `${log.detail.method} ${log.detail.target}`;
          else if (log.actionType === "permission_change") summaryText = `${log.detail.field} 由 ${log.detail.operator} 修改`;
          else if (log.actionType === "config_change") summaryText = `${log.detail.field}: ${log.detail.from} → ${log.detail.to}`;

          return (
            <div key={log.id}
              onClick={() => setSelectedLog(log)}
              style={{
                display: "grid", gridTemplateColumns: "140px 120px 100px 1fr 80px 60px 40px",
                padding: "12px 22px", borderBottom: i < filtered.length - 1 ? `1px solid ${T.border1}` : "none",
                cursor: "pointer", alignItems: "center", transition: "background 0.15s",
                animation: `slideRight 0.3s ease ${i * 0.03}s both`,
                background: log.riskFlag ? T.redDimA15 : "transparent",
              }}
              onMouseEnter={e => e.currentTarget.style.background = log.riskFlag ? T.redDimA30 : T.bg3}
              onMouseLeave={e => e.currentTarget.style.background = log.riskFlag ? T.redDimA15 : "transparent"}
            >
              {/* Timestamp */}
              <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text2 }}>
                {log.timestamp.split(" ")[1]}
                <div style={{ fontSize: 10, color: T.text3, marginTop: 1 }}>{log.timestamp.split(" ")[0]}</div>
              </span>

              {/* Agent */}
              <span style={{ fontSize: 12, color: T.text1, fontWeight: 500 }}>
                {log.agentName}
              </span>

              {/* Action type badge */}
              <Badge color={at.color}>
                {at.icon(11, at.color)} {at.label}
              </Badge>

              {/* Detail summary */}
              <span style={{
                fontSize: 12, fontFamily: T.font.mono, color: T.text2,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0,
              }}>
                {summaryText}
              </span>

              {/* Result */}
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                padding: "2px 8px", borderRadius: T.radius.sm,
                background: rs.bg, color: rs.color, border: `1px solid ${rs.border}`,
                fontSize: 11, fontWeight: 500, whiteSpace: "nowrap",
              }}>
                {rs.label}
              </span>

              {/* Risk flag */}
              <span style={{ display: "flex", justifyContent: "center" }}>
                {log.riskFlag && Icons.alertTriangle(14, T.red)}
              </span>

              {/* Chevron */}
              <span style={{ display: "flex", justifyContent: "flex-end" }}>
                {Icons.chevRight(14, T.text3)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Detail panel overlay */}
      {selectedLog && (
        <>
          <div
            onClick={() => setSelectedLog(null)}
            style={{
              position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
              background: "color-mix(in srgb, var(--bg0) 65%, transparent)",
              zIndex: 999,
            }}
          />
          <DetailPanel log={selectedLog} onClose={() => setSelectedLog(null)} />
        </>
      )}
    </div>
  );
}
