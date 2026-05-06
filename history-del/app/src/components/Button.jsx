import T from "../styles/tokens";

export default function Btn({ children, primary, danger, small, onClick, disabled, style: sx, ...props }) {
  const base = {
    display: "inline-flex", alignItems: "center", gap: 6,
    border: "none", cursor: disabled ? "not-allowed" : "pointer",
    borderRadius: T.radius.md, fontFamily: T.font.sans, fontWeight: 600,
    transition: "all 0.15s", opacity: disabled ? 0.4 : 1,
    ...(small ? { padding: "5px 12px", fontSize: 12 } : { padding: "8px 18px", fontSize: 13 }),
    ...(primary
      ? { background: `linear-gradient(135deg, ${T.blue}, #2563EB)`, color: "#fff", boxShadow: `0 0 20px ${T.blueGlow}` }
      : danger
        ? { background: T.redDim, color: T.red, border: `1px solid ${T.red}30` }
        : { background: T.bg3, color: T.text1, border: `1px solid ${T.border2}` }),
    ...sx,
  };
  return (
    <button style={base} onClick={disabled ? undefined : onClick} {...props}>
      {children}
    </button>
  );
}
