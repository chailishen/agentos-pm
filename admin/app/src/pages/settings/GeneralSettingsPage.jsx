import { useState } from "react";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import { Badge } from "../../components/Badge";
import Btn from "../../components/Button";
import { PLATFORM_SETTINGS } from "../../data/agents";

const Card = ({ children, style }) => (
  <div style={{
    background: T.bg2, border: `1px solid ${T.border1}`,
    borderRadius: T.radius.lg, padding: 20, ...style,
  }}>{children}</div>
);

const SectionLabel = ({ children, icon }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 14 }}>
    {icon && icon(15, T.text2)}
    {children}
  </div>
);

const FieldRow = ({ label, desc, children }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 18px", background: T.bg3, borderRadius: T.radius.md,
    border: `1px solid ${T.border1}`,
  }}>
    <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
      <span style={{ fontSize: 13, color: T.text0, fontWeight: 500 }}>{label}</span>
      {desc && <span style={{ fontSize: 11, color: T.text3 }}>{desc}</span>}
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {children}
    </div>
  </div>
);

const TextInput = ({ value, onChange, width = 240, placeholder, mono }) => (
  <input
    type="text" value={value} onChange={onChange} placeholder={placeholder}
    style={{
      width, padding: "7px 12px", borderRadius: T.radius.sm,
      background: T.bg1, border: `1px solid ${T.border2}`,
      color: T.text0, fontSize: 13, fontFamily: mono ? T.font.mono : T.font.sans,
      outline: "none", transition: "border-color 0.15s",
    }}
    onFocus={e => e.target.style.borderColor = T.blue}
    onBlur={e => e.target.style.borderColor = T.border2}
  />
);

const SelectInput = ({ value, onChange, options, width = 240 }) => (
  <select
    value={value} onChange={onChange}
    style={{
      width, padding: "7px 12px", borderRadius: T.radius.sm,
      background: T.bg1, border: `1px solid ${T.border2}`,
      color: T.text0, fontSize: 13, fontFamily: T.font.sans,
      outline: "none", cursor: "pointer", appearance: "auto",
    }}
  >
    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
  </select>
);

const Toggle = ({ checked, onChange }) => (
  <div
    onClick={onChange}
    style={{
      width: 40, height: 22, borderRadius: 11, cursor: "pointer",
      background: checked ? T.blue : T.bg4,
      border: `1px solid ${checked ? T.blue + "60" : T.border2}`,
      position: "relative", transition: "all 0.2s",
      boxShadow: checked ? `0 0 8px ${T.blue}33` : "none",
    }}
  >
    <div style={{
      width: 16, height: 16, borderRadius: "50%",
      background: checked ? "#fff" : T.text3,
      position: "absolute", top: 2, left: checked ? 20 : 2,
      transition: "all 0.2s",
    }} />
  </div>
);

