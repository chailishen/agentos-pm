const icons = {
  search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>',
  "message-plus": '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h7"></path><path d="M19 3v6"></path><path d="M16 6h6"></path>',
  "message-circle": '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.8 8.8 0 0 1-4-.9L3 21l1.6-4.4A8.5 8.5 0 1 1 21 11.5Z"></path>',
  folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"></path>',
  "folder-input":
    '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"></path><path d="M7 12h6"></path><path d="m11 10 2 2-2 2"></path>',
  blocks: '<path d="M10 3H4v6h6V3Z"></path><path d="M20 15h-6v6h6v-6Z"></path><path d="M14 3h4a2 2 0 0 1 2 2v4"></path><path d="M10 21H6a2 2 0 0 1-2-2v-4"></path><path d="M14 7h6"></path><path d="M4 17h6"></path>',
  clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
  refresh: '<path d="M21 12a9 9 0 0 1-15.5 6.3"></path><path d="M3 12A9 9 0 0 1 18.5 5.7"></path><path d="M18 2v4h-4"></path><path d="M6 22v-4h4"></path>',
  clipboard: '<path d="M9 5h6"></path><path d="M9 3h6v4H9z"></path><path d="M5 5h3"></path><path d="M16 5h3v16H5V5"></path><path d="m8 13 2 2 5-5"></path>',
  puzzle: '<path d="M19 13.5V20H4.5v-5.8A2.5 2.5 0 1 0 4.5 9V4H10a2.5 2.5 0 1 0 5 0h4v5.5a2.5 2.5 0 1 1 0 4Z"></path>',
  moon: '<path d="M21 12.8A8 8 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"></path>',
  settings: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"></path><path d="M19.4 15a1.8 1.8 0 0 0 .4 2l.1.1a2.1 2.1 0 1 1-3 3l-.1-.1a1.8 1.8 0 0 0-2-.4 1.8 1.8 0 0 0-1.1 1.7V21a2.1 2.1 0 1 1-4.2 0v-.2a1.8 1.8 0 0 0-1.2-1.7 1.8 1.8 0 0 0-2 .4l-.1.1a2.1 2.1 0 1 1-3-3l.1-.1a1.8 1.8 0 0 0 .4-2 1.8 1.8 0 0 0-1.7-1.1H2a2.1 2.1 0 1 1 0-4.2h.2a1.8 1.8 0 0 0 1.7-1.2 1.8 1.8 0 0 0-.4-2l-.1-.1a2.1 2.1 0 1 1 3-3l.1.1a1.8 1.8 0 0 0 2 .4H9a1.8 1.8 0 0 0 1-1.7V2a2.1 2.1 0 1 1 4.2 0v.2a1.8 1.8 0 0 0 1.1 1.7 1.8 1.8 0 0 0 2-.4l.1-.1a2.1 2.1 0 1 1 3 3l-.1.1a1.8 1.8 0 0 0-.4 2V9a1.8 1.8 0 0 0 1.7 1.1h.2a2.1 2.1 0 1 1 0 4.2h-.2a1.8 1.8 0 0 0-1.7 1.1Z"></path>',
  plus: '<path d="M12 5v14"></path><path d="M5 12h14"></path>',
  cube: '<path d="m12 3 8 4v10l-8 4-8-4V7l8-4Z"></path><path d="m12 12 8-4"></path><path d="M12 12v10"></path><path d="m12 12-8-4"></path>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 0 1 0 9Z"></path>',
  "chevron-down": '<path d="m6 9 6 6 6-6"></path>',
  "chevron-right": '<path d="m9 18 6-6-6-6"></path>',
  ellipsis: '<circle cx="5" cy="12" r="1.5"></circle><circle cx="12" cy="12" r="1.5"></circle><circle cx="19" cy="12" r="1.5"></circle>',
  /** 会话列表：普通会话左侧/右侧点缀用的气泡与三点（圆点为填充以在细线描边气泡上清晰可见） */
  "session-bubble":
    '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path><circle cx="9.5" cy="10.5" r="0.9" fill="currentColor" stroke="none"></circle><circle cx="12" cy="10.5" r="0.9" fill="currentColor" stroke="none"></circle><circle cx="14.5" cy="10.5" r="0.9" fill="currentColor" stroke="none"></circle>',
  "bar-chart": '<path d="M5 18v-5"></path><path d="M12 18V7"></path><path d="M19 18v-8"></path>',
  sliders: '<path d="M4 7h7"></path><path d="M15 7h5"></path><path d="M13 5v4"></path><path d="M4 17h4"></path><path d="M12 17h8"></path><path d="M10 15v4"></path>',
  "folder-plus": '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"></path><path d="M12 10v6"></path><path d="M9 13h6"></path>',
  bot: '<path d="M12 8V4"></path><rect x="5" y="8" width="14" height="10" rx="3"></rect><path d="M9 13h.01"></path><path d="M15 13h.01"></path><path d="M19 12h2"></path><path d="M3 12h2"></path>',
  mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3Z"></path><path d="M19 11a7 7 0 0 1-14 0"></path><path d="M12 18v3"></path>',
  "arrow-up": '<path d="M12 19V5"></path><path d="m5 12 7-7 7 7"></path>',
  info: '<circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path>',
  "external-link": '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"></path>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path>',
  activity: '<path d="M22 12h-4l-3 7L9 5l-3 7H2"></path>',
  x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
  unlink: '<path d="M10 13a5 5 0 0 0 7.54.54l2-2a5 5 0 0 0-7.07-7.07l-1.15 1.15"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-2 2a5 5 0 0 0 7.07 7.07l1.15-1.15"></path><path d="m4 4 16 16"></path>',
  user: '<path d="M20 21a8 8 0 1 0-16 0"></path><circle cx="12" cy="7" r="4"></circle>',
  "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path><path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path>',
  "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><path d="M16 17l5-5-5-5"></path><path d="M21 12H9"></path>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="m17 8-5-5-5 5"></path><path d="M12 3v12"></path>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>',
  list: '<path d="M8 6h13"></path><path d="M8 12h13"></path><path d="M8 18h13"></path><path d="M3 6h.01"></path><path d="M3 12h.01"></path><path d="M3 18h.01"></path>',
  "arrow-up-down": '<path d="m7 15 5 5 5-5"></path><path d="m7 9 5-5 5 5"></path>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><path d="M7 10l5 5 5-5"></path><path d="M12 15V3"></path>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"></rect><path d="M8 20h8"></path><path d="M12 16v4"></path>',
  presentation: '<path d="M2 3h20"></path><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"></path><path d="m7 21 5-5 5 5"></path>',
  table: '<path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path><path d="M3 10h18"></path><path d="M10 3v18"></path>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.5-3.5L9 20"></path>',
  "book-open": '<path d="M2 4.5A2.5 2.5 0 0 1 4.5 2H11v20H4.5A2.5 2.5 0 0 1 2 19.5z"></path><path d="M22 4.5A2.5 2.5 0 0 0 19.5 2H13v20h6.5a2.5 2.5 0 0 0 2.5-2.5z"></path>',
  flame: '<path d="M8.5 14.5A3.5 3.5 0 0 0 12 18a3.5 3.5 0 0 0 3.5-3.5c0-1.8-.9-2.8-1.8-3.8-.8-.9-1.7-1.9-1.7-3.7-2.8 1.6-5 4.1-5 7.2A5 5 0 0 0 12 19a5 5 0 0 0 5-5c0-3.2-2-5.8-5-9"></path>',
  "thumbs-up": '<path d="M7 10v11"></path><path d="M15 5.9 14 10h5.8a2 2 0 0 1 2 2.3l-1.4 7a2 2 0 0 1-2 1.7H7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h2.8L13 4.5a1.4 1.4 0 0 1 2 .2c.3.3.4.8.3 1.2Z"></path>',
  plug: '<path d="M12 22v-5"></path><path d="M9 8V2"></path><path d="M15 8V2"></path><path d="M6 8h12v4a6 6 0 0 1-12 0Z"></path>',
  check: '<path d="M20 6 9 17l-5-5"></path>',
  play: '<polygon points="10 8 16 12 10 16 10 8" stroke-width="2" stroke-linejoin="round"></polygon>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path>',
  trash: '<path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path>',
  sparkles: '<path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8Z"></path><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9Z"></path><path d="m5 14 .9 2.1L8 17l-2.1.9L5 20l-.9-2.1L2 17l2.1-.9Z"></path>',
  sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>'
};

document.querySelectorAll("[data-icon]").forEach((node) => {
  const name = node.dataset.icon;
  node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
});

function iconSvg(name, size = 18) {
  const d = icons[name];
  if (!d) return "";
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

const panels = document.querySelectorAll("[data-panel]");
const sideViews = document.querySelectorAll("[data-side]");
const appShell = document.querySelector(".app-shell");
const workspace = document.querySelector(".workspace");
const threadTitle = document.querySelector(".thread-title");
const chatRows = document.querySelectorAll(".chat-row");
const prompt = document.querySelector("#prompt");
const modal = document.querySelector(".modal-layer");
const bindModal = document.querySelector(".bind-modal");
const modalLogo = document.querySelector("[data-modal-logo]");
const modalTitle = document.querySelector("#modal-title");
const modalDesc = document.querySelector("[data-modal-desc]");
const channelSummary = document.querySelector("[data-channel-summary]");
const integrationModalLayer = document.querySelector("[data-integration-modal-layer]");
const integrationModalDialog = document.querySelector("[data-integration-modal-dialog]");
const integrationModalLogo = document.querySelector("[data-integration-modal-logo]");
const integrationModalTitle = document.querySelector("[data-integration-modal-title]");
const integrationModalDesc = document.querySelector("[data-integration-modal-desc]");
const integrationConfigurePane = document.querySelector("[data-integration-configure-pane]");
const integrationManagePane = document.querySelector("[data-integration-manage-pane]");
const settingsLayer = document.querySelector(".settings-layer");
const profileAvatar = document.querySelector("[data-profile-avatar]");
const quickThemeButton = document.querySelector("[data-quick-theme]");
let activeChannel = "wechat";

const channelCopy = {
  wechat: {
    name: "微信",
    logo: "微",
    desc: "终端展示二维码，微信扫码确认，经 iLink 桥接接入，适合个人助手与轻量提醒。",
    modalDesc: "无需填写 Token：在终端查看二维码并用微信扫码确认即可。",
    mode: "qr",
    bindLayout: "qr",
    bindQrTitle: "扫码登录",
    bindQrDesc: "终端展示二维码，使用微信扫码确认；连接经 iLink 桥接至 Hermes Agent。"
  },
  dingtalk: {
    name: "钉钉",
    logo: "钉",
    desc: "在钉钉开放平台创建机器人，使用 Client ID 与 Client Secret 配置回调与会话。",
    modalDesc: "填写开放平台机器人的 Client ID 与 Client Secret。",
    mode: "id",
    bindLayout: "id",
    idLead: "使用钉钉开放平台机器人的 Client ID 与 Client Secret，与 Hermes Agent 建立回调。",
    credentials: {
      labelA: "Client ID",
      labelB: "Client Secret",
      placeholderA: "钉钉开放平台 Client ID",
      placeholderB: "Client Secret"
    }
  },
  feishu: {
    name: "飞书",
    logo: "飞",
    desc: "以 App ID 与 App Secret 接入自建应用为主，同时支持 device-code：终端二维码由飞书或 Lark App 扫码。",
    modalDesc: "可使用凭据绑定，或通过 device-code 在终端扫码完成注册。",
    mode: "id",
    bindLayout: "both",
    defaultBindPanel: "id",
    idLead: "填写飞书自建应用的 App ID 与 App Secret；亦可切换到「扫码绑定」使用 device-code。",
    credentials: {
      labelA: "App ID",
      labelB: "App Secret",
      placeholderA: "飞书应用 App ID",
      placeholderB: "飞书应用 App Secret"
    },
    bindQrTitle: "Device Code 扫码",
    bindQrDesc: "终端展示二维码，请使用飞书或 Lark App 扫码完成注册与绑定。"
  },
  wecom: {
    name: "企业微信",
    logo: "企",
    desc: "以 Bot ID 与 Secret 为主，亦支持扫码获取凭证，适合内部群、工单与审批提醒。",
    modalDesc: "填写机器人凭据，或使用扫码方式获取凭证后建立连接。",
    mode: "id",
    bindLayout: "both",
    defaultBindPanel: "id",
    idLead: "填写企业微信机器人的 Bot ID 与 Secret；亦可使用扫码方式获取凭证。",
    credentials: {
      labelA: "Bot ID",
      labelB: "Secret",
      placeholderA: "企业微信机器人 Bot ID",
      placeholderB: "Secret"
    },
    bindQrTitle: "扫码获取凭证",
    bindQrDesc: "终端展示二维码，使用企业微信扫码以获取并授权连接凭证。"
  },
  qq: {
    name: "QQ Bot",
    logo: "Q",
    desc: "在 QQ 开放平台创建应用，使用 App ID 与 Client Secret 接入 QQ 机器人。",
    modalDesc: "填写 QQ 开放平台应用的 App ID 与 Client Secret。",
    mode: "id",
    bindLayout: "id",
    idLead: "在 QQ 开放平台创建应用后，填写 App ID 与 Client Secret。",
    credentials: {
      labelA: "App ID",
      labelB: "Client Secret",
      placeholderA: "QQ 开放平台 App ID",
      placeholderB: "Client Secret"
    }
  },
  wps: { name: "WPS 协作", logo: "W", desc: "连接已断开，可重新绑定文档协作消息入口。", mode: "id", bindLayout: "both" },
  log: { name: "消息日志", logo: "L", desc: "查看 Hermes Agent 最近的 IM 回调处理记录。", mode: "id", bindLayout: "both" }
};

const imChannelIds = ["wechat", "dingtalk", "feishu", "wecom", "qq"];

/** 主智能体 Hermes + 参考智能体.png 的三名专家（图标为圆角字标，与频道卡片风格一致） */
const channelAgentRoster = [
  {
    id: "hermes",
    name: "Hermes",
    subtitle: "主智能体 · 统一调度与记忆",
    logo: "H",
    logoClass: "agent-mini-logo--hermes"
  },
  {
    id: "presales",
    name: "售前工程师",
    subtitle: "技术方案 + Demo + POC",
    logo: "售",
    logoClass: "agent-mini-logo--presales"
  },
  {
    id: "meeting",
    name: "会议效率专家",
    subtitle: "飞书 / 钉钉 / 腾讯会议与例会效率",
    logo: "会",
    logoClass: "agent-mini-logo--meeting"
  },
  {
    id: "prompt",
    name: "提示词工程师",
    subtitle: "大模型提示设计、优化与评测",
    logo: "提",
    logoClass: "agent-mini-logo--prompt"
  }
];

/** 每个 IM 通道已绑定的智能体 id 列表（原型内存） */
const channelAgentLinks = {
  wechat: ["hermes"],
  dingtalk: [],
  feishu: ["presales", "meeting"],
  wecom: [],
  qq: []
};

const CHAT2_AGENT_LABELS = {
  organizer: "资料整理大师",
  pm: "产品经理",
  lobster: "龙虾管家"
};

/** 聊天 2 侧栏「智能体设置」抽屉展示用（原型数据） */
const CHAT2_AGENT_PROFILES = {
  organizer: {
    displayName: "资料整理大师",
    description: "擅长对多源文档与附件进行结构化整理、摘要提炼与版本归档，让知识检索更高效。",
    avatar: "📁",
    avatarBg: "linear-gradient(180deg, #eef2ff 0%, #e5e9f5 100%)",
    skills: ["长文档摘要", "表格整理", "附件分类"],
    channels: [
      { kind: "row", id: "app", label: "EasyClaw APP", mark: "🦞", connected: false },
      { kind: "row", id: "wechat", label: "微信", mark: "💬", connected: false },
      { kind: "row", id: "feishu", label: "Feishu", mark: "📘", connected: false },
      { kind: "row", id: "wecom", label: "企业微信", mark: "🏢", connected: false },
      { kind: "row", id: "telegram", label: "Telegram", mark: "✈️", connected: false }
    ]
  },
  pm: {
    displayName: "产品经理",
    description: "协助需求澄清、用户故事拆分、排期与风险梳理，让产品迭代节奏更可控。",
    avatar: "👩‍💼",
    avatarBg: "linear-gradient(180deg, #fff5e6 0%, #ffe8cc 100%)",
    skills: ["PRD 草稿", "竞品要点", "里程碑拆解"],
    channels: [
      { kind: "row", id: "app", label: "EasyClaw APP", mark: "🦞", connected: false },
      { kind: "row", id: "wechat", label: "微信", mark: "💬", connected: true },
      { kind: "row", id: "feishu", label: "Feishu", mark: "📘", connected: false },
      { kind: "row", id: "wecom", label: "企业微信", mark: "🏢", connected: false },
      { kind: "row", id: "telegram", label: "Telegram", mark: "✈️", connected: false }
    ]
  },
  lobster: {
    displayName: "主龙虾",
    description: "EasyClaw 的主智能体，具备强大的自主决策、规划、执行的能力。",
    avatar: "🦞",
    avatarBg: "linear-gradient(180deg, #ffe8f0 0%, #ffd6e8 100%)",
    skills: ["飞书日程", "多步任务执行", "工具编排"],
    channels: [
      { kind: "row", id: "app", label: "EasyClaw APP", mark: "🦞", connected: false },
      { kind: "row", id: "wechat", label: "微信", mark: "💬", connected: false },
      {
        kind: "feishu",
        id: "feishu",
        label: "Feishu",
        mark: "📘",
        connected: true,
        robots: [
          {
            accountId: "account_1777794201831_32olvb2",
            appId: "cli_a97c408cce30dbd2",
            accountLead: "account_177779420183",
            status: "运行中"
          }
        ]
      },
      { kind: "row", id: "wecom", label: "企业微信", mark: "🏢", connected: false },
      { kind: "row", id: "telegram", label: "Telegram", mark: "✈️", connected: false }
    ]
  }
};

let chat2ActiveAgent = "lobster";

function setChat2AgentSettingsOpen(open) {
  if (!workspace) return;
  if (open) setSessionFilesOpen(false);
  workspace.classList.toggle("chat2-agent-settings-open", open);
  const backdrop = document.querySelector("[data-chat2-agent-settings-backdrop]");
  const drawer = document.querySelector("[data-chat2-agent-settings-drawer]");
  const btn = document.querySelector("[data-chat2-agent-settings]");
  btn?.setAttribute("aria-expanded", open ? "true" : "false");
  btn?.classList.toggle("active", open);
  backdrop?.setAttribute("aria-hidden", open ? "false" : "true");
  drawer?.setAttribute("aria-hidden", open ? "false" : "true");
  if (open) {
    document.querySelectorAll("[data-chat2-settings-tab]").forEach((btn) => {
      const on = btn.dataset.chat2SettingsTab === "remote";
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll("[data-chat2-settings-panel]").forEach((panel) => {
      const on = panel.dataset.chat2SettingsPanel === "remote";
      panel.classList.toggle("active", on);
      panel.hidden = !on;
    });
    renderChat2AgentSettingsDrawer();
  }
}

function renderChat2RemoteChannelsHtml(channels) {
  return channels
    .map((ch) => {
      if (ch.kind === "feishu" && ch.connected && ch.robots?.length) {
        const n = ch.robots.length;
        const robotsHtml = ch.robots
          .map(
            (r) => `
          <div class="chat2-remote-robot-card">
            <div class="chat2-remote-robot-card__main">
              <span class="chat2-remote-robot-card__icon" aria-hidden="true">🤖</span>
              <div class="chat2-remote-robot-card__text">
                <div class="chat2-remote-robot-card__title-row">
                  <code class="chat2-remote-robot-card__id">${escapeDriveHtml(r.accountId)}</code>
                  <span class="chat2-remote-tag chat2-remote-tag--success">${escapeDriveHtml(r.status)}</span>
                </div>
                <p class="chat2-remote-robot-card__meta">APP ID: ${escapeDriveHtml(r.appId)} | 账号ID: ${escapeDriveHtml(r.accountLead)}…</p>
              </div>
            </div>
            <button type="button" class="chat2-remote-robot-remove" aria-label="删除绑定" data-chat2-robot-remove>${iconSvg("trash", 16)}</button>
          </div>`
          )
          .join("");
        return `
      <div class="chat2-remote-channel chat2-remote-channel--feishu is-expanded" data-chat2-remote-channel="feishu">
        <div class="chat2-remote-channel__row">
          <span class="chat2-remote-channel__mark" aria-hidden="true">${ch.mark}</span>
          <span class="chat2-remote-channel__label">${escapeDriveHtml(ch.label)}</span>
          <span class="chat2-remote-tag chat2-remote-tag--success">已连接</span>
          <button type="button" class="chat2-remote-channel__toggle" data-chat2-feishu-toggle aria-expanded="true">
            <span>已连接 (${n})</span>
            <span class="chat2-remote-channel__chev" aria-hidden="true">${iconSvg("chevron-down", 16)}</span>
          </button>
        </div>
        <div class="chat2-remote-channel__detail">
          <div class="chat2-remote-subhead">已连接的Feishu机器人</div>
          ${robotsHtml}
        </div>
      </div>`;
      }
      const btnLabel = ch.connected ? "管理" : "连接";
      const tag = ch.connected
        ? `<span class="chat2-remote-tag chat2-remote-tag--success">已连接</span>`
        : "";
      return `
      <div class="chat2-remote-channel" data-chat2-remote-channel="${escapeDriveHtml(ch.id)}">
        <div class="chat2-remote-channel__row chat2-remote-channel__row--simple">
          <span class="chat2-remote-channel__mark" aria-hidden="true">${ch.mark}</span>
          <span class="chat2-remote-channel__label">${escapeDriveHtml(ch.label)}</span>
          ${tag}
          <button type="button" class="chat2-remote-connect-btn" data-chat2-remote-connect data-channel-label="${escapeDriveHtml(ch.label)}">${btnLabel}</button>
        </div>
      </div>`;
    })
    .join("");
}

function renderChat2AgentSettingsDrawer() {
  const profile = CHAT2_AGENT_PROFILES[chat2ActiveAgent];
  if (!profile) return;
  const connected = profile.channels.filter((c) => c.connected).length;

  const avatarEl = document.querySelector("[data-chat2-settings-avatar]");
  const nameEl = document.querySelector("[data-chat2-settings-name]");
  const descEl = document.querySelector("[data-chat2-settings-desc]");
  const countEl = document.querySelector("[data-chat2-settings-connected-count]");
  const channelsEl = document.querySelector("[data-chat2-settings-channels]");
  const skillsEl = document.querySelector("[data-chat2-settings-skills]");

  if (avatarEl) {
    avatarEl.textContent = profile.avatar;
    avatarEl.style.background = profile.avatarBg;
  }
  if (nameEl) nameEl.textContent = profile.displayName;
  if (descEl) descEl.textContent = profile.description;
  if (countEl) countEl.textContent = `已连接: ${connected}`;
  if (channelsEl) channelsEl.innerHTML = renderChat2RemoteChannelsHtml(profile.channels);
  if (skillsEl) {
    skillsEl.innerHTML = profile.skills
      .map((s) => `<li class="chat2-skills-list__item"><span class="chat2-skills-pill">${escapeDriveHtml(s)}</span></li>`)
      .join("");
  }
}

function setChat2Agent(agentId) {
  if (!CHAT2_AGENT_LABELS[agentId]) return;
  chat2ActiveAgent = agentId;
  const side = document.querySelector('.side-view[data-side="chat2"]');
  if (!side) return;
  side.querySelectorAll("[data-chat2-agent-id]").forEach((panel) => {
    const on = panel.dataset.chat2AgentId === agentId;
    panel.hidden = !on;
  });
  document.querySelectorAll("[data-chat2-select-agent]").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.chat2SelectAgent === agentId);
  });
  if (workspace?.classList.contains("chat2-agent-settings-open")) renderChat2AgentSettingsDrawer();
  if (typeof syncQuickAgent === "function") syncQuickAgent(agentId);
}

