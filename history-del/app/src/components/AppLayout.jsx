import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import T, { THEME_OPTIONS, getTheme, setTheme, subscribeTheme } from "../styles/tokens";
import Icons from "./Icons";
import globalCSS from "../styles/global";
import CreateTaskDrawer from "./CreateTaskDrawer";
import { CONVERSATION_LIST } from "../data/agents";
import changelogData from 'virtual:git-changelog';

const NAV_ITEMS = [
  { id: "dashboard", path: "/dashboard", label: "概览", icon: Icons.grid },
  { id: "agents", path: "/agents", label: "智能体", icon: Icons.bot },
  { id: "skills", path: "/skills", label: "技能", icon: Icons.puzzle },
  {
    id: "tools", path: "/tools/registry", label: "工具", icon: Icons.zap, children: [
      { id: "tools-registry", path: "/tools/registry", label: "工具注册表", icon: Icons.zap },
      { id: "tools-mcp", path: "/tools/mcp", label: "MCP 服务器", icon: Icons.plug },
    ]
  },
  { id: "conversations", path: "/conversations", label: "对话", icon: Icons.chat },
  {
    id: "security", path: "/security/policies", label: "安全", icon: Icons.shield, children: [
      { id: "security-policies", path: "/security/policies", label: "安全策略", icon: Icons.lock },
      { id: "security-audit", path: "/security/audit", label: "审计日志", icon: Icons.file },
      { id: "security-compliance", path: "/security/compliance", label: "合规报告", icon: Icons.chart },
    ]
  },
  { id: "billing", path: "/billing", label: "费用", icon: Icons.coins },
  {
    id: "settings", path: "/settings/general", label: "设置", icon: Icons.settings, children: [
      { id: "settings-general", path: "/settings/general", label: "基本设置", icon: Icons.settings },
      { id: "settings-models", path: "/settings/models", label: "模型配置", icon: Icons.cpu },
      { id: "settings-channels", path: "/settings/channels", label: "渠道管理", icon: Icons.message },
    ]
  },
];

