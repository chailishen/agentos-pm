import { useState } from "react";
import { useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import { SKILLS } from "../../data/skills";
import { TOOLS } from "../../data/tools";
import { validateRiskLevel } from "../../utils/riskClassifier";
import { getSkillRequiredPermissions, parseSkillFrontmatter } from "../../utils/skillAllowedTools";
import { scoreSkillDescription } from "../../utils/skillDescriptionScorer";

// Re-export for backward compatibility
export { SKILLS };

const CATEGORIES = [
  { key: "all", label: "全部分类", icon: "grid" },
  { key: "customer_service", label: "客户服务", icon: "message" },
  { key: "marketing", label: "营销增长", icon: "trendingUp" },
  { key: "sales", label: "销售支持", icon: "coins" },
  { key: "finance", label: "财务处理", icon: "table" },
  { key: "hr", label: "人力资源", icon: "calendar" },
  { key: "it_ops", label: "IT 运维", icon: "server" },
  { key: "data_insights", label: "数据与洞察", icon: "chart" },
  { key: "rd_efficiency", label: "研发效能", icon: "code" },
];

const SOURCES = [
  { key: "all", label: "全部来源" },
  { key: "platform", label: "官方内置" },
  { key: "enterprise", label: "企业自建" },
  { key: "community", label: "社区共享" },
];

// ─── Sub-components ──────────────────────────────────────────
function RiskBadge({ level }) {
  const m = {
    low: { bg: T.greenGlow, color: T.green, border: T.greenDim, label: "Low" },
    medium: { bg: T.yellowGlow, color: T.yellow, border: T.yellowDim, label: "Medium" },
    high: { bg: T.redGlow, color: T.red, border: T.redDim, label: "High" },
  };
  const s = m[level] || m.low;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 4,
      padding: "2px 8px", borderRadius: T.radius.sm,
      background: s.bg, border: `1px solid ${s.border}`,
      color: s.color, fontSize: 10, fontWeight: 600, letterSpacing: "0.03em",
    }}>
      {Icons.shield(10, s.color)} {s.label}
    </span>
  );
}

function SourceBadge({ source }) {
  const m = {
    platform: { color: T.blue, label: "官方" },
    enterprise: { color: T.purple, label: "企业" },
    community: { color: T.cyan, label: "社区" },
  };
  const s = m[source] || m.platform;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 3,
      padding: "2px 7px", borderRadius: T.radius.sm,
      background: s.color + "18", border: `1px solid ${s.color}30`,
      color: s.color, fontSize: 10, fontWeight: 500,
    }}>
      {s.label}
    </span>
  );
}

function StarRating({ rating }) {
  const full = Math.floor(rating);
  const stars = [];
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      stars.push(<span key={i} style={{ display: "inline-flex" }}>{Icons.star(12)}</span>);
    } else {
      stars.push(<span key={i} style={{ display: "inline-flex" }}>{Icons.starO(12)}</span>);
    }
  }
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
      {stars}
      <span style={{ fontSize: 11, color: T.text2, fontFamily: T.font.mono, marginLeft: 4 }}>{rating}</span>
    </span>
  );
}

function getCategoryIcon(key, size, color) {
  const map = {
    grid: Icons.grid, message: Icons.message, trendingUp: Icons.trendingUp,
    coins: Icons.coins, table: Icons.table, calendar: Icons.calendar,
    server: Icons.server, chart: Icons.chart, code: Icons.code,
  };
  const fn = map[key];
  return fn ? fn(size, color) : Icons.puzzle(size, color);
}