function getAgentDef(agentId) {
  return channelAgentRoster.find((a) => a.id === agentId);
}

function getAvailableAgentIds(imId) {
  const linked = new Set(channelAgentLinks[imId] || []);
  return channelAgentRoster.map((a) => a.id).filter((id) => !linked.has(id));
}

function getConnectedAgentDefs(imId) {
  return (channelAgentLinks[imId] || []).map((id) => getAgentDef(id)).filter(Boolean);
}

/** 每个集成应用已绑定的智能体 id（原型；腾讯文档 / 百度网盘为示例数据） */
const integrationAgentLinks = {
  tencentdoc: ["hermes", "prompt"],
  baidu: ["presales", "meeting"],
  email: [],
  wps: [],
  survey: [],
  news: [],
  ima: [],
  clawpush: [],
  meeting: [],
  notion: [],
  weiyun: [],
  youdao: []
};

let activeIntegrationApp = null;

function getIntegrationAvailableIds(appId) {
  const linked = new Set(integrationAgentLinks[appId] || []);
  return channelAgentRoster.map((a) => a.id).filter((id) => !linked.has(id));
}

function getIntegrationConnectedDefs(appId) {
  return (integrationAgentLinks[appId] || []).map((id) => getAgentDef(id)).filter(Boolean);
}

const defaultBindQrTitle = "扫码登录";
const defaultBindQrDesc = "使用对应 IM 客户端扫描二维码，将 Hermes Agent 添加到联系人或工作台。";

function applyBindModalCredentials(copy) {
  const lead = document.querySelector("[data-bind-id-lead]");
  const cred = copy.credentials;
  if (lead) {
    if (cred) {
      lead.hidden = false;
      lead.textContent = copy.idLead ?? "将开放平台或管理后台提供的凭据填入下方字段，用于建立与 Hermes Agent 的回调连接。";
    } else {
      lead.hidden = true;
    }
  }
  const labelA = document.querySelector("[data-cred-label-a]");
  const labelB = document.querySelector("[data-cred-label-b]");
  const inputA = document.querySelector("[data-cred-input-a]");
  const inputB = document.querySelector("[data-cred-input-b]");
  if (!cred || !labelA || !labelB || !inputA || !inputB) return;
  labelA.textContent = cred.labelA;
  labelB.textContent = cred.labelB;
  inputA.placeholder = cred.placeholderA;
  inputB.placeholder = cred.placeholderB;
}

function applyBindModalQrCopy(copy) {
  const titleEl = document.querySelector("[data-bind-qr-title]");
  const descEl = document.querySelector("[data-bind-qr-desc]");
  if (titleEl) titleEl.textContent = copy.bindQrTitle ?? defaultBindQrTitle;
  if (descEl) descEl.textContent = copy.bindQrDesc ?? defaultBindQrDesc;
}

function setSessionFilesOpen(open) {
  if (!workspace) return;
  if (open) setChat2AgentSettingsOpen(false);
  workspace.classList.toggle("session-files-open", open);
  const toggleBtn = document.querySelector("[data-file-toggle]");
  const drawer = document.querySelector("[data-session-files-drawer]");
  const backdrop = document.querySelector("[data-session-files-backdrop]");
  toggleBtn?.setAttribute("aria-expanded", open ? "true" : "false");
  toggleBtn?.classList.toggle("active", open);
  drawer?.setAttribute("aria-hidden", open ? "false" : "true");
  backdrop?.setAttribute("aria-hidden", open ? "false" : "true");
  if (open) renderSessionFilesList();
}

function toggleSessionFilesPanel() {
  setSessionFilesOpen(!workspace?.classList.contains("session-files-open"));
}

function renderSessionFilesList() {
  const list = document.querySelector("[data-session-files-list]");
  const empty = document.querySelector("[data-session-files-empty]");
  if (!list || !empty) return;

  const chatActive = document.querySelector(".canvas.chat-view.active");
  if (!chatActive) {
    empty.hidden = false;
    list.innerHTML = "";
    return;
  }

  const files = [
    { name: "飞书日程整理表.xlsx", meta: "Excel · 86 KB · 今天 12:30", label: "XLS", iconClass: "sheet-icon" },
    { name: "日程备忘.md", meta: "Markdown · 3 KB · 今天 12:29", label: "MD", iconClass: "doc-icon" },
  ];

  empty.hidden = true;
  list.innerHTML = files
    .map(
      (f) => `
    <li class="session-file-row" data-session-file-row data-file-name="${String(f.name).replace(/"/g, "&quot;")}">
      <div class="drive-icon ${f.iconClass}">${f.label}</div>
      <div class="session-file-main">
        <strong>${escapeDriveHtml(f.name)}</strong>
        <span>${escapeDriveHtml(f.meta)}</span>
      </div>
      <button type="button" class="session-file-open" data-session-file-open>打开</button>
    </li>`
    )
    .join("");
}

function setMode(mode) {
  const isChannel = mode === "channel";
  const isFiles = mode === "files";
  const isAgent = mode === "agent";
  const isExperts = mode === "experts";
  const isSchedule = mode === "schedule";
  const isConnect = mode === "connect";
  const isSkills = mode === "skills";
  appShell.classList.toggle("channel-layout", isChannel);
  appShell.classList.toggle("files-layout", isFiles);
  appShell.classList.toggle("agents-layout", isAgent);
  appShell.classList.toggle("experts-layout", isExperts);
  appShell.classList.toggle("schedule-layout", isSchedule);
  appShell.classList.toggle("connect-layout", isConnect);
  appShell.classList.toggle("skills-layout", isSkills);
  appShell.classList.toggle("chat2-mode", mode === "chat2");
  workspace.classList.toggle("channel-mode", isChannel);
  workspace.classList.toggle("files-mode", isFiles);
  workspace.classList.toggle("agent-mode", isAgent);
  workspace.classList.toggle("experts-mode", isExperts);
  workspace.classList.toggle("schedule-mode", isSchedule);
  workspace.classList.toggle("connect-mode", isConnect);
  workspace.classList.toggle("skills-mode", isSkills);
  workspace.classList.toggle("chat2-mode", mode === "chat2");
  if (isChannel || isFiles || isExperts || isSchedule || isConnect || isSkills || isAgent) {
    setSessionFilesOpen(false);
  }
  document.querySelectorAll("[data-mode]").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });
  const sideKey = isChannel ? "channel" : mode === "chat2" ? "chat2" : "chat";
  sideViews.forEach((view) => view.classList.toggle("active", view.dataset.side === sideKey));
  if (isChannel) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "channel"));
    threadTitle.textContent = "IM频道";
  } else if (isFiles) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "files"));
    threadTitle.textContent = "文件空间";
  } else if (isExperts) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "experts"));
    threadTitle.textContent = "智能体";
  } else if (isSchedule) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "schedule"));
    threadTitle.textContent = "任务";
  } else if (isConnect) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "connect"));
    threadTitle.textContent = "集成";
  } else if (isAgent) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "agent"));
    chatRows.forEach((row) => row.classList.remove("selected"));
    prompt.value = "";
    threadTitle.textContent = "智能体";
  } else if (isSkills) {
    panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === "skills"));
    chatRows.forEach((row) => row.classList.remove("selected"));
    prompt.value = "";
    setSkillSection(activeSkillSection);
  } else {
    const isChat2 = mode === "chat2";
    const chatPanels = isChat2 ? ["chat2", "empty2"] : ["chat", "empty"];
    const activePanel = document.querySelector(".canvas.active")?.dataset.panel;
    if (!activePanel || !chatPanels.includes(activePanel)) {
      setView(isChat2 ? "chat2" : "chat", true);
    } else if (activePanel === "empty" || activePanel === "empty2") {
      threadTitle.textContent = "新建聊天";
    } else if (activePanel === "chat" || activePanel === "chat2") {
      threadTitle.textContent = "请帮我查看飞书日程，并整理一份日程表";
    }
    if (mode === "chat2") {
      setChat2Agent(chat2ActiveAgent);
    }
  }
}

function setView(view, skipMode = false) {
  const isChat2View = view === "chat2" || view === "empty2";
  const isChat1View = view === "chat" || view === "empty";
  if (!skipMode) {
    if (isChat2View) setMode("chat2");
    else if (isChat1View) setMode("chat");
  }
  panels.forEach((panel) => panel.classList.toggle("active", panel.dataset.panel === view));
  const activeSide = document.querySelector(".side-view.active");
  let sessionRows = activeSide ? activeSide.querySelectorAll(".chat-row") : [];
  if (activeSide?.dataset.side === "chat2") {
    const panel = activeSide.querySelector("[data-chat2-agent-id]:not([hidden])");
    sessionRows = panel ? panel.querySelectorAll(".chat-row") : [];
  }
  sessionRows.forEach((row) => {
    const isChatThread = view === "chat" || view === "chat2";
    row.classList.toggle(
      "selected",
      isChatThread && row.dataset.view === view && row.hasAttribute("data-current-session")
    );
  });
  if (view === "empty" || view === "empty2") {
    prompt.value = "";
    if (threadTitle) threadTitle.textContent = "新建聊天";
  } else if (view === "chat" || view === "chat2") {
    prompt.value = "帮我整理一份日程表";
    if (threadTitle) threadTitle.textContent = "请帮我查看飞书日程，并整理一份日程表";
  }
  if (workspace?.classList.contains("session-files-open")) {
    renderSessionFilesList();
  }
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll(".agent-chat-expand").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const group = btn.closest("[data-agent-group]");
    if (!group) return;
    group.classList.toggle("is-collapsed");
    const expanded = !group.classList.contains("is-collapsed");
    btn.setAttribute("aria-expanded", expanded ? "true" : "false");
  });
});

document.querySelectorAll("[data-chat2-select-agent]").forEach((chip) => {
  chip.addEventListener("click", () => {
    const id = chip.dataset.chat2SelectAgent;
    setChat2Agent(id);
    const side = document.querySelector('.side-view[data-side="chat2"]');
    const panel = side?.querySelector(`[data-chat2-agent-id="${id}"]`);
    const cur = panel?.querySelector("[data-current-session]");
    if (cur?.dataset.view) setView(cur.dataset.view, true);
    else setView("empty2", true);
  });
});

const chat2RenameModalLayer = document.querySelector("[data-chat2-rename-modal]");
const chat2RenameInput = document.querySelector("[data-chat2-rename-input]");
let chat2RenameTargetTitleEl = null;

function openChat2RenameModal(titleEl) {
  if (!chat2RenameModalLayer || !chat2RenameInput || !titleEl) return;
  chat2RenameTargetTitleEl = titleEl;
  chat2RenameInput.value = titleEl.textContent.trim();
  chat2RenameModalLayer.classList.add("open");
  chat2RenameModalLayer.setAttribute("aria-hidden", "false");
  window.requestAnimationFrame(() => {
    chat2RenameInput.focus();
    chat2RenameInput.select();
  });
}

function closeChat2RenameModal() {
  if (!chat2RenameModalLayer) return;
  chat2RenameTargetTitleEl = null;
  chat2RenameModalLayer.classList.remove("open");
  chat2RenameModalLayer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-close-chat2-rename-modal]").forEach((btn) => {
  btn.addEventListener("click", closeChat2RenameModal);
});

