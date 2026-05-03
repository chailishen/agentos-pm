import { useState, useMemo } from "react";
import T from "../styles/tokens";
import Icons from "./Icons";
import Btn from "./Button";
import { AGENTS } from "../data/agents";

// ═══════════════════════════════════════════════════════════════
// COMMAND PARAM FORM — inline form for filling slash-command params
// ═══════════════════════════════════════════════════════════════

const inputSx = {
  width: "100%", padding: "9px 14px", borderRadius: T.radius.md,
  border: `1px solid ${T.border2}`, background: T.bg1, color: T.text0,
  fontSize: 13, fontFamily: T.font.sans, outline: "none",
};
const focusIn = (e) => { e.target.style.borderColor = T.blue; };
const focusOut = (e) => { e.target.style.borderColor = T.border2; };

function Pill({ label, selected, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500,
      fontFamily: T.font.sans, cursor: "pointer", transition: "all 0.12s",
      border: `1px solid ${selected ? T.blue + "60" : T.border2}`,
      background: selected ? T.blue + "18" : T.bg3,
      color: selected ? T.blue : T.text2,
    }}>{label}</button>
  );
}

function Label({ text, required }) {
  return (
    <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>
      {text}{required && <span style={{ color: T.red, marginLeft: 2 }}>*</span>}
    </label>
  );
}

function ParamField({ param, value, onChange }) {
  const wrap = (children) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <Label text={param.label} required={param.required} />
      {children}
    </div>
  );

  if (param.type === "enum") {
    return wrap(
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {param.options.map((o) => (
          <Pill key={o} label={o} selected={value === o} onClick={() => onChange(o)} />
        ))}
      </div>
    );
  }
  if (param.type === "multi-enum") {
    const arr = Array.isArray(value) ? value : [];
    const toggle = (o) => onChange(arr.includes(o) ? arr.filter((v) => v !== o) : [...arr, o]);
    return wrap(
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {param.options.map((o) => (
          <Pill key={o} label={o} selected={arr.includes(o)} onClick={() => toggle(o)} />
        ))}
      </div>
    );
  }
  if (param.type === "number") {
    return wrap(
      <input type="number" value={value ?? ""} placeholder={param.placeholder} style={inputSx}
        onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
        onFocus={focusIn} onBlur={focusOut} />
    );
  }
  if (param.type === "agent-select") {
    const agents = AGENTS.filter((a) => a.status === "running");
    return wrap(
      <select value={value || ""} onChange={(e) => onChange(e.target.value)} style={inputSx}>
        <option value="">选择 Agent...</option>
        {agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
      </select>
    );
  }
  // Default: string
  return wrap(
    <input type="text" value={value ?? ""} placeholder={param.placeholder} style={inputSx}
      onChange={(e) => onChange(e.target.value)} onFocus={focusIn} onBlur={focusOut} />
  );
}

export default function CommandParamForm({ command, onSubmit, onCancel }) {
  const initial = useMemo(() => {
    const o = {};
    (command.params || []).forEach((p) => {
      o[p.id] = p.default !== undefined ? p.default : (p.type === "multi-enum" ? [] : "");
    });
    return o;
  }, [command]);

  const [values, setValues] = useState(initial);
  const set = (id, v) => setValues((prev) => ({ ...prev, [id]: v }));

  const buildPrompt = () => {
    let tpl = command.promptTemplate || "";
    Object.entries(values).forEach(([k, v]) => {
      const display = Array.isArray(v) ? v.join("、") : String(v);
      tpl = tpl.replace(new RegExp(`\\{\\{${k}\\}\\}`, "g"), display);
    });
    return tpl;
  };

  const handleSubmit = () => onSubmit({ command, params: { ...values }, prompt: buildPrompt() });
  const hasParams = command.params && command.params.length > 0;

  return (
    <div style={{
      background: T.bg2, border: `1px solid ${T.border2}`, borderRadius: T.radius.lg,
      padding: 16, display: "flex", flexDirection: "column", gap: 14,
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{
          width: 28, height: 28, borderRadius: T.radius.sm, flexShrink: 0,
          background: command.color + "18", display: "flex",
          alignItems: "center", justifyContent: "center",
        }}>
          {Icons[command.icon]?.(15, command.color)}
        </span>
        <div>
          <span style={{ fontFamily: T.font.mono, fontSize: 13, fontWeight: 600, color: T.text0 }}>
            {command.slash}
          </span>
          <span style={{ fontSize: 13, color: T.text2, marginLeft: 6 }}>{command.name}</span>
        </div>
      </div>

      {/* Param fields */}
      {hasParams && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {command.params.map((p) => (
            <ParamField key={p.id} param={p} value={values[p.id]} onChange={(v) => set(p.id, v)} />
          ))}
        </div>
      )}

      {/* Estimated tokens / duration */}
      {(command.estimatedTokens || command.estimatedDuration) && (
        <div style={{
          display: "flex", gap: 16, fontSize: 11, color: T.text3,
          padding: "8px 0 0", borderTop: `1px solid ${T.border1}`,
        }}>
          {command.estimatedTokens && (
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {Icons.coins(12, T.text3)} ~{command.estimatedTokens} tokens
            </span>
          )}
          {command.estimatedDuration && (
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {Icons.clock(12, T.text3)} ~{command.estimatedDuration}
            </span>
          )}
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
        <Btn small onClick={onCancel}>取消</Btn>
        <Btn small primary onClick={handleSubmit}>执行命令</Btn>
      </div>
    </div>
  );
}
