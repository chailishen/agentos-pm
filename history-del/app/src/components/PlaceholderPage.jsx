import T from "../styles/tokens";
import Icons from "./Icons";

export default function PlaceholderPage({ title, description, icon }) {
  const IconFn = icon || Icons.settings;
  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>{title}</h1>
        <p style={{ fontSize: 13, color: T.text3, marginTop: 4 }}>{description}</p>
      </div>
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        padding: "80px 40px", background: T.bg2, border: `1px solid ${T.border1}`,
        borderRadius: T.radius.lg, textAlign: "center",
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 16,
          background: T.blueDim, border: `1px solid ${T.blue}30`,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 24,
        }}>
          {IconFn(28, T.blue)}
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, color: T.text1, marginBottom: 8 }}>
          页面建设中
        </div>
        <div style={{ fontSize: 13, color: T.text3, maxWidth: 360, lineHeight: 1.6 }}>
          此页面正在开发中，将在后续版本中实现完整功能。
        </div>
        <div style={{
          marginTop: 24, padding: "6px 16px", borderRadius: T.radius.md,
          background: T.bg3, border: `1px solid ${T.border2}`,
          fontSize: 12, fontFamily: T.font.mono, color: T.text3,
        }}>
          Coming Soon
        </div>
      </div>
    </div>
  );
}