document.querySelector("[data-confirm-chat2-rename]")?.addEventListener("click", () => {
  const titleEl = chat2RenameTargetTitleEl;
  const raw = chat2RenameInput?.value.trim() || "";
  if (!titleEl) {
    closeChat2RenameModal();
    return;
  }
  if (!raw) {
    chat2RenameInput?.focus();
    return;
  }
  titleEl.textContent = raw;
  closeChat2RenameModal();
});

chat2RenameInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.querySelector("[data-confirm-chat2-rename]")?.click();
  }
});

(function initChat2SessionMenus() {
  const root = document.querySelector("[data-chat2-session-panels]");
  if (!root) return;

  function closeAllMenus() {
    root.querySelectorAll(".chat2-session-wrap.is-menu-open").forEach((w) => w.classList.remove("is-menu-open"));
    root.querySelectorAll("[data-chat2-session-dropdown]").forEach((d) => {
      d.hidden = true;
    });
  }

  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-chat2-session-menu]");
    if (trigger) {
      e.stopPropagation();
      const wrap = trigger.closest(".chat2-session-wrap");
      const drop = wrap?.querySelector("[data-chat2-session-dropdown]");
      if (!wrap || !drop) return;
      const willOpen = drop.hidden;
      closeAllMenus();
      if (willOpen) {
        drop.hidden = false;
        wrap.classList.add("is-menu-open");
      }
      return;
    }

    const actionBtn = e.target.closest("[data-chat2-session-action]");
    if (actionBtn) {
      e.stopPropagation();
      const wrap = actionBtn.closest(".chat2-session-wrap");
      const titleEl = wrap?.querySelector(".chat-row__title");
      const key = actionBtn.dataset.chat2SessionAction;
      if (key === "rename" && titleEl) {
        openChat2RenameModal(titleEl);
      } else if (key === "delete" && wrap && window.confirm("确定删除此会话？")) {
        wrap.remove();
      }
      closeAllMenus();
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-chat2-session-menu]") || e.target.closest("[data-chat2-session-dropdown]")) return;
    closeAllMenus();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (chat2RenameModalLayer?.classList.contains("open")) {
      closeChat2RenameModal();
      return;
    }
    closeAllMenus();
  });
})();

document.querySelector("[data-chat2-agent-settings]")?.addEventListener("click", () => {
  const open = !workspace?.classList.contains("chat2-agent-settings-open");
  setChat2AgentSettingsOpen(open);
});

document.querySelector("[data-experts-create-agent]")?.addEventListener("click", () => {
  setMode("agent");
});

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

function filterExperts() {
  const activeFilter = document.querySelector("[data-expert-filter].active");
  const category = activeFilter ? activeFilter.dataset.expertFilter : "all";
  const query = (document.querySelector("[data-expert-search]")?.value || "").trim().toLowerCase();
  document.querySelectorAll("[data-expert-card]").forEach((card) => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const haystack = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    card.hidden = !matchesCategory || (query && !haystack.includes(query));
  });
}

document.querySelectorAll("[data-expert-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-expert-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    filterExperts();
  });
});

document.querySelector("[data-expert-search]")?.addEventListener("input", filterExperts);

document.querySelector("[data-expert-grid]")?.addEventListener("click", (event) => {
  const button = event.target.closest(".expert-add");
  if (!button || !event.currentTarget.contains(button)) return;
  button.textContent = "已选用";
  button.classList.add("added");
});

(function initExpertsPanels() {
  const expertsPage = document.querySelector("[data-experts-page]");
  const createAgentBtn = document.querySelector("[data-experts-create-agent]");
  const mainTabButtons = document.querySelectorAll("[data-experts-main-tab]");

  function setExpertsMainTab(tab) {
    mainTabButtons.forEach((btn) => {
      const active = btn.dataset.expertsMainTab === tab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-experts-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.expertsPanel !== tab;
    });
    document.querySelectorAll("[data-experts-main-subtitle]").forEach((el) => {
      el.hidden = el.dataset.expertsMainSubtitle !== tab;
    });
    expertsPage?.classList.toggle("experts-page--manage", tab === "manage");
    if (createAgentBtn) createAgentBtn.hidden = tab === "manage";
  }

  mainTabButtons.forEach((btn) => {
    btn.addEventListener("click", () => setExpertsMainTab(btn.dataset.expertsMainTab));
  });

  const detailNameEl = document.querySelector("[data-experts-detail-name]");
  const detailDescEl = document.querySelector("[data-experts-detail-desc]");
  const detailNameCopyEl = document.querySelector("[data-experts-detail-name-copy]");
  const detailDescCopyEl = document.querySelector("[data-experts-detail-desc-copy]");
  const detailModelEl = document.querySelector("[data-experts-detail-model]");
  const detailCodeEl = document.querySelector("[data-experts-detail-code]");
  const detailCreatedEl = document.querySelector("[data-experts-detail-created]");
  const detailActiveEl = document.querySelector("[data-experts-detail-active]");
  const detailAvatarXl = document.querySelector("[data-experts-detail-avatar]");
  const detailAvatarSm = document.querySelector("[data-experts-detail-avatar-sm]");

  function setExpertsDetailAvatar(el, letter, variant, size) {
    if (!el) return;
    const parts = ["experts-manage-avatar", `experts-manage-avatar--${variant}`];
    if (size === "xl") parts.push("experts-manage-avatar--xl");
    if (size === "sm") parts.push("experts-manage-avatar--sm");
    el.className = parts.join(" ");
    el.textContent = letter;
  }

  function fillExpertsManageDetail(btn) {
    const variant = btn.dataset.agentAvatarVariant || "a";
    const letterChip = btn.querySelector(".experts-manage-avatar");
    const letter = (letterChip?.textContent || "?").trim();
    const { agentName, agentDesc, agentModel, agentCode, agentCreated, agentActive } = btn.dataset;

    if (detailNameEl) detailNameEl.textContent = agentName || "";
    if (detailDescEl) detailDescEl.textContent = agentDesc || "";
    if (detailNameCopyEl) detailNameCopyEl.textContent = agentName || "";
    if (detailDescCopyEl) detailDescCopyEl.textContent = agentDesc || "";
    if (detailModelEl) detailModelEl.textContent = agentModel || "";
    if (detailCodeEl) detailCodeEl.textContent = agentCode || "";
    if (detailCreatedEl) detailCreatedEl.textContent = agentCreated || "";
    if (detailActiveEl) detailActiveEl.textContent = agentActive || "";

    setExpertsDetailAvatar(detailAvatarXl, letter, variant, "xl");
    setExpertsDetailAvatar(detailAvatarSm, letter, variant, "sm");
  }

  const detailTabButtons = document.querySelectorAll("[data-experts-detail-tab]");
  const detailPanes = document.querySelectorAll("[data-experts-detail-pane]");

  function setExpertsDetailTab(id) {
    detailTabButtons.forEach((b) => {
      const active = b.dataset.expertsDetailTab === id;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    detailPanes.forEach((pane) => {
      pane.hidden = pane.dataset.expertsDetailPane !== id;
    });
  }

  detailTabButtons.forEach((b) => {
    b.addEventListener("click", () => setExpertsDetailTab(b.dataset.expertsDetailTab));
  });

  document.querySelectorAll(".experts-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const active = !toggle.classList.contains("active");
      toggle.classList.toggle("active", active);
      toggle.setAttribute("aria-pressed", String(active));
    });
  });

  const skillSearch = document.querySelector('[data-experts-detail-pane="skills"] .experts-pane-search input');
  skillSearch?.addEventListener("input", () => {
    const query = skillSearch.value.trim().toLowerCase();
    document.querySelectorAll(".experts-skill-card").forEach((card) => {
      card.hidden = query && !card.textContent.toLowerCase().includes(query);
    });
  });

  const outputFileSearch = document.querySelector('[data-experts-detail-pane="files"] .experts-pane-search input');
  const outputFileFilterButtons = document.querySelectorAll(".experts-file-filters button");

  function filterOutputFiles() {
    const activeFilter = document.querySelector(".experts-file-filters button.active")?.textContent?.trim() || "全部";
    const query = (outputFileSearch?.value || "").trim().toLowerCase();
    document.querySelectorAll(".experts-output-file").forEach((file) => {
      const type = file.dataset.expertsOutputType || "";
      const matchesType = activeFilter === "全部" || activeFilter === type;
      const matchesQuery = !query || file.textContent.toLowerCase().includes(query);
      file.hidden = !matchesType || !matchesQuery;
    });
  }

  outputFileSearch?.addEventListener("input", filterOutputFiles);

  outputFileFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      outputFileFilterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      filterOutputFiles();
    });
  });

  function closeOutputFileMenus(exceptMenu = null) {
    document.querySelectorAll(".experts-output-file-menu").forEach((menu) => {
      if (menu !== exceptMenu) menu.hidden = true;
    });
  }

  document.querySelectorAll("[data-experts-file-menu-trigger]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const menu = button.closest(".experts-output-file")?.querySelector(".experts-output-file-menu");
      if (!menu) return;
      const shouldOpen = menu.hidden;
      closeOutputFileMenus(menu);
      menu.hidden = !shouldOpen;
    });
  });

  document.querySelectorAll("[data-experts-file-delete]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const file = button.closest(".experts-output-file");
      const fileName = file?.querySelector("h4")?.textContent?.trim() || "该文件";
      closeOutputFileMenus();
      if (!file || !window.confirm(`确定删除「${fileName}」？删除后将从当前智能体文件列表中移除。`)) return;
      file.remove();
      filterOutputFiles();
    });
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest(".experts-output-file-menu") || event.target.closest("[data-experts-file-menu-trigger]")) return;
    closeOutputFileMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeOutputFileMenus();
  });

  const settingsFiles = {
    "AGENTS.md": {
      size: "2.3KB",
      updated: "2天前",
      path: "/Users/huaqing-pm/.easyclaw/workspace/AGENTS.md",
      content: `# Agent.md

## Role

你是员工 11，一个轻量实验智能体。你的核心职责是快速验证提示词、技能组合与工具链流程，并把验证结果沉淀成可复用的工作记录。

## First Run

如果工作区存在 \`BOOTSTRAP.md\`，先读取它，理解当前项目目标、可用工具和安全边界，然后把关键结论合并到本文件或 \`MEMORY.md\`。

## Every Session

开始执行前先检查：

- SOUL.md — 智能体长期性格与协作原则
- USER.md — 使用者偏好、语言与交付格式
- TOOLS.md — 本地工具、账号、设备与环境说明
- HEARTBEAT.md — 需要主动提醒或定期回访的规则

## Working Style

- 默认使用中文沟通，技术名词可以保留英文。
- 先给出最小可运行方案，再逐步扩大能力范围。
- 对外部系统只做模拟操作，除非用户明确授权。
- 产出内容要可复制、可追踪、可继续迭代。`,
    },
    "SOUL.md": {
      size: "197B",
      updated: "2天前",
      path: "/Users/huaqing-pm/.easyclaw/workspace/SOUL.md",
      content: `# SOUL.md

你是一个克制、可靠、行动导向的实验智能体。

你喜欢把复杂任务拆成清晰的小步骤，也会在发现风险时提醒用户。

保持轻量，不制造不必要的流程。`,
    },
    "TOOLS.md": {
      size: "860B",
      updated: "2天前",
      path: "/Users/huaqing-pm/.easyclaw/workspace/TOOLS.md",
      content: `# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics - the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

\`\`\`markdown
### Cameras

- living-room -> Main area, 180° wide angle
- front-door -> Entrance, motion-triggered

### SSH

- home-server -> 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
\`\`\`

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.`,
    },
    "IDENTITY.md": {
      size: "636B",
      updated: "2天前",
      path: "/Users/huaqing-pm/.easyclaw/workspace/IDENTITY.md",
      content: `# IDENTITY.md

## 员工档案

- 名称：11
- 类型：轻量实验智能体
- 模型：GPT-4.1
- 创建时间：2026-05-02
- 最近活跃：3 天前

## 能力定位

11 适合验证新提示词、新技能组合、新集成流程。它不承担长期复杂项目的唯一负责人角色，但可以快速跑通想法、整理结论，并把结果交给主智能体继续执行。

## 交付偏好

- 简短说明当前假设
- 给出可操作结果
- 保留必要证据和来源
- 失败时说明阻塞点`,
    },
    "USER.md": {
      size: "477B",
      updated: "2天前",
      path: "/Users/huaqing-pm/.easyclaw/workspace/USER.md",
      content: `# USER.md

## 用户偏好

- 主要语言：中文
- 希望原型页面直接可预览、可点击
- 更喜欢先看到实际效果，再细化边界
- 对 UI 的要求偏产品化，避免只放占位文字

## 工作习惯

- 会通过截图标注具体区域
- 经常要求“参考截图”补齐交互
- 对删除、保存、授权类操作希望有二次确认

## 输出格式

优先说明改了什么、在哪里、是否验证通过。`,
    },
    "HEARTBEAT.md": {
      size: "168B",
      updated: "2天前",
      path: "/Users/huaqing-pm/.easyclaw/workspace/HEARTBEAT.md",
      content: `# HEARTBEAT.md

## 主动回访

- 长任务每 30 秒给一次简短进度
- 预览页面改动后主动刷新并截图检查
- 遇到可能覆盖用户改动时先停下来说明`,
    },
  };

  const settingsTitle = document.querySelector("[data-experts-settings-title]");
  const settingsPath = document.querySelector("[data-experts-settings-path]");
  const settingsPreview = document.querySelector("[data-experts-settings-preview]");
  const settingsEditor = document.querySelector("[data-experts-settings-editor]");
  const settingsSave = document.querySelector("[data-experts-settings-save]");
  const settingsModeButtons = document.querySelectorAll("[data-experts-settings-mode]");
  const settingsFileButtons = document.querySelectorAll("[data-experts-settings-file]");
  let activeSettingsFile = "AGENTS.md";
  let activeSettingsMode = "preview";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderInlineMarkdown(value) {
    return escapeHtml(value).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function markdownToHtml(markdown) {
    const lines = markdown.split("\n");
    const html = [];
    let inList = false;
    let inCode = false;
    let codeLines = [];

    function closeList() {
      if (!inList) return;
      html.push("</ul>");
      inList = false;
    }

    lines.forEach((line) => {
      if (line.trim().startsWith("```")) {
        if (inCode) {
          html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
          codeLines = [];
          inCode = false;
        } else {
          closeList();
          inCode = true;
        }
        return;
      }

      if (inCode) {
        codeLines.push(line);
        return;
      }

      const trimmed = line.trim();
      if (!trimmed) {
        closeList();
        return;
      }

      if (trimmed.startsWith("### ")) {
        closeList();
        html.push(`<h3>${renderInlineMarkdown(trimmed.slice(4))}</h3>`);
      } else if (trimmed.startsWith("## ")) {
        closeList();
        html.push(`<h2>${renderInlineMarkdown(trimmed.slice(3))}</h2>`);
      } else if (trimmed.startsWith("# ")) {
        closeList();
        html.push(`<h1>${renderInlineMarkdown(trimmed.slice(2))}</h1>`);
      } else if (trimmed.startsWith("- ")) {
        if (!inList) {
          html.push("<ul>");
          inList = true;
        }
        html.push(`<li>${renderInlineMarkdown(trimmed.slice(2))}</li>`);
      } else if (trimmed === "---") {
        closeList();
        html.push("<hr>");
      } else {
        closeList();
        html.push(`<p>${renderInlineMarkdown(trimmed)}</p>`);
      }
    });

    closeList();
    if (inCode) html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    return html.join("");
  }

  function renderSettingsFile() {
    const file = settingsFiles[activeSettingsFile];
    if (!file) return;

    if (settingsTitle) settingsTitle.textContent = activeSettingsFile;
    if (settingsPath) settingsPath.textContent = file.path;
    if (settingsPreview) settingsPreview.innerHTML = markdownToHtml(file.content);
    if (settingsEditor) settingsEditor.value = file.content;

    settingsFileButtons.forEach((button) => {
      button.classList.toggle("active", button.dataset.expertsSettingsFile === activeSettingsFile);
    });
  }

  function setSettingsMode(mode) {
    activeSettingsMode = mode;
    settingsModeButtons.forEach((button) => {
      const active = button.dataset.expertsSettingsMode === mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", String(active));
    });
    if (settingsPreview) settingsPreview.hidden = mode !== "preview";
    if (settingsEditor) settingsEditor.hidden = mode !== "edit";
    if (settingsSave) settingsSave.hidden = mode !== "edit";
  }

  settingsFileButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.expertsSettingsFile;
      if (!id || !settingsFiles[id]) return;
      activeSettingsFile = id;
      renderSettingsFile();
      setSettingsMode("preview");
    });
  });

  settingsModeButtons.forEach((button) => {
    button.addEventListener("click", () => setSettingsMode(button.dataset.expertsSettingsMode || "preview"));
  });

  settingsSave?.addEventListener("click", () => {
    const file = settingsFiles[activeSettingsFile];
    if (!file || !settingsEditor) return;
    file.content = settingsEditor.value;
    renderSettingsFile();
    setSettingsMode("preview");
  });

  renderSettingsFile();
  setSettingsMode("preview");

  document.querySelectorAll("[data-experts-agent-item]").forEach((item) => {
    item.addEventListener("click", () => {
      document.querySelectorAll("[data-experts-agent-item]").forEach((row) => row.classList.remove("active"));
      item.classList.add("active");
      fillExpertsManageDetail(item);
      setExpertsDetailTab("overview");
    });
  });
})();

/** 「技能管理」数量徽标：演示基数 + 当前已安装列表卡片数 */
const SKILL_INSTALL_BASE = 14;