export default function GeneralSettingsPage() {
  const [settings, setSettings] = useState(PLATFORM_SETTINGS);
  const [saved, setSaved] = useState(false);

  const update = (path, value) => {
    setSettings(prev => {
      const next = { ...prev };
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        obj[keys[i]] = { ...obj[keys[i]] };
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return next;
    });
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>基本设置</h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            平台名称、语言、通知偏好等基础配置
          </p>
        </div>
        <Btn primary onClick={handleSave}>
          {saved ? Icons.check(14, "#fff") : Icons.check(14, "#fff")} {saved ? "已保存" : "保存设置"}
        </Btn>
      </div>

      {/* Platform info */}
      <Card style={{ marginBottom: 16, animation: "fadeUp 0.4s ease 0.1s both" }}>
        <SectionLabel icon={Icons.settings}>平台信息</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FieldRow label="平台名称" desc="显示在导航栏和登录页">
            <TextInput value={settings.name} onChange={e => update("name", e.target.value)} />
          </FieldRow>
          <FieldRow label="平台描述" desc="简短描述平台用途">
            <TextInput value={settings.description} onChange={e => update("description", e.target.value)} width={320} />
          </FieldRow>
          <FieldRow label="平台 Logo" desc="支持 PNG/SVG 格式，建议 32x32">
            <Btn small onClick={() => {}}>
              {Icons.file(12, T.text1)} 上传 Logo
            </Btn>
          </FieldRow>
        </div>
      </Card>

      {/* Locale & Time */}
      <Card style={{ marginBottom: 16, animation: "fadeUp 0.4s ease 0.2s both" }}>
        <SectionLabel icon={Icons.globe}>区域与时间</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FieldRow label="默认语言" desc="控制台界面语言">
            <SelectInput value={settings.language} onChange={e => update("language", e.target.value)} options={[
              { value: "zh-CN", label: "简体中文" },
              { value: "zh-TW", label: "繁體中文" },
              { value: "en-US", label: "English (US)" },
              { value: "ja-JP", label: "日本語" },
            ]} />
          </FieldRow>
          <FieldRow label="时区" desc="影响任务调度和日志时间戳">
            <SelectInput value={settings.timezone} onChange={e => update("timezone", e.target.value)} options={[
              { value: "Asia/Shanghai", label: "Asia/Shanghai (UTC+8)" },
              { value: "Asia/Tokyo", label: "Asia/Tokyo (UTC+9)" },
              { value: "America/New_York", label: "America/New_York (UTC-5)" },
              { value: "Europe/London", label: "Europe/London (UTC+0)" },
            ]} />
          </FieldRow>
          <FieldRow label="数据保留期限" desc="审计日志和任务记录的保留天数">
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <TextInput value={settings.dataRetention} onChange={e => update("dataRetention", parseInt(e.target.value) || 0)} width={80} mono />
              <span style={{ fontSize: 12, color: T.text3 }}>天</span>
            </div>
          </FieldRow>
        </div>
      </Card>

      {/* Notifications */}
      <Card style={{ marginBottom: 16, animation: "fadeUp 0.4s ease 0.3s both" }}>
        <SectionLabel icon={Icons.bell}>通知渠道</SectionLabel>
        <p style={{ fontSize: 12, color: T.text3, marginBottom: 14, marginTop: -8 }}>
          选择接收平台告警和通知的渠道
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { key: "email", label: "邮件通知", desc: "异常告警发送至管理员邮箱", icon: Icons.mail },
            { key: "feishu", label: "飞书通知", desc: "通过飞书机器人推送告警", icon: Icons.zap },
            { key: "dingtalk", label: "钉钉通知", desc: "通过钉钉工作群推送告警", icon: Icons.bell },
            { key: "slack", label: "Slack 通知", desc: "通过 Slack Channel 推送告警", icon: Icons.link },
          ].map((ch) => (
            <div key={ch.key} style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "14px 16px", background: T.bg3, borderRadius: T.radius.md,
              border: `1px solid ${settings.notifications[ch.key] ? T.blue + "30" : T.border1}`,
              transition: "border-color 0.2s",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 34, height: 34, borderRadius: T.radius.sm,
                  background: settings.notifications[ch.key] ? T.blueDim : T.bg4,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  {ch.icon(16, settings.notifications[ch.key] ? T.blue : T.text3)}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{ch.label}</div>
                  <div style={{ fontSize: 11, color: T.text3 }}>{ch.desc}</div>
                </div>
              </div>
              <Toggle
                checked={settings.notifications[ch.key]}
                onChange={() => update(`notifications.${ch.key}`, !settings.notifications[ch.key])}
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Security */}
      <Card style={{ animation: "fadeUp 0.4s ease 0.4s both" }}>
        <SectionLabel icon={Icons.shield}>安全设置</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <FieldRow label="会话超时" desc="用户无操作后自动登出的时间">
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <TextInput value={settings.security.sessionTimeout} onChange={e => update("security.sessionTimeout", parseInt(e.target.value) || 0)} width={80} mono />
              <span style={{ fontSize: 12, color: T.text3 }}>分钟</span>
            </div>
          </FieldRow>
          <FieldRow label="强制多因素认证" desc="要求所有管理员启用 MFA">
            <Toggle
              checked={settings.security.mfaRequired}
              onChange={() => update("security.mfaRequired", !settings.security.mfaRequired)}
            />
          </FieldRow>
          <FieldRow label="IP 白名单" desc="限制管理控制台的访问 IP 范围（为空则不限制）">
            <Btn small onClick={() => {}}>
              {Icons.plus(12, T.text1)} 添加 IP
            </Btn>
          </FieldRow>
        </div>
      </Card>
    </div>
  );
}