// ─── Main Page ───────────────────────────────────────────────
export default function SkillListPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [activeSource, setActiveSource] = useState("all");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeRisk, setActiveRisk] = useState("all");
  const [activeLicense, setActiveLicense] = useState("all");

  const filtered = SKILLS.filter((sk) => {
    if (activeSource !== "all" && sk.source !== activeSource) return false;
    if (activeCategory !== "all" && sk.category !== activeCategory) return false;
    if (activeRisk !== "all" && sk.risk !== activeRisk) return false;
    if (activeLicense !== "all" && sk.license !== activeLicense) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !sk.name.toLowerCase().includes(q) &&
        !sk.description.toLowerCase().includes(q) &&
        !sk.id.toLowerCase().includes(q)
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
            Skill 注册表
          </h1>
          <p style={{ fontSize: 13, color: T.text3, marginTop: 3 }}>
            共 {SKILLS.length} 个已注册 Skill · 管理 Agent 能力模块
          </p>
        </div>
        <Btn primary onClick={() => navigate("/skills/new")}>
          {Icons.plus(14, "#fff")} 自建 Skill
        </Btn>
      </div>

      {/* Source Tabs */}
      <div style={{
        display: "flex", gap: 4, marginBottom: 20, padding: 3,
        background: T.bg2, borderRadius: T.radius.md,
        border: `1px solid ${T.border1}`, width: "fit-content",
      }}>
        {SOURCES.map((src) => (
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
          <div style={{ fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase", letterSpacing: "0.05em", padding: "6px 10px", marginBottom: 4 }}>
            分类筛选
          </div>
          {CATEGORIES.map((cat) => {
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
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                {getCategoryIcon(cat.icon, 14, active ? T.blue : T.text3)}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Main Content */}
        <div>
          {/* Search + Risk Filter */}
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
                placeholder="搜索 Skill 名称或描述..."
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

            {/* Risk chips */}
            <div style={{ display: "flex", gap: 4 }}>
              {[
                { key: "all", label: "全部风险" },
                { key: "low", label: "Low", color: T.green },
                { key: "medium", label: "Medium", color: T.yellow },
                { key: "high", label: "High", color: T.red },
              ].map((r) => {
                const active = activeRisk === r.key;
                return (
                  <button
                    key={r.key}
                    onClick={() => setActiveRisk(r.key)}
                    style={{
                      padding: "5px 12px", borderRadius: T.radius.sm,
                      background: active ? (r.color ? r.color + "20" : T.bg4) : T.bg2,
                      color: active ? (r.color || T.text0) : T.text3,
                      fontSize: 11, fontWeight: active ? 600 : 400,
                      cursor: "pointer", fontFamily: T.font.sans, transition: "all 0.15s",
                      border: active && r.color ? `1px solid ${r.color}40` : `1px solid ${T.border1}`,
                    }}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skill Cards Grid */}
          {filtered.length === 0 ? (
            <div style={{
              textAlign: "center", padding: "60px 0", color: T.text3, fontSize: 14,
            }}>
              {Icons.search(24, T.text3)}
              <p style={{ marginTop: 12 }}>未找到匹配的 Skill</p>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 14 }}>
              {filtered.map((skill, i) => (
                <div
                  key={skill.id}
                  onClick={() => navigate(`/skills/${skill.id}`)}
                  style={{
                    background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
                    padding: 20, cursor: "pointer", transition: "all 0.2s",
                    animation: `fadeUp 0.35s ease ${i * 0.05}s both`,
                    position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = skill.color + "50";
                    e.currentTarget.style.boxShadow = `0 0 30px ${skill.color}12`;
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
                    background: `radial-gradient(circle, ${skill.color}0A, transparent)`,
                  }} />

                  {(() => {
                    const descLen = skill.description ? skill.description.length : 0;

                    let refSize = 0;
                    if (skill.package && skill.package.files) {
                      skill.package.files.forEach(f => {
                        if (f.path.startsWith('references/')) {
                          refSize += (f.content ? f.content.length : 0);
                        }
                      });
                    }
                    const mdLen = skill.package && skill.package.skillMdContent ? skill.package.skillMdContent.length : 0;
                    const wordEst = Math.floor((mdLen + refSize) / 3);

                    const isSchemaOverload = descLen > 500;
                    const isRuntimeOverload = wordEst > 5000;

                    const fm = skill.package && skill.package.skillMdContent ? parseSkillFrontmatter(skill.package.skillMdContent) : { data: {} };
                    const allowedTools = Array.isArray(fm.data?.["allowed-tools"]) ? fm.data["allowed-tools"] : [];
                    const descScore = scoreSkillDescription(skill.description, skill.name, allowedTools);
                    const isDescriptionPoor = descScore.level === "poor";

                    return (
                      <>
                        {/* Top row: icon + name + version */}
                        <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12, position: "relative" }}>
                          <div style={{
                            width: 38, height: 38, borderRadius: T.radius.md, flexShrink: 0,
                            background: skill.color + "15",
                            display: "flex", alignItems: "center", justifyContent: "center",
                          }}>
                            {getCategoryIcon(
                              CATEGORIES.find((c) => c.key === skill.category)?.icon || "puzzle",
                              18,
                              skill.color,
                            )}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                              <span style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>{skill.name}</span>
                              <span style={{
                                fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                                padding: "1px 6px", background: T.bg3, borderRadius: 3,
                              }}>
                                v{skill.version}
                              </span>
                            </div>
                            <div style={{ display: "flex", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                              <RiskBadge level={skill.risk} />
                              <SourceBadge source={skill.source} />
                              {isSchemaOverload && (
                                <span style={{
                                  display: "inline-flex", alignItems: "center", gap: 3,
                                  padding: "2px 6px", borderRadius: T.radius.sm,
                                  background: T.redGlow, border: `1px solid ${T.redDim}`,
                                  color: T.red, fontSize: 10, fontWeight: 600,
                                }}>
                                  {Icons.alertTriangle(9, T.red)} 声明体积过大
                                </span>
                              )}
                              {isRuntimeOverload && (
                                <span style={{
                                  display: "inline-flex", alignItems: "center", gap: 3,
                                  padding: "2px 6px", borderRadius: T.radius.sm,
                                  background: T.yellowGlow, border: `1px solid ${T.yellowDim}`,
                                  color: T.yellow, fontSize: 10, fontWeight: 600,
                                }}>
                                  {Icons.alertTriangle(9, T.yellow)} 上下文冗长
                                </span>
                              )}
                              {skill.reviewStatus === "pending_review" && (
                                <span style={{
                                  display: "inline-flex", alignItems: "center", gap: 3,
                                  padding: "2px 7px", borderRadius: T.radius.sm,
                                  background: T.yellowGlow, border: `1px solid ${T.yellowDim}`,
                                  color: T.yellow, fontSize: 10, fontWeight: 600,
                                }}>
                                  {Icons.clock(9, T.yellow)} 待审核
                                </span>
                              )}
                              {(() => {
                                const rv = validateRiskLevel(skill.risk, getSkillRequiredPermissions(skill, TOOLS));
                                if (!rv.mismatch) return null;
                                return (
                                  <span style={{
                                    display: "inline-flex", alignItems: "center", gap: 3,
                                    padding: "2px 7px", borderRadius: T.radius.sm,
                                    background: T.redGlow, border: `1px solid ${T.redDim}`,
                                    color: T.red, fontSize: 10, fontWeight: 600,
                                  }}>
                                    {Icons.alertTriangle(9, T.red)} 应为 {rv.autoRisk.toUpperCase()}
                                  </span>
                                );
                              })()}
                              {isDescriptionPoor && (
                                <span style={{
                                  display: "inline-flex", alignItems: "center", gap: 3,
                                  padding: "2px 7px", borderRadius: T.radius.sm,
                                  background: T.redGlow, border: `1px solid ${T.redDim}`,
                                  color: T.red, fontSize: 10, fontWeight: 600,
                                }}>
                                  {Icons.alertTriangle(9, T.red)} 描述待优化
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </>
                    )
                  }
                  )()
                  }

                  {/* Description */}
                  <p style={{
                    fontSize: 12, color: T.text2, lineHeight: 1.6, marginBottom: 14,
                    display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical",
                    overflow: "hidden", textOverflow: "ellipsis",
                  }}>
                    {skill.description}
                  </p>

                  {/* Dependencies */}
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 14 }}>
                    {(skill.requirements?.pythonPackages || []).slice(0, 3).map((pkg) => (
                      <span key={pkg.name} style={{
                        fontSize: 10, fontFamily: T.font.mono, color: T.text3,
                        padding: "2px 7px", background: T.bg3, borderRadius: 3,
                        border: `1px solid ${T.border1}`,
                      }}>
                        {pkg.name}
                      </span>
                    ))}
                    {(skill.requirements?.pythonPackages || []).length > 3 && (
                      <span style={{
                        fontSize: 10, color: T.text3, padding: "2px 7px",
                        background: T.bg3, borderRadius: 3, border: `1px solid ${T.border1}`,
                      }}>
                        +{skill.requirements.pythonPackages.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Footer: agents, executions, stars */}
                  <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    paddingTop: 12, borderTop: `1px solid ${T.border1}`,
                  }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                        {Icons.bot(12, T.text3)}
                        <span style={{ fontFamily: T.font.mono }}>{skill.agents}</span> Agents
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, color: T.text3 }}>
                        {Icons.zap(12, T.text3)}
                        <span style={{ fontFamily: T.font.mono }}>{skill.executions.toLocaleString()}</span>
                      </span>
                    </div>
                    <StarRating rating={skill.stars} />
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