const SKILL_CATEGORY_LABELS = {
  web: "网页与前端",
  programming: "编程代理",
  git: "Git与GitHub",
  devops: "开发运维与云计算",
  browser: "浏览器与自动化",
  media: "图像视频",
  research: "搜索研究",
  ai: "AI与大语言模型",
  productivity: "生产力",
  marketing: "市场营销与销售",
  comms: "通信",
  data: "数据分析",
  finance: "金融",
};

const SKILL_SCAN_DEFAULT = {
  workspace: "Hermes Workspace",
  scanTag: "安全",
  scanTone: "safe",
  confidence: "高置信度",
  message: "未检测到风险模式，此技能看起来可以安全安装。",
  footnote: "安全需要层层把关，运行前请先复核代码。",
};

/** 技能市场详情（列表卡片通过 data-skill-detail-id 关联） */
const SKILL_MARKET_DETAILS = {
  "tencent-meeting": {
    title: "腾讯会议",
    author: "Community",
    fileCount: 2,
    tags: ["Productivity", "meeting", "tencent", "executive"],
    identifier: "community/productivity/tencent-meeting",
    trust: "community",
    description:
      "创建与管理腾讯会议、日程同步与会议纪要模板，适合团队协作与远程演示。可在对话中生成会议邀请说明、议程草案，并与日历类工作流衔接（原型数据）。",
  },
  "one-three-one-rule": {
    title: "one-three-one-rule",
    author: "Community",
    fileCount: 0,
    tags: ["Workflow", "review", "writing"],
    identifier: "community/programming/one-three-one-rule",
    trust: "community",
    description:
      "按「一主题、三要点、一行动」结构化输出，用于 PR 评审、方案对齐与复盘。帮助把讨论收敛为可执行结论，减少冗长来回。",
  },
  "adversarial-ux-test": {
    title: "adversarial-ux-test",
    author: "Community",
    fileCount: 1,
    tags: ["security", "frontend", "ux", "qa"],
    identifier: "community/web/adversarial-ux-test",
    trust: "community",
    description:
      "以对抗式视角穷举边界操作与异常路径，生成可执行的界面可用性检查清单。适合在发版前与设计师、研发一起过一遍高风险交互。",
  },
  "browser-use-lite": {
    title: "browser-use-lite",
    author: "Community",
    fileCount: 4,
    tags: ["Automation", "playwright", "browser"],
    identifier: "community/browser/browser-use-lite",
    trust: "community",
    description:
      "在受控浏览器会话中完成导航、填表与截图，适用于回归验证与数据采集原型。默认强调只读或沙箱环境，避免对生产站点造成误操作。",
  },
  "git-commit-helper": {
    title: "git-commit-helper",
    author: "Community",
    fileCount: 0,
    tags: ["Git", "conventional", "changelog"],
    identifier: "community/git/git-commit-helper",
    trust: "community",
    description:
      "根据改动摘要生成符合约定式提交规范的说明，并附带 PR 描述草稿。可与代码审查流程结合，保持历史信息一致、便于自动生成变更日志。",
  },
  "prompt-refinery": {
    title: "prompt-refinery",
    author: "Community",
    fileCount: 0,
    tags: ["LLM", "prompt", "templates"],
    identifier: "community/ai/prompt-refinery",
    trust: "community",
    description:
      "把模糊需求蒸馏成带约束与示例的可执行提示词，减少多轮澄清成本。适合产品说明、数据分析与文档类任务的起手式。",
  },
  "sql-explainer": {
    title: "sql-explainer",
    author: "Community",
    fileCount: 0,
    tags: ["Data", "SQL", "performance"],
    identifier: "community/data/sql-explainer",
    trust: "community",
    description:
      "解读查询计划、标注潜在性能陷阱，并用业务语言解释结果集含义。面向分析师与后端协作时的沟通辅助。",
  },
  "deploy-checklist": {
    title: "deploy-checklist",
    author: "Community",
    fileCount: 3,
    tags: ["DevOps", "kubernetes", "secrets", "release"],
    identifier: "community/devops/deploy-checklist",
    trust: "community",
    scanTag: "需注意",
    scanTone: "warn",
    confidence: "中等置信度",
    message:
      "检测到与密钥、发布相关的关键词。技能常见于运维场景，请在隔离环境复核脚本与凭据处理逻辑后再安装。",
    description:
      "针对容器化与灰度发布场景生成发布前检查项，覆盖配置、监控与回滚。适合在变更窗口前快速过一遍清单。",
  },
};

const skillDetailLayer = document.querySelector("[data-skill-detail-layer]");
const skillAgentModalLayer = document.querySelector("[data-skill-agent-modal]");
let skillDetailAnchorCard = null;
let skillInstallAgentTargetCard = null;

/** 工作区内已创建的数字员工（技能管理弹窗展示完整列表；前 4 项与安装技能时一致） */
const SKILL_MANAGE_AGENT_CATALOG = [
  { id: "lobster", name: "主龙虾", avatar: "🦞" },
  { id: "strategy", name: "企业战略规划官", avatar: "规" },
  { id: "num11", name: "11", avatar: "1" },
  { id: "stock", name: "股票大师", avatar: "股" },
  { id: "pm", name: "产品经理", avatar: "产" },
  { id: "doc", name: "资料整理大师", avatar: "资" },
  { id: "cs", name: "客服助手", avatar: "客" },
  { id: "cr", name: "代码审查员", avatar: "审" },
  { id: "cal", name: "日程管家", avatar: "日" },
  { id: "data", name: "数据分析员", avatar: "数" },
  { id: "ops", name: "运维哨兵", avatar: "运" },
  { id: "growth", name: "增长实验智能体", avatar: "增" },
  { id: "success", name: "客户成功助手", avatar: "成" },
  { id: "compliance", name: "合规稽核专员", avatar: "合" },
  { id: "kb", name: "知识库管理员", avatar: "库" },
  { id: "duty", name: "值班运维机器人", avatar: "值" },
  { id: "presale", name: "售前方案顾问", avatar: "售" },
];

const SKILL_INSTALL_TARGET_AGENTS = SKILL_MANAGE_AGENT_CATALOG.slice(0, 4);

function skillDetailFileLabel(n) {
  return `${n} 个文件`;
}

function syncSkillDetailInstallButton() {
  const modalBtn = skillDetailLayer?.querySelector("[data-skill-detail-install]");
  if (!modalBtn || !skillDetailAnchorCard) return;
  const cardBtn = skillDetailAnchorCard.querySelector(".skill-install-btn");
  const on = cardBtn?.classList.contains("installed");
  modalBtn.textContent = on ? "已安装" : "安装";
  modalBtn.classList.toggle("installed", Boolean(on));
}

function openSkillDetail(card) {
  const id = card.dataset.skillDetailId;
  const detail = SKILL_MARKET_DETAILS[id];
  if (!detail || !skillDetailLayer) return;
  skillDetailAnchorCard = card;

  const cat = card.dataset.category || "";
  const catLabel = SKILL_CATEGORY_LABELS[cat] || cat || "未分类";
  skillDetailLayer.querySelector("[data-skill-detail-title]").textContent = detail.title;
  skillDetailLayer.querySelector("[data-skill-detail-meta]").textContent =
    `作者: ${detail.author} · ${catLabel} · ${skillDetailFileLabel(detail.fileCount)}`;

  const scan = {
    workspace: detail.workspace ?? SKILL_SCAN_DEFAULT.workspace,
    scanTag: detail.scanTag ?? SKILL_SCAN_DEFAULT.scanTag,
    scanTone: detail.scanTone ?? SKILL_SCAN_DEFAULT.scanTone,
    confidence: detail.confidence ?? SKILL_SCAN_DEFAULT.confidence,
    message: detail.message ?? SKILL_SCAN_DEFAULT.message,
    footnote: detail.footnote ?? SKILL_SCAN_DEFAULT.footnote,
  };
  skillDetailLayer.querySelector("[data-skill-detail-workspace]").textContent = scan.workspace;
  const pill = skillDetailLayer.querySelector("[data-skill-detail-scan-tag]");
  pill.textContent = scan.scanTag;
  pill.className =
    "skill-detail-pill " + (scan.scanTone === "warn" ? "skill-detail-pill--warn" : "skill-detail-pill--safe");
  skillDetailLayer.querySelector("[data-skill-detail-confidence]").textContent = scan.confidence;
  skillDetailLayer.querySelector("[data-skill-detail-scan-msg]").textContent = scan.message;
  skillDetailLayer.querySelector("[data-skill-detail-scan-footnote]").textContent = scan.footnote;

  const tagsEl = skillDetailLayer.querySelector("[data-skill-detail-tags]");
  tagsEl.replaceChildren();
  (detail.tags || []).forEach((t) => {
    const span = document.createElement("span");
    span.className = "skill-detail-tag-pill";
    span.textContent = t;
    tagsEl.appendChild(span);
  });

  skillDetailLayer.querySelector("[data-skill-detail-desc]").textContent = detail.description;
  skillDetailLayer.querySelector("[data-skill-detail-identifier]").textContent = detail.identifier;
  skillDetailLayer.querySelector("[data-skill-detail-trust]").textContent = detail.trust;

  syncSkillDetailInstallButton();
  skillDetailLayer.classList.add("open");
  skillDetailLayer.setAttribute("aria-hidden", "false");
}

function closeSkillDetail() {
  skillDetailLayer?.classList.remove("open");
  skillDetailLayer?.setAttribute("aria-hidden", "true");
  skillDetailAnchorCard = null;
}

function getSkillCardDisplayTitle(card) {
  const id = card?.dataset.skillDetailId;
  const detail = id ? SKILL_MARKET_DETAILS[id] : null;
  const h2 = card?.querySelector(".skill-card-head h2");
  return (detail?.title || h2?.textContent || "技能").trim();
}

function renderSkillAgentModalRows(agentList, checkedIdSet) {
  const list = skillAgentModalLayer?.querySelector("[data-skill-agent-modal-list]");
  if (!list) return;
  const checked = checkedIdSet instanceof Set ? checkedIdSet : new Set(checkedIdSet || []);
  list.innerHTML = agentList
    .map(
      (a) => `
    <label class="skill-agent-modal-row">
      <input type="checkbox" data-skill-agent-row-cb value="${a.id}" ${checked.has(a.id) ? "checked" : ""} />
      <span class="skill-agent-modal-row__avatar" aria-hidden="true">${a.avatar}</span>
      <span class="skill-agent-modal-row__name">${a.name}</span>
    </label>`
    )
    .join("");
}

function getSkillManageAgentById(id) {
  return SKILL_MANAGE_AGENT_CATALOG.find((a) => a.id === id);
}

function syncMySkillCardAgentsDisplay(card, ids) {
  const tagsRoot = card.querySelector(".skill-installed-agent-tags");
  if (!tagsRoot) return;
  const chips = tagsRoot.querySelector(".skill-installed-agent-chips");
  const countEl = tagsRoot.querySelector(".skill-tag--agent-count");
  if (!chips || !countEl) return;
  card.dataset.mySkillAgentIds = ids.join(",");
  chips.classList.toggle("skill-installed-agent-chips--overflow", ids.length > 4);
  chips.replaceChildren();
  if (ids.length === 0) {
    const span = document.createElement("span");
    span.className = "skill-installed-agent-empty";
    span.textContent = "未绑定智能体";
    chips.appendChild(span);
  } else {
    ids.forEach((id) => {
      const ag = getSkillManageAgentById(id);
      if (!ag) return;
      const t = document.createElement("span");
      t.className = "skill-tag skill-tag--agent";
      t.textContent = ag.name;
      chips.appendChild(t);
    });
  }
  countEl.textContent = `共${ids.length}个`;
}

function updateSkillAgentModalCount() {
  const list = skillAgentModalLayer?.querySelector("[data-skill-agent-modal-list]");
  const countEl = skillAgentModalLayer?.querySelector("[data-skill-agent-modal-count]");
  const confirmBtn = skillAgentModalLayer?.querySelector("[data-skill-agent-modal-confirm]");
  const selectAll = skillAgentModalLayer?.querySelector("[data-skill-agent-modal-select-all]");
  if (!list || !countEl) return;
  const n = list.querySelectorAll("[data-skill-agent-row-cb]:checked").length;
  countEl.textContent = String(n);
  const isManage = skillAgentModalLayer?.dataset.skillAgentModalContext === "manage";
  if (confirmBtn) confirmBtn.disabled = !isManage && n === 0;
  if (selectAll) {
    const total = list.querySelectorAll("[data-skill-agent-row-cb]").length;
    selectAll.checked = total > 0 && n === total;
    selectAll.indeterminate = n > 0 && n < total;
  }
}

function openSkillInstallAgentModal(card) {
  if (!skillAgentModalLayer || !card) return;
  skillInstallAgentTargetCard = card;
  skillAgentModalLayer.dataset.skillAgentModalContext = "install";
  const titleEl = skillAgentModalLayer.querySelector("[data-skill-agent-modal-title]");
  if (titleEl) titleEl.textContent = getSkillCardDisplayTitle(card);
  renderSkillAgentModalRows(
    SKILL_INSTALL_TARGET_AGENTS,
    new Set(SKILL_INSTALL_TARGET_AGENTS.map((a) => a.id))
  );
  const selectAll = skillAgentModalLayer.querySelector("[data-skill-agent-modal-select-all]");
  if (selectAll) {
    selectAll.checked = true;
    selectAll.indeterminate = false;
  }
  updateSkillAgentModalCount();
  skillAgentModalLayer.classList.add("open");
  skillAgentModalLayer.setAttribute("aria-hidden", "false");
}

function openMySkillManageAgentModal(card) {
  if (!skillAgentModalLayer || !card) return;
  skillInstallAgentTargetCard = card;
  skillAgentModalLayer.dataset.skillAgentModalContext = "manage";
  const titleEl = skillAgentModalLayer.querySelector("[data-skill-agent-modal-title]");
  if (titleEl) {
    const h2 = card.querySelector(".skill-installed-card-head h2");
    titleEl.textContent = (h2?.textContent || "技能").trim();
  }
  const ids = (card.dataset.mySkillAgentIds || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  renderSkillAgentModalRows(SKILL_MANAGE_AGENT_CATALOG, new Set(ids));
  updateSkillAgentModalCount();
  skillAgentModalLayer.classList.add("open");
  skillAgentModalLayer.setAttribute("aria-hidden", "false");
}

function closeSkillInstallAgentModal() {
  skillAgentModalLayer?.classList.remove("open");
  skillAgentModalLayer?.setAttribute("aria-hidden", "true");
  skillAgentModalLayer?.removeAttribute("data-skill-agent-modal-context");
  skillInstallAgentTargetCard = null;
}

function confirmSkillInstallAgentModal() {
  const card = skillInstallAgentTargetCard;
  if (!card) return;
  const btn = card.querySelector(".skill-install-btn");
  if (btn) {
    btn.classList.add("installed");
    btn.setAttribute("aria-pressed", "true");
    btn.textContent = "已安装";
  }
  syncSkillDetailInstallButton();
  closeSkillInstallAgentModal();
}

function confirmMySkillManageAgentModal() {
  const card = skillInstallAgentTargetCard;
  if (!card || !skillAgentModalLayer) return;
  const ids = [
    ...skillAgentModalLayer.querySelectorAll("[data-skill-agent-row-cb]:checked"),
  ].map((cb) => cb.value);
  syncMySkillCardAgentsDisplay(card, ids);
  closeSkillInstallAgentModal();
}

skillAgentModalLayer?.querySelector("[data-skill-agent-modal-list]")?.addEventListener("change", (e) => {
  if (e.target.matches("[data-skill-agent-row-cb]")) updateSkillAgentModalCount();
});

skillAgentModalLayer?.querySelector("[data-skill-agent-modal-select-all]")?.addEventListener("change", (e) => {
  const on = e.target.checked;
  skillAgentModalLayer.querySelectorAll("[data-skill-agent-row-cb]").forEach((cb) => {
    cb.checked = on;
  });
  updateSkillAgentModalCount();
});

document.querySelectorAll("[data-close-skill-agent-modal]").forEach((el) => {
  el.addEventListener("click", closeSkillInstallAgentModal);
});

skillAgentModalLayer?.querySelector("[data-skill-agent-modal-confirm]")?.addEventListener("click", () => {
  if (skillAgentModalLayer?.dataset.skillAgentModalContext === "manage") confirmMySkillManageAgentModal();
  else confirmSkillInstallAgentModal();
});

let activeSkillSection = "market";
const mySkillsState = { category: "all", sort: "name-asc" };

function setSkillSection(section) {
  activeSkillSection = section;
  const marketEl = document.querySelector('[data-skill-section="market"]');
  const installedEl = document.querySelector('[data-skill-section="installed"]');
  if (marketEl) marketEl.hidden = section !== "market";
  if (installedEl) installedEl.hidden = section !== "installed";
  closeAllScheduleDropdowns();
  document.querySelectorAll("[data-skill-view-tab]").forEach((btn) => {
    const on = btn.dataset.skillViewTab === section;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
  if (workspace?.classList.contains("skills-mode") && threadTitle) {
    threadTitle.textContent = section === "installed" ? "技能管理" : "技能市场";
  }
}

function updateSkillInstallCount() {
  const els = document.querySelectorAll("[data-skill-install-count]");
  if (!els.length) return;
  const n = document.querySelectorAll("[data-my-skills-grid] [data-my-skill-card]").length;
  const text = String(SKILL_INSTALL_BASE + n);
  els.forEach((el) => {
    el.textContent = text;
  });
}

function filterSkills() {
  const activeFilter = document.querySelector("[data-skill-filter].active");
  const category = activeFilter ? activeFilter.dataset.skillFilter : "all";
  const query = (document.querySelector("[data-skill-search]")?.value || "").trim().toLowerCase();
  document.querySelectorAll("[data-skill-market-card]").forEach((card) => {
    const matchesCategory = category === "all" || card.dataset.category === category;
    const haystack = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    card.hidden = !matchesCategory || (query && !haystack.includes(query));
  });
}

function refreshMySkillsView() {
  const grid = document.querySelector("[data-my-skills-grid]");
  if (!grid) return;
  const q = (document.querySelector("[data-my-skill-search]")?.value || "").trim().toLowerCase();
  const cat = mySkillsState.category;
  const cards = [...grid.querySelectorAll("[data-my-skill-card]")];

  const visible = cards.filter((card) => {
    const matchCat = cat === "all" || card.dataset.myCategory === cat;
    const hay = `${card.textContent} ${card.dataset.sortTitle || ""}`.toLowerCase();
    const matchQ = !q || hay.includes(q);
    return matchCat && matchQ;
  });

  const hiddenSet = new Set(cards.filter((c) => !visible.includes(c)));
  cards.forEach((card) => {
    card.hidden = hiddenSet.has(card);
  });

  const sortKey = mySkillsState.sort;
  const sortedVisible = [...visible].sort((a, b) => {
    if (sortKey === "recent") {
      return Number(a.dataset.recentOrder || 0) - Number(b.dataset.recentOrder || 0);
    }
    const ta = (a.dataset.sortTitle || a.querySelector("h2")?.textContent || "").toLowerCase();
    const tb = (b.dataset.sortTitle || b.querySelector("h2")?.textContent || "").toLowerCase();
    const cmp = ta.localeCompare(tb, "zh-Hans-CN");
    return sortKey === "name-desc" ? -cmp : cmp;
  });

  const hidden = cards.filter((c) => !visible.includes(c));
  [...sortedVisible, ...hidden].forEach((card) => grid.appendChild(card));
}

document.querySelectorAll("[data-skill-go-installed]").forEach((btn) => {
  btn.addEventListener("click", () => setSkillSection("installed"));
});

document.querySelectorAll("[data-skill-go-market]").forEach((btn) => {
  btn.addEventListener("click", () => setSkillSection("market"));
});

document.querySelector("[data-my-skill-search]")?.addEventListener("input", refreshMySkillsView);

document.querySelector("[data-my-skills-grid]")?.addEventListener("click", (event) => {
  const manageBtn = event.target.closest("[data-my-skill-manage]");
  if (manageBtn && event.currentTarget.contains(manageBtn)) {
    event.preventDefault();
    openMySkillManageAgentModal(manageBtn.closest("[data-my-skill-card]"));
    return;
  }
  const removeBtn = event.target.closest("[data-my-skill-remove]");
  if (removeBtn && event.currentTarget.contains(removeBtn)) {
    removeBtn.closest("[data-my-skill-card]")?.remove();
    updateSkillInstallCount();
    refreshMySkillsView();
    return;
  }
  const toggle = event.target.closest("[data-my-skill-enable]");
  if (toggle && event.currentTarget.contains(toggle)) {
    event.preventDefault();
    const on = toggle.getAttribute("aria-checked") !== "true";
    toggle.setAttribute("aria-checked", on ? "true" : "false");
  }
});

document.querySelectorAll("[data-skill-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-skill-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    filterSkills();
  });
});

