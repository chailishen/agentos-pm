import { useState, useEffect, useRef } from "react";
import T from "../styles/tokens";
import Icons from "./Icons";

// ═══════════════════════════════════════════════════════════════
// COMMAND PALETTE — slash-command dropdown for chat input
// ═══════════════════════════════════════════════════════════════
export default function CommandPalette({ query = "", commands, categories, onSelect, onClose }) {
  const [hlIdx, setHlIdx] = useState(0);
  const listRef = useRef(null);

  // Filter commands by query matching slash / name / description
  const filtered = commands.filter((cmd) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      cmd.slash.toLowerCase().includes(q) ||
      cmd.name.toLowerCase().includes(q) ||
      cmd.description.toLowerCase().includes(q)
    );
  });

  // Group filtered commands by category
  const groups = categories
    .map((cat) => ({ ...cat, items: filtered.filter((c) => c.category === cat.id) }))
    .filter((g) => g.items.length > 0);

  // Flat list for keyboard navigation
  const flatItems = groups.flatMap((g) => g.items);
  const groupsWithOffsets = groups.reduce((acc, group) => {
    const nextGroup = { ...group, startIdx: acc.offset };
    return {
      offset: acc.offset + group.items.length,
      groups: [...acc.groups, nextGroup],
    };
  }, { offset: 0, groups: [] }).groups;
  const currentHlIdx = flatItems.length === 0 ? 0 : Math.min(hlIdx, flatItems.length - 1);

  // Scroll highlighted item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${currentHlIdx}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [currentHlIdx]);

  // Keyboard handler — attach to window so it works while input is focused
  useEffect(() => {
    const handleKey = (e) => {
      if (flatItems.length === 0) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setHlIdx((i) => (i + 1) % flatItems.length); }
      else if (e.key === "ArrowUp") { e.preventDefault(); setHlIdx((i) => (i - 1 + flatItems.length) % flatItems.length); }
      else if (e.key === "Enter") { e.preventDefault(); onSelect(flatItems[currentHlIdx]); }
      else if (e.key === "Escape") { e.preventDefault(); onClose(); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [flatItems, currentHlIdx, onSelect, onClose]);

  if (flatItems.length === 0) return null;

  // Determine if a command is "locked" (agent can't execute — missing skills marker)
  const isLocked = (cmd) => cmd.requiredSkills && cmd.requiredSkills.length > 0 && cmd._locked;

  return (
    <div style={{
      position: "absolute", bottom: "100%", left: 0, right: 0,
      marginBottom: 4, background: T.bg2, border: `1px solid ${T.border2}`,
      borderRadius: T.radius.md, overflow: "hidden",
      boxShadow: "0 -8px 30px rgba(0,0,0,0.4)", zIndex: 20,
      maxHeight: 340, display: "flex", flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        padding: "8px 12px", fontSize: 11, color: T.text3,
        borderBottom: `1px solid ${T.border1}`, display: "flex", alignItems: "center", gap: 6,
      }}>
        {Icons.terminal(12, T.text3)}
        <span>斜杠命令</span>
        <span style={{ marginLeft: "auto", fontFamily: T.font.mono, fontSize: 10, color: T.text3 }}>
          {flatItems.length} 条
        </span>
      </div>

      {/* Scrollable list */}
      <div ref={listRef} style={{ overflow: "auto", flex: 1 }}>
        {groupsWithOffsets.map((group) => (
          <div key={group.id}>
            {/* Category header */}
            <div style={{
              padding: "6px 12px", fontSize: 10, fontWeight: 600, color: T.text3,
              textTransform: "uppercase", letterSpacing: "0.04em",
              background: T.bg3, borderBottom: `1px solid ${T.border1}`,
              display: "flex", alignItems: "center", gap: 6,
            }}>
              {Icons[group.icon]?.(11, T.text3)}
              {group.label}
            </div>

            {group.items.map((cmd, itemIdx) => {
              const idx = group.startIdx + itemIdx;
              const active = idx === currentHlIdx;
              const locked = isLocked(cmd);
              return (
                <div
                  key={cmd.id}
                  data-idx={idx}
                  onClick={() => onSelect(cmd)}
                  onMouseEnter={() => setHlIdx(idx)}
                  style={{
                    padding: "8px 12px", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 10,
                    background: active ? T.bg3 : "transparent",
                    transition: "background 0.08s",
                    opacity: locked ? 0.45 : 1,
                  }}
                >
                  {/* Icon */}
                  <span style={{
                    width: 26, height: 26, borderRadius: T.radius.sm, flexShrink: 0,
                    background: cmd.color + "18", display: "flex",
                    alignItems: "center", justifyContent: "center",
                  }}>
                    {Icons[cmd.icon]?.(14, cmd.color)}
                  </span>

                  {/* Slash + name + description */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{
                        fontFamily: T.font.mono, fontSize: 12, fontWeight: 600, color: T.text0,
                      }}>{cmd.slash}</span>
                      <span style={{ fontSize: 12, color: T.text2, fontWeight: 500 }}>{cmd.name}</span>
                    </div>
                    <div style={{
                      fontSize: 11, color: T.text3, marginTop: 1,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                    }}>{cmd.description}</div>
                  </div>

                  {/* Lock icon for restricted commands */}
                  {locked && (
                    <span style={{ flexShrink: 0 }}>{Icons.lock(13, T.text3)}</span>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Footer hint */}
      <div style={{
        padding: "6px 12px", borderTop: `1px solid ${T.border1}`,
        display: "flex", gap: 12, fontSize: 10, color: T.text3,
      }}>
        <span><kbd style={{ padding: "1px 4px", borderRadius: 3, background: T.bg3, border: `1px solid ${T.border2}`, fontSize: 9 }}>↑↓</kbd> 导航</span>
        <span><kbd style={{ padding: "1px 4px", borderRadius: 3, background: T.bg3, border: `1px solid ${T.border2}`, fontSize: 9 }}>Enter</kbd> 选择</span>
        <span><kbd style={{ padding: "1px 4px", borderRadius: 3, background: T.bg3, border: `1px solid ${T.border2}`, fontSize: 9 }}>Esc</kbd> 关闭</span>
      </div>
    </div>
  );
}
