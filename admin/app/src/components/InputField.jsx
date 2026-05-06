import T from "../styles/tokens";

export default function InputField({ label, value, onChange, placeholder, mono, area, disabled }) {
  const s = {
    width: "100%", padding: area ? "10px 14px" : "9px 14px",
    borderRadius: T.radius.md, border: `1px solid ${T.border2}`,
    background: T.bg1, color: T.text0, fontSize: 13,
    fontFamily: mono ? T.font.mono : T.font.sans,
    boxSizing: "border-box",
    outline: "none", resize: area ? "vertical" : "none",
    transition: "border-color 0.15s",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>{label}</label>}
      {area
        ? <textarea rows={4} style={s} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} disabled={disabled} onFocus={e => e.target.style.borderColor = T.blue} onBlur={e => e.target.style.borderColor = T.border2} />
        : <input style={s} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} disabled={disabled} onFocus={e => e.target.style.borderColor = T.blue} onBlur={e => e.target.style.borderColor = T.border2} />
      }
    </div>
  );
}