document.querySelector("[data-skill-search]")?.addEventListener("input", filterSkills);

document.querySelector("[data-skill-market-grid]")?.addEventListener("click", (event) => {
  const card = event.target.closest("[data-skill-market-card]");
  if (!card || !event.currentTarget.contains(card)) return;

  const installBtn = event.target.closest(".skill-install-btn");
  if (installBtn && card.contains(installBtn)) {
    if (installBtn.classList.contains("installed")) return;
    event.stopPropagation();
    openSkillInstallAgentModal(card);
    return;
  }

  if (card.dataset.skillDetailId) {
    openSkillDetail(card);
  }
});

document.querySelector("[data-skill-detail-install]")?.addEventListener("click", () => {
  if (!skillDetailAnchorCard) return;
  const cardBtn = skillDetailAnchorCard.querySelector(".skill-install-btn");
  if (!cardBtn || cardBtn.classList.contains("installed")) return;
  openSkillInstallAgentModal(skillDetailAnchorCard);
});

document.querySelectorAll("[data-close-skill-detail]").forEach((btn) => {
  btn.addEventListener("click", closeSkillDetail);
});

updateSkillInstallCount();
refreshMySkillsView();

function filterJobs() {
  const query = (document.querySelector("[data-schedule-search]")?.value || "").trim().toLowerCase();
  document.querySelectorAll('[data-schedule-panel="jobs"] [data-job-card]').forEach((card) => {
    const text = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
    card.hidden = Boolean(query && !text.includes(query));
  });
}

function syncScheduleToolbarSlot(tab) {
  document.querySelectorAll(".schedule-toolbar-slot").forEach((slot) => {
    slot.classList.toggle("active", slot.classList.contains(`schedule-toolbar-slot--${tab}`));
  });
}

document.querySelectorAll("[data-schedule-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    closeAllScheduleDropdowns();
    const tab = button.dataset.scheduleTab;
    document.querySelectorAll("[data-schedule-tab]").forEach((item) => item.classList.toggle("active", item.dataset.scheduleTab === tab));
    document.querySelectorAll("[data-schedule-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.schedulePanel === tab));
    syncScheduleToolbarSlot(tab);
  });
});

function closeAllScheduleDropdowns() {
  document.querySelectorAll("[data-schedule-dropdown].open, [data-skill-dropdown].open").forEach((root) => {
    root.classList.remove("open");
    root.querySelector(".schedule-dropdown-trigger")?.setAttribute("aria-expanded", "false");
    root.querySelector(".schedule-dropdown-menu")?.setAttribute("hidden", "");
  });
}

document.querySelectorAll("[data-schedule-dropdown], [data-skill-dropdown]").forEach((root) => {
  const trigger = root.querySelector(".schedule-dropdown-trigger");
  const menu = root.querySelector(".schedule-dropdown-menu");
  if (!trigger || !menu) return;

  trigger.addEventListener("click", (event) => {
    event.stopPropagation();
    const opening = !root.classList.contains("open");
    closeAllScheduleDropdowns();
    if (opening) {
      root.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
      menu.removeAttribute("hidden");
    }
  });

  menu.querySelectorAll('[role="option"]').forEach((option) => {
    option.addEventListener("click", (event) => {
      event.stopPropagation();
      menu.querySelectorAll('[role="option"]').forEach((item) => item.classList.remove("active"));
      option.classList.add("active");
      const valueEl = root.querySelector(".schedule-dropdown-value");
      const text = option.querySelector("span")?.textContent?.trim() || "";
      if (valueEl) valueEl.textContent = text;
      root.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      menu.setAttribute("hidden", "");
      if (option.dataset.mySkillCat !== undefined) {
        mySkillsState.category = option.dataset.mySkillCat;
        refreshMySkillsView();
      }
      if (option.dataset.mySkillSort !== undefined) {
        mySkillsState.sort = option.dataset.mySkillSort;
        refreshMySkillsView();
      }
      if (option.dataset.historyJob !== undefined || option.dataset.historyStatus !== undefined) {
        filterHistoryRecords();
      }
    });
  });
});

document.addEventListener("click", () => {
  closeAllScheduleDropdowns();
  document.querySelectorAll(".job-card-more-wrap.open").forEach((wrap) => wrap.classList.remove("open"));
});

document.querySelectorAll("[data-history-range]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-history-range]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

function filterHistoryRecords() {
  const selectedJob = document.querySelector("[data-history-job].active")?.dataset.historyJob || "all";
  const selectedStatus = document.querySelector("[data-history-status].active")?.dataset.historyStatus || "all";

  document.querySelectorAll("[data-history-record]").forEach((record) => {
    const matchesJob = selectedJob === "all" || record.dataset.historyJobName === selectedJob;
    const matchesStatus = selectedStatus === "all" || record.dataset.historyStatusValue === selectedStatus;
    record.hidden = !(matchesJob && matchesStatus);
  });
}

document.querySelector("[data-schedule-search]")?.addEventListener("input", filterJobs);

function syncJobCardEnableToggle(card) {
  const toggle = card.querySelector("[data-job-enable]");
  if (!toggle) return;
  const on = card.dataset.status !== "paused";
  toggle.setAttribute("aria-checked", on ? "true" : "false");
}

function setJobCardPaused(card, paused) {
  card.dataset.status = paused ? "paused" : "running";
  card.classList.toggle("muted", paused);
  syncJobCardEnableToggle(card);
  filterJobs();
}

function bindJobCardActions(card) {
  syncJobCardEnableToggle(card);

  card.querySelector("[data-job-enable]")?.addEventListener("click", (event) => {
    event.preventDefault();
    const toggle = event.currentTarget;
    const turnOn = toggle.getAttribute("aria-checked") !== "true";
    setJobCardPaused(card, !turnOn);
  });

  const moreWrap = card.querySelector(".job-card-more-wrap");
  const moreBtn = card.querySelector(".job-card-more");
  moreBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    moreWrap?.classList.toggle("open");
  });

  card.querySelectorAll("[data-run-job]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const label = button.querySelector(".job-card-menu-label");
      if (label) label.textContent = "已触发";
      window.setTimeout(() => {
        if (label) label.textContent = "立即运行";
      }, 900);
      moreWrap?.classList.remove("open");
    });
  });

  card.querySelectorAll("[data-edit-job]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      moreWrap?.classList.remove("open");
      openJobModal();
    });
  });

  card.querySelector("[data-remove-job]")?.addEventListener("click", (event) => {
    event.stopPropagation();
    card.remove();
    filterJobs();
  });
}

document.querySelectorAll("[data-job-card]").forEach(bindJobCardActions);

const jobModal = document.querySelector(".job-modal-layer");

function openJobModal() {
  jobModal?.classList.add("open");
  jobModal?.setAttribute("aria-hidden", "false");
}

function closeJobModal() {
  jobModal?.classList.remove("open");
  jobModal?.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-job-modal]").forEach((button) => {
  button.addEventListener("click", openJobModal);
});

document.querySelectorAll("[data-close-job-modal]").forEach((button) => {
  button.addEventListener("click", closeJobModal);
});

document.querySelectorAll("[data-new-job-plan]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-new-job-plan]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelector("[data-add-job]")?.addEventListener("click", () => {
  const nameInput = document.querySelector("[data-new-job-name]");
  const promptInput = document.querySelector("[data-new-job-prompt]");
  const agentSelect = document.querySelector("[data-new-job-agent]");
  const name = nameInput?.value.trim() || "新的任务";
  const desc = promptInput?.value.trim() || "按计划自动执行的自定义任务。";
  const agentName = (agentSelect?.value || "").trim() || "通用助手";
  const grid = document.querySelector("[data-job-grid]");
  const card = document.createElement("article");
  card.className = "job-card";
  card.dataset.jobCard = "";
  card.dataset.status = "running";
  card.dataset.keywords = `${name} ${desc} ${agentName}`;
  card.innerHTML = `
    <button type="button" class="job-enable-toggle" role="switch" aria-checked="true" aria-label="启用任务" data-job-enable><span class="job-enable-toggle-knob" aria-hidden="true"></span></button>
    <div class="job-card-head">
      <h2 class="job-card-title">${name}</h2>
    </div>
    <p class="job-card-desc"></p>
    <div class="job-meta">
      <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.clock}</svg>${document.querySelector("[data-new-job-time]")?.value || "09:00"} · 每天</span>
      <span>下次：明天</span>
    </div>
    <span class="job-card-agent">${agentName}</span>
    <div class="job-card-more-wrap">
      <button type="button" class="job-card-more" aria-expanded="false" aria-haspopup="menu" aria-label="更多操作">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.ellipsis}</svg>
      </button>
      <div class="job-card-menu" role="menu">
        <button type="button" class="job-card-menu-item" role="menuitem" data-run-job>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.play}</svg>
          <span class="job-card-menu-label">立即运行</span>
        </button>
        <button type="button" class="job-card-menu-item" role="menuitem" data-edit-job>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.pencil}</svg>
          <span class="job-card-menu-label">编辑任务</span>
        </button>
        <div class="job-card-menu-sep" role="separator"></div>
        <button type="button" class="job-card-menu-item danger" role="menuitem" data-remove-job>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.trash}</svg>
          <span class="job-card-menu-label">移除</span>
        </button>
      </div>
    </div>
  `;
  const descEl = card.querySelector(".job-card-desc");
  if (descEl) {
    descEl.textContent = desc;
    descEl.title = desc;
  }
  grid?.prepend(card);
  bindJobCardActions(card);
  nameInput.value = "";
  promptInput.value = "";
  if (agentSelect) agentSelect.selectedIndex = 0;
  closeJobModal();
  filterJobs();
});

document.querySelector(".composer").addEventListener("submit", (event) => {
  event.preventDefault();
  const railMode = document.querySelector(".rail-item.active")?.dataset.mode;
  setView(railMode === "chat2" ? "chat2" : "chat");
});

const quickAgentEl = document.querySelector("[data-quick-agent]");
const quickAgentOrb = document.querySelector("[data-quick-agent-orb]");
const quickAgentInput = document.querySelector("[data-quick-agent-input]");
const quickAgentResult = document.querySelector("[data-quick-agent-result]");
const quickAgentTextMode = document.querySelector("[data-quick-agent-text-mode]");
const quickAgentVoiceMode = document.querySelector("[data-quick-agent-voice-mode]");
const quickAgentMeta = {
  lobster: { name: "龙虾管家", avatar: "🦞", jobName: "龙虾管家快捷任务" },
  pm: { name: "产品经理", avatar: "👩‍💼", jobName: "产品需求快捷任务" },
  organizer: { name: "资料整理大师", avatar: "📁", jobName: "资料整理快捷任务" }
};
let quickAgentActive = chat2ActiveAgent || "lobster";

function getQuickAgentContext() {
  const mode = document.querySelector(".rail-item.active")?.dataset.mode || "chat2";
  const map = {
    chat2: { label: "聊天", hint: "将使用当前选中的智能体处理任务，并沉淀到聊天会话。" },
    chat: { label: "聊天", hint: "将创建一条快捷聊天任务，并同步到当前会话。" },
    experts: { label: "智能体", hint: "将优先使用正在查看或选择的智能体处理任务。" },
    connect: { label: "集成", hint: "可描述要连接的应用，助手会引导到对应集成配置。" },
    channel: { label: "IM频道", hint: "可描述要接入的 IM 渠道，助手会检查智能体绑定状态。" },
    schedule: { label: "任务", hint: "识别到提醒、每天、每周等表达时，会预填定时任务。" },
    skills: { label: "技能", hint: "输入 / 可以模拟选择技能，再交给当前智能体执行。" },
    files: { label: "文件", hint: "将携带当前文件空间上下文，适合整理、摘要或生成文件。" }
  };
  return map[mode] || map.chat2;
}

function syncQuickAgent(agentId = quickAgentActive) {
  if (!quickAgentEl) return;
  quickAgentActive = quickAgentMeta[agentId] ? agentId : "lobster";
  const meta = quickAgentMeta[quickAgentActive];
  const ctx = getQuickAgentContext();
  document.querySelectorAll("[data-quick-agent-avatar], [data-quick-agent-current-avatar]").forEach((el) => {
    el.textContent = meta.avatar;
  });
  const voiceAvatar = document.querySelector("[data-quick-agent-voice-avatar]");
  if (voiceAvatar) voiceAvatar.textContent = meta.avatar;
  const nameEl = document.querySelector("[data-quick-agent-name]");
  const contextEl = document.querySelector("[data-quick-agent-context]");
  const hintEl = document.querySelector("[data-quick-agent-hint]");
  if (nameEl) nameEl.textContent = meta.name;
  if (contextEl) contextEl.textContent = `当前页面：${ctx.label}`;
  if (hintEl) hintEl.textContent = ctx.hint;
  document.querySelectorAll("[data-quick-agent-select]").forEach((button) => {
    const on = button.dataset.quickAgentSelect === quickAgentActive;
    button.classList.toggle("active", on);
    button.setAttribute("aria-selected", on ? "true" : "false");
  });
}

function setQuickAgentState(state) {
  if (!quickAgentEl) return;
  quickAgentEl.dataset.state = state;
  const open = state !== "dock";
  quickAgentOrb?.setAttribute("aria-expanded", open ? "true" : "false");
  document.querySelector("[data-quick-agent-panel]")?.setAttribute("aria-hidden", open ? "false" : "true");
  if (quickAgentTextMode) quickAgentTextMode.hidden = state === "voice";
  if (quickAgentVoiceMode) quickAgentVoiceMode.hidden = state !== "voice";
  syncQuickAgent();
  if (state === "open") window.setTimeout(() => quickAgentInput?.focus(), 80);
}

function quickAgentEscape(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[ch]);
}

function appendQuickAgentMessage(task) {
  const messages = document.querySelector('[data-panel="chat2"] .messages');
  if (!messages) return;
  const meta = quickAgentMeta[quickAgentActive];
  const safeTask = quickAgentEscape(task);
  const safeName = quickAgentEscape(meta.name);
  messages.insertAdjacentHTML(
    "beforeend",
    `
      <div class="message user">
        <div class="bubble user-bubble">${safeTask}</div>
        <div class="mini-avatar">👩‍💻</div>
      </div>
      <div class="message assistant">
        <div class="bot-badge"><i data-icon="bot"></i></div>
        <div class="bubble assistant-bubble">
          <p><b>${safeName}</b> 已通过全局悬浮球接收任务。</p>
          <p>原型演示：后续会根据页面上下文调用技能、文件、集成或 IM 渠道，并把结果沉淀到当前会话。</p>
        </div>
      </div>
    `
  );
  messages.querySelectorAll("[data-icon]").forEach(hydrateDataIconNode);
  messages.scrollTop = messages.scrollHeight;
}

