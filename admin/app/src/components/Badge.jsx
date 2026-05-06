import T from "../styles/tokens";

export function Badge({ children, color = T.blue, bg, border }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: T.radius.sm,
      background: bg || color + "18",
      border: `1px solid ${border || color + "30"}`,
      color, fontSize: 11, fontWeight: 500, whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

export function RiskBadge({ level }) {
  const m = {
    low: { c: T.green, l: "Low" },
    medium: { c: T.yellow, l: "Medium" },
    high: { c: T.red, l: "High" },
  };
  const s = m[level] || m.low;
  return <Badge color={s.c}>{s.l}</Badge>;
}

export function StatusBadge({ status }) {
  const map = {
    success: { bg: T.greenDim, color: T.green, border: T.greenDim, label: "成功" },
    running: { bg: T.blueDim, color: T.blue, border: T.blueDim, label: "运行中" },
    failed: { bg: T.redDim, color: T.red, border: T.redDim, label: "失败" },
    timeout: { bg: T.yellowDim, color: T.orange, border: T.yellowDim, label: "超时" },
  };
  const s = map[status] || map.success;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "3px 8px", borderRadius: 5,
      background: s.bg, border: `1px solid ${s.border}`,
      color: s.color, fontSize: 11, fontWeight: 500, whiteSpace: "nowrap",
    }}>
      {s.label}
    </span>
  );
}

export function StatusDot({ status, size = 8 }) {
  const colors = { running: T.green, suspended: T.yellow, stopped: T.text3 };
  const c = colors[status] || T.text3;
  return (
    <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: size + 6, height: size + 6 }}>
      {status === "running" && (
        <span style={{ position: "absolute", width: size + 6, height: size + 6, borderRadius: "50%", background: c, opacity: 0.2, animation: "pulse 2s ease infinite" }} />
      )}
      <span style={{ width: size, height: size, borderRadius: "50%", background: c, position: "relative", zIndex: 1 }} />
    </span>
  );
}
