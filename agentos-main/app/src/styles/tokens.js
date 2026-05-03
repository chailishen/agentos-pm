// ═══════════════════════════════════════════════════════════════
// UNIFIED DESIGN SYSTEM TOKENS + THEME STORE
// ═══════════════════════════════════════════════════════════════
const THEME_STORAGE_KEY = "agentos:theme";
const FALLBACK_THEME = "dark";
const SYSTEM_PREFERENCE = "system";

const SURFACE_THEMES = {
  dark: {
    bg0: "#06060A",
    bg1: "#0C0C10",
    bg2: "#111116",
    bg3: "#19191F",
    bg4: "#222230",
    border1: "#1A1A22",
    border2: "#26263A",
    border3: "#35354A",
    text0: "#F4F4F8",
    text1: "#D0D0DA",
    text2: "#8E8EA0",
    text3: "#56566A",
    blueDim: "#1A3060",
    blueGlow: "rgba(74,140,255,0.15)",
    greenDim: "#0D3B2B",
    greenGlow: "rgba(52,211,153,0.15)",
    yellowDim: "#3B2E0A",
    yellowGlow: "rgba(251,191,36,0.15)",
    redDim: "#3B1515",
    redGlow: "rgba(248,113,113,0.15)",
    purpleDim: "#2A1F50",
    purpleGlow: "rgba(167,139,250,0.15)",
  },
  light: {
    bg0: "#F4F7FC",
    bg1: "#FFFFFF",
    bg2: "#F8FAFF",
    bg3: "#EEF2FA",
    bg4: "#E2E8F3",
    border1: "#D8DFEA",
    border2: "#C4CFDF",
    border3: "#AAB8CE",
    text0: "#101828",
    text1: "#2A3547",
    text2: "#55627C",
    text3: "#7D889F",
    blueDim: "#E7F0FF",
    blueGlow: "rgba(74,140,255,0.2)",
    greenDim: "#E5F8EF",
    greenGlow: "rgba(16,185,129,0.18)",
    yellowDim: "#FFF5DE",
    yellowGlow: "rgba(245,158,11,0.2)",
    redDim: "#FDECEC",
    redGlow: "rgba(239,68,68,0.16)",
    purpleDim: "#F1EBFF",
    purpleGlow: "rgba(139,92,246,0.18)",
  },
};

export const THEME_OPTIONS = [
  { value: "dark", label: "深色" },
  { value: "light", label: "浅色" },
  { value: SYSTEM_PREFERENCE, label: "系统" },
];

const listeners = new Set();

// currentPreference: 用户偏好（dark | light | system）
// resolvedTheme: 实际用于渲染的主题键（dark | light）
let currentPreference = SYSTEM_PREFERENCE;
let resolvedTheme = FALLBACK_THEME;

let systemMediaQuery = null;
let systemMediaListener = null;

const supportsDOM = () => typeof window !== "undefined" && typeof document !== "undefined";
const isValidResolvedTheme = (theme) =>
  Object.prototype.hasOwnProperty.call(SURFACE_THEMES, theme);
const normalizeResolvedTheme = (theme) =>
  isValidResolvedTheme(theme) ? theme : FALLBACK_THEME;

const getSystemPreferredTheme = () => {
  if (!supportsDOM() || !window.matchMedia) return FALLBACK_THEME;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const applySurfaceTheme = (theme) => {
  if (!supportsDOM()) return;
  const palette = SURFACE_THEMES[normalizeResolvedTheme(theme)];
  const root = document.documentElement;
  Object.entries(palette).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value);
  });
  root.setAttribute("data-theme", theme);
};

const notifyTheme = () => {
  listeners.forEach((listener) => listener(currentPreference));
};

const cleanupSystemMedia = () => {
  if (systemMediaQuery && systemMediaListener) {
    try {
      systemMediaQuery.removeEventListener("change", systemMediaListener);
    } catch {
      // Older browsers: ignore
    }
  }
  systemMediaQuery = null;
  systemMediaListener = null;
};