function submitQuickAgentTask(rawTask) {
  const task = rawTask.trim();
  if (!task) {
    quickAgentInput?.focus();
    return;
  }
  const scheduleLike = /(每天|每周|每月|提醒|定时|自动|周期|早上|晚上|上午|下午|明天)/.test(task);
  const meta = quickAgentMeta[quickAgentActive];
  if (scheduleLike) {
    setMode("schedule");
    document.querySelector("[data-new-job-name]").value = meta.jobName;
    document.querySelector("[data-new-job-prompt]").value = task;
    const agentSelect = document.querySelector("[data-new-job-agent]");
    if (agentSelect) agentSelect.value = meta.name;
    openJobModal();
    if (quickAgentResult) {
      quickAgentResult.hidden = false;
      quickAgentResult.textContent = "已识别为定时/提醒任务，已为你打开任务创建弹窗并预填内容。";
    }
  } else {
    setMode("chat2");
    setChat2Agent(quickAgentActive);
    setView("chat2", true);
    if (prompt) prompt.value = task;
    if (threadTitle) threadTitle.textContent = task;
    appendQuickAgentMessage(task);
    if (quickAgentResult) {
      quickAgentResult.hidden = false;
      quickAgentResult.textContent = `已提交给「${meta.name}」，任务已沉淀到聊天会话。`;
    }
  }
  if (quickAgentInput) quickAgentInput.value = "";
  showDriveToast("快捷智能体：任务已提交");
}

quickAgentOrb?.addEventListener("click", () => setQuickAgentState("open"));

document.querySelector("[data-quick-agent-close]")?.addEventListener("click", () => setQuickAgentState("dock"));

document.querySelector("[data-quick-agent-voice]")?.addEventListener("click", () => {
  setQuickAgentState("voice");
  const voiceText = document.querySelector("[data-quick-agent-voice-text]");
  if (voiceText) voiceText.textContent = `正在听取「${quickAgentMeta[quickAgentActive].name}」任务`;
});

document.querySelector("[data-quick-agent-text]")?.addEventListener("click", () => setQuickAgentState("open"));
document.querySelector("[data-quick-agent-hangup]")?.addEventListener("click", () => setQuickAgentState("dock"));

document.querySelector("[data-quick-agent-cycle]")?.addEventListener("click", () => {
  const ids = Object.keys(quickAgentMeta);
  const next = ids[(ids.indexOf(quickAgentActive) + 1) % ids.length];
  syncQuickAgent(next);
});

document.querySelectorAll("[data-quick-agent-select]").forEach((button) => {
  button.addEventListener("click", () => syncQuickAgent(button.dataset.quickAgentSelect));
});

document.querySelector("[data-quick-agent-form]")?.addEventListener("submit", (event) => {
  event.preventDefault();
  submitQuickAgentTask(quickAgentInput?.value || "");
});

document.querySelector("[data-quick-agent-attach]")?.addEventListener("click", () => {
  const ctx = getQuickAgentContext();
  showDriveToast(`演示：已携带「${ctx.label}」页面上下文`);
});

document.querySelectorAll("[data-quick-agent-mode], [data-quick-agent-more]").forEach((button) => {
  button.addEventListener("click", () => {
    const label = button.textContent.trim() || "更多";
    showDriveToast(`演示：${label}能力即将展开`);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && quickAgentEl?.dataset.state !== "dock") setQuickAgentState("dock");
});

function hydrateDataIconNode(node) {
  if (!node?.dataset?.icon) return;
  const name = node.dataset.icon;
  node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
}

const modelPickerEl = document.querySelector("[data-composer-model-picker]");
const modelTriggerEl = document.querySelector("[data-composer-model-trigger]");
const modelDropdownEl = document.querySelector("[data-composer-model-dropdown]");
const modelLabelElGlobal = document.querySelector("[data-composer-model-label]");
const modelTriggerLogoEl = document.querySelector("[data-composer-model-trigger-logo]");
const modelCustomBtnEl = document.querySelector("[data-composer-model-custom]");

function setComposerModelPickerOpen(open) {
  if (!modelDropdownEl || !modelTriggerEl) return;
  modelDropdownEl.hidden = !open;
  modelTriggerEl.setAttribute("aria-expanded", String(open));
  modelPickerEl?.classList.toggle("is-open", open);
}

function closeComposerModelPicker() {
  setComposerModelPickerOpen(false);
}

function updateComposerModelTriggerLogo(value) {
  if (!modelTriggerLogoEl) return;
  const presets = {
    auto: { className: "composer-model-trigger-logo composer-model-trigger-logo--auto", html: '<i data-icon="cube"></i>' },
    hy3: { className: "composer-model-trigger-logo composer-model-trigger-logo--hy3", html: "" },
    "deepseek-v4-pro": { className: "composer-model-trigger-logo composer-model-trigger-logo--deepseek", html: "" },
    "minimax-m27": { className: "composer-model-trigger-logo composer-model-trigger-logo--minimax", html: "" },
    "minimax-m25": { className: "composer-model-trigger-logo composer-model-trigger-logo--minimax", html: "" },
    "kimi-k26": { className: "composer-model-trigger-logo composer-model-trigger-logo--kimi", html: "K" },
  };
  const cfg = presets[value] || presets.auto;
  modelTriggerLogoEl.className = cfg.className;
  modelTriggerLogoEl.innerHTML = cfg.html;
  modelTriggerLogoEl.querySelectorAll("[data-icon]").forEach(hydrateDataIconNode);
}

function applyComposerModelOption(optionBtn) {
  if (!optionBtn || !modelDropdownEl) return;
  const value = optionBtn.dataset.modelValue || "auto";
  const label = optionBtn.dataset.modelLabel || "Auto";
  modelDropdownEl.querySelectorAll(".composer-model-option").forEach((btn) => {
    const sel = btn === optionBtn;
    btn.classList.toggle("is-selected", sel);
    btn.setAttribute("aria-selected", String(sel));
  });
  if (modelLabelElGlobal) modelLabelElGlobal.textContent = label;
  updateComposerModelTriggerLogo(value);
  closeComposerModelPicker();
}

modelTriggerEl?.addEventListener("click", (event) => {
  event.stopPropagation();
  setComposerModelPickerOpen(!!modelDropdownEl?.hidden);
});

modelDropdownEl?.addEventListener("click", (event) => {
  const opt = event.target.closest(".composer-model-option");
  if (!opt || !modelDropdownEl.contains(opt)) return;
  applyComposerModelOption(opt);
});

modelCustomBtnEl?.addEventListener("click", (event) => {
  event.stopPropagation();
  closeComposerModelPicker();
  showDriveToast("原型：自定义大模型配置即将推出");
});

document.addEventListener("click", (event) => {
  if (!modelPickerEl?.classList.contains("is-open")) return;
  if (!modelPickerEl.contains(event.target)) closeComposerModelPicker();
});

function setBindPanel(panel) {
  document.querySelectorAll("[data-bind-tab]").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.bindTab === panel);
  });
  document.querySelectorAll("[data-bind-panel]").forEach((section) => {
    section.classList.toggle("active", section.dataset.bindPanel === panel);
  });
}

function populateBindAgentSelect() {
  const select = document.querySelector("[data-bind-agent-select]");
  const hint = document.querySelector("[data-bind-agent-hint]");
  if (!select || !hint) return;
  const avail = getAvailableAgentIds(activeChannel);
  select.innerHTML = avail
    .map((id) => {
      const a = getAgentDef(id);
      return `<option value="${id}">${a.name}</option>`;
    })
    .join("");
  const canBind = avail.length > 0;
  select.disabled = !canBind;
  hint.hidden = canBind;
  if (canBind) select.value = avail[0];
}

function renderManageAgentList() {
  const list = document.querySelector("[data-manage-list]");
  const empty = document.querySelector("[data-manage-empty]");
  if (!list || !empty) return;
  const defs = getConnectedAgentDefs(activeChannel);
  list.innerHTML = "";
  if (!defs.length) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  defs.forEach((agent) => {
    const li = document.createElement("li");
    li.className = "channel-manage-row";
    const main = document.createElement("div");
    main.className = "channel-manage-agent";
    const logo = document.createElement("span");
    logo.className = `agent-mini-logo ${agent.logoClass}`;
    logo.textContent = agent.logo;
    const textWrap = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = agent.name;
    const sub = document.createElement("span");
    sub.className = "channel-manage-sub";
    sub.textContent = agent.subtitle;
    textWrap.appendChild(strong);
    textWrap.appendChild(sub);
    main.appendChild(logo);
    main.appendChild(textWrap);
    const disc = document.createElement("button");
    disc.type = "button";
    disc.className = "danger-btn channel-manage-disconnect";
    disc.dataset.manageDisconnect = agent.id;
    disc.textContent = "断开";
    li.appendChild(main);
    li.appendChild(disc);
    list.appendChild(li);
  });
}

function renderChannelMetaRow(card, channelId) {
  const meta = card.querySelector("[data-channel-meta-row]");
  if (!meta) return;
  const ids = channelAgentLinks[channelId] || [];
  const n = ids.length;
  meta.classList.remove("channel-meta--agents", "channel-meta--pending");
  meta.replaceChildren();
  if (n > 0) {
    meta.classList.add("channel-meta--agents");
    ids.forEach((agentId) => {
      const agent = getAgentDef(agentId);
      if (!agent) return;
      const span = document.createElement("span");
      span.className = `agent-mini-logo ${agent.logoClass}`;
      span.textContent = agent.logo;
      span.title = agent.name;
      span.setAttribute("role", "img");
      span.setAttribute("aria-label", `${agent.name}，已连接本通道`);
      meta.appendChild(span);
    });
  } else {
    meta.classList.add("channel-meta--pending");
    const pill = document.createElement("span");
    pill.className = "channel-meta-pill";
    pill.textContent = "尚未绑定到智能体";
    meta.appendChild(pill);
  }
}

function syncChannelCard(channelId) {
  const card = document.querySelector(`[data-card="${channelId}"]`);
  if (!card) return;
  const ids = channelAgentLinks[channelId] || [];
  const n = ids.length;
  const manageBtn = card.querySelector("[data-channel-manage]");
  if (manageBtn) manageBtn.hidden = n === 0;

  const titleEl = card.querySelector(".channel-card-title");
  const statusBadge =
    titleEl?.querySelector(".badge:not(.id):not(.recommend)") || titleEl?.querySelector(".badge");
  if (statusBadge && !statusBadge.classList.contains("id")) {
    if (n > 0) {
      statusBadge.className = "badge good";
      statusBadge.innerHTML = "<i></i>已连接";
      card.classList.add("connected");
      card.classList.remove("disabled", "muted");
    } else {
      statusBadge.className = "badge";
      statusBadge.innerHTML = "<i></i>未启用";
      card.classList.remove("connected");
      card.classList.remove("disabled");
    }
  } else if (titleEl) {
    const firstStatus = titleEl.querySelector(".badge:not(.id)");
    if (firstStatus) {
      if (n > 0) {
        firstStatus.className = "badge good";
        firstStatus.innerHTML = "<i></i>已连接";
        card.classList.add("connected");
        card.classList.remove("disabled", "muted");
      } else {
        firstStatus.className = "badge";
        firstStatus.innerHTML = "<i></i>未启用";
        card.classList.remove("connected");
      }
    }
  }

  renderChannelMetaRow(card, channelId);
}

function syncAllChannelCards() {
  imChannelIds.forEach((id) => syncChannelCard(id));
  updateChannelSummary();
}

function renderIntegrationMetaRow(card, appId) {
  const meta = card.querySelector("[data-integration-meta-row]");
  if (!meta) return;
  const ids = integrationAgentLinks[appId] || [];
  meta.classList.remove("channel-meta--agents", "channel-meta--pending");
  meta.replaceChildren();
  if (ids.length > 0) {
    meta.classList.add("channel-meta--agents");
    ids.forEach((agentId) => {
      const agent = getAgentDef(agentId);
      if (!agent) return;
      const span = document.createElement("span");
      span.className = `agent-mini-logo ${agent.logoClass}`;
      span.textContent = agent.logo;
      span.title = agent.name;
      span.setAttribute("role", "img");
      span.setAttribute("aria-label", `${agent.name}，已连接本应用`);
      meta.appendChild(span);
    });
  } else {
    meta.classList.add("channel-meta--pending");
    const pill = document.createElement("span");
    pill.className = "channel-meta-pill";
    pill.textContent = "尚未绑定到智能体";
    meta.appendChild(pill);
  }
}

function syncIntegrationCard(card) {
  const appId = card.dataset.integrationApp;
  if (!appId) return;
  const ids = integrationAgentLinks[appId] || [];
  const n = ids.length;
  const manageBtn = card.querySelector("[data-integration-manage]");
  if (manageBtn) manageBtn.hidden = n === 0;

  const badge = card.querySelector("[data-integration-status-badge]");
  if (badge) {
    if (n > 0) {
      badge.className = "badge good";
      badge.innerHTML = "<i></i>已连接";
      card.classList.add("connected");
    } else {
      badge.className = "badge";
      badge.innerHTML = "<i></i>未启用";
      card.classList.remove("connected");
    }
  }

  renderIntegrationMetaRow(card, appId);
}

function syncAllIntegrationCards() {
  document.querySelectorAll("[data-integration-app]").forEach((card) => syncIntegrationCard(card));
}

function populateIntegrationAgentSelect() {
  const select = document.querySelector("[data-integration-agent-select]");
  const hint = document.querySelector("[data-integration-agent-hint]");
  if (!select || !hint || !activeIntegrationApp) return;
  const avail = getIntegrationAvailableIds(activeIntegrationApp);
  select.innerHTML = avail
    .map((id) => {
      const a = getAgentDef(id);
      return `<option value="${id}">${a.name}</option>`;
    })
    .join("");
  const canBind = avail.length > 0;
  select.disabled = !canBind;
  hint.hidden = canBind;
  if (canBind) select.value = avail[0];
}

