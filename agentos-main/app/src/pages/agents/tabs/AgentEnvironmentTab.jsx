import { useState, useEffect, useRef, useCallback } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import { Card, SectionLabel, KV, MiniGauge, SparkLine, SubTabBar } from "./shared";
import { SANDBOX_HISTORY, AGENT_MEMORY, DEFAULT_MEMORY } from "../../../data/agents";

export default function AgentEnvironmentTab({ agent }) {
  const [envSubTab, setEnvSubTab] = useState("overview");

  // Live metrics simulation
  const [metrics, setMetrics] = useState(() => ({ cpu: agent?.cpu || 0, mem: agent?.mem || 0, net: 24, disk: 41 }));
  const [cpuHistory, setCpuHistory] = useState([]);
  const [memHistory, setMemHistory] = useState([]);

  // Terminal state
  const [termHistory, setTermHistory] = useState(SANDBOX_HISTORY);
  const [termInput, setTermInput] = useState("");
  const termEndRef = useRef(null);

  const isRunning = agent.status === "running";
  const isSuspended = agent.status === "suspended";

  const statusLabels = { running: "运行中", suspended: "已暂停", stopped: "已停止" };

  // Initialize metrics and history when agent changes
  useEffect(() => {
    if (!agent) return;
    const jitter = (base, range) => Math.max(0, Math.min(100, base + Math.round((Math.random() - 0.5) * range)));
    const timer = setTimeout(() => {
      setMetrics({ cpu: agent.cpu, mem: agent.mem, net: 24, disk: 41 });
      setCpuHistory(Array.from({ length: 20 }, () => jitter(agent.cpu, 15)));
      setMemHistory(Array.from({ length: 20 }, () => jitter(agent.mem, 8)));
    }, 0);
    return () => clearTimeout(timer);
  }, [agent?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!agent || agent.status !== "running") return;
    const jitter = (base, range) => Math.max(0, Math.min(100, base + Math.round((Math.random() - 0.5) * range)));
    const interval = setInterval(() => {
      setMetrics(prev => {
        const cpu = jitter(prev.cpu, 12);
        const mem = jitter(prev.mem, 6);
        const net = jitter(prev.net, 18);
        const disk = jitter(prev.disk, 3);
        setCpuHistory(h => [...h.slice(-29), cpu]);
        setMemHistory(h => [...h.slice(-29), mem]);
        return { cpu, mem, net, disk };
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [agent?.id, agent?.status]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    termEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [termHistory]);

  const handleTermSubmit = useCallback((e) => {
    e.preventDefault();
    if (!termInput.trim()) return;
    const cmd = termInput.trim();
    setTermHistory(prev => [
      ...prev,
      { type: "cmd", text: `$ ${cmd}` },
      { type: "out", text: `[沙箱] 已执行命令：${cmd}\n进程已退出，状态码 0` },
    ]);
    setTermInput("");
  }, [termInput]);

  // Memory data for file browser
  const memoryData = AGENT_MEMORY[agent.id] || DEFAULT_MEMORY;
  const memTopFiles = (memoryData.files || []).filter(f => !f.name.startsWith("  ") && f.type === "file").slice(0, 3);
  const sandboxFiles = [
    { name: "workspace/", type: "dir", size: "--", modified: "刚刚" },
    { name: "  memory/", type: "dir", size: memoryData.totalSize || "--", modified: memoryData.lastUpdated || "--" },
    ...memTopFiles.map(f => ({ name: `    ${f.name}`, type: "file", size: f.size, modified: f.modified })),
    { name: "  files/", type: "dir", size: "--", modified: "2 分钟前" },
    { name: "    sales-q4.csv", type: "file", size: "4.2 MB", modified: "14:30" },
    { name: "    analysis.json", type: "file", size: "128 KB", modified: "14:32" },
    { name: "  charts/", type: "dir", size: "--", modified: "14:32" },
    { name: "    revenue_trend.png", type: "file", size: "340 KB", modified: "14:32" },
    { name: "  output/", type: "dir", size: "--", modified: "14:32" },
    { name: "    Q4_Sales_Analysis.pdf", type: "file", size: "2.4 MB", modified: "14:32" },
  ];

  const containerInfo = [
    { label: "容器 ID", value: `ctr-${agent.id.replace("agt-", "")}` },
    { label: "镜像", value: `agentos/${agent.environment.template}:latest` },
    { label: "运行时", value: "gVisor (runsc)" },
    { label: "vCPU", value: "2 核" },
    { label: "内存上限", value: "4 GB" },
    { label: "磁盘配额", value: "10 GB" },
    { label: "网络", value: "出站受限" },
    { label: "PID 命名空间", value: "隔离" },
  ];

  const envSubTabs = [
    { id: "overview", label: "概览", icon: Icons.activity },
    { id: "terminal", label: "终端", icon: Icons.terminal },
    { id: "files", label: "文件", icon: Icons.folder },
    ...(["base-browser", "finance"].includes(agent.environment?.template)
      ? [{ id: "browser", label: "浏览器", icon: Icons.globe }] : []),
    ...(agent.environment?.template === "code-dev"
      ? [{ id: "ide", label: "IDE", icon: Icons.code }] : []),
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Status bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SectionLabel>环境</SectionLabel>
          <Badge color={isRunning ? T.green : isSuspended ? T.yellow : T.text3}>
            {isRunning ? "容器运行中" : isSuspended ? "容器已暂停" : "容器已停止"}
          </Badge>
          <Badge color={T.purple}>{agent.environment?.template || "base"}</Badge>
        </div>
      </div>

      <SubTabBar tabs={envSubTabs} active={envSubTab} onChange={setEnvSubTab} />

      {/* ── Sub-tab: Overview ── */}
      {envSubTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Card>
            <SectionLabel>实时资源仪表</SectionLabel>
            <div style={{ display: "flex", justifyContent: "space-around", padding: "10px 0", opacity: isRunning ? 1 : 0.35 }}>
              <MiniGauge value={isRunning ? metrics.cpu : 0} label="CPU" color={T.blue} />
              <MiniGauge value={isRunning ? metrics.mem : 0} label="内存" color={T.purple} />
              <MiniGauge value={isRunning ? metrics.net : 0} label="网络" color={T.green} />
              <MiniGauge value={isRunning ? metrics.disk : 0} label="磁盘" color={T.orange} />
            </div>
            {!isRunning && (
              <div style={{ textAlign: "center", padding: "8px 0 4px", fontSize: 12, color: T.text3 }}>
                {isSuspended ? "智能体已暂停，仪表已暂停更新" : "智能体已停止，暂无可用指标"}
              </div>
            )}
          </Card>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Card>
              <SparkLine data={isRunning ? cpuHistory : []} color={T.blue} label="CPU 历史" width={400} height={80} />
              {!isRunning && <div style={{ height: 80, display: "flex", alignItems: "center", justifyContent: "center", color: T.text3, fontSize: 12 }}>无数据</div>}
            </Card>
            <Card>
              <SparkLine data={isRunning ? memHistory : []} color={T.purple} label="内存历史" width={400} height={80} />
              {!isRunning && <div style={{ height: 80, display: "flex", alignItems: "center", justifyContent: "center", color: T.text3, fontSize: 12 }}>无数据</div>}
            </Card>
          </div>

          <Card>
            <SectionLabel>容器信息</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
              {containerInfo.map((ci, i) => <KV key={i} label={ci.label} value={ci.value} mono />)}
            </div>
          </Card>

          {/* Lifecycle */}
          <Card>
            <SectionLabel>生命周期</SectionLabel>
            <div style={{ display: "flex", gap: 24 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: 180 }}>
                <KV label="当前状态" value={statusLabels[agent.status]} />
                <KV label="自动挂起" value={agent.lifecycle?.autoSuspend?.enabled ? `空闲 ${agent.lifecycle.autoSuspend.idleMinutes} 分钟后` : "已关闭"} />
                <KV label="自动唤醒" value={agent.lifecycle?.autoWake?.enabled ? "收到消息或定时任务触发" : "已关闭"} />
                <KV label="存储卷持久化" value={agent.lifecycle?.volumePersistence ? "已启用" : "已关闭"} />
              </div>
              <div style={{ flex: 1 }}>
                {(agent.lifecycle?.stateHistory || []).map((entry, i, arr) => {
                  const stateColors = { created: T.blue, running: T.green, suspended: T.yellow, stopped: T.text3, destroyed: T.red };
                  const stateLabelsMap = { created: "已创建", running: "运行中", suspended: "已暂停", stopped: "已停止", destroyed: "已销毁" };
                  const isLast = i === arr.length - 1;
                  return (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 20 }}>
                        <div style={{
                          width: 12, height: 12, borderRadius: "50%",
                          background: stateColors[entry.state] || T.text3,
                          boxShadow: isLast ? `0 0 8px ${(stateColors[entry.state] || T.text3)}40` : "none",
                          border: isLast ? `2px solid ${stateColors[entry.state] || T.text3}` : "none",
                          flexShrink: 0,
                        }} />
                        {!isLast && <div style={{ width: 2, height: 28, background: T.border2, margin: "4px 0" }} />}
                      </div>
                      <div style={{ paddingBottom: isLast ? 0 : 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <Badge color={stateColors[entry.state] || T.text3}>{stateLabelsMap[entry.state] || entry.state}</Badge>
                          <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{entry.timestamp}</span>
                        </div>
                        <div style={{ fontSize: 11, color: T.text2, marginTop: 4 }}>
                          {entry.actor}{entry.note ? ` — ${entry.note}` : ""}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* ── Sub-tab: Terminal ── */}
      {envSubTab === "terminal" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {!isRunning && (
            <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 48 }}>
              {Icons.terminal(48, T.text3)}
              <div style={{ fontSize: 15, color: T.text2, fontWeight: 600 }}>终端不可用</div>
              <div style={{ fontSize: 12, color: T.text3 }}>
                {isSuspended ? "恢复智能体后可访问终端" : "启动智能体后可访问终端"}
              </div>
              <Btn primary onClick={() => {}}>{Icons.play(11, "#fff")} {isSuspended ? "恢复" : "启动"} 智能体</Btn>
            </Card>
          )}
          {isRunning && (
            <Card style={{ padding: 0, overflow: "hidden" }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "10px 14px", background: T.bg3, borderBottom: `1px solid ${T.border1}`,
              }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57", border: "1px solid #E0443E" }} />
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E", border: "1px solid #DEA123" }} />
                <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840", border: "1px solid #1AAB29" }} />
                <span style={{ flex: 1, textAlign: "center", fontSize: 11, color: T.text3, fontWeight: 500 }}>
                  sandbox@{agent.id} ~ /workspace
                </span>
              </div>
              <div style={{ background: T.bg0, padding: "12px 14px", maxHeight: 400, overflowY: "auto", fontFamily: T.font.mono, fontSize: 12, lineHeight: 1.7 }}>
                {termHistory.map((line, i) => (
                  <div key={i} style={{ whiteSpace: "pre-wrap", wordBreak: "break-all", color: line.type === "cmd" ? T.green : T.text2, fontWeight: line.type === "cmd" ? 600 : 400 }}>
                    {line.text}
                  </div>
                ))}
                <div ref={termEndRef} />
              </div>
              <form onSubmit={handleTermSubmit} style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "8px 14px", background: T.bg1, borderTop: `1px solid ${T.border1}`,
              }}>
                <span style={{ color: T.green, fontFamily: T.font.mono, fontSize: 12, fontWeight: 600 }}>$</span>
                <input
                  value={termInput} onChange={e => setTermInput(e.target.value)}
                  placeholder="输入命令..."
                  style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: T.text0, fontFamily: T.font.mono, fontSize: 12 }}
                />
                <Btn small primary type="submit">运行</Btn>
              </form>
            </Card>
          )}
        </div>
      )}

      {/* ── Sub-tab: Files ── */}
      {envSubTab === "files" && (
        <Card>
          <SectionLabel>文件浏览器 — /workspace</SectionLabel>
          <div style={{ background: T.bg1, borderRadius: T.radius.md, border: `1px solid ${T.border1}`, overflow: "hidden" }}>
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 100px 120px",
              padding: "8px 14px", borderBottom: `1px solid ${T.border1}`,
              fontSize: 11, color: T.text3, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px",
            }}>
              <span>名称</span><span>大小</span><span>修改时间</span>
            </div>
            {sandboxFiles.map((f, i) => (
              <div key={i} style={{
                display: "grid", gridTemplateColumns: "1fr 100px 120px",
                padding: "7px 14px", borderBottom: `1px solid ${T.border1A08}`,
                fontSize: 12, fontFamily: T.font.mono, color: T.text1,
                background: i % 2 === 0 ? "transparent" : T.bg2A40,
              }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  {f.type === "dir" ? Icons.folder(13, T.yellow) : Icons.file(13, T.text3)}
                  <span style={{ color: f.type === "dir" ? T.yellow : T.text1 }}>{f.name.trim()}</span>
                </span>
                <span style={{ color: T.text3 }}>{f.size}</span>
                <span style={{ color: T.text3 }}>{f.modified}</span>
              </div>
            ))}
          </div>
          {!isRunning && (
            <div style={{ marginTop: 12, padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md, display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: T.text2 }}>
              {Icons.info(14, T.blue)} 文件会持久化到存储卷，即使容器未运行也可访问。
            </div>
          )}
        </Card>
      )}

      {/* ── Sub-tab: Browser ── */}
      {envSubTab === "browser" && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "10px 14px", background: T.bg3, borderBottom: `1px solid ${T.border1}`,
          }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57", border: "1px solid #E0443E" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E", border: "1px solid #DEA123" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840", border: "1px solid #1AAB29" }} />
            <div style={{ flex: 1, padding: "4px 12px", borderRadius: T.radius.md, background: T.bg1, border: `1px solid ${T.border2}`, fontSize: 12, fontFamily: T.font.mono, color: T.text2 }}>
              https://localhost:6080/vnc.html
            </div>
            <Btn small onClick={() => {}}>{Icons.refresh(12, T.text1)}</Btn>
          </div>
          <div style={{ height: 480, background: T.bg0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
            {isRunning ? (
              <>
                {Icons.globe(48, T.blue)}
                <span style={{ fontSize: 14, color: T.text1, fontWeight: 600 }}>浏览器预览</span>
                <span style={{ fontSize: 12, color: T.text3 }}>通过 noVNC 连接沙箱内运行的 Chromium</span>
                <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>ws://{agent.id}.sandbox.local:6080</span>
              </>
            ) : (
              <>
                {Icons.globe(48, T.text3)}
                <span style={{ fontSize: 14, color: T.text2, fontWeight: 600 }}>浏览器不可用</span>
                <span style={{ fontSize: 12, color: T.text3 }}>{isSuspended ? "恢复智能体后可访问浏览器" : "启动智能体后可访问浏览器"}</span>
                <Btn primary onClick={() => {}}>{Icons.play(11, "#fff")} {isSuspended ? "恢复" : "启动"} 智能体</Btn>
              </>
            )}
          </div>
        </Card>
      )}

      {/* ── Sub-tab: IDE ── */}
      {envSubTab === "ide" && (
        <Card style={{ padding: 0, overflow: "hidden" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            padding: "10px 14px", background: T.bg3, borderBottom: `1px solid ${T.border1}`,
          }}>
            {Icons.code(16, T.purple)}
            <span style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>VS Code（code-server）</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>端口 8443</span>
            <Btn small onClick={() => {}}>{Icons.link(12, T.text1)} 新标签页打开</Btn>
          </div>
          <div style={{ height: 520, background: "#1E1E1E", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
            {isRunning ? (
              <>
                {Icons.terminal(48, T.purple)}
                <span style={{ fontSize: 14, color: T.text1, fontWeight: 600 }}>桌面 IDE</span>
                <span style={{ fontSize: 12, color: T.text3 }}>code-server 运行地址：https://{agent.id}.sandbox.local:8443</span>
              </>
            ) : (
              <>
                {Icons.code(48, T.text3)}
                <span style={{ fontSize: 14, color: T.text2, fontWeight: 600 }}>IDE 不可用</span>
                <span style={{ fontSize: 12, color: T.text3 }}>{isSuspended ? "恢复智能体后可访问 IDE" : "启动智能体后可访问 IDE"}</span>
                <Btn primary onClick={() => {}}>{Icons.play(11, "#fff")} {isSuspended ? "恢复" : "启动"} 智能体</Btn>
              </>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