const ensureSystemMedia = () => {
  if (!supportsDOM() || !window.matchMedia) return;
  if (systemMediaQuery) return;
  systemMediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  systemMediaListener = (event) => {
    // 仅在 system 模式下响应系统主题变化
    if (currentPreference !== SYSTEM_PREFERENCE) return;
    resolvedTheme = event.matches ? "dark" : "light";
    applySurfaceTheme(resolvedTheme);
  };
  try {
    systemMediaQuery.addEventListener("change", systemMediaListener);
  } catch {
    // Safari < 14 等不支持 addEventListener 的场景，可以降级不监听
  }
};

export const initializeTheme = () => {
  let persisted = SYSTEM_PREFERENCE;
  if (supportsDOM()) {
    try {
      persisted = window.localStorage.getItem(THEME_STORAGE_KEY) || SYSTEM_PREFERENCE;
    } catch {
      persisted = SYSTEM_PREFERENCE;
    }
  }

  // 允许 persisted 为 system
  if (persisted === SYSTEM_PREFERENCE) {
    currentPreference = SYSTEM_PREFERENCE;
    resolvedTheme = getSystemPreferredTheme();
    ensureSystemMedia();
  } else {
    currentPreference = isValidResolvedTheme(persisted) ? persisted : FALLBACK_THEME;
    resolvedTheme = currentPreference;
    cleanupSystemMedia();
  }

  applySurfaceTheme(resolvedTheme);
  return currentPreference;
};

export const setTheme = (nextPreference) => {
  if (nextPreference === currentPreference) return currentPreference;
  currentPreference = nextPreference === SYSTEM_PREFERENCE || isValidResolvedTheme(nextPreference)
    ? nextPreference
    : FALLBACK_THEME;

  if (currentPreference === SYSTEM_PREFERENCE) {
    resolvedTheme = getSystemPreferredTheme();
    ensureSystemMedia();
  } else {
    resolvedTheme = currentPreference;
    cleanupSystemMedia();
  }

  applySurfaceTheme(resolvedTheme);

  if (supportsDOM()) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, currentPreference);
    } catch {
      // Ignore localStorage write failure.
    }
  }

  notifyTheme();
  return currentPreference;
};

export const getTheme = () => currentPreference;

export const subscribeTheme = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

const T = {
  // Surface tokens are CSS vars so every existing inline style can react to theme changes.
  bg0: "var(--bg0)",
  bg1: "var(--bg1)",
  bg2: "var(--bg2)",
  bg3: "var(--bg3)",
  bg4: "var(--bg4)",

  border1: "var(--border1)",
  border2: "var(--border2)",
  border3: "var(--border3)",

  text0: "var(--text0)",
  text1: "var(--text1)",
  text2: "var(--text2)",
  text3: "var(--text3)",

  // Opacity-safe surface variants for places that previously used hex + alpha.
  bg2A40: "color-mix(in srgb, var(--bg2) 40%, transparent)",
  bg3A30: "color-mix(in srgb, var(--bg3) 30%, transparent)",
  border1A08: "color-mix(in srgb, var(--border1) 8%, transparent)",
  border1A60: "color-mix(in srgb, var(--border1) 60%, transparent)",
  redDimA15: "color-mix(in srgb, var(--redDim) 15%, transparent)",
  redDimA30: "color-mix(in srgb, var(--redDim) 30%, transparent)",
  redDimA40: "color-mix(in srgb, var(--redDim) 40%, transparent)",

  // Accent colors stay explicit to preserve existing alpha concatenation (e.g. T.blue + "20").
  blue: "#4A8CFF",
  blueGlow: "var(--blueGlow)",
  blueDim: "var(--blueDim)",

  green: "#34D399",
  greenGlow: "var(--greenGlow)",
  greenDim: "var(--greenDim)",

  yellow: "#FBBF24",
  yellowGlow: "var(--yellowGlow)",
  yellowDim: "var(--yellowDim)",

  red: "#F87171",
  redGlow: "var(--redGlow)",
  redDim: "var(--redDim)",

  purple: "#A78BFA",
  purpleGlow: "var(--purpleGlow)",
  purpleDim: "var(--purpleDim)",

  orange: "#FB923C",
  cyan: "#06B6D4",
  pink: "#EC4899",

  radius: { sm: 5, md: 8, lg: 12, xl: 16 },

  font: {
    mono: "'JetBrains Mono', 'Fira Code', monospace",
    sans: "'Noto Sans SC', 'SF Pro Display', -apple-system, system-ui, sans-serif",
  },
};

export default T;
