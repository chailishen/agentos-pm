import T from "../styles/tokens";

export default function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{ borderBottom: `1px solid ${T.border1}`, padding: "0 24px", overflowX: "auto", minWidth: 0 }}>
      <div style={{ display: "flex", gap: 0, width: "max-content", minWidth: "100%" }}>
        {tabs.map(t => {
          const isActive = t.id === active;
          return (
            <button key={t.id} onClick={() => onChange(t.id)} style={{
              display: "flex", alignItems: "center", gap: 7, padding: "12px 18px",
              background: "none", border: "none",
              borderBottom: `2px solid ${isActive ? T.blue : "transparent"}`,
              color: isActive ? T.text0 : T.text3, fontSize: 13,
              fontWeight: isActive ? 600 : 400,
              cursor: "pointer", fontFamily: T.font.sans, transition: "all 0.15s",
              marginBottom: -1, flexShrink: 0,
            }}>
              {t.icon && t.icon(15, isActive ? T.blue : T.text3)}
              {t.label}
              {t.badge != null && (
                <span style={{
                  padding: "1px 6px", borderRadius: 8,
                  background: isActive ? T.blueDim : T.bg3,
                  color: isActive ? T.blue : T.text3,
                  fontSize: 10, fontWeight: 600, fontFamily: T.font.mono,
                }}>{t.badge}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
