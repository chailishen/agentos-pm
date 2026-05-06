import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge, StatusDot, RiskBadge } from "../../components/Badge";
import Btn from "../../components/Button";
import { AGENTS } from "../../data/agents";

// ─── Keyframe injection (once) ─────────────────────────────
const STYLE_ID = "__agent-list-anims";
if (typeof document !== "undefined" && !document.getElementById(STYLE_ID)) {
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(18px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideRight {
      from { opacity: 0; transform: translateX(-16px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 0.2; transform: scale(1); }
      50%      { opacity: 0.35; transform: scale(1.3); }
    }
  `;
  document.head.appendChild(style);
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createSeededRandom(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6D2B79F5;
    let v = Math.imul(t ^ (t >>> 15), 1 | t);
    v ^= v + Math.imul(v ^ (v >>> 7), 61 | v);
    return ((v ^ (v >>> 14)) >>> 0) / 4294967296;
  };
}

// ─── Tiny sparkline ────────────────────────────────────────
function Sparkline({ color = T.blue, width = 64, height = 24 }) {
  const points = useMemo(() => {
    const random = createSeededRandom(hashString(`${color}-${width}-${height}`));
    const pts = [];
    let v = 30 + random() * 40;
    for (let i = 0; i < 12; i++) {
      v = Math.max(5, Math.min(95, v + (random() - 0.45) * 22));
      pts.push(v);
    }
    return pts;
  }, [color, width, height]);

  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - 2 - ((p - min) / range) * (height - 4);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={`sp-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${coords} ${width},${height}`}
        fill={`url(#sp-${color.replace("#", "")})`}
      />
      <polyline
        points={coords}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ─── Status filter pills ────────────────────────────────────
const STATUS_FILTERS = [
  { key: "all", label: "全部" },
  { key: "running", label: "运行中", color: T.green },
  { key: "suspended", label: "已暂停", color: T.yellow },
  { key: "stopped", label: "已停止", color: T.text3 },
];

// ─── Channel color map ──────────────────────────────────────
const CHANNEL_COLORS = {
  "飞书": T.blue,
  "Slack": T.purple,
  "GitHub": T.text1,
  "钉钉": T.blue,
  "Web": T.cyan,
  "Email": T.yellow,
};

// ─── Status label map ───────────────────────────────────────
const STATUS_LABELS = {
  running: "运行中",
  suspended: "已暂停",
  stopped: "已停止",
};

// ─── Main component ─────────────────────────────────────────
export default function AgentListPage() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    return AGENTS.filter((a) => {
      const matchStatus = statusFilter === "all" || a.status === statusFilter;
      const matchSearch =
        !search ||
        a.name.toLowerCase().includes(search.toLowerCase()) ||
        a.desc.toLowerCase().includes(search.toLowerCase()) ||
        a.id.toLowerCase().includes(search.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [search, statusFilter]);

  // ── card hover helpers ──
  const onCardEnter = (e, agent) => {
    e.currentTarget.style.borderColor = agent.color + "66";
    e.currentTarget.style.boxShadow = `0 8px 32px ${agent.color}15, 0 0 0 1px ${agent.color}22`;
    e.currentTarget.style.transform = "translateY(-3px)";
  };
  const onCardLeave = (e) => {
    e.currentTarget.style.borderColor = T.border1;
    e.currentTarget.style.boxShadow = "none";
    e.currentTarget.style.transform = "translateY(0)";
  };

  // ── row hover helpers ──
  const onRowEnter = (e) => {
    e.currentTarget.style.background = T.bg3;
  };
  const onRowLeave = (e) => {
    e.currentTarget.style.background = "transparent";
  };

  return (
    <div style={{ fontFamily: T.font.sans }}>
      {/* ── Header ──────────────────────────────────────────── */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 28,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(18px)",
          transition: "all 0.5s ease",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: T.text0,
              margin: 0,
            }}
          >
            Agent 管理
          </h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 4 }}>
            共 {AGENTS.length} 个 Agent ·{" "}
            {AGENTS.filter((a) => a.status === "running").length} 个运行中
          </p>
        </div>
        <Btn primary onClick={() => navigate("/agents/new")}>
          {Icons.plus(14, "#fff")} 创建 Agent
        </Btn>
      </div>

      {/* ── Toolbar: search / filter / view toggle ──────────── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginBottom: 24,
          flexWrap: "wrap",
          animation: loaded ? "fadeUp 0.45s ease 0.08s both" : "none",
        }}
      >
        {/* Search */}
        <div
          style={{
            position: "relative",
            flex: "1 1 260px",
            maxWidth: 360,
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 12,
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
              display: "flex",
            }}
          >
            {Icons.search(15, T.text3)}
          </span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜索 Agent 名称、描述、ID..."
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "9px 14px 9px 36px",
              borderRadius: T.radius.md,
              border: `1px solid ${T.border1}`,
              background: T.bg2,
              color: T.text0,
              fontSize: 13,
              fontFamily: T.font.sans,
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => (e.target.style.borderColor = T.blue)}
            onBlur={(e) => (e.target.style.borderColor = T.border1)}
          />
        </div>

        {/* Status filter pills */}
        <div
          style={{
            display: "flex",
            gap: 4,
            background: T.bg2,
            borderRadius: T.radius.md,
            padding: 3,
            border: `1px solid ${T.border1}`,
          }}
        >
          {STATUS_FILTERS.map((f) => {
            const active = statusFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setStatusFilter(f.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "5px 12px",
                  borderRadius: T.radius.sm,
                  border: "none",
                  background: active ? T.bg4 : "transparent",
                  color: active ? T.text0 : T.text3,
                  fontSize: 12,
                  fontWeight: active ? 600 : 400,
                  cursor: "pointer",
                  fontFamily: T.font.sans,
                  transition: "all 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {f.color && (
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: f.color,
                      opacity: active ? 1 : 0.5,
                    }}
                  />
                )}
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* View toggle */}
        <div
          style={{
            display: "flex",
            gap: 2,
            background: T.bg2,
            borderRadius: T.radius.md,
            padding: 3,
            border: `1px solid ${T.border1}`,
          }}
        >
          {[
            { key: "grid", icon: Icons.grid },
            { key: "list", icon: Icons.list },
          ].map((v) => {
            const active = viewMode === v.key;
            return (
              <button
                key={v.key}
                onClick={() => setViewMode(v.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 32,
                  height: 28,
                  borderRadius: T.radius.sm,
                  border: "none",
                  background: active ? T.bg4 : "transparent",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {v.icon(15, active ? T.text0 : T.text3)}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Empty state ─────────────────────────────────────── */}
      {filtered.length === 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px 20px",
            color: T.text3,
            gap: 12,
            animation: "fadeUp 0.4s ease both",
          }}
        >
          {Icons.bot(40, T.text3)}
          <span style={{ fontSize: 14, fontWeight: 500, color: T.text2 }}>
            未找到匹配的 Agent
          </span>
          <span style={{ fontSize: 12 }}>
            尝试调整搜索条件或筛选状态
          </span>
        </div>
      )}

      {/* ── Grid View ────────────────────────────────────────── */}
      {viewMode === "grid" && filtered.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: 16,
          }}
        >
          {filtered.map((agent, i) => (
            <div
              key={agent.id}
              onClick={() => navigate(`/agents/${agent.id}`)}
              onMouseEnter={(e) => onCardEnter(e, agent)}
              onMouseLeave={onCardLeave}
              style={{
                background: T.bg2,
                border: `1px solid ${T.border1}`,
                borderRadius: T.radius.lg,
                padding: 0,
                cursor: "pointer",
                transition: "all 0.25s cubic-bezier(.4,0,.2,1)",
                overflow: "hidden",
                position: "relative",
                animation: loaded
                  ? `fadeUp 0.4s ease ${0.1 + i * 0.06}s both`
                  : "none",
              }}
            >
              {/* Colored top accent line */}
              <div
                style={{
                  height: 2,
                  background: `linear-gradient(90deg, ${agent.color}, ${agent.color}00)`,
                }}
              />

              {/* Card body */}
              <div style={{ padding: "18px 20px 16px" }}>
                {/* Row 1: icon + name + status */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: T.radius.md,
                      background: agent.color + "18",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {Icons.bot(18, agent.color)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 600,
                          color: T.text0,
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {agent.name}
                      </span>
                      <StatusDot status={agent.status} size={7} />
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: T.text3,
                        fontFamily: T.font.mono,
                        marginTop: 1,
                      }}
                    >
                      {agent.id}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div
                  style={{
                    fontSize: 12,
                    color: T.text2,
                    lineHeight: 1.6,
                    marginBottom: 14,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    minHeight: 38,
                  }}
                >
                  {agent.desc}
                </div>

                {/* Badges row: model + template */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 6,
                    marginBottom: 12,
                  }}
                >
                  <Badge color={T.blue}>
                    {Icons.cpu(10, T.blue)} {agent.model}
                  </Badge>
                  <Badge color={T.purple}>
                    {Icons.box(10, T.purple)} {agent.environment.template}
                  </Badge>
                </div>

                {/* Channel badges */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 5,
                    marginBottom: 14,
                  }}
                >
                  {agent.channels.map((ch) => (
                    <span
                      key={ch}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "2px 7px",
                        borderRadius: T.radius.sm,
                        background: (CHANNEL_COLORS[ch] || T.text3) + "12",
                        border: `1px solid ${(CHANNEL_COLORS[ch] || T.text3)}22`,
                        color: CHANNEL_COLORS[ch] || T.text2,
                        fontSize: 10,
                        fontWeight: 500,
                      }}
                    >
                      {ch}
                    </span>
                  ))}
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                      padding: "2px 7px",
                      borderRadius: T.radius.sm,
                      background: T.green + "12",
                      border: `1px solid ${T.green}22`,
                      color: T.green,
                      fontSize: 10,
                      fontWeight: 500,
                    }}
                  >
                    {Icons.puzzle(9, T.green)} {agent.skills.length} 技能
                  </span>
                </div>

                {/* Divider */}
                <div
                  style={{
                    height: 1,
                    background: T.border1,
                    marginBottom: 12,
                  }}
                />

                {/* Stats row */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", gap: 16 }}>
                    {/* 24h tasks */}
                    <div>
                      <div
                        style={{
                          fontSize: 10,
                          color: T.text3,
                          marginBottom: 2,
                        }}
                      >
                        24h 任务
                      </div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          fontFamily: T.font.mono,
                          color: T.text0,
                        }}
                      >
                        {agent.tasks24h}
                      </div>
                    </div>
                    {/* 24h cost */}
                    <div>
                      <div
                        style={{
                          fontSize: 10,
                          color: T.text3,
                          marginBottom: 2,
                        }}
                      >
                        24h 费用
                      </div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          fontFamily: T.font.mono,
                          color: T.text0,
                        }}
                      >
                        {agent.cost24h}
                      </div>
                    </div>
                  </div>
                  {/* Sparkline */}
                  <Sparkline color={agent.color} width={64} height={24} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── List View ────────────────────────────────────────── */}
      {viewMode === "list" && filtered.length > 0 && (
        <div
          style={{
            background: T.bg2,
            border: `1px solid ${T.border1}`,
            borderRadius: T.radius.lg,
            overflow: "hidden",
            animation: loaded ? "fadeUp 0.4s ease 0.1s both" : "none",
          }}
        >
          {/* Table header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "minmax(200px, 2fr) 100px 120px minmax(100px, 1fr) 90px 90px 80px",
              gap: 0,
              padding: "12px 20px",
              borderBottom: `1px solid ${T.border1}`,
              background: T.bg3,
            }}
          >
            {["Agent", "状态", "模型", "渠道", "24h 任务", "24h 费用", "趋势"].map(
              (h) => (
                <div
                  key={h}
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    color: T.text3,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  {h}
                </div>
              )
            )}
          </div>

          {/* Table rows */}
          {filtered.map((agent, i) => (
            <div
              key={agent.id}
              onClick={() => navigate(`/agents/${agent.id}`)}
              onMouseEnter={onRowEnter}
              onMouseLeave={onRowLeave}
              style={{
                display: "grid",
                gridTemplateColumns:
                  "minmax(200px, 2fr) 100px 120px minmax(100px, 1fr) 90px 90px 80px",
                gap: 0,
                padding: "14px 20px",
                borderBottom:
                  i < filtered.length - 1
                    ? `1px solid ${T.border1}`
                    : "none",
                cursor: "pointer",
                transition: "background 0.15s",
                alignItems: "center",
                animation: loaded
                  ? `slideRight 0.35s ease ${0.12 + i * 0.05}s both`
                  : "none",
              }}
            >
              {/* Agent name + icon */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: T.radius.md,
                    background: agent.color + "18",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {Icons.bot(16, agent.color)}
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: T.text0,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {agent.name}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      color: T.text3,
                      fontFamily: T.font.mono,
                      marginTop: 1,
                    }}
                  >
                    {agent.id}
                  </div>
                </div>
              </div>

              {/* Status */}
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <StatusDot status={agent.status} size={7} />
                <span
                  style={{
                    fontSize: 12,
                    color:
                      agent.status === "running"
                        ? T.green
                        : agent.status === "suspended"
                        ? T.yellow
                        : T.text3,
                    fontWeight: 500,
                  }}
                >
                  {STATUS_LABELS[agent.status] || agent.status}
                </span>
              </div>

              {/* Model */}
              <div>
                <Badge color={T.blue}>{agent.model}</Badge>
              </div>

              {/* Channels */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {agent.channels.map((ch) => (
                  <span
                    key={ch}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "1px 6px",
                      borderRadius: T.radius.sm,
                      background: (CHANNEL_COLORS[ch] || T.text3) + "12",
                      color: CHANNEL_COLORS[ch] || T.text2,
                      fontSize: 10,
                      fontWeight: 500,
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </div>

              {/* 24h tasks */}
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: T.font.mono,
                  color: agent.tasks24h > 0 ? T.text0 : T.text3,
                }}
              >
                {agent.tasks24h}
              </div>

              {/* 24h cost */}
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: T.font.mono,
                  color: agent.cost24h !== "¥0" ? T.text0 : T.text3,
                }}
              >
                {agent.cost24h}
              </div>

              {/* Sparkline */}
              <div>
                <Sparkline color={agent.color} width={56} height={20} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
