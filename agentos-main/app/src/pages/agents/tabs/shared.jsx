import T from "../../../styles/tokens";

// ─── Card wrapper ────────────────────────────────────────────
export const Card = ({ children, style }) => (
  <div style={{
    background: T.bg2, border: `1px solid ${T.border1}`,
    borderRadius: T.radius.lg, padding: 20, ...style,
  }}>
    {children}
  </div>
);

export const SectionLabel = ({ children }) => (
  <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 14 }}>{children}</div>
);

export const KV = ({ label, value, mono }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
    <span style={{ fontSize: 11, color: T.text3, fontWeight: 500 }}>{label}</span>
    <span style={{ fontSize: 13, color: T.text1, fontFamily: mono ? T.font.mono : T.font.sans, fontWeight: mono ? 500 : 400 }}>{value}</span>
  </div>
);

// ─── MiniGauge (SVG circular gauge) ─────────────────────────
export function MiniGauge({ value, label, color, size = 90 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.38;
  const sw = 6;
  const circumference = 2 * Math.PI * r;
  const pct = Math.min(Math.max(value, 0), 100) / 100;
  const dashOffset = circumference * (1 - pct);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <div style={{ position: "relative", width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={T.bg3} strokeWidth={sw} />
          <circle
            cx={cx} cy={cy} r={r}
            fill="none" stroke={color} strokeWidth={sw}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 0.6s ease",
              filter: `drop-shadow(0 0 4px ${color}55)`,
            }}
          />
        </svg>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
        }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: T.text0, fontFamily: T.font.mono, lineHeight: 1 }}>
            {value}%
          </span>
        </div>
      </div>
      <span style={{ fontSize: 11, color: T.text2, fontWeight: 500, marginTop: 4 }}>{label}</span>
    </div>
  );
}

// ─── SparkLine (SVG area chart) ──────────────────────────────
// Safe gradient id: no spaces so url(#id) parses correctly (avoid black fill in SVG)
function sparkGradientId(label) {
  return "sg-" + (label || "spark").replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "");
}

export function SparkLine({ data, color = T.blue, width = 260, height = 60, label }) {
  if (!data || data.length < 2) return null;
  const strokeColor = color || T.blue;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const padY = 4;
  const usableH = height - padY * 2;
  const step = width / (data.length - 1);

  const points = data.map((v, i) => ({
    x: i * step,
    y: padY + usableH - ((v - min) / range) * usableH,
  }));

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const gradientId = sparkGradientId(label);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 11, color: T.text2, fontWeight: 500 }}>{label}</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: strokeColor, fontFamily: T.font.mono }}>
            {data[data.length - 1]}%
          </span>
        </div>
      )}
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradientId})`} />
        <path d={linePath} fill="none" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="3" fill={strokeColor} style={{ filter: `drop-shadow(0 0 4px ${strokeColor})` }} />
      </svg>
    </div>
  );
}

// ─── SubTabBar (pill-style sub-tab navigation) ─────────────
export function SubTabBar({ tabs, active, onChange }) {
  return (
    <div style={{
      display: "flex", gap: 2, background: T.bg2, borderRadius: T.radius.md,
      padding: 3, border: `1px solid ${T.border1}`, width: "fit-content",
    }}>
      {tabs.map(st => {
        const isActive = active === st.id;
        return (
          <button key={st.id} onClick={() => onChange(st.id)} style={{
            display: "flex", alignItems: "center", gap: 6, padding: "6px 14px",
            borderRadius: T.radius.sm, border: "none", cursor: "pointer",
            background: isActive ? T.bg4 : "transparent",
            color: isActive ? T.text0 : T.text3,
            fontSize: 12, fontWeight: isActive ? 600 : 400,
            fontFamily: T.font.sans, transition: "all 0.15s", whiteSpace: "nowrap",
          }}>
            {st.icon && st.icon(13, isActive ? T.text0 : T.text3)}
            {st.label}
          </button>
        );
      })}
    </div>
  );
}