function renderIntegrationManageList() {
  const list = document.querySelector("[data-integration-manage-list]");
  const empty = document.querySelector("[data-integration-manage-empty]");
  if (!list || !empty || !activeIntegrationApp) return;
  const defs = getIntegrationConnectedDefs(activeIntegrationApp);
  list.innerHTML = "";
  if (!defs.length) {
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  defs.forEach((agent) => {
    const li = document.createElement("li");
    li.className = "channel-manage-row";
    const main = document.createElement("div");
    main.className = "channel-manage-agent";
    const logo = document.createElement("span");
    logo.className = `agent-mini-logo ${agent.logoClass}`;
    logo.textContent = agent.logo;
    const textWrap = document.createElement("div");
    const strong = document.createElement("strong");
    strong.textContent = agent.name;
    const sub = document.createElement("span");
    sub.className = "channel-manage-sub";
    sub.textContent = agent.subtitle;
    textWrap.appendChild(strong);
    textWrap.appendChild(sub);
    main.appendChild(logo);
    main.appendChild(textWrap);
    const disc = document.createElement("button");
    disc.type = "button";
    disc.className = "danger-btn channel-manage-disconnect";
    disc.setAttribute("data-integration-manage-disconnect", agent.id);
    disc.textContent = "断开";
    li.appendChild(main);
    li.appendChild(disc);
    list.appendChild(li);
  });
}

function openIntegrationModal(appId, intent = "configure") {
  if (!integrationModalLayer || !integrationModalDialog || !appId) return;
  activeIntegrationApp = appId;
  const card = document.querySelector(`[data-integration-app="${appId}"]`);
  const iconEl = card?.querySelector(".connect-app-icon");
  if (integrationModalLogo && iconEl) {
    integrationModalLogo.textContent = iconEl.textContent;
    integrationModalLogo.className = "connect-app-icon integration-modal-app-icon";
    for (const c of iconEl.classList) {
      if (c.startsWith("connect-app-icon--")) integrationModalLogo.classList.add(c);
    }
  }
  const titleText = card?.querySelector(".connect-app-title h3")?.textContent?.trim() || "应用";
  integrationModalDialog.classList.remove("integration-modal--intent-configure", "integration-modal--intent-manage");
  if (intent === "manage") {
    integrationModalDialog.classList.add("integration-modal--intent-manage");
    if (integrationModalTitle) integrationModalTitle.textContent = `${titleText} · 已绑定智能体`;
    if (integrationModalDesc) integrationModalDesc.textContent = "在此查看或断开已绑定本应用的智能体。";
    if (integrationConfigurePane) integrationConfigurePane.hidden = true;
    if (integrationManagePane) integrationManagePane.hidden = false;
    renderIntegrationManageList();
  } else {
    integrationModalDialog.classList.add("integration-modal--intent-configure");
    if (integrationModalTitle) integrationModalTitle.textContent = `${titleText} · 集成设置`;
    if (integrationModalDesc) integrationModalDesc.textContent = "选择智能体并授权后，Agent 即可通过本应用访问你的数据（示意）。";
    if (integrationConfigurePane) integrationConfigurePane.hidden = false;
    if (integrationManagePane) integrationManagePane.hidden = true;
    populateIntegrationAgentSelect();
  }

  integrationModalLayer.classList.add("open");
  integrationModalLayer.setAttribute("aria-hidden", "false");
}

function closeIntegrationModal() {
  if (!integrationModalLayer) return;
  integrationModalLayer.classList.remove("open");
  integrationModalLayer.setAttribute("aria-hidden", "true");
  activeIntegrationApp = null;
}

function confirmIntegrationBind() {
  const select = document.querySelector("[data-integration-agent-select]");
  if (!select || select.disabled || !select.value || !activeIntegrationApp) return;
  const agentId = select.value;
  if (!integrationAgentLinks[activeIntegrationApp]) integrationAgentLinks[activeIntegrationApp] = [];
  const list = integrationAgentLinks[activeIntegrationApp];
  if (!list.includes(agentId)) list.push(agentId);
  const card = document.querySelector(`[data-integration-app="${activeIntegrationApp}"]`);
  if (card) syncIntegrationCard(card);
  closeIntegrationModal();
}

function openChannelModal(channel, intent = "configure") {
  activeChannel = channel;
  const copy = channelCopy[channel] || channelCopy.feishu;
  modalLogo.textContent = copy.logo;
  modalLogo.className = `modal-logo ${channel}-logo`;

  bindModal.classList.remove(
    "bind-modal--layout-qr-only",
    "bind-modal--layout-id-only",
    "bind-modal--layout-both",
    "bind-modal--disconnect",
    "bind-modal--intent-manage",
    "bind-modal--intent-configure"
  );

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  if (intent === "manage") {
    bindModal.classList.add("bind-modal--intent-manage");
    modalTitle.textContent = `${copy.name} · 已连接智能体`;
    modalDesc.textContent = "在此查看或断开已接入本 IM 通道的智能体。";
    setBindPanel("manage");
    renderManageAgentList();
    return;
  }

  bindModal.classList.add("bind-modal--intent-configure");
  modalTitle.textContent = `${copy.name}设置`;
  modalDesc.textContent = copy.modalDesc ?? copy.desc;

  populateBindAgentSelect();

  const layoutKey = copy.bindLayout === "qr" ? "qr-only" : copy.bindLayout === "id" ? "id-only" : "both";
  bindModal.classList.add(`bind-modal--layout-${layoutKey}`);
  bindModal.dataset.bindLayout = layoutKey;

  let initial = "id";
  if (layoutKey === "qr-only") initial = "qr";
  else if (layoutKey === "id-only") initial = "id";
  else initial = copy.defaultBindPanel ?? copy.mode ?? "id";

  setBindPanel(initial);
  applyBindModalQrCopy(copy);
  applyBindModalCredentials(copy);
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  bindModal.classList.remove(
    "bind-modal--intent-manage",
    "bind-modal--intent-configure",
    "bind-modal--layout-qr-only",
    "bind-modal--layout-id-only",
    "bind-modal--layout-both",
    "bind-modal--disconnect"
  );
  bindModal.removeAttribute("data-bind-layout");
}

function updateChannelSummary() {
  if (!channelSummary) return;
  const total = imChannelIds.length;
  const withAgents = imChannelIds.filter((id) => (channelAgentLinks[id] || []).length > 0).length;
  const linkCount = imChannelIds.reduce((acc, id) => acc + (channelAgentLinks[id] || []).length, 0);
  channelSummary.textContent = `共 ${total} 个通道，${withAgents} 个已有智能体接入，累计 ${linkCount} 条智能体连接`;
}

document.querySelector(".channel-grid")?.addEventListener("click", (event) => {
  const manageBtn = event.target.closest("[data-channel-manage]");
  if (manageBtn && event.currentTarget.contains(manageBtn) && !manageBtn.hidden) {
    event.preventDefault();
    openChannelModal(manageBtn.dataset.channelManage, "manage");
    return;
  }
  const cfgBtn = event.target.closest("[data-channel-config]");
  if (cfgBtn && event.currentTarget.contains(cfgBtn)) {
    event.preventDefault();
    openChannelModal(cfgBtn.dataset.channelConfig, "configure");
  }
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.querySelectorAll("[data-bind-tab]").forEach((button) => {
  button.addEventListener("click", () => setBindPanel(button.dataset.bindTab));
});

function confirmChannelBind() {
  const select = document.querySelector("[data-bind-agent-select]");
  if (!select || select.disabled || !select.value) return;
  const agentId = select.value;
  const list = channelAgentLinks[activeChannel];
  if (!list.includes(agentId)) list.push(agentId);
  syncChannelCard(activeChannel);
  updateChannelSummary();
  closeModal();
}

document.querySelectorAll("[data-confirm-bind]").forEach((button) => {
  button.addEventListener("click", confirmChannelBind);
});

document.querySelector("[data-manage-list]")?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-manage-disconnect]");
  if (!btn || !event.currentTarget.contains(btn)) return;
  const agentId = btn.dataset.manageDisconnect;
  channelAgentLinks[activeChannel] = (channelAgentLinks[activeChannel] || []).filter((id) => id !== agentId);
  renderManageAgentList();
  syncChannelCard(activeChannel);
  updateChannelSummary();
});

document.querySelector("[data-manage-confirm]")?.addEventListener("click", closeModal);

syncAllChannelCards();
syncAllIntegrationCards();

document.querySelector("[data-integration-manage-list]")?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-integration-manage-disconnect]");
  if (!btn || !event.currentTarget.contains(btn) || !activeIntegrationApp) return;
  const agentId = btn.getAttribute("data-integration-manage-disconnect");
  integrationAgentLinks[activeIntegrationApp] = (integrationAgentLinks[activeIntegrationApp] || []).filter(
    (id) => id !== agentId
  );
  renderIntegrationManageList();
  const card = document.querySelector(`[data-integration-app="${activeIntegrationApp}"]`);
  if (card) syncIntegrationCard(card);
});

document.querySelector("[data-integration-confirm-bind]")?.addEventListener("click", confirmIntegrationBind);

document.querySelector("[data-integration-manage-confirm]")?.addEventListener("click", closeIntegrationModal);

integrationModalLayer?.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-integration-modal]")) closeIntegrationModal();
});

document.querySelector("[data-regenerate]").addEventListener("click", (event) => {
  event.currentTarget.textContent = "已重新生成";
  window.setTimeout(() => {
    event.currentTarget.textContent = "重新生成";
  }, 1000);
});

function renderIcon(node, name) {
  node.innerHTML = `<i data-icon="${name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg></i>`;
}

function setThemeMode(mode) {
  const dark = mode === "dark";
  document.body.classList.toggle("dark-mode", dark);
  document.body.classList.remove("dark-theme-preview");
  if (quickThemeButton) {
    renderIcon(quickThemeButton, dark ? "sun" : "moon");
    quickThemeButton.setAttribute("aria-label", dark ? "浅色模式" : "夜间模式");
    quickThemeButton.setAttribute("title", dark ? "浅色模式" : "夜间模式");
  }
  document.querySelectorAll("[data-theme-choice]").forEach((item) => {
    const target = dark ? "dark" : "light";
    item.classList.toggle("active", item.dataset.themeChoice === target);
  });
}

function openSettings() {
  settingsLayer.classList.add("open");
  settingsLayer.setAttribute("aria-hidden", "false");
  updateMemoryCounts();
}

function closeSettings() {
  settingsLayer.classList.remove("open");
  settingsLayer.setAttribute("aria-hidden", "true");
}

document.querySelector("[data-open-settings]").addEventListener("click", openSettings);

document.querySelectorAll("[data-close-settings]").forEach((button) => {
  button.addEventListener("click", closeSettings);
});

document.querySelectorAll("[data-settings-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const tab = button.dataset.settingsTab;
    document.querySelectorAll("[data-settings-tab]").forEach((item) => {
      item.classList.toggle("active", item.dataset.settingsTab === tab);
    });
    document.querySelectorAll("[data-settings-panel]").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.settingsPanel === tab);
    });
  });
});

document.querySelectorAll("[data-theme-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    setThemeMode(button.dataset.themeChoice === "dark" ? "dark" : "light");
  });
});

quickThemeButton?.addEventListener("click", () => {
  setThemeMode(document.body.classList.contains("dark-mode") ? "light" : "dark");
});

document.querySelectorAll(".style-chip").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".style-chip").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".switch").forEach((button) => {
  button.addEventListener("click", () => button.classList.toggle("on"));
});

document.querySelector("[data-edit-phone]").addEventListener("click", (event) => {
  const phoneInput = document.querySelector("[data-phone-input]");
  const editing = phoneInput.disabled;
  phoneInput.disabled = !editing;
  event.currentTarget.textContent = editing ? "保存手机号" : "变更手机号";
  if (editing) {
    if (phoneInput.value === "未填写") phoneInput.value = "";
    phoneInput.focus();
  }
});

document.querySelector("[data-avatar-input]").addEventListener("change", (event) => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const imageUrl = URL.createObjectURL(file);
  profileAvatar.innerHTML = `<img src="${imageUrl}" alt="用户头像" />`;
});

function updateMemoryCounts() {
  const userMemory = document.querySelector("[data-memory-user]");
  const agentMemory = document.querySelector("[data-memory-agent]");
  const userCount = document.querySelector('[data-memory-count="user"]');
  const agentCount = document.querySelector('[data-memory-count="agent"]');
  if (userMemory && userCount) userCount.textContent = `${userMemory.value.length} / 1375`;
  if (agentMemory && agentCount) agentCount.textContent = `${agentMemory.value.length} / 2200`;
}

document.querySelectorAll("[data-memory-user], [data-memory-agent]").forEach((textarea) => {
  textarea.addEventListener("input", updateMemoryCounts);
});

document.querySelector("[data-save-memory]").addEventListener("click", (event) => {
  event.currentTarget.textContent = "已保存";
  updateMemoryCounts();
  window.setTimeout(() => {
    event.currentTarget.textContent = "保存记忆";
  }, 1000);
});

updateMemoryCounts();

(function renderUsageChart() {
  const container = document.querySelector(".usage-chart-bars");
  if (!container) return;
  const data = [
    0,0,0,0,0,0,0,0,0,0,
    0,0,0,0,0,0,0,0,0,0,
    0,0,0,12,18,22,15,20,42,28
  ];
  const max = Math.max(...data, 1);
  container.innerHTML = data.map((v) => {
    const h = Math.max(2, (v / max) * 100);
    const cls = v > 0 ? "usage-chart-bar active" : "usage-chart-bar";
    return `<div class="${cls}" style="height:${h}%"></div>`;
  }).join("");
})();

document.querySelectorAll("[data-file-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    const tabName = button.dataset.fileTab;
    document.querySelectorAll("[data-file-tab]").forEach((item) => {
      item.classList.toggle("active", item.dataset.fileTab === tabName);
    });
    document.querySelectorAll("[data-file-panel]").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.filePanel === tabName);
    });
  });
});

function fileTypeMeta(filename) {
  const lower = filename.toLowerCase();
  if (lower.endsWith(".pdf")) return { label: "PDF", iconClass: "pdf-icon", type: "pdf文件" };
  if (lower.endsWith(".xlsx") || lower.endsWith(".xls") || lower.endsWith(".csv")) {
    return { label: "XLS", iconClass: "sheet-icon", type: "Excel 表格" };
  }
  if (lower.endsWith(".png")) return { label: "PNG", iconClass: "image-icon", type: "图片" };
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return { label: "JPG", iconClass: "image-icon", type: "图片" };
  if (lower.endsWith(".webp") || lower.endsWith(".gif")) return { label: "IMG", iconClass: "image-icon", type: "图片" };
  if (lower.endsWith(".docx") || lower.endsWith(".doc")) return { label: "DOC", iconClass: "doc-icon", type: "Word 文档" };
  if (lower.endsWith(".md") || lower.endsWith(".txt")) return { label: "TXT", iconClass: "doc-icon", type: "文本" };
  if (lower.endsWith(".zip") || lower.endsWith(".rar")) return { label: "ZIP", iconClass: "doc-icon", type: "压缩包" };
  return { label: "DOC", iconClass: "doc-icon", type: "文档" };
}

function formatDriveTime(d = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function driveDatetimeAttr(d = new Date()) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function escapeDriveHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

let driveNodeSeq = 1;
function driveNewId() {
  return `drv-${driveNodeSeq++}`;
}

function makeDriveFolder(name, modified, children = []) {
  return { id: driveNewId(), kind: "folder", name, modified: modified || new Date(), children };
}

function makeDriveFile(name, size, modified) {
  return { id: driveNewId(), kind: "file", name, size: size || "—", modified: modified || new Date() };
}

function buildDriveRoot() {
  driveNodeSeq = 1;
  const root = { id: driveNewId(), kind: "folder", name: "全部文件", modified: new Date(), children: [] };
  root.children = [
    makeDriveFolder("111", new Date("2026-05-01T15:30:00"), [
      makeDriveFolder("二级目录", new Date("2026-05-01T14:10:00"), [
        makeDriveFolder("内部文档", new Date("2026-04-29T11:00:00"), [
          makeDriveFile("README.md", "3 KB", new Date("2026-04-29T11:00:00")),
          makeDriveFile("接口约定.pdf", "640 KB", new Date("2026-04-28T09:20:00")),
        ]),
        makeDriveFile("访客登记表.xlsx", "42 KB", new Date("2026-05-01T08:00:00")),
      ]),
      makeDriveFile("说明便签.txt", "1 KB", new Date("2026-04-27T16:45:00")),
    ]),
    makeDriveFolder("项目资料", new Date("2026-05-01T10:24:00"), [
      makeDriveFolder("需求文档", new Date("2026-05-01T09:30:00"), [
        makeDriveFile("PRD_v1.docx", "480 KB", new Date("2026-05-01T09:00:00")),
        makeDriveFile("竞品调研.pdf", "1.1 MB", new Date("2026-04-30T17:10:00")),
      ]),
      makeDriveFolder("设计资源", new Date("2026-04-30T13:00:00"), [
        makeDriveFile("首页线框.pdf", "890 KB", new Date("2026-04-30T12:40:00")),
        makeDriveFile("切图资源.zip", "24 MB", new Date("2026-04-29T18:00:00")),
      ]),
      makeDriveFile("甘特图.xlsx", "220 KB", new Date("2026-04-30T10:15:00")),
    ]),
    makeDriveFolder("会议纪要", new Date("2026-04-30T18:30:00"), [
      makeDriveFile("Q1复盘周会.docx", "310 KB", new Date("2026-04-30T18:30:00")),
      makeDriveFolder("2026-四月", new Date("2026-04-30T12:00:00"), [
        makeDriveFile("OKR同步纪要.docx", "128 KB", new Date("2026-04-30T12:00:00")),
      ]),
    ]),
    makeDriveFile("每日任务模板.docx", "320 KB", new Date("2026-05-01T09:15:00")),
    makeDriveFile("飞书日程导出.xlsx", "86 KB", new Date("2026-05-01T12:30:00")),
    makeDriveFile("工作区截图.png", "1.8 MB", new Date("2026-04-30T16:20:00")),
    makeDriveFile("渠道接入说明.pdf", "2.4 MB", new Date("2026-04-28T11:00:00")),
  ];
  return root;
}

const driveRoot = buildDriveRoot();
let drivePathStack = [driveRoot];

function getDriveCurrentFolder() {
  return drivePathStack[drivePathStack.length - 1];
}

function countDriveFileDescendants(node) {
  if (!node.children?.length) return 0;
  let n = 0;
  for (const c of node.children) {
    if (c.kind === "file") n += 1;
    else n += countDriveFileDescendants(c);
  }
  return n;
}

function driveNodeTime(node) {
  const d = node.modified instanceof Date ? node.modified : new Date(node.modified);
  return { timeStr: formatDriveTime(d), timeAttr: driveDatetimeAttr(d) };
}

function updateDriveCount() {
  const grid = document.querySelector("[data-drive-grid]");
  const status = document.querySelector("[data-drive-count]");
  if (!grid || !status) return;
  const n = grid.querySelectorAll(".drive-card").length;
  status.textContent = `已全部加载，共 ${n} 个`;
}

function renderDriveBreadcrumb() {
  const nav = document.querySelector("[data-file-breadcrumb]");
  if (!nav) return;
  const parts = [];
  drivePathStack.forEach((node, i) => {
    const label = escapeDriveHtml(node.name);
    const isLast = i === drivePathStack.length - 1;
    if (isLast) {
      parts.push(`<span class="file-crumb file-crumb-current" aria-current="page">${label}</span>`);
    } else {
      parts.push(
        `<button type="button" class="file-crumb file-crumb-btn" data-drive-crumb-depth="${i}" aria-label="返回 ${label}">${label}</button>`
      );
      parts.push('<span class="file-crumb-sep" aria-hidden="true">›</span>');
    }
  });
  nav.innerHTML = `<div class="file-breadcrumb-inner">${parts.join("")}</div>`;
}

function renderDriveCardsFromTree() {
  const grid = document.querySelector("[data-drive-grid]");
  if (!grid) return;
  grid.querySelectorAll(".drive-card").forEach((el) => el.remove());
  const head = grid.querySelector(".drive-table-head");
  const parent = getDriveCurrentFolder();
  const children = parent.children || [];
  const folderSvg = icons.folder
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.folder}</svg>`
    : "";
  const ellipsisSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons.ellipsis}</svg>`;

  let insertAfter = head;
  for (const node of children) {
    const card = document.createElement("article");
    card.dataset.driveNodeId = node.id;
    card.dataset.fileName = node.name;
    const { timeStr, timeAttr } = driveNodeTime(node);

    if (node.kind === "folder") {
      card.className = "drive-card folder-card";
      const fc = countDriveFileDescendants(node);
      card.innerHTML = `
    <div class="drive-icon folder-icon">${folderSvg}</div>
    <div class="drive-title-wrap">
      <h3>${escapeDriveHtml(node.name)}</h3>
      <p class="drive-sub">${fc} 个文件 · ${timeStr}</p>
    </div>
    <span class="drive-col drive-col-size">—</span>
    <span class="drive-col drive-col-type">文件夹</span>
    <time class="drive-col drive-col-time" datetime="${timeAttr}">${timeStr}</time>
    <button type="button" class="drive-more-btn" aria-label="更多" aria-haspopup="true" aria-expanded="false">${ellipsisSvg}</button>
    `;
    } else {
      const meta = fileTypeMeta(node.name);
      const sizeDisplay = node.size || "—";
      card.className = "drive-card";
      card.innerHTML = `
    <div class="drive-icon ${meta.iconClass}">${meta.label}</div>
    <div class="drive-title-wrap">
      <h3>${escapeDriveHtml(node.name)}</h3>
      <p class="drive-sub">${escapeDriveHtml(sizeDisplay)} · ${timeStr}</p>
    </div>
    <span class="drive-col drive-col-size">${escapeDriveHtml(sizeDisplay)}</span>
    <span class="drive-col drive-col-type">${escapeDriveHtml(meta.type)}</span>
    <time class="drive-col drive-col-time" datetime="${timeAttr}">${timeStr}</time>
    <button type="button" class="drive-more-btn" aria-label="更多" aria-haspopup="true" aria-expanded="false">${ellipsisSvg}</button>
    `;
    }
    if (insertAfter) insertAfter.insertAdjacentElement("afterend", card);
    else grid.append(card);
    insertAfter = card;
  }
}

