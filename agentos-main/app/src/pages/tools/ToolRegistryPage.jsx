import { useState } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import { TOOLS, TOOL_CATEGORIES, TOOL_SOURCES } from "../../data/tools";

// ─── Sub-components ──────────────────────────────────────────
function SourceBadge({ source }) {
  const m = {
    builtin: { color: T.blue, label: "系统内置" },
    mcp: { color: T.purple, label: "MCP" },
  };
  const s = m[source] || m.builtin;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      padding: "2px 7px", borderRadius: T.radius.sm,
      background: s.color + "18", border: `1px solid ${s.color}30`,
      color: s.color, fontSize: 10, fontWeight: 500,
    }}>
      {source === "mcp" && Icons.plug(9, s.color)}
      {s.label}
    </span>
  );
}



function getCategoryIcon(key, size, color) {
  const map = {
    grid: Icons.grid, file: Icons.file, terminal: Icons.terminal,
    search: Icons.search, globe: Icons.globe, db: Icons.db, mail: Icons.mail,
  };
  const fn = map[key];
  return fn ? fn(size, color) : Icons.zap(size, color);
}

// ─── Main Page ───────────────────────────────────────────────
export default function ToolRegistryPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeSource, setActiveSource] = useState("all");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = TOOLS.filter((tool) => {
    if (activeSource !== "all" && tool.source !== activeSource) return false;
    if (activeCategory !== "all" && tool.category !== activeCategory) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !tool.name.toLowerCase().includes(q) &&
        !tool.description.toLowerCase().includes(q) &&
        !tool.id.toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>
            工具注册表
          </h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            共 {TOOLS.length} 个已注册工具 · 管理 Agent 原子能力
          </p>
        </div>
        <Btn primary onClick={() => navigate("/tools/mcp")}>
          {Icons.plug(14, "#fff")} 连接 MCP 服务器
        </Btn>
      </div>

      {/* Source Tabs */}
      <div style={{
        display: "flex", gap: 4, marginBottom: 20, padding: 3,
        background: T.bg2, borderRadius: T.radius.md,
        border: `1px solid ${T.border1}`, width: "fit-content",
      }}>
        {TOOL_SOURCES.map((src) => (
          <button
            key={src.key}
            onClick={() => setActiveSource(src.key)}
            style={{
              padding: "6px 16px", borderRadius: T.radius.sm, border: "none",
              background: activeSource === src.key ? T.bg4 : "transparent",
              color: activeSource === src.key ? T.text0 : T.text3,
              fontSize: 12, fontWeight: activeSource === src.key ? 600 : 400,
              cursor: "pointer", fontFamily: T.font.sans, transition: "all 0.15s",
            }}
          >
            {src.label}
          </button>
        ))}
      </div>

      {/* Body: Sidebar + Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 }}>
        {/* Category Sidebar */}
        <div style={{
          background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
          padding: 12, alignSelf: "start",
        }}>
          <div style={{
            fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase",
            letterSpacing: "0.05em", padding: "6px 10px", marginBottom: 4,
          }}>
            分类筛选
          </div>
          {TOOL_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                style={{
                  display: "flex", alignItems: "center", gap: 8,
                  width: "100%", padding: "8px 10px", borderRadius: T.radius.sm,
                  border: "none", cursor: "pointer", textAlign: "left",
                  background: active ? T.blue + "18" : "transparent",
                  color: active ? T.blue : T.text2,
                  fontSize: 13, fontWeight: active ? 600 : 400,
                  fontFamily: T.font.sans, transition: "all 0.15s",
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = T.bg3; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = active ? T.blue + "18" : "transparent"; }}
              >
                {getCategoryIcon(cat.icon, 14, active ? T.blue : T.text3)}
                {cat.label}
              </button>
            );
          })}

          {/* Concept Model */}
          <div style={{
            marginTop: 16, padding: "12px 10px", borderTop: `1px solid ${T.border1}`,
          }}>
            <div style={{
              fontSize: 10, fontWeight: 600, color: T.text3, textTransform: "uppercase",
              letterSpacing: "0.05em", marginBottom: 8,
            }}>
              概念模型
            </div>
            <div style={{ fontSize: 11, color: T.text2, lineHeight: 1.7 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
                {Icons.zap(11, T.blue)}
                <span style={{ color: T.blue, fontWeight: 500 }}>Tool</span>
                <span style={{ color: T.text3 }}>原子能力</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
                {Icons.plug(11, T.purple)}
                <span style={{ color: T.purple, fontWeight: 500 }}>MCP</span>
                <span style={{ color: T.text3 }}>外接服务</span>
              </div>

            </div>
          </div>
        </div>

        {/* Main Content */}
        <div>
          {/* Search */}
          <div style={{ display: "flex", gap: 10, marginBottom: 18, alignItems: "center" }}>
            <div style={{
              flex: 1, maxWidth: 380, display: "flex", alignItems: "center", gap: 8,
              padding: "8px 14px", background: T.bg2,
              border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
            }}>
              {Icons.search(14, T.text3)}
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="搜索工具名称或描述..."
                style={{
                  background: "none", border: "none", outline: "none",
                  color: T.text1, fontSize: 13, width: "100%", fontFamily: T.font.sans,
                }}
              />
              {search && (
                <span style={{ cursor: "pointer", display: "inline-flex" }} onClick={() => setSearch("")}>
                  {Icons.x(14, T.text3)}
                </span>
              )}
            </div>

            {/* Stats summary */}
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ fontSize: 11, color: T.text3, display: "inline-flex", alignItems: "center", gap: 4 }}>
                {Icons.zap(12, T.blue)} <span style={{ fontFamily: T.font.mono, color: T.text2 }}>{TOOLS.filter(t => t.source === "builtin").length}</span> 内置
              </span>
              <span style={{ fontSize: 11, color: T.text3, display: "inline-flex", alignItems: "center", gap: 4 }}>
                {Icons.plug(12, T.purple)} <span style={{ fontFamily: T.font.mono, color: T.text2 }}>{TOOLS.filter(t => t.source === "mcp").length}</span> MCP
              </span>
            </div>
          </div>

          {/* Tool Cards Grid */}
          {filtered.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "60px 0", color: T.text3, fontSize: 14,
            }}>
              {Icons.search(24, T.text3)}
              <p style={{ marginTop: 12 }}>未找到匹配的工具</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 }}>
              {filtered.map((tool, i) => (
                <div
                  key={tool.id}
                  onClick={() => navigate(`/tools/${tool.id}`)}
                  style={{
                    background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
                    padding: 20, cursor: "pointer", transition: "all 0.2s",
                    animation: `fadeUp 0.35s ease ${i * 0.04}s both`,
                    position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = tool.color + "50";
                    e.currentTarget.style.boxShadow = `0 0 30px ${tool.color}12`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = T.border1;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {/* Glow accent */}
                  <div style={{
                    position: "absolute", top: -30, right: -30,
                    width: 90, height: 90, borderRadius: "50%",
                    background: `radial-gradient(circle, ${tool.color}0A, transparent)`,
                  }} />

                  {/* Top row: icon + name + version */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12, position: "relative" }}>
                    <div style={{
                      width: 38, height: 38, borderRadius: T.radius.md, flexShrink: 0,
                      background: tool.color + "15",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {tool.iconFn(18, tool.color)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>{tool.name}</span>
                        <span style={{
                          fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                          padding: "1px 6px", background: T.bg3, borderRadius: 3,
                        }}>
                          v{tool.version}
                        </span>
                      </div>
                      <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                        <SourceBadge source={tool.source} />
                        {tool.riskTags && tool.riskTags.slice(0, 2).map(tag => (
                          <span key={tag} style={{
                            display: "inline-flex", alignItems: "center", gap: 3,
                            padding: "2px 7px", borderRadius: T.radius.sm,
                            background: T.bg3, border: `1px solid ${T.border1}`,
                            color: T.text2, fontSize: 10, fontFamily: T.font.mono
                          }}>
                            {Icons.tag(9, T.text3)} {tag}
                          </span>
                        ))}
                        {tool.riskTags && tool.riskTags.length > 2 && (
                          <span style={{ fontSize: 10, color: T.text3 }}>+{tool.riskTags.length - 2}</span>
                        )}
                        {tool.approvalRequired && (
                          <span style={{
                            display: "inline-flex", alignItems: "center", gap: 3,
                            padding: "2px 7px", borderRadius: T.radius.sm,
                            background: T.orange + "15", border: `1px solid ${T.orange}30`,
                            color: T.orange, fontSize: 10, fontWeight: 500,
                          }}>
                            需审批
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p style={{
                    fontSize: 12, color: T.text2, lineHeight: 1.6, marginBottom: 14,
                    display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                    overflow: "hidden", textOverflow: "ellipsis",
                  }}>
                    {tool.description}
                  </p>

                  {/* Input params preview */}
                  {tool.inputSchema?.properties && (
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 14 }}>
                      {Object.keys(tool.inputSchema.properties).slice(0, 3).map((key) => (
                        <span key={key} style={{
                          fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                          padding: "2px 7px", background: T.bg3, borderRadius: 3,
                          border: `1px solid ${T.border1}`,
                        }}>
                          {key}
                        </span>
                      ))}
                      {Object.keys(tool.inputSchema.properties).length > 3 && (
                        <span style={{
                          fontSize: 10, color: T.text3, padding: "2px 7px",
                          background: T.bg3, borderRadius: 3, border: `1px solid ${T.border1}`,
                        }}>
                          +{Object.keys(tool.inputSchema.properties).length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Footer */}
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    paddingTop: 12, borderTop: `1px solid ${T.border1}`,
                  }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                        {Icons.bot(12, T.text3)}
                        <span style={{ fontFamily: T.font.mono }}>{tool.agents}</span> Agents
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                        {Icons.zap(12, T.text3)}
                        <span style={{ fontFamily: T.font.mono }}>{tool.stats.invocations24h.toLocaleString()}</span>/24h
                      </span>
                    </div>
                    <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>
                      {tool.stats.avgLatency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