export default function AppLayout({ children }) {
  const [activeTheme, setActiveTheme] = useState(() => getTheme());
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [conversationDropdownOpen, setConversationDropdownOpen] = useState(false);
  const [submenuPopoverId, setSubmenuPopoverId] = useState(null);
  const [themePopoverOpen, setThemePopoverOpen] = useState(false);
  const conversationDropdownRef = useRef(null);
  const submenuCloseTimerRef = useRef(null);
  const themePopoverRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const runningConversations = CONVERSATION_LIST.filter((c) => c.status === "running");

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (conversationDropdownRef.current && !conversationDropdownRef.current.contains(e.target)) {
        setConversationDropdownOpen(false);
      }
      if (themePopoverRef.current && !themePopoverRef.current.contains(e.target)) {
        setThemePopoverOpen(false);
      }
    };
    if (conversationDropdownOpen || themePopoverOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [conversationDropdownOpen, themePopoverOpen]);

  useEffect(() => subscribeTheme(setActiveTheme), []);

  const sideW = collapsed ? 62 : 210;

  const getActiveNav = () => {
    const path = location.pathname;
    if (path.startsWith("/agents")) return "agents";
    if (path.startsWith("/skills")) return "skills";
    if (path.startsWith("/tools")) return "tools";
    if (path.startsWith("/conversations")) return "conversations";
    if (path.startsWith("/security")) return "security";
    if (path.startsWith("/billing")) return "billing";
    if (path.startsWith("/settings")) return "settings";
    return "dashboard";
  };

  const activeNav = getActiveNav();

  const latestUpdate = changelogData && changelogData.length > 0 ? changelogData[0] : null;
  const currentVersion = latestUpdate
    ? `v${new Date(latestUpdate.date).getFullYear()}.${String(new Date(latestUpdate.date).getMonth() + 1).padStart(2, '0')}.${String(new Date(latestUpdate.date).getDate()).padStart(2, '0')}`
    : "v1.0.0";

  return (
    <div style={{
      width: "100vw", height: "100vh", background: T.bg0, color: T.text0,
      fontFamily: T.font.sans, display: "flex", flexDirection: "column", overflow: "hidden",
    }}>
      <style>{globalCSS}</style>

      {/* ─── Top Bar ─── */}
      <header style={{
        height: 54, display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 20px", borderBottom: `1px solid ${T.border1}`,
        background: T.bg0, zIndex: 100, flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setCollapsed(!collapsed)}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: `linear-gradient(135deg, ${T.blue}, #2563EB)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 18px ${T.blueGlow}`,
            }}>
              <span style={{ fontSize: 14 }}>⚡</span>
            </div>
            {!collapsed && (
              <span style={{
                fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em",
                background: `linear-gradient(135deg, ${T.text0}, ${T.text2})`,
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                cursor: "pointer",
              }}
                onClick={(e) => { e.stopPropagation(); navigate("/dashboard"); }}
              >AgentForge</span>
            )}
          </div>
        </div>

        <div style={{ flex: 1, maxWidth: 380, margin: "0 28px" }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: "7px 14px",
            background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
          }}>
            {Icons.search(14, T.text3)}
            <input placeholder="搜索智能体、技能、工具、对话..." style={{
              background: "none", border: "none", outline: "none", color: T.text2,
              fontSize: 13, width: "100%", fontFamily: T.font.sans,
            }} />
            <kbd style={{
              padding: "2px 6px", borderRadius: 4, background: T.bg4,
              color: T.text3, fontSize: 10, border: `1px solid ${T.border2}`,
            }}>⌘K</kbd>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            onClick={() => setDrawerOpen(true)}
            style={{
              display: "flex", alignItems: "center", gap: 7, padding: "6px 14px",
              borderRadius: T.radius.sm, border: "none", cursor: "pointer",
              background: `linear-gradient(135deg, ${T.blue}, #2563EB)`,
              color: "#fff", fontSize: 12, fontWeight: 600, fontFamily: T.font.sans,
              boxShadow: `0 0 16px ${T.blueGlow}`,
              transition: "all 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 24px rgba(74,140,255,0.3)`; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 0 16px ${T.blueGlow}`; }}
          >
            {Icons.plus(13, "#fff")}
            <span>新建对话</span>
          </button>

          {/* ─── Conversation Dropdown ─── */}
          <div ref={conversationDropdownRef} style={{ position: "relative" }}>
            <button
              onClick={() => setConversationDropdownOpen(!conversationDropdownOpen)}
              style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
                borderRadius: T.radius.sm, border: `1px solid ${T.border1}`, cursor: "pointer",
                background: conversationDropdownOpen ? T.bg3 : T.bg2,
                color: T.text2, fontSize: 12, fontWeight: 500, fontFamily: T.font.sans,
                transition: "all 0.15s", position: "relative",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
              onMouseLeave={e => { if (!conversationDropdownOpen) e.currentTarget.style.background = T.bg2; }}
            >
              {Icons.list(14, T.text2)}
              <span>对话</span>
              {runningConversations.length > 0 && (
                <span style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  minWidth: 16, height: 16, padding: "0 4px",
                  borderRadius: 8, background: T.blue, color: "#fff",
                  fontSize: 10, fontWeight: 700, lineHeight: 1,
                }}>
                  {runningConversations.length}
                </span>
              )}
              {Icons.chevDown(12, T.text3)}
            </button>

            {conversationDropdownOpen && (
              <div style={{
                position: "absolute", top: "calc(100% + 6px)", right: 0,
                width: 360, background: T.bg2, border: `1px solid ${T.border1}`,
                borderRadius: T.radius.lg, boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
                zIndex: 200, overflow: "hidden",
                animation: "fadeUp 0.15s ease",
              }}>
                {/* Dropdown Header */}
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "12px 16px", borderBottom: `1px solid ${T.border1}`,
                }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>进行中的对话</span>
                  <span style={{
                    fontSize: 11, color: T.text3, fontFamily: T.font.mono,
                  }}>
                    {runningConversations.length} 个运行中
                  </span>
                </div>

                {/* Running Conversation List */}
                <div style={{ maxHeight: 280, overflowY: "auto" }}>
                  {runningConversations.length === 0 ? (
                    <div style={{
                      padding: "28px 16px", textAlign: "center",
                      color: T.text3, fontSize: 12,
                    }}>
                      暂无进行中的对话
                    </div>
                  ) : (
                    runningConversations.map((conversation) => (
                      <div
                        key={conversation.id}
                        onClick={() => { setConversationDropdownOpen(false); navigate(`/conversations/${conversation.id}`); }}
                        style={{
                          display: "flex", alignItems: "center", gap: 10,
                          padding: "10px 16px", cursor: "pointer",
                          transition: "background 0.12s",
                          borderBottom: `1px solid ${T.border1}`,
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                        onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                      >
                        {/* Running indicator dot */}
                        <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center", width: 14, height: 14, flexShrink: 0 }}>
                          <span style={{ position: "absolute", width: 14, height: 14, borderRadius: "50%", background: T.blue, opacity: 0.2, animation: "pulse 2s ease infinite" }} />
                          <span style={{ width: 8, height: 8, borderRadius: "50%", background: T.blue, position: "relative", zIndex: 1 }} />
                        </span>
                        {/* Conversation info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 12, fontWeight: 500, color: T.text0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {conversation.title}
                          </div>
                          <div style={{ fontSize: 11, color: T.text3, marginTop: 2, display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ color: conversation.agentColor, fontWeight: 500 }}>{conversation.agentName}</span>
                            <span>·</span>
                            <span>{conversation.id}</span>
                            <span>·</span>
                            <span>{conversation.updatedAt}</span>
                          </div>
                        </div>
                        <span style={{ flexShrink: 0 }}>{Icons.chevRight(13, T.text3)}</span>
                      </div>
                    ))
                  )}
                </div>

                {/* Dropdown Footer - View All */}
                <div
                  onClick={() => { setConversationDropdownOpen(false); navigate("/conversations"); }}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                    padding: "10px 16px", borderTop: `1px solid ${T.border1}`,
                    cursor: "pointer", transition: "background 0.12s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = T.bg3; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
                >
                  <span style={{ fontSize: 12, fontWeight: 500, color: T.blue }}>查看全部对话</span>
                  {Icons.chevRight(13, T.blue)}
                </div>
              </div>
            )}
          </div>

          {/* Docs Link */}
          <a
            href="/docs"
            target="_blank"
            rel="noopener noreferrer"
            title="产品文档"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: 28, height: 28, borderRadius: 6,
              background: T.bg2, cursor: "pointer", textDecoration: "none",
              transition: "background 0.15s", color: T.text3
            }}
            onMouseEnter={e => { e.currentTarget.style.background = T.bg3; e.currentTarget.style.color = T.text1; }}
            onMouseLeave={e => { e.currentTarget.style.background = T.bg2; e.currentTarget.style.color = T.text3; }}
          >
            {Icons.book ? Icons.book(15) : Icons.file(15)}
          </a>

          <div style={{
            position: "relative", padding: 5, borderRadius: 6,
            background: T.bg2, cursor: "pointer",
          }}>
            {Icons.bell(15, T.text3)}
            <span style={{
              position: "absolute", top: 2, right: 2, width: 6, height: 6,
              borderRadius: "50%", background: T.red, border: `2px solid ${T.bg0}`,
            }} />
          </div>
          <div style={{
            width: 30, height: 30, borderRadius: "50%",
            background: `linear-gradient(135deg, ${T.blue}, ${T.purple})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 12, fontWeight: 600, cursor: "pointer",
          }}>A</div>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* ─── Side Nav ─── */}
        <nav style={{
          width: sideW, flexShrink: 0, borderRight: `1px solid ${T.border1}`,
          padding: "14px 8px", display: "flex", flexDirection: "column", gap: 2,
          transition: "width 0.25s cubic-bezier(0.4,0,0.2,1)",
          overflow: "visible", background: T.bg0,
        }}>
          {NAV_ITEMS.map(item => {
            const active = item.id === activeNav;
            const activeChild = item.children && item.children.find(c => location.pathname === c.path);
            const showSubmenuPopover = collapsed && item.children && submenuPopoverId === item.id;
            const clearSubmenuTimer = () => {
              if (submenuCloseTimerRef.current) {
                clearTimeout(submenuCloseTimerRef.current);
                submenuCloseTimerRef.current = null;
              }
            };
            const scheduleCloseSubmenu = () => {
              clearSubmenuTimer();
              submenuCloseTimerRef.current = setTimeout(() => setSubmenuPopoverId(null), 180);
            };
            return (
              <div
                key={item.id}
                style={{ position: "relative" }}
                onMouseEnter={() => {
                  if (collapsed && item.children) {
                    clearSubmenuTimer();
                    setSubmenuPopoverId(item.id);
                  }
                }}
                onMouseLeave={scheduleCloseSubmenu}
              >
                <button
                  onClick={() => navigate(item.children && active ? (activeChild ? item.path : item.children[0].path) : item.path)}
                  style={{
                    display: "flex", alignItems: "center", gap: 11,
                    padding: collapsed ? "9px 0" : "9px 14px",
                    justifyContent: collapsed ? "center" : "flex-start",
                    borderRadius: T.radius.md, border: "none", cursor: "pointer",
                    fontFamily: T.font.sans, fontSize: 13,
                    background: active ? T.blueDim : "transparent",
                    color: active ? T.text0 : T.text3,
                    fontWeight: active ? 600 : 400, transition: "all 0.15s",
                    width: "100%", position: "relative",
                  }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.background = T.bg2; e.currentTarget.style.color = T.text2; } }}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.text3; } }}
                >
                  {active && (
                    <div style={{
                      position: "absolute", left: 0, top: "20%", height: "60%",
                      width: 3, borderRadius: "0 2px 2px 0", background: T.blue,
                    }} />
                  )}
                  {item.icon(16, active ? T.blue : "currentColor")}
                  {!collapsed && <span>{item.label}</span>}
                </button>
                {/* Sub-navigation for children (expanded) */}
                {item.children && active && !collapsed && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 1, paddingLeft: 20, marginTop: 2, marginBottom: 2 }}>
                    {item.children.map(child => {
                      const childActive = location.pathname === child.path;
                      return (
                        <button
                          key={child.id}
                          onClick={() => navigate(child.path)}
                          style={{
                            display: "flex", alignItems: "center", gap: 9,
                            padding: "7px 12px", borderRadius: T.radius.sm,
                            border: "none", cursor: "pointer",
                            fontFamily: T.font.sans, fontSize: 12,
                            background: childActive ? T.bg3 : "transparent",
                            color: childActive ? T.text0 : T.text3,
                            fontWeight: childActive ? 500 : 400,
                            transition: "all 0.15s", width: "100%",
                          }}
                          onMouseEnter={e => { if (!childActive) { e.currentTarget.style.background = T.bg2; e.currentTarget.style.color = T.text2; } }}
                          onMouseLeave={e => { if (!childActive) { e.currentTarget.style.background = childActive ? T.bg3 : "transparent"; e.currentTarget.style.color = childActive ? T.text0 : T.text3; } }}
                        >
                          {child.icon(13, childActive ? T.blue : "currentColor")}
                          <span>{child.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
                {/* Collapsed: submenu popover */}
                {showSubmenuPopover && (
                  <div
                    onMouseEnter={clearSubmenuTimer}
                    onMouseLeave={scheduleCloseSubmenu}
                    style={{
                      position: "absolute",
                      left: "100%",
                      top: 0,
                      marginLeft: 6,
                      minWidth: 140,
                      padding: "6px 0",
                      background: T.bg2,
                      border: `1px solid ${T.border1}`,
                      borderRadius: T.radius.lg,
                      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
                      zIndex: 150,
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <div style={{ padding: "8px 12px 6px", borderBottom: `1px solid ${T.border1}`, fontSize: 12, fontWeight: 600, color: T.text0 }}>
                      {item.label}
                    </div>
                    {item.children.map(child => {
                      const childActive = location.pathname === child.path;
                      return (
                        <button
                          key={child.id}
                          onClick={() => { setSubmenuPopoverId(null); navigate(child.path); }}
                          style={{
                            display: "flex", alignItems: "center", gap: 8,
                            padding: "8px 12px", border: "none", cursor: "pointer",
                            fontFamily: T.font.sans, fontSize: 12,
                            background: childActive ? T.bg3 : "transparent",
                            color: childActive ? T.text0 : T.text2,
                            fontWeight: childActive ? 500 : 400,
                            transition: "all 0.15s", width: "100%", textAlign: "left",
                          }}
                          onMouseEnter={e => { if (!childActive) e.currentTarget.style.background = T.bg3; }}
                          onMouseLeave={e => { if (!childActive) e.currentTarget.style.background = "transparent"; }}
                        >
                          {child.icon(13, childActive ? T.blue : "currentColor")}
                          <span>{child.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ marginTop: "auto", paddingTop: 10 }}>
            <div style={{
              display: "flex",
              justifyContent: "center",
              padding: collapsed ? "12px 0 4px" : "12px 10px 4px",
              marginBottom: 4,
            }}>
              <a
                href="/docs?id=changelog"
                target="_blank"
                rel="noopener noreferrer"
                title="查看版本更新日志"
                style={{
                  fontSize: 11,
                  fontFamily: T.font.mono,
                  color: T.text3,
                  textDecoration: "none",
                  transition: "color 0.15s",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  position: "relative",
                  paddingRight: 8
                }}
                onMouseEnter={e => { e.currentTarget.style.color = T.text2; }}
                onMouseLeave={e => { e.currentTarget.style.color = T.text3; }}
              >
                {collapsed ? "v..." : `AgentOS ${currentVersion}`}
                <span style={{
                  position: "absolute", top: -2, right: 0, width: 6, height: 6,
                  borderRadius: "50%", background: T.red, border: `1px solid ${T.bg0}`
                }} />
              </a>
            </div>

            <div style={{
              borderTop: `1px solid ${T.border1}`,
              paddingTop: 10,
            }}>
              <div
                ref={themePopoverRef}
                style={{ position: "relative" }}
              >
                <div
                  onClick={collapsed ? () => setThemePopoverOpen((o) => !o) : undefined}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: collapsed ? "center" : "space-between",
                    gap: 8,
                    padding: collapsed ? "8px 6px" : "8px 10px",
                    borderRadius: T.radius.md,
                    background: T.bg2,
                    cursor: collapsed ? "pointer" : "default",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                    {collapsed && Icons.layers(13, T.text3)}
                  </div>
                  {!collapsed && (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        padding: 2,
                        borderRadius: 999,
                        background: T.bg3,
                      }}
                    >
                      <button
                        type="button"
                        title="浅色"
                        aria-label="浅色"
                        onClick={() => setTheme("light")}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 24,
                          height: 24,
                          borderRadius: 999,
                          border: "none",
                          cursor: "pointer",
                          background: activeTheme === "light" ? T.blue : "transparent",
                          color: activeTheme === "light" ? "#fff" : T.text3,
                          transition: "all 0.15s",
                        }}
                      >
                        {Icons.sun(14, activeTheme === "light" ? "#fff" : T.text3)}
                      </button>
                      <button
                        type="button"
                        title="深色"
                        aria-label="深色"
                        onClick={() => setTheme("dark")}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 24,
                          height: 24,
                          borderRadius: 999,
                          border: "none",
                          cursor: "pointer",
                          background: activeTheme === "dark" ? T.blue : "transparent",
                          color: activeTheme === "dark" ? "#fff" : T.text3,
                          transition: "all 0.15s",
                        }}
                      >
                        {Icons.moon(14, activeTheme === "dark" ? "#fff" : T.text3)}
                      </button>
                      <button
                        type="button"
                        title="系统"
                        aria-label="系统"
                        onClick={() => setTheme("system")}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 24,
                          height: 24,
                          borderRadius: 999,
                          border: "none",
                          cursor: "pointer",
                          background: activeTheme === "system" ? T.blue : "transparent",
                          color: activeTheme === "system" ? "#fff" : T.text3,
                          transition: "all 0.15s",
                        }}
                      >
                        {Icons.monitor(14, activeTheme === "system" ? "#fff" : T.text3)}
                      </button>
                    </div>
                  )}
                  {collapsed && (
                    <span style={{ display: "flex", alignItems: "center" }}>
                      {Icons.chevRight(12, T.text3)}
                    </span>
                  )}
                </div>
                {/* Collapsed: theme options popover */}
                {collapsed && themePopoverOpen && (
                  <div
                    style={{
                      position: "absolute",
                      left: "100%",
                      bottom: 0,
                      marginLeft: 6,
                      minWidth: 100,
                      padding: "6px 0",
                      background: T.bg2,
                      border: `1px solid ${T.border1}`,
                      borderRadius: T.radius.lg,
                      boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
                      zIndex: 150,
                      display: "flex",
                      flexDirection: "column",
                      gap: 0,
                    }}
                  >
                    {THEME_OPTIONS.map((theme) => (
                      <button
                        key={theme.value}
                        onClick={() => { setTheme(theme.value); setThemePopoverOpen(false); }}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "8px 12px",
                          border: "none",
                          cursor: "pointer",
                          fontFamily: T.font.sans,
                          fontSize: 12,
                          background: activeTheme === theme.value ? T.bg3 : "transparent",
                          color: activeTheme === theme.value ? T.text0 : T.text2,
                          fontWeight: activeTheme === theme.value ? 600 : 400,
                          transition: "all 0.15s",
                          width: "100%",
                          textAlign: "left",
                        }}
                        onMouseEnter={e => { if (activeTheme !== theme.value) e.currentTarget.style.background = T.bg3; }}
                        onMouseLeave={e => { if (activeTheme !== theme.value) e.currentTarget.style.background = "transparent"; }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                          {theme.value === "light" && Icons.sun(13, activeTheme === theme.value ? T.text0 : T.text2)}
                          {theme.value === "dark" && Icons.moon(13, activeTheme === theme.value ? T.text0 : T.text2)}
                          {theme.value === "system" && Icons.monitor(13, activeTheme === theme.value ? T.text0 : T.text2)}
                          <span>{theme.label}</span>
                        </span>
                        {activeTheme === theme.value && (
                          <span style={{ color: T.blue }}>{Icons.check(12, "currentColor")}</span>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* ─── Main Content ─── */}
        <main style={{ flex: 1, overflow: "auto", padding: 28, background: T.bg0 }}>
          <div style={{ maxWidth: 1360, margin: "0 auto" }}>
            {children}
          </div>
        </main>
      </div>

      {/* ─── Create Conversation Drawer ─── */}
      <CreateTaskDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