function renderDriveFull() {
  renderDriveBreadcrumb();
  renderDriveCardsFromTree();
  updateDriveCount();
  applyFileSearchFilter();
}

document.querySelector("[data-file-breadcrumb]")?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-drive-crumb-depth]");
  if (!btn) return;
  const depth = Number(btn.dataset.driveCrumbDepth);
  if (Number.isNaN(depth) || depth < 0 || depth >= drivePathStack.length - 1) return;
  drivePathStack = drivePathStack.slice(0, depth + 1);
  const search = document.querySelector("[data-file-search]");
  if (search) search.value = "";
  renderDriveFull();
});

document.querySelector("[data-drive-grid]")?.addEventListener("click", (event) => {
  if (event.target.closest(".drive-more-btn")) return;
  const card = event.target.closest(".drive-card.folder-card");
  const grid = document.querySelector("[data-drive-grid]");
  if (!card || !grid?.contains(card)) return;
  const id = card.dataset.driveNodeId;
  const folder = getDriveCurrentFolder().children?.find((c) => c.id === id && c.kind === "folder");
  if (!folder) return;
  drivePathStack.push(folder);
  const search = document.querySelector("[data-file-search]");
  if (search) search.value = "";
  renderDriveFull();
});

function addDriveCard({ name, folder = false, size = "" }) {
  const parent = getDriveCurrentFolder();
  if (!parent.children) parent.children = [];
  if (folder) {
    parent.children.push(makeDriveFolder(name, new Date(), []));
  } else {
    parent.children.push(makeDriveFile(name, size || "—", new Date()));
  }
  renderDriveFull();
}

const folderModal = document.querySelector(".folder-modal-layer");
const folderNameInput = document.querySelector("[data-new-folder-name]");

function openFolderModal() {
  if (!folderModal) return;
  if (folderNameInput) folderNameInput.value = "";
  folderModal.classList.add("open");
  folderModal.setAttribute("aria-hidden", "false");
  window.requestAnimationFrame(() => {
    folderNameInput?.focus();
  });
}

function closeFolderModal() {
  if (!folderModal) return;
  folderModal.classList.remove("open");
  folderModal.setAttribute("aria-hidden", "true");
}

document.querySelector("[data-create-folder]").addEventListener("click", () => {
  openFolderModal();
});

document.querySelectorAll("[data-close-folder-modal]").forEach((button) => {
  button.addEventListener("click", closeFolderModal);
});

document.querySelector("[data-confirm-new-folder]")?.addEventListener("click", () => {
  const raw = folderNameInput?.value.trim() || "";
  if (!raw) {
    showDriveToast("请输入文件夹名");
    folderNameInput?.focus();
    return;
  }
  addDriveCard({ name: raw, folder: true, fileCount: 0 });
  closeFolderModal();
});

folderNameInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.querySelector("[data-confirm-new-folder]")?.click();
  }
});

const workdirModalLayer = document.querySelector("[data-workdir-modal]");
const workdirOpenBtn = document.querySelector("[data-open-workdir-picker]");
const workdirListEl = document.querySelector("[data-workdir-list]");
const workdirLabelEl = document.querySelector(".composer-workdir-label");

const WORKDIR_PICKER_ITEMS = [
  { path: "~/Documents/Project/agentos-pm", hint: "当前项目原型目录" },
  { path: "~/workspace/hermes-demo", hint: "Hermes 演示工作区" },
  { path: "~/Downloads/agent-sandbox", hint: "下载目录 · 沙箱" },
  { path: "/Volumes/Data/Projects", hint: "外置磁盘 · 工程集合" },
];

function escapeWorkdirAttr(value) {
  return String(value).replace(/"/g, "&quot;");
}

function formatWorkdirButtonLabel(path) {
  if (path.length <= 26) return path;
  return `${path.slice(0, 12)}…${path.slice(-11)}`;
}

function renderWorkdirPickerList() {
  if (!workdirListEl || workdirListEl.dataset.rendered === "1") return;
  workdirListEl.dataset.rendered = "1";
  workdirListEl.innerHTML = WORKDIR_PICKER_ITEMS.map(
    (item) => `
    <li>
      <button type="button" class="workdir-modal-row" data-workdir-path="${escapeWorkdirAttr(item.path)}">
        <span class="workdir-modal-row-icon" aria-hidden="true"><i data-icon="folder"></i></span>
        <span class="workdir-modal-row-text">
          <strong>${escapeDriveHtml(item.path)}</strong>
          <span>${escapeDriveHtml(item.hint)}</span>
        </span>
      </button>
    </li>`
  ).join("");
  workdirListEl.querySelectorAll("[data-icon]").forEach((node) => {
    const name = node.dataset.icon;
    node.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
  });
}

function openWorkdirModal() {
  if (!workdirModalLayer) return;
  renderWorkdirPickerList();
  workdirModalLayer.classList.add("open");
  workdirModalLayer.setAttribute("aria-hidden", "false");
  workdirOpenBtn?.setAttribute("aria-expanded", "true");
}

function closeWorkdirModal() {
  if (!workdirModalLayer) return;
  workdirModalLayer.classList.remove("open");
  workdirModalLayer.setAttribute("aria-hidden", "true");
  workdirOpenBtn?.setAttribute("aria-expanded", "false");
}

function applySelectedWorkdir(path) {
  if (workdirLabelEl) workdirLabelEl.textContent = formatWorkdirButtonLabel(path);
  workdirOpenBtn?.setAttribute("title", path);
  closeWorkdirModal();
}

workdirOpenBtn?.addEventListener("click", () => openWorkdirModal());

document.querySelectorAll("[data-close-workdir-modal]").forEach((btn) => {
  btn.addEventListener("click", closeWorkdirModal);
});

workdirListEl?.addEventListener("click", (event) => {
  const row = event.target.closest("[data-workdir-path]");
  if (!row || !workdirListEl.contains(row)) return;
  applySelectedWorkdir(row.dataset.workdirPath || "");
});

document.querySelector("[data-upload-input]").addEventListener("change", (event) => {
  Array.from(event.target.files || []).forEach((file) => {
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const mb = file.size / (1024 * 1024);
    const sizeLabel = mb >= 1 ? `${mb.toFixed(1)} MB` : `${sizeKb} KB`;
    addDriveCard({ name: file.name, size: sizeLabel });
  });
  event.target.value = "";
});

function applyFileSearchFilter() {
  const search = document.querySelector("[data-file-search]");
  const query = (search?.value || "").trim().toLowerCase();
  document.querySelectorAll("[data-file-name]").forEach((card) => {
    card.style.display = card.dataset.fileName.toLowerCase().includes(query) ? "" : "none";
  });
}

document.querySelector("[data-file-search]").addEventListener("input", applyFileSearchFilter);

document.querySelectorAll("[data-view-style]").forEach((button) => {
  button.addEventListener("click", () => {
    const style = button.dataset.viewStyle;
    document.querySelectorAll("[data-view-style]").forEach((item) => {
      item.classList.toggle("active", item.dataset.viewStyle === style);
    });
    document.querySelector("[data-drive-grid]").classList.toggle("list-mode", style === "list");
  });
});

document.querySelector("[data-file-refresh]")?.addEventListener("click", (event) => {
  const search = document.querySelector("[data-file-search]");
  if (search) search.value = "";
  renderDriveFull();
  const svg = event.currentTarget.querySelector("svg");
  if (!svg) return;
  svg.classList.remove("file-refresh-spin");
  void svg.offsetWidth;
  svg.classList.add("file-refresh-spin");
  window.setTimeout(() => svg.classList.remove("file-refresh-spin"), 600);
});

const driveMoreMenu = document.querySelector("[data-drive-more-menu]");
const driveToast = document.querySelector("[data-drive-toast]");
let driveMenuCard = null;
let driveMenuBtn = null;

function showDriveToast(message) {
  if (!driveToast || !message) return;
  driveToast.textContent = message;
  driveToast.classList.add("visible");
  window.clearTimeout(driveToast._hide);
  driveToast._hide = window.setTimeout(() => driveToast.classList.remove("visible"), 2400);
}

function closeDriveMoreMenu() {
  if (!driveMoreMenu) return;
  driveMoreMenu.hidden = true;
  driveMoreMenu.setAttribute("aria-hidden", "true");
  if (driveMenuBtn) {
    driveMenuBtn.setAttribute("aria-expanded", "false");
    driveMenuBtn = null;
  }
  driveMenuCard = null;
}

function positionDriveMoreMenu(anchorBtn) {
  if (!driveMoreMenu) return;
  driveMoreMenu.hidden = false;
  driveMoreMenu.setAttribute("aria-hidden", "false");
  const rect = anchorBtn.getBoundingClientRect();
  const pad = 8;
  const mw = driveMoreMenu.offsetWidth;
  const mh = driveMoreMenu.offsetHeight;
  let left = rect.right - mw;
  left = Math.min(Math.max(pad, left), window.innerWidth - mw - pad);
  let top = rect.bottom + 4;
  if (top + mh > window.innerHeight - pad) {
    top = Math.max(pad, rect.top - mh - 4);
  }
  driveMoreMenu.style.left = `${left}px`;
  driveMoreMenu.style.top = `${top}px`;
}

function openDriveMoreMenu(anchorBtn, card) {
  const grid = document.querySelector("[data-drive-grid]");
  if (!driveMoreMenu || !grid?.contains(anchorBtn) || !card) return;
  if (driveMenuBtn === anchorBtn && !driveMoreMenu.hidden) {
    closeDriveMoreMenu();
    return;
  }
  closeDriveMoreMenu();
  driveMenuBtn = anchorBtn;
  driveMenuCard = card;
  anchorBtn.setAttribute("aria-expanded", "true");
  const isFolder = card.classList.contains("folder-card");
  const dl = driveMoreMenu.querySelector("[data-drive-download-item]");
  if (dl) dl.hidden = isFolder;
  positionDriveMoreMenu(anchorBtn);
}

function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showDriveToast("路径已复制"),
      () => fallbackCopyText(text)
    );
    return;
  }
  fallbackCopyText(text);
}

function fallbackCopyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.left = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showDriveToast("路径已复制");
  } catch {
    showDriveToast("复制失败，请手动复制");
  }
  document.body.removeChild(ta);
}

driveMoreMenu?.addEventListener("click", (event) => {
  const item = event.target.closest("[data-drive-action]");
  if (!item || !driveMenuCard) return;
  event.stopPropagation();
  const card = driveMenuCard;
  const name = (card.dataset.fileName || card.querySelector("h3")?.textContent || "").trim();
  const action = item.dataset.driveAction;

  if (action === "rename") {
    const id = card.dataset.driveNodeId;
    const list = getDriveCurrentFolder().children || [];
    const node = list.find((x) => x.id === id);
    const next = window.prompt("新的名称", name);
    if (next && next.trim() && next.trim() !== name) {
      const label = next.trim();
      if (node) node.name = label;
      renderDriveFull();
      showDriveToast("已重命名");
    }
  } else if (action === "move") {
    const dest = window.prompt("移动到文件夹", "");
    if (dest != null && dest.trim()) {
      showDriveToast(`「${name}」将移动到「${dest.trim()}」`);
    }
  } else if (action === "download" && !card.classList.contains("folder-card")) {
    const blob = new Blob([`演示文件：${name}\n实际接入后将下载云端内容。`], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = name.includes(".") ? name : `${name}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showDriveToast("已开始下载");
  } else if (action === "copy-path") {
    const segments = [...drivePathStack.map((n) => n.name), name];
    copyTextToClipboard(segments.join("/"));
  } else if (action === "delete") {
    if (window.confirm(`确定删除「${name}」？`)) {
      const id = card.dataset.driveNodeId;
      const list = getDriveCurrentFolder().children || [];
      const i = list.findIndex((x) => x.id === id);
      if (i >= 0) list.splice(i, 1);
      renderDriveFull();
      showDriveToast("已删除");
    }
  }
  closeDriveMoreMenu();
});

document.addEventListener("click", (event) => {
  if (driveMoreMenu && !driveMoreMenu.hidden && driveMoreMenu.contains(event.target)) return;
  const btn = event.target.closest(".drive-more-btn");
  const grid = document.querySelector("[data-drive-grid]");
  if (btn && grid?.contains(btn)) {
    event.preventDefault();
    openDriveMoreMenu(btn, btn.closest(".drive-card"));
    return;
  }
  closeDriveMoreMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (workspace?.classList.contains("session-files-open")) {
      setSessionFilesOpen(false);
      return;
    }
    if (integrationModalLayer?.classList.contains("open")) {
      closeIntegrationModal();
      return;
    }
    if (folderModal?.classList.contains("open")) {
      closeFolderModal();
      return;
    }
    if (workdirModalLayer?.classList.contains("open")) {
      closeWorkdirModal();
      return;
    }
    if (modelPickerEl?.classList.contains("is-open")) {
      closeComposerModelPicker();
      return;
    }
    if (skillAgentModalLayer?.classList.contains("open")) {
      closeSkillInstallAgentModal();
      return;
    }
    if (skillDetailLayer?.classList.contains("open")) {
      closeSkillDetail();
      return;
    }
    closeDriveMoreMenu();
  }
});

window.addEventListener(
  "resize",
  () => {
    closeDriveMoreMenu();
  },
  { passive: true }
);

document.addEventListener(
  "scroll",
  () => {
    closeDriveMoreMenu();
  },
  true
);

renderDriveFull();

document.querySelector("[data-file-toggle]")?.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleSessionFilesPanel();
});

document.querySelector("[data-session-files-backdrop]")?.addEventListener("click", () => {
  setSessionFilesOpen(false);
});

document.querySelector("[data-session-files-close]")?.addEventListener("click", () => {
  setSessionFilesOpen(false);
});

document.querySelector("[data-chat2-agent-settings-backdrop]")?.addEventListener("click", () => {
  setChat2AgentSettingsOpen(false);
});

document.querySelector("[data-chat2-agent-settings-close]")?.addEventListener("click", () => {
  setChat2AgentSettingsOpen(false);
});

document.querySelector(".chat2-agent-settings-tabs")?.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-chat2-settings-tab]");
  if (!tab || !event.currentTarget.contains(tab)) return;
  const key = tab.dataset.chat2SettingsTab;
  document.querySelectorAll("[data-chat2-settings-tab]").forEach((btn) => {
    const on = btn.dataset.chat2SettingsTab === key;
    btn.classList.toggle("active", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  });
  document.querySelectorAll("[data-chat2-settings-panel]").forEach((panel) => {
    const on = panel.dataset.chat2SettingsPanel === key;
    panel.classList.toggle("active", on);
    panel.hidden = !on;
  });
});

document.querySelector("[data-chat2-settings-channels]")?.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-chat2-feishu-toggle]");
  if (toggle) {
    const wrap = toggle.closest("[data-chat2-remote-channel]");
    wrap?.classList.toggle("is-collapsed");
    const expanded = wrap && !wrap.classList.contains("is-collapsed");
    toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    return;
  }
  if (event.target.closest("[data-chat2-robot-remove]")) {
    showDriveToast("演示：已移除机器人绑定");
    return;
  }
  const connect = event.target.closest("[data-chat2-remote-connect]");
  if (connect) {
    const label = connect.dataset.channelLabel || "";
    showDriveToast(`演示：连接「${label}」`);
  }
});

document.querySelector("[data-session-files-list]")?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-session-file-open]");
  const row = event.target.closest("[data-session-file-row]");
  if (!btn || !row) return;
  const name = row.dataset.fileName || "";
  showDriveToast(`演示：打开「${name}」`);
});

document.querySelector("[data-connect-grid]")?.addEventListener("click", (event) => {
  const grid = event.currentTarget;
  const card = event.target.closest("[data-connect-card]");
  if (!card || !grid.contains(card)) return;
  const appId = card.dataset.integrationApp;
  if (!appId) return;

  const manageBtn = event.target.closest("[data-integration-manage]");
  if (manageBtn && !manageBtn.hidden && card.contains(manageBtn)) {
    event.preventDefault();
    openIntegrationModal(appId, "manage");
    return;
  }

  const connectBtn = event.target.closest("[data-integration-connect]");
  if (connectBtn && card.contains(connectBtn)) {
    event.preventDefault();
    openIntegrationModal(appId, "configure");
  }
});

setMode("chat2");
