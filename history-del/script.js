/* ============================================================
   AgentForge Admin — script.js
   Icons, navigation, mock data, rendering, event handlers
   ============================================================ */

// ----------------------------------------------------------
// 1. SVG Icon System
// ----------------------------------------------------------
const icons = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  bot: '<path d="M12 8V4"></path><rect x="5" y="8" width="14" height="10" rx="3"></rect><path d="M9 13h.01"></path><path d="M15 13h.01"></path><path d="M19 12h2"></path><path d="M3 12h2"></path>',
  blocks: '<path d="M10 3H4v6h6V3Z"></path><path d="M20 15h-6v6h6v-6Z"></path><path d="M14 3h4a2 2 0 0 1 2 2v4"></path><path d="M10 21H6a2 2 0 0 1-2-2v-4"></path><path d="M14 7h6"></path><path d="M4 17h6"></path>',
  puzzle: '<path d="M19 13.5V20H4.5v-5.8A2.5 2.5 0 1 0 4.5 9V4H10a2.5 2.5 0 1 0 5 0h4v5.5a2.5 2.5 0 1 1 0 4Z"></path>',
  clock: '<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>',
  "bar-chart": '<path d="M5 18v-5"></path><path d="M12 18V7"></path><path d="M19 18v-8"></path>',
  search: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path>',
  plus: '<path d="M12 5v14"></path><path d="M5 12h14"></path>',
  x: '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
  moon: '<path d="M21 12.8A8 8 0 1 1 11.2 3 6.5 6.5 0 0 0 21 12.8Z"></path>',
  sun: '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>',
  "log-out": '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><path d="M16 17l5-5-5-5"></path><path d="M21 12H9"></path>',
  "chevron-left": '<path d="m15 18-6-6 6-6"></path>',
  "chevron-right": '<path d="m9 18 6-6-6-6"></path>',
  "chevron-down": '<path d="m6 9 6 6 6-6"></path>',
  pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"></path>',
  trash: '<path d="M3 6h18"></path><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>',
  ban: '<circle cx="12" cy="12" r="9"></circle><path d="m5.7 5.7 12.6 12.6"></path>',
  check: '<path d="M20 6 9 17l-5-5"></path>',
  "arrow-up": '<path d="M12 19V5"></path><path d="m5 12 7-7 7 7"></path>',
  "arrow-down": '<path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path>',
  play: '<polygon points="10 8 16 12 10 16 10 8"></polygon>',
  pause: '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>',
  activity: '<path d="M22 12h-4l-3 7L9 5l-3 7H2"></path>',
  sparkles: '<path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8Z"></path><path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9Z"></path>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path>',
  flame: '<path d="M8.5 14.5A3.5 3.5 0 0 0 12 18a3.5 3.5 0 0 0 3.5-3.5c0-1.8-.9-2.8-1.8-3.8-.8-.9-1.7-1.9-1.7-3.7-2.8 1.6-5 4.1-5 7.2A5 5 0 0 0 12 19a5 5 0 0 0 5-5c0-3.2-2-5.8-5-9"></path>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"></rect><path d="M9 22v-4h6v4"></path><path d="M8 6h.01"></path><path d="M16 6h.01"></path><path d="M8 10h.01"></path><path d="M16 10h.01"></path><path d="M8 14h.01"></path><path d="M16 14h.01"></path><path d="M12 6h.01"></path><path d="M12 10h.01"></path><path d="M12 14h.01"></path>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"></rect><path d="M9 9h6v6H9z"></path><path d="M9 1v3"></path><path d="M15 1v3"></path><path d="M9 20v3"></path><path d="M15 20v3"></path><path d="M20 9h3"></path><path d="M20 14h3"></path><path d="M1 9h3"></path><path d="M1 14h3"></path>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path>',
  "credit-card": '<rect x="1" y="4" width="22" height="16" rx="2"></rect><path d="M1 10h22"></path>',
  scroll: '<path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 0 0-2-2H3"></path><path d="M19 17V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v2"></path>',
  sliders: '<path d="M4 21v-7"></path><path d="M4 10V3"></path><path d="M12 21v-9"></path><path d="M12 8V3"></path><path d="M20 21v-5"></path><path d="M20 12V3"></path><path d="M2 14h4"></path><path d="M10 8h4"></path><path d="M18 16h4"></path>',
  "message-square": '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
  tag: '<path d="M12 2H2v10l9.3 9.3a1 1 0 0 0 1.4 0l6.6-6.6a1 1 0 0 0 0-1.4Z"></path><circle cx="7.5" cy="7.5" r="1.5" fill="currentColor"></circle>',
};

function iconSvg(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
}

document.querySelectorAll('[data-icon]').forEach(node => {
  const name = node.dataset.icon;
  node.innerHTML = iconSvg(name);
});

// ----------------------------------------------------------
// 2. Navigation & Page Switching
// ----------------------------------------------------------
const menuItems = document.querySelectorAll('.menu-item[data-page]');
const pageNames = {
  dashboard: '首页看板',
  users: '用户管理',
  depts: '部门管理',
  agents: 'Agent 管理',
  models: '模型管理',
  channels: '频道管理',
  experts: '专家管理',
  tasks: '任务监控',
  tokens: 'Token 统计',
  storage: '存储管理',
  plans: '套餐管理',
  roles: '角色权限',
  audit: '操作日志',
  enterprise: '企业设置',
  settings: '全局参数',
};

function setPage(page) {
  menuItems.forEach(item => item.classList.toggle('active', item.dataset.page === page));
  document.querySelectorAll('[data-page-panel]').forEach(panel =>
    panel.classList.toggle('active', panel.dataset.pagePanel === page)
  );
  const bc = document.querySelector('[data-breadcrumb]');
  if (bc) bc.innerHTML = `<span class="crumb-current">${pageNames[page] || page}</span>`;
  refreshPageForRoute(page);
}

menuItems.forEach(item => item.addEventListener('click', () => setPage(item.dataset.page)));

// Sidebar collapse
document.querySelector('[data-toggle-sider]')?.addEventListener('click', () => {
  document.querySelector('.admin-layout').classList.toggle('collapsed');
});

// Theme toggle
function setThemeMode(dark) {
  document.body.classList.toggle('dark-mode', dark);
  const btn = document.querySelector('[data-toggle-theme]');
  if (btn) btn.innerHTML = iconSvg(dark ? 'sun' : 'moon');
}
document.querySelector('[data-toggle-theme]')?.addEventListener('click', () => {
  setThemeMode(!document.body.classList.contains('dark-mode'));
});

// Logout
document.querySelector('[data-logout]')?.addEventListener('click', () => {
  window.location.href = './login.html';
});

// ----------------------------------------------------------
// 3. Mock Data
// ----------------------------------------------------------
const avatarColors = ['avatar-bg-1','avatar-bg-2','avatar-bg-3','avatar-bg-4','avatar-bg-5','avatar-bg-6'];
function avatarClass(i) { return avatarColors[i % avatarColors.length]; }

const mockUsers = [
  { id:'u001', name:'三环小霸王', avatar:'三', phone:'138****1234', dept:'研发中心 / 产品体验组', plan:'pro', status:'active', lastActive:'2026-05-02 10:30', registered:'2026-03-15', tokens:245600, sessions:128, channels:['微信','飞书'], experts:3, tasks:2 },
  { id:'u002', name:'李思远', avatar:'李', phone:'139****5678', dept:'研发中心 / 工程部', plan:'enterprise', status:'active', lastActive:'2026-05-02 09:15', registered:'2026-02-20', tokens:892400, sessions:356, channels:['钉钉'], experts:5, tasks:4 },
  { id:'u003', name:'王芳', avatar:'王', phone:'136****9012', dept:'研发中心 / 设计部', plan:'pro', status:'active', lastActive:'2026-05-01 18:42', registered:'2026-03-01', tokens:156800, sessions:89, channels:['飞书'], experts:2, tasks:1 },
  { id:'u004', name:'张伟', avatar:'张', phone:'135****3456', dept:'市场与客户成功 / 后端交付组', plan:'free', status:'active', lastActive:'2026-05-02 08:20', registered:'2026-04-10', tokens:42300, sessions:35, channels:[], experts:1, tasks:0 },
  { id:'u005', name:'赵敏', avatar:'赵', phone:'137****7890', dept:'市场与客户成功 / 市场部', plan:'pro', status:'banned', lastActive:'2026-04-28 14:10', registered:'2026-03-20', tokens:78600, sessions:62, channels:['微信'], experts:2, tasks:1 },
  { id:'u006', name:'刘洋', avatar:'刘', phone:'158****2345', dept:'数据平台 / 算法组', plan:'enterprise', status:'active', lastActive:'2026-05-02 11:05', registered:'2026-01-15', tokens:1245000, sessions:520, channels:['企业微信','钉钉'], experts:7, tasks:6 },
  { id:'u007', name:'陈静', avatar:'陈', phone:'159****6789', dept:'数据平台 / 数据组', plan:'pro', status:'active', lastActive:'2026-05-01 16:30', registered:'2026-02-28', tokens:345600, sessions:178, channels:['飞书'], experts:4, tasks:3 },
  { id:'u008', name:'孙鹏', avatar:'孙', phone:'133****0123', dept:'研发中心 / 运营部', plan:'free', status:'active', lastActive:'2026-04-30 09:15', registered:'2026-04-20', tokens:15200, sessions:12, channels:[], experts:0, tasks:0 },
  { id:'u009', name:'周琳', avatar:'周', phone:'186****4567', dept:'市场与客户成功 / 产品部', plan:'pro', status:'active', lastActive:'2026-05-02 07:50', registered:'2026-03-10', tokens:198400, sessions:145, channels:['微信','飞书'], experts:3, tasks:2 },
  { id:'u010', name:'吴昊', avatar:'吴', phone:'188****8901', dept:'研发中心 / 工程部', plan:'enterprise', status:'active', lastActive:'2026-05-01 20:30', registered:'2026-02-01', tokens:567800, sessions:289, channels:['钉钉','企业微信'], experts:6, tasks:5 },
  { id:'u011', name:'郑雨', avatar:'郑', phone:'152****2346', dept:'数据平台 / 前端组', plan:'free', status:'active', lastActive:'2026-04-29 11:20', registered:'2026-04-15', tokens:28900, sessions:21, channels:[], experts:1, tasks:0 },
  { id:'u012', name:'冯超', avatar:'冯', phone:'155****5670', dept:'市场与客户成功 / AI 创新组', plan:'pro', status:'banned', lastActive:'2026-04-25 15:00', registered:'2026-03-05', tokens:95400, sessions:76, channels:['钉钉'], experts:2, tasks:1 },
  { id:'u013', name:'黄蕾', avatar:'黄', phone:'131****9013', dept:'研发中心 / HR 与行政', plan:'free', status:'active', lastActive:'2026-05-02 09:00', registered:'2026-04-01', tokens:8700, sessions:8, channels:[], experts:0, tasks:0 },
  { id:'u014', name:'杨帆', avatar:'杨', phone:'189****3457', dept:'数据平台 / 算法组', plan:'enterprise', status:'active', lastActive:'2026-05-02 10:45', registered:'2026-01-20', tokens:980200, sessions:412, channels:['飞书','企业微信'], experts:5, tasks:4 },
  { id:'u015', name:'徐明', avatar:'徐', phone:'180****7891', dept:'市场与客户成功 / 后端交付组', plan:'pro', status:'active', lastActive:'2026-04-30 17:20', registered:'2026-03-25', tokens:213400, sessions:132, channels:['钉钉'], experts:3, tasks:2 },
];

const mockAgents = [
  {
    id:'a001', name:'Hermes Agent', status:'running', model:'deepseek-chat', creator:'三环小霸王', userCount:42, sessionCount:1580, created:'2026-03-01',
    detail: {
      description:'分析业务上下文、串联工具与知识库，面向协作场景的稳定应答。',
      template:'enterprise',
      runtime:'14d 7h',
      systemPrompt:'你是 Hermes Agent，服务企业内部协作：\n1. 基于知识库与上下文回答问题\n2. 协助摘要、改写与起草草稿\n3. 按需建议可调用的工具链路\n行为准则：中文回复、引用来源、不确定时明确说明；不输出机密与外泄风险内容。',
      tasks24h:87,
      tokens24h:'124K',
      cost24h:'¥186',
      activeTasks:1,
      maxConcurrency:3,
      channels:[
        { name:'飞书', emoji:'🐦', enabled:true },
        { name:'Slack', emoji:'💬', enabled:true },
      ],
      counts:{ skills:4, tools:18, subAgents:3, memory:14, env:1, security:2, automation:3 },
    },
  },
  {
    id:'a002', name:'日程助理', status:'running', model:'gpt-4o', creator:'李思远', userCount:18, sessionCount:420, created:'2026-03-15',
    detail: {
      description:'解析自然语言日程意图，同步日历与提醒。',
      template:'calendar',
      runtime:'9d 2h',
      tasks24h:34,
      tokens24h:'52K',
      cost24h:'¥78',
      activeTasks:2,
      channels:[ { name:'钉钉', emoji:'📌', enabled:true }, { name:'企业微信', emoji:'🏢', enabled:false } ],
      counts:{ skills:3, tools:8, subAgents:1, memory:6, env:1, security:1, automation:2 },
    },
  },
  {
    id:'a003', name:'文档摘要Bot', status:'stopped', model:'claude-3.5-sonnet', creator:'王芳', userCount:0, sessionCount:85, created:'2026-04-10',
    detail: {
      description:'长文档分段摘要与要点提取（当前已停用）。',
      template:'docs',
      runtime:'—',
      activeTasks:0,
      channels:[ { name:'飞书', emoji:'🐦', enabled:false } ],
      counts:{ skills:2, tools:5, subAgents:0, memory:3, env:0, security:1, automation:0 },
    },
  },
  { id:'a004', name:'代码审查助手', status:'running', model:'deepseek-chat', creator:'刘洋', userCount:28, sessionCount:960, created:'2026-02-15' },
  { id:'a005', name:'客服应答机器人', status:'running', model:'qwen-max', creator:'周琳', userCount:35, sessionCount:2100, created:'2026-01-20' },
  { id:'a006', name:'数据分析助理', status:'stopped', model:'gpt-4o', creator:'陈静', userCount:0, sessionCount:210, created:'2026-04-05' },
  { id:'a007', name:'翻译专家', status:'running', model:'claude-3.5-sonnet', creator:'杨帆', userCount:15, sessionCount:340, created:'2026-03-20' },
  { id:'a008', name:'会议纪要生成器', status:'running', model:'deepseek-chat', creator:'吴昊', userCount:22, sessionCount:780, created:'2026-02-28' },
  { id:'a009', name:'营销文案助手', status:'stopped', model:'qwen-max', creator:'赵敏', userCount:0, sessionCount:45, created:'2026-04-20' },
];

const mockChannels = [
  { id:'wechat', name:'微信', logo:'微', logoClass:'wechat-logo', status:'connected', userCount:32, msgToday:156, lastSync:'12:30' },
  { id:'dingtalk', name:'钉钉', logo:'钉', logoClass:'ding-logo', status:'disconnected', userCount:0, msgToday:0, lastSync:'—' },
  { id:'feishu', name:'飞书', logo:'飞', logoClass:'feishu-logo', status:'connected', userCount:18, msgToday:89, lastSync:'11:45' },
  { id:'wecom', name:'企业微信', logo:'企', logoClass:'wecom-logo', status:'error', userCount:5, msgToday:12, lastSync:'昨天 18:00' },
  { id:'qq', name:'QQ Bot', logo:'Q', logoClass:'qq-logo', status:'disabled', userCount:0, msgToday:0, lastSync:'—' },
];

const mockExperts = [
  { id:'e001', name:'浏览器操作专家', category:'engineering', source:'Browser Use', status:'published', popularity:8400, likes:912, adds:2340 },
  { id:'e002', name:'文档整理归档师', category:'office', source:'Documents', status:'published', popularity:16000, likes:1200, adds:4560 },
  { id:'e003', name:'演示文稿设计师', category:'office', source:'Presentations', status:'published', popularity:9700, likes:806, adds:2890 },
  { id:'e004', name:'表格分析专家', category:'office', source:'Spreadsheets', status:'published', popularity:12000, likes:1100, adds:3780 },
  { id:'e005', name:'图像提示词工程师', category:'creative', source:'imagegen', status:'published', popularity:23000, likes:1800, adds:6120 },
  { id:'e006', name:'OpenAI 文档顾问', category:'research', source:'openai-docs', status:'reviewing', popularity:7500, likes:642, adds:1890 },
  { id:'e007', name:'端到端测试工程师', category:'engineering', source:'playwright', status:'published', popularity:6800, likes:521, adds:1560 },
  { id:'e008', name:'PDF 审阅专家', category:'research', source:'pdf', status:'published', popularity:5900, likes:388, adds:1120 },
  { id:'e009', name:'插件脚手架工程师', category:'engineering', source:'plugin-creator', status:'offline', popularity:4100, likes:267, adds:780 },
  { id:'e010', name:'技能编排专家', category:'engineering', source:'skill-creator', status:'published', popularity:3600, likes:244, adds:620 },
  { id:'e011', name:'代码审查助手', category:'engineering', source:'code-review', status:'reviewing', popularity:2800, likes:156, adds:340 },
  { id:'e012', name:'视频字幕生成器', category:'creative', source:'subtitle-gen', status:'offline', popularity:1200, likes:89, adds:210 },
];

const mockTasks = [
  { id:'t001', name:'每日设计资讯推送', user:'三环小霸王', status:'running', frequency:'每天 09:00', lastExec:'2026-05-02 09:00', nextExec:'2026-05-03 09:00' },
  { id:'t002', name:'周报自动生成', user:'李思远', status:'running', frequency:'每周五 17:00', lastExec:'2026-04-26 17:00', nextExec:'2026-05-03 17:00' },
  { id:'t003', name:'数据备份检查', user:'王芳', status:'failed', frequency:'每天 02:00', lastExec:'2026-05-01 02:00', nextExec:'已停止' },
  { id:'t004', name:'资讯推荐', user:'三环小霸王', status:'running', frequency:'每 15 分钟', lastExec:'2026-05-02 10:45', nextExec:'2026-05-02 11:00' },
  { id:'t005', name:'竞品监控', user:'周琳', status:'running', frequency:'每天 08:00', lastExec:'2026-05-02 08:00', nextExec:'2026-05-03 08:00' },
  { id:'t006', name:'邮件摘要推送', user:'刘洋', status:'paused', frequency:'每天 09:30', lastExec:'2026-04-30 09:30', nextExec:'已暂停' },
  { id:'t007', name:'API 健康检查', user:'吴昊', status:'running', frequency:'每 30 分钟', lastExec:'2026-05-02 10:30', nextExec:'2026-05-02 11:00' },
  { id:'t008', name:'日志清理', user:'杨帆', status:'failed', frequency:'每周日 03:00', lastExec:'2026-04-28 03:00', nextExec:'已停止' },
  { id:'t009', name:'社交媒体监控', user:'赵敏', status:'paused', frequency:'每天 10:00', lastExec:'2026-04-25 10:00', nextExec:'已暂停' },
  { id:'t010', name:'模型性能基准测试', user:'陈静', status:'running', frequency:'每周一 06:00', lastExec:'2026-04-29 06:00', nextExec:'2026-05-06 06:00' },
  { id:'t011', name:'用户活跃度报告', user:'孙鹏', status:'running', frequency:'每天 18:00', lastExec:'2026-05-01 18:00', nextExec:'2026-05-02 18:00' },
  { id:'t012', name:'知识库同步', user:'徐明', status:'paused', frequency:'每 2 小时', lastExec:'2026-04-29 14:00', nextExec:'已暂停' },
];

const dashboardStats = [
  { label:'注册用户', value:'1,284', change:'+12', trend:'up', icon:'users', iconStyle:'icon-blue' },
  { label:'今日活跃', value:'342', change:'+5.2%', trend:'up', icon:'activity', iconStyle:'icon-green' },
  { label:'今日会话', value:'8,765', change:'+18%', trend:'up', icon:'bot', iconStyle:'icon-purple' },
  { label:'Token 消耗', value:'2.4M', change:'-3.1%', trend:'down', icon:'flame', iconStyle:'icon-orange' },
  { label:'定时任务', value:'24 / 3 / 1', sub:'运行 / 暂停 / 失败', icon:'clock', iconStyle:'icon-blue' },
  { label:'IM 频道', value:'2 / 5', sub:'已连接 / 总通道', icon:'blocks', iconStyle:'icon-green' },
];

const userTrend = [5,8,6,12,15,10,8,18,22,14,20,25,18,28,32,26,30,35,28,38,42,36,45,40,48,52,46,55,50,58];
const tokenTrend = [320,410,380,450,520,490,428];

const mockActivities = [
  { time:'10:32', action:'用户 三环小霸王 登录系统', type:'info' },
  { time:'10:28', action:'专家 "代码审查助手" 提交审核', type:'warning' },
  { time:'10:15', action:'Agent "Hermes Agent" 模型切换为 deepseek-chat', type:'info' },
  { time:'09:45', action:'定时任务 "数据备份检查" 执行失败', type:'error' },
  { time:'09:30', action:'用户 张伟 套餐升级至 Pro', type:'success' },
  { time:'09:15', action:'频道 企业微信 连接异常，Token 已过期', type:'error' },
  { time:'09:00', action:'用户 刘洋 创建新 Agent "数据分析助理"', type:'info' },
  { time:'08:45', action:'专家 "视频字幕生成器" 已下架', type:'warning' },
  { time:'08:30', action:'定时任务 "竞品监控" 执行成功', type:'success' },
  { time:'08:00', action:'系统自动备份完成', type:'success' },
];

const tokenStats = [
  { label:'本月总消耗', value:'12.8M', sub:'输入 10.2M / 输出 2.6M', icon:'flame', iconStyle:'icon-orange' },
  { label:'本月费用', value:'¥2,456', sub:'较上月 +12.3%', icon:'bar-chart', iconStyle:'icon-blue' },
  { label:'日均消耗', value:'428K', sub:'近 7 日均值', icon:'activity', iconStyle:'icon-green' },
];

const tokenByModel = [
  { model:'deepseek-chat', tokens:5200000, percent:40.6, cost:'¥520', color:'#1677FF' },
  { model:'gpt-4o', tokens:3800000, percent:29.7, cost:'¥1,140', color:'#52C41A' },
  { model:'claude-3.5-sonnet', tokens:2100000, percent:16.4, cost:'¥630', color:'#722ED1' },
  { model:'qwen-max', tokens:1700000, percent:13.3, cost:'¥166', color:'#FAAD14' },
];

const tokenUserRanking = [
  { rank:1, name:'刘洋', dept:'数据平台 / 算法组', tokens:'1,245K', cost:'¥248', percent:'9.7%' },
  { rank:2, name:'杨帆', dept:'数据平台 / 算法组', tokens:'980K', cost:'¥196', percent:'7.7%' },
  { rank:3, name:'李思远', dept:'研发中心 / 工程部', tokens:'892K', cost:'¥178', percent:'6.9%' },
  { rank:4, name:'吴昊', dept:'研发中心 / 工程部', tokens:'568K', cost:'¥113', percent:'4.4%' },
  { rank:5, name:'陈静', dept:'数据平台 / 数据组', tokens:'346K', cost:'¥69', percent:'2.7%' },
  { rank:6, name:'三环小霸王', dept:'研发中心 / 产品体验组', tokens:'246K', cost:'¥49', percent:'1.9%' },
  { rank:7, name:'徐明', dept:'市场与客户成功 / 后端交付组', tokens:'213K', cost:'¥42', percent:'1.7%' },
  { rank:8, name:'周琳', dept:'市场与客户成功 / 产品部', tokens:'198K', cost:'¥39', percent:'1.5%' },
  { rank:9, name:'王芳', dept:'研发中心 / 设计部', tokens:'157K', cost:'¥31', percent:'1.2%' },
  { rank:10, name:'冯超', dept:'市场与客户成功 / AI 创新组', tokens:'95K', cost:'¥19', percent:'0.7%' },
];

// ----------------------------------------------------------
// 4. Helper Functions
// ----------------------------------------------------------
function formatNum(n) {
  if (n >= 10000) return (n / 10000).toFixed(1) + 'w';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'k';
  return String(n);
}

/** 列表与详情中统一脱敏展示手机号；已是脱敏格式则原样返回 */
function displayPhone(phone) {
  const d = String(phone || '').replace(/\D/g, '');
  if (d.length === 11) return d.slice(0, 3) + '****' + d.slice(-4);
  return phone || '—';
}

function normalizePhone11(raw) {
  const d = String(raw || '').replace(/\D/g, '');
  return d.length === 11 ? d : '';
}

function nextUserId() {
  let max = 0;
  mockUsers.forEach(u => {
    const m = /^u(\d+)$/.exec(u.id);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  });
  return 'u' + String(max + 1).padStart(3, '0');
}

function userAvatarChar(name) {
  const t = String(name || '').trim();
  if (!t) return '?';
  return [...t][0];
}

function todayDateStr() {
  const t = new Date();
  const y = t.getFullYear();
  const m = String(t.getMonth() + 1).padStart(2, '0');
  const d = String(t.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isPhoneTaken(digits11) {
  return mockUsers.some(u => normalizePhone11(u.phone) === digits11);
}

function departmentFullPath(d) {
  return d.parent === '—' ? d.name : `${d.parent} / ${d.name}`;
}

function refreshUserCreateDeptDatalist() {
  const dl = document.getElementById('user-create-dept-list');
  if (!dl) return;
  dl.replaceChildren();
  const paths = [...new Set(mockDepartments.map(departmentFullPath))].sort();
  paths.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p;
    dl.appendChild(opt);
  });
}

const planTagMap = {
  free: { text:'Free', cls:'admin-tag--default' },
  pro: { text:'Pro', cls:'admin-tag--primary' },
  enterprise: { text:'Enterprise', cls:'admin-tag--purple' },
};

const statusTagMap = {
  active: { text:'正常', cls:'admin-tag--success' },
  banned: { text:'封禁', cls:'admin-tag--error' },
};

const agentStatusMap = {
  running: { text:'运行中', cls:'admin-tag--success' },
  stopped: { text:'已停用', cls:'admin-tag--default' },
};

const channelStatusMap = {
  connected: { text:'已连接', cls:'admin-tag--success' },
  disconnected: { text:'未连接', cls:'admin-tag--default' },
  error: { text:'异常', cls:'admin-tag--error' },
  disabled: { text:'未启用', cls:'admin-tag--default' },
};

const expertStatusMap = {
  published: { text:'已上架', cls:'admin-tag--success' },
  reviewing: { text:'审核中', cls:'admin-tag--warning' },
  offline: { text:'已下架', cls:'admin-tag--default' },
};

const expertCatMap = {
  office: '办公协同部',
  creative: '创意生产部',
  engineering: '工程部',
  research: '学术教育部',
};

const taskStatusMap = {
  running: { text:'运行中', cls:'admin-tag--success' },
  paused: { text:'已暂停', cls:'admin-tag--warning' },
  failed: { text:'失败', cls:'admin-tag--error' },
};

function renderTag(text, cls) {
  return `<span class="admin-tag ${cls}"><span class="admin-tag-dot"></span>${text}</span>`;
}

function renderPagination(container, page, total, pageSize) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  let html = `<span class="pagination-total">共 ${total} 条</span>`;
  html += `<button ${page <= 1 ? 'disabled' : ''} data-pag-prev>${iconSvg('chevron-left')}</button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (totalPages > 7 && i > 3 && i < totalPages - 2 && Math.abs(i - page) > 1) {
      if (i === 4 || i === totalPages - 3) html += `<button disabled>…</button>`;
      continue;
    }
    html += `<button class="${i === page ? 'active' : ''}" data-pag-page="${i}">${i}</button>`;
  }
  html += `<button ${page >= totalPages ? 'disabled' : ''} data-pag-next>${iconSvg('chevron-right')}</button>`;
  container.innerHTML = html;
}

function renderBarChart(container, data, color) {
  const max = Math.max(...data, 1);
  container.innerHTML = data.map(v => {
    const h = Math.max(2, (v / max) * 100);
    const c = color || 'var(--admin-primary)';
    return `<div class="bar" style="height:${h}%;background:${c}" title="${v}"></div>`;
  }).join('');
}

// ----------------------------------------------------------
// 5. Render Functions
// ----------------------------------------------------------

// --- Dashboard ---
function renderDashboard() {
  const statsEl = document.querySelector('[data-dashboard-stats]');
  if (statsEl) {
    statsEl.innerHTML = dashboardStats.map(s => `
      <div class="stat-card">
        <div class="stat-card-label">${s.label}</div>
        <div class="stat-card-value">${s.value}</div>
        <div class="stat-card-footer">
          ${s.change ? `<span class="stat-card-trend ${s.trend}">${s.trend === 'up' ? iconSvg('arrow-up') : iconSvg('arrow-down')} ${s.change}</span> 较昨日` : ''}
          ${s.sub ? `<span>${s.sub}</span>` : ''}
        </div>
        <div class="stat-card-icon ${s.iconStyle}">${iconSvg(s.icon)}</div>
      </div>
    `).join('');
  }

  renderBarChart(document.querySelector('[data-chart-users]'), userTrend, 'var(--admin-primary)');
  renderBarChart(document.querySelector('[data-chart-tokens]'), tokenTrend, '#722ED1');

  const actEl = document.querySelector('[data-activity-list]');
  if (actEl) {
    actEl.innerHTML = mockActivities.map(a => `
      <div class="activity-item">
        <span class="activity-dot ${a.type}"></span>
        <span class="activity-text">${a.action}</span>
        <span class="activity-time">${a.time}</span>
      </div>
    `).join('');
  }
}

// --- Users ---
let userPage = 1;
const userPageSize = 8;

function getFilteredUsers() {
  const search = (document.querySelector('[data-user-search]')?.value || '').toLowerCase();
  const statusF = document.querySelector('[data-user-filter-status]')?.value || '';
  const planF = document.querySelector('[data-user-filter-plan]')?.value || '';
  return mockUsers.filter(u => {
    const phoneDisp = displayPhone(u.phone);
    const phoneMatch = u.phone.includes(search) || phoneDisp.includes(search) || normalizePhone11(u.phone).includes(search);
    if (search && !u.name.toLowerCase().includes(search) && !phoneMatch) return false;
    if (statusF && u.status !== statusF) return false;
    if (planF && u.plan !== planF) return false;
    return true;
  });
}

function renderUserTable() {
  const filtered = getFilteredUsers();
  const start = (userPage - 1) * userPageSize;
  const pageData = filtered.slice(start, start + userPageSize);
  const tbody = document.querySelector('[data-user-tbody]');

  if (tbody) {
    tbody.innerHTML = pageData.map((u, i) => {
      const pt = planTagMap[u.plan] || planTagMap.free;
      const st = statusTagMap[u.status] || statusTagMap.active;
      return `<tr>
        <td><div class="user-cell"><span class="user-cell-avatar ${avatarClass(start + i)}">${u.avatar}</span><div class="user-cell-info"><div class="user-cell-name">${u.name}</div><div class="user-cell-sub">${u.dept}</div></div></div></td>
        <td>${displayPhone(u.phone)}</td>
        <td>${u.dept}</td>
        <td>${renderTag(pt.text, pt.cls)}</td>
        <td>${renderTag(st.text, st.cls)}</td>
        <td class="text-muted">${u.lastActive}</td>
        <td class="table-actions">
          <button class="admin-btn-text" data-view-user="${u.id}">${iconSvg('eye')} 查看</button>
          <button class="admin-btn-text danger" data-ban-user="${u.id}">${u.status === 'banned' ? '解封' : '封禁'}</button>
        </td>
      </tr>`;
    }).join('');
  }

  const pagEl = document.querySelector('[data-user-pagination]');
  if (pagEl) renderPagination(pagEl, userPage, filtered.length, userPageSize);
}

// --- User Detail Modal ---
function openUserDetail(userId) {
  const u = mockUsers.find(x => x.id === userId);
  if (!u) return;
  const content = document.querySelector('[data-user-detail-content]');
  const pt = planTagMap[u.plan] || planTagMap.free;
  const st = statusTagMap[u.status] || statusTagMap.active;
  const idx = mockUsers.indexOf(u);

  content.innerHTML = `
    <div class="user-detail-header">
      <span class="user-detail-avatar ${avatarClass(idx)}">${u.avatar}</span>
      <div>
        <div class="user-detail-name">${u.name} ${renderTag(st.text, st.cls)} ${renderTag(pt.text, pt.cls)}</div>
        <div class="user-detail-meta">${displayPhone(u.phone)} · ${u.dept} · 注册于 ${u.registered}</div>
      </div>
    </div>
    <div class="user-detail-stats">
      <div class="user-detail-stat"><div class="user-detail-stat-val">${formatNum(u.tokens)}</div><div class="user-detail-stat-label">Token 消耗</div></div>
      <div class="user-detail-stat"><div class="user-detail-stat-val">${u.sessions}</div><div class="user-detail-stat-label">会话数</div></div>
      <div class="user-detail-stat"><div class="user-detail-stat-val">${u.experts + u.tasks}</div><div class="user-detail-stat-label">专家 + 任务</div></div>
    </div>
    <div class="user-detail-section">
      <h3>已连接频道</h3>
      <div class="user-detail-tags">${u.channels.length ? u.channels.map(c => renderTag(c, 'admin-tag--primary')).join('') : '<span class="text-muted">暂无</span>'}</div>
    </div>
    <div class="user-detail-section">
      <h3>关联资源</h3>
      <div class="user-detail-tags">
        ${renderTag(u.experts + ' 个专家', 'admin-tag--default')}
        ${renderTag(u.tasks + ' 个任务', 'admin-tag--default')}
      </div>
    </div>
    <div class="user-detail-actions">
      <button class="admin-btn admin-btn-default">${iconSvg('pencil')} 编辑信息</button>
      <button class="admin-btn admin-btn-default">调整套餐</button>
      <button class="admin-btn admin-btn-danger">${u.status === 'banned' ? '解封' : '封禁'}</button>
      <button class="admin-btn admin-btn-default">重置密码</button>
    </div>
  `;

  const modal = document.querySelector('[data-user-detail-modal]');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeUserDetail() {
  const modal = document.querySelector('[data-user-detail-modal]');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// --- User Create Modal ---
function openUserCreateModal() {
  refreshUserCreateDeptDatalist();
  const modal = document.querySelector('[data-user-create-modal]');
  const form = document.querySelector('[data-user-create-form]');
  const err = document.querySelector('[data-user-create-error]');
  if (form) {
    form.reset();
    const plan = form.querySelector('[name="plan"]');
    const status = form.querySelector('[name="status"]');
    if (plan) plan.value = 'free';
    if (status) status.value = 'active';
  }
  if (err) {
    err.hidden = true;
    err.textContent = '';
  }
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    const first = document.getElementById('user-create-name');
    requestAnimationFrame(() => first?.focus());
  }
}

function closeUserCreateModal() {
  const modal = document.querySelector('[data-user-create-modal]');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function submitUserCreateForm(form) {
  const errEl = document.querySelector('[data-user-create-error]');
  const name = (form.name?.value || '').trim();
  const phoneRaw = normalizePhone11(form.phone?.value);
  const dept = (form.dept?.value || '').trim();
  const plan = form.plan?.value || 'free';
  const status = form.status?.value || 'active';

  if (!name) {
    if (errEl) { errEl.textContent = '请填写昵称。'; errEl.hidden = false; }
    return;
  }
  if (!/^1[3-9]\d{9}$/.test(phoneRaw)) {
    if (errEl) { errEl.textContent = '请输入有效的 11 位手机号。'; errEl.hidden = false; }
    return;
  }
  if (isPhoneTaken(phoneRaw)) {
    if (errEl) { errEl.textContent = '该手机号已存在，请更换或其他用户已占用。'; errEl.hidden = false; }
    return;
  }
  if (!dept) {
    if (errEl) { errEl.textContent = '请选择或填写所属部门。'; errEl.hidden = false; }
    return;
  }
  if (errEl) errEl.hidden = true;

  mockUsers.push({
    id: nextUserId(),
    name,
    avatar: userAvatarChar(name),
    phone: phoneRaw,
    dept,
    plan,
    status,
    lastActive: '从未登录',
    registered: todayDateStr(),
    tokens: 0,
    sessions: 0,
    channels: [],
    experts: 0,
    tasks: 0,
  });

  userPage = 1;
  renderUserTable();
  closeUserCreateModal();
}

function fillDeptParentSelect() {
  const sel = document.getElementById('dept-create-parent');
  if (!sel) return;
  while (sel.options.length > 1) sel.remove(1);
  mockDepartments.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.name;
    opt.textContent = departmentFullPath(d);
    sel.appendChild(opt);
  });
}

function openDeptCreateModal() {
  fillDeptParentSelect();
  const modal = document.querySelector('[data-dept-create-modal]');
  const form = document.querySelector('[data-dept-create-form]');
  const err = document.querySelector('[data-dept-create-error]');
  if (form) {
    form.reset();
    const st = form.querySelector('[name="status"]');
    if (st) st.value = 'active';
  }
  if (err) {
    err.hidden = true;
    err.textContent = '';
  }
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.getElementById('dept-create-name')?.focus();
  }
}

function closeDeptCreateModal() {
  const modal = document.querySelector('[data-dept-create-modal]');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
}

function submitDeptCreateForm(form) {
  const errEl = document.querySelector('[data-dept-create-error]');
  const name = (form.name?.value || '').trim();
  const code = (form.code?.value || '').trim();
  const parentVal = (form.parent?.value || '').trim();
  const parentDisp = parentVal ? parentVal : '—';
  const manager = (form.manager?.value || '').trim();
  let tokenQuota = (form.tokenQuota?.value || '').trim();
  let storageQuota = (form.storageQuota?.value || '').trim();
  const status = form.status?.value === 'disabled' ? 'disabled' : 'active';
  const remark = (form.remark?.value || '').trim();

  if (!name) {
    if (errEl) { errEl.textContent = '请填写部门名称。'; errEl.hidden = false; }
    return;
  }
  if (mockDepartments.some(d => d.name === name && d.parent === parentDisp)) {
    if (errEl) { errEl.textContent = '同级下已存在同名部门。'; errEl.hidden = false; }
    return;
  }
  if (parentDisp === '—') {
    if (!tokenQuota || !storageQuota) {
      if (errEl) { errEl.textContent = '顶级部门请填写 Token 额度与存储配额。'; errEl.hidden = false; }
      return;
    }
  } else {
    if (!tokenQuota) tokenQuota = '继承';
    if (!storageQuota) storageQuota = '继承';
  }

  const parentDept = parentVal ? mockDepartments.find(x => x.name === parentVal) : null;
  if (parentVal && !parentDept) {
    if (errEl) { errEl.textContent = '上级部门无效。'; errEl.hidden = false; }
    return;
  }

  if (errEl) errEl.hidden = true;

  if (parentDept) parentDept.childCount = (parentDept.childCount || 0) + 1;

  mockDepartments.push({
    id: nextDeptId(),
    name,
    parent: parentDisp,
    manager: manager || '—',
    code: code || '—',
    childCount: 0,
    members: 0,
    tokenQuota,
    storageQuota,
    usedStorage: '—',
    status,
    ...(remark ? { remark } : {}),
  });

  refreshUserCreateDeptDatalist();
  renderDeptsPage();
  closeDeptCreateModal();
}

// --- Agents ---
let agentPage = 1;
const agentPageSize = 8;
let agentViewMode = 'list';

function applyAgentViewMode() {
  const listWrap = document.querySelector('[data-agent-view-list]');
  const cardWrap = document.querySelector('[data-agent-view-card]');
  document.querySelectorAll('[data-agent-view]').forEach(btn => {
    const active = btn.dataset.agentView === agentViewMode;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  if (listWrap) listWrap.hidden = agentViewMode !== 'list';
  if (cardWrap) cardWrap.hidden = agentViewMode !== 'card';
}

function getFilteredAgents() {
  const search = (document.querySelector('[data-agent-search]')?.value || '').toLowerCase();
  const statusF = document.querySelector('[data-agent-filter-status]')?.value || '';
  return mockAgents.filter(a => {
    if (search && !a.name.toLowerCase().includes(search)) return false;
    if (statusF && a.status !== statusF) return false;
    return true;
  });
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildAgentDetail(a) {
  const d = a.detail || {};
  const channels = d.channels || [{ name:'微信', emoji:'💬', enabled: a.status === 'running' }];
  const activeCh = typeof d.activeChannels === 'number'
    ? d.activeChannels
    : channels.filter(c => c.enabled).length;
  const counts = {
    skills: d.counts?.skills ?? 2,
    tools: d.counts?.tools ?? 6,
    subAgents: d.counts?.subAgents ?? 1,
    memory: d.counts?.memory ?? 4,
    env: d.counts?.env ?? 1,
    security: d.counts?.security ?? 1,
    automation: d.counts?.automation ?? 1,
  };
  const tokEst = Math.floor((a.sessionCount || 0) * 68);
  const tokensDefault = tokEst >= 1000
    ? `${(tokEst / 1000).toFixed(tokEst >= 10000 ? 0 : 1)}K`.replace(/\.0K$/, 'K')
    : String(tokEst);
  return {
    description: d.description || `由 ${a.creator} 创建，模型 ${a.model}。`,
    template: d.template || 'default',
    runtime: d.runtime !== undefined ? d.runtime : '—',
    systemPrompt: d.systemPrompt || '你是一个专业的 AI 助手，请用中文回复用户的问题。保持回答简洁、准确。',
    tasks24h: d.tasks24h ?? Math.min(120, Math.max(0, Math.floor((a.sessionCount || 0) / 20))),
    tokens24h: d.tokens24h ?? tokensDefault,
    cost24h: d.cost24h ?? `¥${Math.max(1, Math.floor((a.sessionCount || 0) * 0.1))}`,
    activeTasks: d.activeTasks !== undefined ? d.activeTasks : (a.status === 'running' ? 1 : 0),
    maxConcurrency: d.maxConcurrency ?? 3,
    channels,
    counts,
    activeChannels: activeCh,
  };
}

function bindAgentDetailTabs(root) {
  const tabs = root.querySelectorAll('[data-agent-detail-tab]');
  const panels = root.querySelectorAll('[data-agent-detail-panel]');
  tabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.agentDetailTab;
      tabs.forEach(b => b.classList.toggle('agent-detail-tab--active', b.dataset.agentDetailTab === id));
      panels.forEach(p => { p.hidden = p.dataset.agentDetailPanel !== id; });
    });
  });
}

function renderAgentDetailPage(agent) {
  const root = document.querySelector('[data-agent-detail-root]');
  if (!root) return;
  const a = typeof agent === 'string' ? mockAgents.find(x => x.id === agent) : agent;
  if (!a) return;
  const st = agentStatusMap[a.status] || agentStatusMap.running;
  const info = buildAgentDetail(a);
  const c = info.counts;
  const tabRow = [
    { id:'overview', label:'概览' },
    { id:'skills', label:'技能', count: c.skills },
    { id:'tools', label:'工具', count: c.tools },
    { id:'sub', label:'SubAgent', count: c.subAgents },
    { id:'memory', label:'记忆', count: c.memory },
    { id:'env', label:'环境', count: c.env },
    { id:'security', label:'安全', count: c.security },
    { id:'auto', label:'自动化', count: c.automation },
    { id:'activity', label:'活动' },
    { id:'settings', label:'设置' },
  ];
  root.innerHTML = `
    <header class="agent-detail-hero">
      <div class="agent-detail-hero__main">
        <div class="agent-detail-hero__icon">${iconSvg('bot')}</div>
        <div class="agent-detail-hero__text">
          <div class="agent-detail-hero__title-row">
            <h1 class="agent-detail-hero__title">${escapeHtml(a.name)}</h1>
            ${renderTag(st.text, st.cls)}
          </div>
          <p class="agent-detail-hero__desc">${escapeHtml(info.description)}</p>
        </div>
      </div>
      <div class="agent-detail-hero__actions">
        <button type="button" class="admin-btn admin-btn-default">${iconSvg('pause')} 暂停</button>
        <button type="button" class="admin-btn admin-btn-primary">${iconSvg('play')} 重启</button>
      </div>
    </header>
    <nav class="agent-detail-tabs" role="tablist">
      ${tabRow.map((t, i) => `
        <button type="button" role="tab" class="agent-detail-tab ${i === 0 ? 'agent-detail-tab--active' : ''}"
          data-agent-detail-tab="${t.id}" aria-selected="${i === 0 ? 'true' : 'false'}">
          ${escapeHtml(t.label)}${t.count !== undefined ? ` <span class="agent-detail-tab__count">${t.count}</span>` : ''}
        </button>
      `).join('')}
    </nav>
    <div class="agent-detail-panels">
      <div class="agent-detail-panel" data-agent-detail-panel="overview">
        <div class="admin-card agent-detail-card">
          <div class="agent-detail-card__head"><span class="admin-card-title" style="margin:0">智能体信息</span></div>
          <dl class="agent-detail-meta-grid">
            <div><dt>智能体 ID</dt><dd><code>${escapeHtml(a.id)}</code></dd></div>
            <div><dt>模型</dt><dd>${escapeHtml(a.model)}</dd></div>
            <div><dt>模板</dt><dd><code>${escapeHtml(info.template)}</code></dd></div>
            <div><dt>运行时长</dt><dd>${escapeHtml(info.runtime)}</dd></div>
            <div><dt>创建时间</dt><dd>${escapeHtml(a.created)}</dd></div>
          </dl>
        </div>
        <div class="agent-detail-metrics">
          <div class="agent-detail-metric"><span class="agent-detail-metric__val">${info.tasks24h}</span><span class="agent-detail-metric__label">任务数（24 小时）</span></div>
          <div class="agent-detail-metric"><span class="agent-detail-metric__val">${escapeHtml(info.tokens24h)}</span><span class="agent-detail-metric__label">Token 用量（24 小时）</span></div>
          <div class="agent-detail-metric"><span class="agent-detail-metric__val">${escapeHtml(info.cost24h)}</span><span class="agent-detail-metric__label">成本（24 小时）</span></div>
          <div class="agent-detail-metric"><span class="agent-detail-metric__val">${info.activeTasks} / ${info.maxConcurrency}</span><span class="agent-detail-metric__label">活跃任务 / 最大并发</span></div>
          <div class="agent-detail-metric"><span class="agent-detail-metric__val">${info.activeChannels}</span><span class="agent-detail-metric__label">活跃渠道</span></div>
        </div>
        <div class="admin-card agent-detail-card">
          <div class="agent-detail-card__head agent-detail-card__head--split">
            <span class="admin-card-title" style="margin:0">已绑定渠道</span>
            <span class="agent-detail-hint">在「设置」页签编辑</span>
          </div>
          <div class="agent-detail-channels">
            ${info.channels.map(ch => `
              <div class="agent-detail-channel-pill ${ch.enabled ? '' : 'agent-detail-channel-pill--off'}">
                <span class="agent-detail-channel-pill__emoji">${ch.emoji || '💬'}</span>
                <span>${escapeHtml(ch.name)}</span>
                ${renderTag(ch.enabled ? '已启用' : '未启用', ch.enabled ? 'admin-tag--success' : 'admin-tag--default')}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      ${['skills','tools','sub','memory','env','security','auto','activity','settings'].map(id => `
        <div class="agent-detail-panel agent-detail-panel--placeholder" data-agent-detail-panel="${id}" hidden>
          <div class="admin-card"><p class="text-muted" style="margin:0;font-size:14px;line-height:1.7">
            「${tabRow.find(t => t.id === id)?.label || id}」模块为原型占位，配置请在「设置」页签中扩展。</p></div>
        </div>
      `).join('')}
    </div>
  `;
  bindAgentDetailTabs(root);
}

function showAgentDetailPage(agentId) {
  const a = mockAgents.find(x => x.id === agentId);
  if (!a) return;
  menuItems.forEach(item => item.classList.toggle('active', item.dataset.page === 'agents'));
  document.querySelectorAll('[data-page-panel]').forEach(panel =>
    panel.classList.toggle('active', panel.dataset.pagePanel === 'agent-detail')
  );
  const bc = document.querySelector('[data-breadcrumb]');
  if (bc) {
    bc.innerHTML = `<button type="button" class="crumb-link" data-crumb-agents>Agent 管理</button><span class="crumb-sep">/</span><span class="crumb-current">${escapeHtml(a.name)}</span>`;
  }
  renderAgentDetailPage(a);
}

function closeAgentDetailPage() {
  setPage('agents');
}

function renderAgentTable() {
  const filtered = getFilteredAgents();
  const start = (agentPage - 1) * agentPageSize;
  const pageData = filtered.slice(start, start + agentPageSize);
  const tbody = document.querySelector('[data-agent-tbody]');
  const cardGrid = document.querySelector('[data-agent-card-grid]');

  if (tbody) {
    tbody.innerHTML = pageData.map(a => {
      const st = agentStatusMap[a.status] || agentStatusMap.running;
      return `<tr>
        <td><span class="admin-table__cell-link" role="link" tabindex="0" data-agent-detail="${a.id}">${escapeHtml(a.creator)}</span></td>
        <td><span class="admin-table__cell-link" role="link" tabindex="0" data-agent-detail="${a.id}"><code style="font-size:12px;color:var(--admin-text-3);background:var(--admin-bg-head);padding:2px 6px;border-radius:3px">${a.id}</code></span></td>
        <td><span class="admin-table__cell-link admin-table__cell-link--strong" role="link" tabindex="0" data-agent-detail="${a.id}">${escapeHtml(a.name)}</span></td>
        <td>${renderTag(st.text, st.cls)}</td>
        <td class="text-muted">${a.created}</td>
        <td class="table-actions">
          <button class="admin-btn-text" data-config-agent="${a.id}">${iconSvg('pencil')} 编辑</button>
          <button class="admin-btn-text ${a.status === 'running' ? 'danger' : ''}">${a.status === 'running' ? '停用' : '启用'}</button>
        </td>
      </tr>`;
    }).join('');
  }

  if (cardGrid) {
    cardGrid.innerHTML = pageData.map(a => {
      const st = agentStatusMap[a.status] || agentStatusMap.running;
      return `<div class="agent-admin-card agent-admin-card--clickable" data-agent-detail="${a.id}">
        <div class="agent-admin-card__head">
          <div class="agent-admin-card__icon">${iconSvg('bot')}</div>
          <div class="agent-admin-card__title-block">
            <div class="agent-admin-card__title">${escapeHtml(a.name)}</div>
            <div class="agent-admin-card__meta">
              <code>${a.id}</code>
              <span>${escapeHtml(a.creator)}</span>
            </div>
          </div>
          ${renderTag(st.text, st.cls)}
        </div>
        <div class="agent-admin-card__meta-row">
          <span class="agent-admin-card__meta-label">员工姓名</span>
          <span class="agent-admin-card__meta-value">${a.creator}</span>
          <span class="agent-admin-card__meta-label">创建时间</span>
          <span class="agent-admin-card__meta-value text-muted">${a.created}</span>
        </div>
        <div class="agent-admin-card__foot">
          <div class="table-actions">
            <button class="admin-btn-text" data-config-agent="${a.id}">${iconSvg('pencil')} 编辑</button>
            <button class="admin-btn-text ${a.status === 'running' ? 'danger' : ''}">${a.status === 'running' ? '停用' : '启用'}</button>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  const pagEl = document.querySelector('[data-agent-pagination]');
  if (pagEl) renderPagination(pagEl, agentPage, filtered.length, agentPageSize);
  applyAgentViewMode();
}

// --- Channels ---
function renderChannelCards() {
  const grid = document.querySelector('[data-channel-grid]');
  const summary = document.querySelector('[data-channel-summary]');
  if (!grid) return;

  const connected = mockChannels.filter(c => c.status === 'connected').length;
  if (summary) summary.textContent = `共 ${mockChannels.length} 个通道，${connected} 个已连接`;

  grid.innerHTML = mockChannels.map(ch => {
    const st = channelStatusMap[ch.status] || channelStatusMap.disconnected;
    return `
    <div class="channel-admin-card">
      <div class="channel-admin-head">
        <div class="channel-admin-logo ${ch.logoClass}">${ch.logo}</div>
        <span class="channel-admin-name">${ch.name}</span>
        ${renderTag(st.text, st.cls)}
      </div>
      <div class="channel-admin-stats">
        <div class="channel-admin-stat"><div class="channel-admin-stat-value">${ch.userCount}</div><div class="channel-admin-stat-label">接入用户</div></div>
        <div class="channel-admin-stat"><div class="channel-admin-stat-value">${ch.msgToday}</div><div class="channel-admin-stat-label">今日消息</div></div>
        <div class="channel-admin-stat"><div class="channel-admin-stat-value">${ch.lastSync}</div><div class="channel-admin-stat-label">最近同步</div></div>
      </div>
      <div class="channel-admin-foot">
        <span>通道 ID: ${ch.id}</span>
        <span class="channel-admin-foot-actions">
          <button class="admin-btn-text" data-view-channel-log="${ch.id}">${iconSvg('message-square')} 日志</button>
          <button class="admin-btn-text">${iconSvg('pencil')} 配置</button>
        </span>
      </div>
    </div>`;
  }).join('');
}

// --- Experts ---
let expertPage = 1;
const expertPageSize = 8;

function getFilteredExperts() {
  const search = (document.querySelector('[data-expert-search]')?.value || '').toLowerCase();
  const catF = document.querySelector('[data-expert-filter-cat]')?.value || '';
  const statusF = document.querySelector('[data-expert-filter-status]')?.value || '';
  return mockExperts.filter(e => {
    if (search && !e.name.toLowerCase().includes(search) && !e.source.toLowerCase().includes(search)) return false;
    if (catF && e.category !== catF) return false;
    if (statusF && e.status !== statusF) return false;
    return true;
  });
}

function renderExpertTable() {
  const filtered = getFilteredExperts();
  const start = (expertPage - 1) * expertPageSize;
  const pageData = filtered.slice(start, start + expertPageSize);
  const tbody = document.querySelector('[data-expert-tbody]');

  if (tbody) {
    tbody.innerHTML = pageData.map(e => {
      const st = expertStatusMap[e.status] || expertStatusMap.published;
      return `<tr>
        <td><strong>${e.name}</strong></td>
        <td>${expertCatMap[e.category] || e.category}</td>
        <td><code style="font-size:12px;color:var(--admin-text-3);background:var(--admin-bg-head);padding:2px 6px;border-radius:3px">${e.source}</code></td>
        <td>${renderTag(st.text, st.cls)}</td>
        <td>${formatNum(e.popularity)}</td>
        <td>${formatNum(e.likes)}</td>
        <td>${formatNum(e.adds)}</td>
        <td class="table-actions">
          <button class="admin-btn-text" data-review-expert="${e.id}">${iconSvg('pencil')} 编辑</button>
          <button class="admin-btn-text ${e.status === 'published' ? 'danger' : ''}">${e.status === 'published' ? '下架' : '上架'}</button>
        </td>
      </tr>`;
    }).join('');
  }

  const pagEl = document.querySelector('[data-expert-pagination]');
  if (pagEl) renderPagination(pagEl, expertPage, filtered.length, expertPageSize);
}

// --- Tasks ---
let taskPage = 1;
const taskPageSize = 8;

function getFilteredTasks() {
  const search = (document.querySelector('[data-task-search]')?.value || '').toLowerCase();
  const statusF = document.querySelector('[data-task-filter-status]')?.value || '';
  return mockTasks.filter(t => {
    if (search && !t.name.toLowerCase().includes(search) && !t.user.toLowerCase().includes(search)) return false;
    if (statusF && t.status !== statusF) return false;
    return true;
  });
}

function renderTaskTable() {
  const filtered = getFilteredTasks();
  const start = (taskPage - 1) * taskPageSize;
  const pageData = filtered.slice(start, start + taskPageSize);
  const tbody = document.querySelector('[data-task-tbody]');

  if (tbody) {
    tbody.innerHTML = pageData.map(t => {
      const st = taskStatusMap[t.status] || taskStatusMap.running;
      return `<tr>
        <td><strong>${t.name}</strong></td>
        <td>${t.user}</td>
        <td>${renderTag(st.text, st.cls)}</td>
        <td>${t.frequency}</td>
        <td class="text-muted">${t.lastExec}</td>
        <td class="text-muted">${t.nextExec}</td>
        <td class="table-actions">
          <button class="admin-btn-text">${t.status === 'running' ? iconSvg('pause') + ' 暂停' : iconSvg('play') + ' 恢复'}</button>
          <button class="admin-btn-text" data-view-task-log="${t.id}">${iconSvg('eye')} 日志</button>
        </td>
      </tr>`;
    }).join('');
  }

  const pagEl = document.querySelector('[data-task-pagination]');
  if (pagEl) renderPagination(pagEl, taskPage, filtered.length, taskPageSize);
}

// --- Token Statistics ---
function renderTokenPage() {
  // Stat cards
  const statsEl = document.querySelector('[data-token-stats]');
  if (statsEl) {
    statsEl.innerHTML = tokenStats.map(s => `
      <div class="stat-card">
        <div class="stat-card-label">${s.label}</div>
        <div class="stat-card-value">${s.value}</div>
        <div class="stat-card-footer"><span>${s.sub}</span></div>
        <div class="stat-card-icon ${s.iconStyle}">${iconSvg(s.icon)}</div>
      </div>
    `).join('');
  }

  // Model bars
  const barsEl = document.querySelector('[data-model-bars]');
  if (barsEl) {
    const maxT = Math.max(...tokenByModel.map(m => m.tokens));
    barsEl.innerHTML = tokenByModel.map(m => {
      const w = Math.max(5, (m.tokens / maxT) * 100);
      return `<div class="model-bar-row">
        <span class="model-bar-label">${m.model}</span>
        <div class="model-bar-track"><div class="model-bar-fill" style="width:${w}%;background:${m.color}"></div></div>
        <span class="model-bar-value">${(m.tokens / 1000000).toFixed(1)}M</span>
      </div>`;
    }).join('');
  }

  // Daily trend
  renderBarChart(document.querySelector('[data-chart-token-daily]'), tokenTrend, '#722ED1');

  // Ranking table
  const rankTbody = document.querySelector('[data-token-rank-tbody]');
  if (rankTbody) {
    rankTbody.innerHTML = tokenUserRanking.map((r, i) => `
      <tr>
        <td><strong style="color:${i < 3 ? 'var(--admin-primary)' : 'var(--admin-text-3)'}">${r.rank}</strong></td>
        <td><div class="user-cell"><span class="user-cell-avatar ${avatarClass(i)}">${r.name[0]}</span><div class="user-cell-info"><div class="user-cell-name">${r.name}</div><div class="user-cell-sub">${r.dept}</div></div></div></td>
        <td><strong>${r.tokens}</strong></td>
        <td class="text-muted">${r.cost}</td>
        <td>${r.percent}</td>
      </tr>
    `).join('');
  }
}

// ----------------------------------------------------------
// 5b. New Module Mock Data
// ----------------------------------------------------------

let mockDepartments = [
  { id:'d01', name:'研发中心', parent:'—', manager:'王磊', code:'ROOT-RD', childCount:5, members:2, tokenQuota:'50M', storageQuota:'500GB', usedStorage:'186GB', status:'active' },
  { id:'d02', name:'工程部', parent:'研发中心', manager:'李思远', code:'RD-ENG', childCount:0, members:9, tokenQuota:'继承', storageQuota:'继承', usedStorage:'112GB', status:'active' },
  { id:'d03', name:'设计部', parent:'研发中心', manager:'王芳', code:'RD-DES', childCount:0, members:4, tokenQuota:'继承', storageQuota:'继承', usedStorage:'28GB', status:'active' },
  { id:'d04', name:'产品体验组', parent:'研发中心', manager:'三环小霸王', code:'RD-PD', childCount:0, members:3, tokenQuota:'继承', storageQuota:'继承', usedStorage:'18GB', status:'active' },
  { id:'d05', name:'运营部', parent:'研发中心', manager:'孙鹏', code:'RD-OPS', childCount:0, members:2, tokenQuota:'继承', storageQuota:'继承', usedStorage:'12GB', status:'active' },
  { id:'d06', name:'HR 与行政', parent:'研发中心', manager:'黄蕾', code:'RD-HR', childCount:0, members:1, tokenQuota:'继承', storageQuota:'继承', usedStorage:'4GB', status:'active' },
  { id:'d07', name:'市场与客户成功', parent:'—', manager:'赵丽', code:'CS', childCount:4, members:1, tokenQuota:'20M', storageQuota:'200GB', usedStorage:'95GB', status:'active' },
  { id:'d08', name:'市场部', parent:'市场与客户成功', manager:'赵敏', code:'CS-MKT', childCount:0, members:4, tokenQuota:'继承', storageQuota:'继承', usedStorage:'22GB', status:'active' },
  { id:'d09', name:'产品部', parent:'市场与客户成功', manager:'周琳', code:'CS-PM', childCount:0, members:3, tokenQuota:'继承', storageQuota:'继承', usedStorage:'31GB', status:'active' },
  { id:'d10', name:'AI 创新组', parent:'市场与客户成功', manager:'冯超', code:'CS-AI', childCount:0, members:2, tokenQuota:'继承', storageQuota:'继承', usedStorage:'15GB', status:'active' },
  { id:'d11', name:'后端交付组', parent:'市场与客户成功', manager:'徐明', code:'CS-BE', childCount:0, members:4, tokenQuota:'继承', storageQuota:'继承', usedStorage:'27GB', status:'active' },
  { id:'d12', name:'数据平台', parent:'—', manager:'刘洋', code:'DP', childCount:3, members:2, tokenQuota:'30M', storageQuota:'300GB', usedStorage:'210GB', status:'active' },
  { id:'d13', name:'算法组', parent:'数据平台', manager:'杨帆', code:'DP-ALG', childCount:0, members:6, tokenQuota:'继承', storageQuota:'继承', usedStorage:'98GB', status:'active' },
  { id:'d14', name:'数据组', parent:'数据平台', manager:'陈静', code:'DP-DATA', childCount:0, members:4, tokenQuota:'继承', storageQuota:'继承', usedStorage:'62GB', status:'active' },
  { id:'d15', name:'前端组', parent:'数据平台', manager:'郑雨', code:'DP-FE', childCount:0, members:3, tokenQuota:'继承', storageQuota:'继承', usedStorage:'40GB', status:'active' },
];

function nextDeptId() {
  let max = 0;
  mockDepartments.forEach(d => {
    const m = /^d(\d+)$/.exec(d.id);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  });
  return 'd' + String(max + 1).padStart(2, '0');
}

const mockModels = [
  { name:'deepseek-chat', provider:'DeepSeek', inputPrice:'¥1/M', outputPrice:'¥2/M', concurrency:100, status:'enabled', isDefault:true },
  { name:'gpt-4o', provider:'OpenAI', inputPrice:'¥75/M', outputPrice:'¥300/M', concurrency:50, status:'enabled', isDefault:false },
  { name:'claude-3.5-sonnet', provider:'Anthropic', inputPrice:'¥21/M', outputPrice:'¥105/M', concurrency:40, status:'enabled', isDefault:false },
  { name:'qwen-max', provider:'阿里云', inputPrice:'¥2/M', outputPrice:'¥6/M', concurrency:80, status:'enabled', isDefault:false },
  { name:'glm-4-plus', provider:'智谱AI', inputPrice:'¥5/M', outputPrice:'¥15/M', concurrency:60, status:'disabled', isDefault:false },
  { name:'moonshot-v1', provider:'Moonshot', inputPrice:'¥12/M', outputPrice:'¥12/M', concurrency:30, status:'disabled', isDefault:false },
];

const storageStats = [
  { label:'总用量', value:'491GB', sub:'文件 389GB / 缓存 102GB', icon:'database', iconStyle:'icon-blue' },
  { label:'总容量', value:'1TB', sub:'顶级部门配额合计', icon:'database', iconStyle:'icon-green' },
  { label:'使用率', value:'47.8%', sub:'较上月 +3.2%', icon:'activity', iconStyle:'icon-orange' },
];
const storageTrend = [310,318,325,328,335,340,348,352,358,365,370,378,382,389,395,400,408,412,418,425,430,438,442,448,455,460,468,472,480,491];
const fileTypeData = [
  { type:'文档（Word/TXT）', size:152, color:'#1677FF' },
  { type:'表格（Excel/CSV）', size:98, color:'#52C41A' },
  { type:'PDF', size:76, color:'#722ED1' },
  { type:'图片', size:43, color:'#FAAD14' },
  { type:'其他', size:20, color:'#FF4D4F' },
];
const storageRanking = [
  { rank:1, dept:'数据平台', used:'210GB', quota:'300GB', percent:'70.0%', files:'12,480' },
  { rank:2, dept:'研发中心', used:'186GB', quota:'500GB', percent:'37.2%', files:'9,360' },
  { rank:3, dept:'市场与客户成功', used:'95GB', quota:'200GB', percent:'47.5%', files:'5,120' },
];

const mockPlans = [
  { name:'Free', price:'¥0', tokenLimit:'100K/月', storage:'8GB', maxAgents:2, maxTasks:3, users:580, revenue:'¥0', status:'active', color:'#888' },
  { name:'Pro', price:'¥99/月', tokenLimit:'5M/月', storage:'50GB', maxAgents:10, maxTasks:20, users:485, revenue:'¥48,015', status:'active', color:'#1677FF' },
  { name:'Enterprise', price:'¥399/月', tokenLimit:'50M/月', storage:'500GB', maxAgents:999, maxTasks:999, users:219, revenue:'¥87,381', status:'active', color:'#722ED1' },
];

const mockRoles = [
  { name:'超级管理员', desc:'全局权限，管理部门架构与系统配置', members:2, permissions:['用户管理','Agent 管理','频道管理','专家管理','任务监控','Token 统计','存储管理','套餐管理','角色权限','操作日志','全局参数'], color:'#FF4D4F' },
  { name:'部门管理员', desc:'管理本部门及下级部门的用户、Agent、配额', members:5, permissions:['用户管理','Agent 管理','频道管理','任务监控'], color:'#1677FF' },
  { name:'运营人员', desc:'内容审核、专家市场管理、数据统计', members:8, permissions:['专家管理','任务监控','Token 统计','操作日志'], color:'#52C41A' },
];
const mockAdmins = [
  { name:'系统管理员', role:'超级管理员', email:'admin@agentforge.ai', lastLogin:'2026-05-02 10:30', status:'active' },
  { name:'张伟', role:'超级管理员', email:'zhangwei@agentforge.ai', lastLogin:'2026-05-02 09:00', status:'active' },
  { name:'李思远', role:'部门管理员', email:'lisiyuan@agentforge.ai', lastLogin:'2026-05-01 18:30', status:'active' },
  { name:'周琳', role:'部门管理员', email:'zhoulin@chuangxin.com', lastLogin:'2026-05-02 08:15', status:'active' },
  { name:'杨帆', role:'部门管理员', email:'yangfan@datalab.ai', lastLogin:'2026-04-30 17:20', status:'active' },
  { name:'王芳', role:'运营人员', email:'wangfang@agentforge.ai', lastLogin:'2026-05-02 11:05', status:'active' },
  { name:'孙鹏', role:'运营人员', email:'sunpeng@agentforge.ai', lastLogin:'2026-04-29 09:40', status:'active' },
  { name:'陈静', role:'运营人员', email:'chenjing@datalab.ai', lastLogin:'2026-05-01 16:45', status:'disabled' },
];

const mockAuditLogs = [
  { time:'2026-05-02 10:32', user:'系统管理员', module:'用户管理', action:'查看', detail:'查看用户"三环小霸王"详情', ip:'10.0.1.15' },
  { time:'2026-05-02 10:28', user:'王芳', module:'专家管理', action:'审核', detail:'通过专家"代码审查助手"上架审核', ip:'10.0.1.22' },
  { time:'2026-05-02 10:15', user:'系统管理员', module:'Agent 管理', action:'编辑', detail:'修改 Agent"Hermes Agent"模型配置', ip:'10.0.1.15' },
  { time:'2026-05-02 09:45', user:'系统管理员', module:'系统设置', action:'编辑', detail:'修改全局参数：单次对话最大轮次 50→80', ip:'10.0.1.15' },
  { time:'2026-05-02 09:30', user:'李思远', module:'用户管理', action:'编辑', detail:'用户"张伟"套餐从 Free 升级至 Pro', ip:'10.0.2.8' },
  { time:'2026-05-02 09:15', user:'系统管理员', module:'频道管理', action:'查看', detail:'查看企业微信通道异常日志', ip:'10.0.1.15' },
  { time:'2026-05-02 09:00', user:'王芳', module:'专家管理', action:'下架', detail:'下架专家"视频字幕生成器"', ip:'10.0.1.22' },
  { time:'2026-05-02 08:45', user:'张伟', module:'Agent 管理', action:'创建', detail:'创建新 Agent "数据分析助理"', ip:'10.0.2.8' },
  { time:'2026-05-02 08:30', user:'系统管理员', module:'系统设置', action:'编辑', detail:'修改全局参数：注册开关设为邀请制', ip:'10.0.1.15' },
  { time:'2026-05-01 18:00', user:'孙鹏', module:'用户管理', action:'封禁', detail:'封禁用户"冯超"，原因：异常 Token 消耗', ip:'10.0.1.30' },
  { time:'2026-05-01 17:30', user:'系统管理员', module:'频道管理', action:'编辑', detail:'更新飞书通道 App Secret', ip:'10.0.1.15' },
  { time:'2026-05-01 16:45', user:'王芳', module:'专家管理', action:'审核', detail:'驳回专家"文案纠错助手"，原因：描述不规范', ip:'10.0.1.22' },
  { time:'2026-05-01 14:20', user:'李思远', module:'Agent 管理', action:'停用', detail:'停用 Agent"营销文案助手"', ip:'10.0.2.8' },
  { time:'2026-05-01 11:30', user:'系统管理员', module:'系统设置', action:'创建', detail:'新增角色"数据分析师"', ip:'10.0.1.15' },
  { time:'2026-05-01 09:00', user:'系统管理员', module:'用户管理', action:'导入', detail:'批量导入 8 名用户至「市场与客户成功」下设部门', ip:'10.0.1.15' },
];

const globalSettings = [
  { group:'基础设置', items:[
    { label:'平台名称', value:'AgentForge', type:'text' },
    { label:'默认回复风格', value:'专业简洁', type:'select', options:['专业简洁','亲切友好','幽默风趣','学术严谨'] },
    { label:'注册方式', value:'开放注册', type:'select', options:['开放注册','仅邀请注册','关闭注册'] },
  ]},
  { group:'对话限制', items:[
    { label:'单次对话最大轮次', value:'80', type:'number' },
    { label:'单次回复最大 Token', value:'4096', type:'number' },
    { label:'上下文窗口大小', value:'128000', type:'number' },
  ]},
  { group:'任务设置', items:[
    { label:'用户最大并发任务数', value:'10', type:'number' },
    { label:'任务最大执行时长（秒）', value:'300', type:'number' },
    { label:'失败自动重试次数', value:'3', type:'number' },
  ]},
  { group:'文件设置', items:[
    { label:'单文件大小上限', value:'100MB', type:'text' },
    { label:'允许文件类型', value:'.doc,.docx,.pdf,.xlsx,.csv,.txt,.png,.jpg,.mp4', type:'text' },
    { label:'配额预警阈值', value:'80%', type:'text' },
  ]},
  { group:'IM 通道', items:[
    { label:'微信通道', value:'启用', type:'select', options:['启用','禁用'] },
    { label:'钉钉通道', value:'启用', type:'select', options:['启用','禁用'] },
    { label:'飞书通道', value:'启用', type:'select', options:['启用','禁用'] },
    { label:'企业微信通道', value:'启用', type:'select', options:['启用','禁用'] },
    { label:'QQ Bot 通道', value:'禁用', type:'select', options:['启用','禁用'] },
  ]},
];

const mockChannelLogs = [
  { time:'10:32:15', channel:'微信', user:'三环小霸王', direction:'收', summary:'你好，请帮我查看今日日程安排' },
  { time:'10:32:18', channel:'微信', user:'三环小霸王', direction:'发', summary:'好的，根据您的日历，今天有 3 个会议...' },
  { time:'10:28:04', channel:'飞书', user:'李思远', direction:'收', summary:'帮我生成本周工作周报' },
  { time:'10:28:12', channel:'飞书', user:'李思远', direction:'发', summary:'本周工作周报已生成，主要内容包括...' },
  { time:'10:15:33', channel:'微信', user:'周琳', direction:'收', summary:'分析一下这份销售数据' },
  { time:'10:15:45', channel:'微信', user:'周琳', direction:'发', summary:'根据数据分析，本月销售额环比增长 12%...' },
  { time:'09:45:20', channel:'企业微信', user:'吴昊', direction:'收', summary:'检查 API 接口可用性' },
  { time:'09:45:22', channel:'企业微信', user:'吴昊', direction:'发', summary:'[连接超时] Token 已过期，请重新授权' },
];

const mockTaskExecLogs = [
  { time:'2026-05-02 09:00:02', status:'success', duration:'12s', tokensUsed:'2,340', summary:'成功推送 5 条设计资讯至用户' },
  { time:'2026-05-01 09:00:01', status:'success', duration:'8s', tokensUsed:'1,890', summary:'成功推送 4 条设计资讯至用户' },
  { time:'2026-04-30 09:00:03', status:'success', duration:'15s', tokensUsed:'2,680', summary:'成功推送 6 条设计资讯至用户' },
  { time:'2026-04-29 09:00:01', status:'failed', duration:'30s', tokensUsed:'450', summary:'API 调用超时，上游服务不可用' },
  { time:'2026-04-28 09:00:02', status:'success', duration:'10s', tokensUsed:'2,120', summary:'成功推送 5 条设计资讯至用户' },
];

// ----------------------------------------------------------
// 5c. New Module Render Functions
// ----------------------------------------------------------

// --- Departments ---
const deptTreeCollapsed = new Set();

function buildDepartmentsByParent() {
  const byParent = new Map();
  mockDepartments.forEach(d => {
    const key = d.parent === '—' ? '__root__' : d.parent;
    if (!byParent.has(key)) byParent.set(key, []);
    byParent.get(key).push(d);
  });
  byParent.forEach(arr => arr.sort((a, b) => a.name.localeCompare(b.name, 'zh-CN')));
  return byParent;
}

function flattenDepartmentTreeRows(byParent, collapsedIds) {
  const roots = byParent.get('__root__') || [];
  const rows = [];
  function walk(nodes, depth) {
    for (const d of nodes) {
      rows.push({ dept: d, depth });
      const children = byParent.get(d.name) || [];
      if (children.length && !collapsedIds.has(d.id)) {
        walk(children, depth + 1);
      }
    }
  }
  walk(roots, 0);
  return rows;
}

function collectDepartmentSubtreeIds(deptId) {
  const root = mockDepartments.find(x => x.id === deptId);
  if (!root) return [];
  const byParent = buildDepartmentsByParent();
  const ids = [];
  function walk(node) {
    ids.push(node.id);
    const kids = byParent.get(node.name) || [];
    kids.forEach(walk);
  }
  walk(root);
  return ids;
}

function recalcDeptChildCountsFromTree() {
  const bp = buildDepartmentsByParent();
  mockDepartments.forEach(d => {
    d.childCount = (bp.get(d.name) || []).length;
  });
}

function deleteDepartmentSubtree(deptId) {
  const root = mockDepartments.find(x => x.id === deptId);
  if (!root) return;
  const removeIds = new Set(collectDepartmentSubtreeIds(deptId));
  const subCount = removeIds.size - 1;
  const msg = subCount > 0
    ? `将删除「${root.name}」及其下属共 ${subCount} 个子部门（整棵子树）。确定？`
    : `确定删除部门「${root.name}」？`;
  if (!confirm(msg)) return;

  mockDepartments = mockDepartments.filter(d => !removeIds.has(d.id));
  removeIds.forEach(id => deptTreeCollapsed.delete(id));
  recalcDeptChildCountsFromTree();
  refreshUserCreateDeptDatalist();
  renderDeptsPage();
}

function renderDeptsPage() {
  const statsEl = document.querySelector('[data-dept-stats]');
  if (statsEl) {
    const treeEdgeCount = mockDepartments.filter(d => d.parent !== '—').length;
    const totalMembers = mockDepartments.reduce((s, d) => s + (d.members || 0), 0);
    statsEl.innerHTML = [
      { label:'部门总数', value:mockDepartments.length, icon:'building', iconStyle:'icon-blue' },
      { label:'父子关系边数', value:treeEdgeCount, icon:'blocks', iconStyle:'icon-green' },
      { label:'直属成员合计', value:totalMembers, icon:'users', iconStyle:'icon-purple' },
    ].map(s => `
      <div class="stat-card">
        <div class="stat-card-label">${s.label}</div>
        <div class="stat-card-value">${s.value}</div>
        <div class="stat-card-icon ${s.iconStyle}">${iconSvg(s.icon)}</div>
      </div>
    `).join('');
  }
  const tbody = document.querySelector('[data-dept-tbody]');
  if (tbody) {
    const byParent = buildDepartmentsByParent();
    const rowItems = flattenDepartmentTreeRows(byParent, deptTreeCollapsed);
    tbody.innerHTML = rowItems.map(({ dept: d, depth }) => {
      const codeRaw = d.code && d.code !== '—' ? d.code : '';
      const codeCell = codeRaw ? `<code class="dept-code-pill">${codeRaw}</code>` : '—';
      const childList = byParent.get(d.name) || [];
      const childN = childList.length;
      const hasChildren = childN > 0;
      const expanded = !deptTreeCollapsed.has(d.id);
      const toggleBtn = hasChildren
        ? `<button type="button" class="dept-tree-toggle" data-dept-toggle="${d.id}" aria-expanded="${expanded}" title="${expanded ? '收起子部门' : '展开子部门'}">${iconSvg(expanded ? 'chevron-down' : 'chevron-right')}</button>`
        : '<span class="dept-tree-toggle-spacer"></span>';
      const indentPx = depth * 20;
      return `<tr class="dept-tree-row" data-dept-id="${d.id}" data-dept-depth="${depth}">
      <td class="dept-tree-cell">
        <div class="dept-tree-cell-inner">
          <span class="dept-tree-indent" style="width:${indentPx}px"></span>
          ${toggleBtn}
          <span class="dept-tree-name"><strong>${d.name}</strong></span>
        </div>
      </td>
      <td>${codeCell}</td>
      <td>${d.manager || '—'}</td>
      <td>${d.members}</td>
      <td>${d.tokenQuota}</td>
      <td>${d.storageQuota}</td>
      <td>${d.usedStorage}</td>
      <td class="table-actions">
        <button type="button" class="admin-btn-text">${iconSvg('pencil')} 编辑</button>
        <button type="button" class="admin-btn-text">${iconSvg('users')} 成员</button>
        <button type="button" class="admin-btn-text danger" data-dept-delete="${d.id}" title="删除本部门及下属整棵子树">${iconSvg('trash')} 删除</button>
      </td>
    </tr>`;
    }).join('');
  }
}

// --- Models ---
function renderModelsPage() {
  const modelStatusMap = { enabled:{ text:'已启用', cls:'admin-tag--success' }, disabled:{ text:'已停用', cls:'admin-tag--default' } };
  const tbody = document.querySelector('[data-model-tbody]');
  if (tbody) {
    tbody.innerHTML = mockModels.map(m => {
      const st = modelStatusMap[m.status];
      return `<tr>
        <td><strong>${m.name}</strong>${m.isDefault ? ' <span class="admin-tag admin-tag--primary" style="margin-left:6px">默认</span>' : ''}</td>
        <td>${m.provider}</td>
        <td>${m.inputPrice}</td><td>${m.outputPrice}</td><td>${m.concurrency}</td>
        <td>${renderTag(st.text, st.cls)}</td>
        <td class="table-actions">
          <button class="admin-btn-text">${iconSvg('pencil')} 编辑</button>
          <button class="admin-btn-text ${m.status==='enabled'?'danger':''}">${m.status==='enabled'?'停用':'启用'}</button>
        </td>
      </tr>`;
    }).join('');
  }
}

// --- Storage ---
function renderStoragePage() {
  const statsEl = document.querySelector('[data-storage-stats]');
  if (statsEl) {
    statsEl.innerHTML = storageStats.map(s => `
      <div class="stat-card">
        <div class="stat-card-label">${s.label}</div>
        <div class="stat-card-value">${s.value}</div>
        <div class="stat-card-footer"><span>${s.sub}</span></div>
        <div class="stat-card-icon ${s.iconStyle}">${iconSvg(s.icon)}</div>
      </div>
    `).join('');
  }
  const barsEl = document.querySelector('[data-file-type-bars]');
  if (barsEl) {
    const maxS = Math.max(...fileTypeData.map(f=>f.size));
    barsEl.innerHTML = fileTypeData.map(f => {
      const w = Math.max(5, (f.size/maxS)*100);
      return `<div class="model-bar-row">
        <span class="model-bar-label">${f.type}</span>
        <div class="model-bar-track"><div class="model-bar-fill" style="width:${w}%;background:${f.color}"></div></div>
        <span class="model-bar-value">${f.size}GB</span>
      </div>`;
    }).join('');
  }
  renderBarChart(document.querySelector('[data-chart-storage-trend]'), storageTrend, '#52C41A');
  const rankTbody = document.querySelector('[data-storage-rank-tbody]');
  if (rankTbody) {
    rankTbody.innerHTML = storageRanking.map(r => `<tr>
      <td><strong style="color:var(--admin-primary)">${r.rank}</strong></td>
      <td><strong>${r.dept}</strong></td>
      <td>${r.used}</td><td>${r.quota}</td><td>${r.percent}</td><td>${r.files}</td>
    </tr>`).join('');
  }
}

// --- Plans ---
function renderPlansPage() {
  const cardsEl = document.querySelector('[data-plan-cards]');
  if (cardsEl) {
    cardsEl.innerHTML = mockPlans.map(p => `
      <div class="plan-card" style="border-top:3px solid ${p.color}">
        <div class="plan-card-header">
          <div class="plan-card-name" style="color:${p.color}">${p.name}</div>
          <div class="plan-card-price">${p.price}</div>
        </div>
        <div class="plan-card-features">
          <div class="plan-feature-item">Token 额度<strong>${p.tokenLimit}</strong></div>
          <div class="plan-feature-item">存储空间<strong>${p.storage}</strong></div>
          <div class="plan-feature-item">Agent 数量<strong>${p.maxAgents === 999 ? '不限' : p.maxAgents}</strong></div>
          <div class="plan-feature-item">定时任务<strong>${p.maxTasks === 999 ? '不限' : p.maxTasks}</strong></div>
        </div>
        <div class="plan-card-footer">
          <span>${p.users} 用户</span>
          <button class="admin-btn admin-btn-default admin-btn-sm">${iconSvg('pencil')} 编辑</button>
        </div>
      </div>
    `).join('');
  }
  const tbody = document.querySelector('[data-plan-tbody]');
  if (tbody) {
    tbody.innerHTML = mockPlans.map(p => `<tr>
      <td><strong style="color:${p.color}">${p.name}</strong></td>
      <td>${p.users}</td><td>${p.revenue}</td>
      <td>${p.tokenLimit}</td><td>${p.storage}</td>
      <td>${renderTag(p.status==='active'?'销售中':'已停售', p.status==='active'?'admin-tag--success':'admin-tag--default')}</td>
      <td class="table-actions">
        <button class="admin-btn-text">${iconSvg('pencil')} 编辑</button>
      </td>
    </tr>`).join('');
  }
}

// --- Roles ---
function renderRolesPage() {
  const cardsEl = document.querySelector('[data-role-cards]');
  if (cardsEl) {
    cardsEl.innerHTML = mockRoles.map(r => `
      <div class="role-card">
        <div class="role-card-header">
          <div class="role-card-icon" style="background:${r.color}15;color:${r.color}">${iconSvg('shield')}</div>
          <div>
            <div class="role-card-name">${r.name}</div>
            <div class="role-card-desc">${r.desc}</div>
          </div>
        </div>
        <div class="role-card-meta">${r.members} 人 · ${r.permissions.length} 项权限</div>
        <div class="role-card-perms">${r.permissions.map(p => renderTag(p, 'admin-tag--default')).join('')}</div>
        <div class="role-card-actions">
          <button class="admin-btn admin-btn-default admin-btn-sm">${iconSvg('pencil')} 编辑</button>
        </div>
      </div>
    `).join('');
  }
  const tbody = document.querySelector('[data-admin-tbody]');
  if (tbody) {
    const adminRoleMap = { '超级管理员':'admin-tag--error', '部门管理员':'admin-tag--primary', '运营人员':'admin-tag--success' };
    tbody.innerHTML = mockAdmins.map((a,i) => `<tr>
      <td><div class="user-cell"><span class="user-cell-avatar ${avatarClass(i)}">${a.name[0]}</span><div class="user-cell-info"><div class="user-cell-name">${a.name}</div></div></div></td>
      <td>${renderTag(a.role, adminRoleMap[a.role]||'admin-tag--default')}</td>
      <td class="text-muted">${a.email}</td>
      <td class="text-muted">${a.lastLogin}</td>
      <td>${renderTag(a.status==='active'?'正常':'禁用', a.status==='active'?'admin-tag--success':'admin-tag--default')}</td>
      <td class="table-actions">
        <button class="admin-btn-text">${iconSvg('pencil')} 编辑</button>
      </td>
    </tr>`).join('');
  }
}

// --- Audit Log ---
let auditPage = 1;
const auditPageSize = 10;

function getFilteredAudit() {
  const search = (document.querySelector('[data-audit-search]')?.value || '').toLowerCase();
  const moduleF = document.querySelector('[data-audit-filter-module]')?.value || '';
  return mockAuditLogs.filter(l => {
    if (search && !l.user.toLowerCase().includes(search) && !l.detail.toLowerCase().includes(search)) return false;
    if (moduleF && l.module !== moduleF) return false;
    return true;
  });
}

function renderAuditPage() {
  const filtered = getFilteredAudit();
  const start = (auditPage - 1) * auditPageSize;
  const pageData = filtered.slice(start, start + auditPageSize);
  const actionCls = { '查看':'admin-tag--primary', '编辑':'admin-tag--warning', '创建':'admin-tag--success', '删除':'admin-tag--error', '封禁':'admin-tag--error', '审核':'admin-tag--purple', '下架':'admin-tag--default', '停用':'admin-tag--default', '导入':'admin-tag--success' };
  const tbody = document.querySelector('[data-audit-tbody]');
  if (tbody) {
    tbody.innerHTML = pageData.map(l => `<tr>
      <td class="text-muted" style="white-space:nowrap">${l.time}</td>
      <td>${l.user}</td>
      <td>${renderTag(l.module, 'admin-tag--default')}</td>
      <td>${renderTag(l.action, actionCls[l.action]||'admin-tag--default')}</td>
      <td style="max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${l.detail}">${l.detail}</td>
      <td class="text-muted">${l.ip}</td>
    </tr>`).join('');
  }
  const pagEl = document.querySelector('[data-audit-pagination]');
  if (pagEl) renderPagination(pagEl, auditPage, filtered.length, auditPageSize);
}

// --- Settings ---
// --- Enterprise settings ---
const defaultEnterpriseSettings = {
  enterpriseName: '示例科技有限公司',
  adminAccount: 'corp_admin',
  adminPhone: '13800138000',
  adminEmail: 'admin@example.com',
  logoDataUrl: null,
};
let mockEnterpriseSettings = { ...defaultEnterpriseSettings };

function syncEnterpriseLogoPreview(hasImage) {
  const img = document.querySelector('[data-enterprise-logo-img]');
  const ph = document.querySelector('[data-enterprise-logo-placeholder]');
  if (!img || !ph) return;
  img.hidden = !hasImage;
  ph.hidden = hasImage;
}

function renderEnterprisePage() {
  const form = document.querySelector('[data-enterprise-form]');
  if (!form) return;
  form.querySelector('[data-enterprise-name]').value = mockEnterpriseSettings.enterpriseName;
  form.querySelector('[data-enterprise-admin-account]').value = mockEnterpriseSettings.adminAccount;
  form.querySelector('[data-enterprise-admin-phone]').value = mockEnterpriseSettings.adminPhone;
  form.querySelector('[data-enterprise-admin-email]').value = mockEnterpriseSettings.adminEmail;
  const fileInput = form.querySelector('[data-enterprise-logo-input]');
  if (fileInput) fileInput.value = '';
  const img = form.querySelector('[data-enterprise-logo-img]');
  if (mockEnterpriseSettings.logoDataUrl) {
    img.src = mockEnterpriseSettings.logoDataUrl;
    syncEnterpriseLogoPreview(true);
  } else {
    img.removeAttribute('src');
    syncEnterpriseLogoPreview(false);
  }
  const hint = form.querySelector('[data-enterprise-save-hint]');
  if (hint) {
    hint.hidden = true;
    hint.textContent = '';
  }
}

function renderSettingsPage() {
  const el = document.querySelector('[data-settings-form]');
  if (!el) return;
  el.innerHTML = globalSettings.map(g => `
    <div class="admin-card settings-card">
      <div class="admin-card-title">${g.group}</div>
      <div class="settings-items">
        ${g.items.map(item => `
          <div class="settings-item">
            <label class="settings-label">${item.label}</label>
            ${item.type === 'select'
              ? `<select class="admin-select">${item.options.map(o => `<option${o===item.value?' selected':''}>${o}</option>`).join('')}</select>`
              : `<input type="${item.type==='number'?'number':'text'}" class="admin-input" value="${item.value}">`
            }
          </div>
        `).join('')}
      </div>
    </div>
  `).join('') + `<div style="margin-top:16px;display:flex;gap:8px">
    <button class="admin-btn admin-btn-primary">保存设置</button>
    <button class="admin-btn admin-btn-default">重置</button>
  </div>`;
}

function refreshPageForRoute(page) {
  switch (page) {
    case 'depts': renderDeptsPage(); break;
    case 'models': renderModelsPage(); break;
    case 'storage': renderStoragePage(); break;
    case 'plans': renderPlansPage(); break;
    case 'roles': renderRolesPage(); break;
    case 'audit': renderAuditPage(); break;
    case 'enterprise': renderEnterprisePage(); break;
    case 'settings': renderSettingsPage(); break;
    default: break;
  }
}

// --- Agent Config Modal ---
function openAgentConfig(agentId) {
  const a = mockAgents.find(x => x.id === agentId);
  if (!a) return;
  const content = document.querySelector('[data-agent-config-content]');
  content.innerHTML = `
    <h2 style="font-size:18px;font-weight:600;margin-bottom:20px">Agent 配置 — ${a.name}</h2>
    <div class="config-form">
      <div class="config-section">
        <div class="config-section-title">基础配置</div>
        <div class="settings-item"><label class="settings-label">名称</label><input class="admin-input" value="${a.name}" style="width:100%"></div>
        <div class="settings-item"><label class="settings-label">描述</label><input class="admin-input" value="智能助手，提供多种能力" style="width:100%"></div>
        <div class="settings-item"><label class="settings-label">欢迎语</label><input class="admin-input" value="你好！我是 ${a.name}，有什么可以帮您？" style="width:100%"></div>
      </div>
      <div class="config-section">
        <div class="config-section-title">模型配置</div>
        <div class="settings-item"><label class="settings-label">底层模型</label>
          <select class="admin-select">${mockModels.filter(m=>m.status==='enabled').map(m=>`<option${m.name===a.model?' selected':''}>${m.name}</option>`).join('')}</select>
        </div>
        <div class="settings-item"><label class="settings-label">Temperature</label><input class="admin-input" type="number" value="0.7" step="0.1" min="0" max="2" style="width:120px"></div>
        <div class="settings-item"><label class="settings-label">Max Tokens</label><input class="admin-input" type="number" value="4096" style="width:120px"></div>
      </div>
      <div class="config-section">
        <div class="config-section-title">系统提示词</div>
        <textarea class="admin-textarea" rows="4" style="width:100%">你是一个专业的 AI 助手，请用中文回复用户的问题。保持回答简洁、准确。</textarea>
      </div>
      <div class="config-section">
        <div class="config-section-title">发布设置</div>
        <div class="settings-item"><label class="settings-label">可见范围</label>
          <select class="admin-select"><option>全平台</option><option>指定部门</option><option>私有</option></select>
        </div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-top:20px;padding-top:16px;border-top:1px solid var(--admin-divider)">
      <button class="admin-btn admin-btn-primary">保存配置</button>
      <button class="admin-btn admin-btn-default" data-close-agent-config>取消</button>
    </div>
  `;
  const modal = document.querySelector('[data-agent-config-modal]');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}
function closeAgentConfig() {
  const modal = document.querySelector('[data-agent-config-modal]');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
}

// --- Expert Review Modal ---
function openExpertReview(expertId) {
  const e = mockExperts.find(x => x.id === expertId);
  if (!e) return;
  const st = expertStatusMap[e.status];
  const content = document.querySelector('[data-expert-review-content]');
  content.innerHTML = `
    <h2 style="font-size:18px;font-weight:600;margin-bottom:20px">专家审核 — ${e.name}</h2>
    <div class="user-detail-stats" style="grid-template-columns:repeat(4,1fr)">
      <div class="user-detail-stat"><div class="user-detail-stat-val">${formatNum(e.popularity)}</div><div class="user-detail-stat-label">热度</div></div>
      <div class="user-detail-stat"><div class="user-detail-stat-val">${formatNum(e.likes)}</div><div class="user-detail-stat-label">好评</div></div>
      <div class="user-detail-stat"><div class="user-detail-stat-val">${formatNum(e.adds)}</div><div class="user-detail-stat-label">添加量</div></div>
      <div class="user-detail-stat"><div class="user-detail-stat-val">${renderTag(st.text,st.cls)}</div><div class="user-detail-stat-label">当前状态</div></div>
    </div>
    <div class="user-detail-section">
      <h3>基本信息</h3>
      <div class="settings-item"><label class="settings-label">分类</label><span>${expertCatMap[e.category]}</span></div>
      <div class="settings-item"><label class="settings-label">来源标识</label><code style="font-size:12px;color:var(--admin-text-3);background:var(--admin-bg-head);padding:2px 8px;border-radius:3px">${e.source}</code></div>
    </div>
    <div class="user-detail-section">
      <h3>能力描述</h3>
      <p style="color:var(--admin-text-3);font-size:14px;line-height:1.8">该专家提供 ${e.name} 相关能力，用户可通过自然语言交互调用其功能，支持多轮对话和上下文理解。</p>
    </div>
    ${e.status === 'reviewing' ? `
    <div style="padding-top:16px;border-top:1px solid var(--admin-divider)">
      <div class="settings-item" style="margin-bottom:12px"><label class="settings-label">审核意见</label><textarea class="admin-textarea" rows="2" placeholder="选填审核意见..." style="width:100%"></textarea></div>
      <div style="display:flex;gap:8px">
        <button class="admin-btn admin-btn-primary">${iconSvg('check')} 通过</button>
        <button class="admin-btn admin-btn-danger">驳回</button>
        <button class="admin-btn admin-btn-default" data-close-expert-review>取消</button>
      </div>
    </div>` : `
    <div style="display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid var(--admin-divider)">
      <button class="admin-btn admin-btn-default" data-close-expert-review>关闭</button>
    </div>`}
  `;
  const modal = document.querySelector('[data-expert-review-modal]');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}
function closeExpertReview() {
  const modal = document.querySelector('[data-expert-review-modal]');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
}

// --- Task Execution Log Modal ---
function openTaskLog(taskId) {
  const t = mockTasks.find(x => x.id === taskId);
  if (!t) return;
  const content = document.querySelector('[data-task-log-content]');
  const st = taskStatusMap[t.status];
  content.innerHTML = `
    <h2 style="font-size:18px;font-weight:600;margin-bottom:4px">执行记录 — ${t.name}</h2>
    <p style="color:var(--admin-text-3);margin-bottom:20px">所属用户：${t.user} · 频率：${t.frequency} · 状态：${st.text}</p>
    <table class="admin-table">
      <thead><tr><th>执行时间</th><th>状态</th><th>耗时</th><th>Token</th><th>摘要</th></tr></thead>
      <tbody>${mockTaskExecLogs.map(l => `<tr>
        <td class="text-muted" style="white-space:nowrap">${l.time}</td>
        <td>${renderTag(l.status==='success'?'成功':'失败', l.status==='success'?'admin-tag--success':'admin-tag--error')}</td>
        <td>${l.duration}</td><td>${l.tokensUsed}</td>
        <td style="max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${l.summary}">${l.summary}</td>
      </tr>`).join('')}</tbody>
    </table>
    <div style="display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid var(--admin-divider)">
      <button class="admin-btn admin-btn-default" data-close-task-log>关闭</button>
    </div>
  `;
  const modal = document.querySelector('[data-task-log-modal]');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}
function closeTaskLog() {
  const modal = document.querySelector('[data-task-log-modal]');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
}

// --- Channel Log Modal ---
function openChannelLog(channelId) {
  const ch = mockChannels.find(x => x.id === channelId);
  if (!ch) return;
  const content = document.querySelector('[data-channel-log-content]');
  const logs = mockChannelLogs.filter(l => l.channel === ch.name);
  content.innerHTML = `
    <h2 style="font-size:18px;font-weight:600;margin-bottom:4px">消息日志 — ${ch.name}</h2>
    <p style="color:var(--admin-text-3);margin-bottom:20px">通道 ID: ${ch.id} · 今日消息: ${ch.msgToday} 条</p>
    ${logs.length ? `<table class="admin-table">
      <thead><tr><th>时间</th><th>用户</th><th>方向</th><th>摘要</th></tr></thead>
      <tbody>${logs.map(l => `<tr>
        <td class="text-muted" style="white-space:nowrap">${l.time}</td>
        <td>${l.user}</td>
        <td>${renderTag(l.direction==='收'?'接收':'发送', l.direction==='收'?'admin-tag--primary':'admin-tag--success')}</td>
        <td style="max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${l.summary}">${l.summary}</td>
      </tr>`).join('')}</tbody>
    </table>` : '<div class="admin-empty"><p>暂无消息记录</p></div>'}
    <div style="display:flex;gap:8px;margin-top:16px;padding-top:16px;border-top:1px solid var(--admin-divider)">
      <button class="admin-btn admin-btn-default" data-close-channel-log>关闭</button>
    </div>
  `;
  const modal = document.querySelector('[data-channel-log-modal]');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
}
function closeChannelLog() {
  const modal = document.querySelector('[data-channel-log-modal]');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
}

// ----------------------------------------------------------
// 6. Event Handlers
// ----------------------------------------------------------

// User search / filter
document.querySelector('[data-user-search]')?.addEventListener('input', () => { userPage = 1; renderUserTable(); });
document.querySelector('[data-user-filter-status]')?.addEventListener('change', () => { userPage = 1; renderUserTable(); });
document.querySelector('[data-user-filter-plan]')?.addEventListener('change', () => { userPage = 1; renderUserTable(); });

// User pagination delegation
document.querySelector('[data-user-pagination]')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled) return;
  if (btn.dataset.pagPrev !== undefined) userPage--;
  else if (btn.dataset.pagNext !== undefined) userPage++;
  else if (btn.dataset.pagPage) userPage = Number(btn.dataset.pagPage);
  renderUserTable();
});

// User table actions delegation
document.querySelector('[data-user-tbody]')?.addEventListener('click', e => {
  const viewBtn = e.target.closest('[data-view-user]');
  if (viewBtn) { openUserDetail(viewBtn.dataset.viewUser); return; }
  const banBtn = e.target.closest('[data-ban-user]');
  if (banBtn) {
    const u = mockUsers.find(x => x.id === banBtn.dataset.banUser);
    if (u) { u.status = u.status === 'banned' ? 'active' : 'banned'; renderUserTable(); }
  }
});

// User detail modal close
document.querySelectorAll('[data-close-user-detail]').forEach(btn =>
  btn.addEventListener('click', closeUserDetail)
);

document.querySelector('[data-open-user-create]')?.addEventListener('click', openUserCreateModal);

document.querySelectorAll('[data-close-user-create]').forEach(btn =>
  btn.addEventListener('click', closeUserCreateModal)
);

document.querySelector('[data-user-create-form]')?.addEventListener('submit', e => {
  e.preventDefault();
  submitUserCreateForm(e.target);
});

document.querySelector('[data-open-dept-create]')?.addEventListener('click', openDeptCreateModal);
document.querySelectorAll('[data-close-dept-create]').forEach(btn =>
  btn.addEventListener('click', closeDeptCreateModal)
);
document.querySelector('[data-dept-create-form]')?.addEventListener('submit', e => {
  e.preventDefault();
  submitDeptCreateForm(e.target);
});

document.querySelector('[data-dept-tbody]')?.addEventListener('click', e => {
  const delBtn = e.target.closest('[data-dept-delete]');
  if (delBtn) {
    e.preventDefault();
    deleteDepartmentSubtree(delBtn.dataset.deptDelete);
    return;
  }
  const btn = e.target.closest('[data-dept-toggle]');
  if (!btn) return;
  e.preventDefault();
  const id = btn.dataset.deptToggle;
  if (deptTreeCollapsed.has(id)) deptTreeCollapsed.delete(id);
  else deptTreeCollapsed.add(id);
  renderDeptsPage();
});

// Agent search / filter
document.querySelector('[data-agent-search]')?.addEventListener('input', () => { agentPage = 1; renderAgentTable(); });
document.querySelector('[data-agent-filter-status]')?.addEventListener('change', () => { agentPage = 1; renderAgentTable(); });

document.querySelectorAll('[data-agent-view]').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.agentView;
    if (!mode || mode === agentViewMode) return;
    agentViewMode = mode;
    applyAgentViewMode();
  });
});

document.querySelector('[data-page-panel="agents"]')?.addEventListener('click', e => {
  const cfg = e.target.closest('[data-config-agent]');
  if (cfg) {
    openAgentConfig(cfg.dataset.configAgent);
    return;
  }
  const rowLink = e.target.closest('[data-agent-detail]');
  if (rowLink?.dataset.agentDetail) showAgentDetailPage(rowLink.dataset.agentDetail);
});

document.querySelector('[data-agent-detail-back]')?.addEventListener('click', () => closeAgentDetailPage());

document.querySelector('[data-breadcrumb]')?.addEventListener('click', e => {
  const crumb = e.target.closest('[data-crumb-agents]');
  if (crumb) closeAgentDetailPage();
});

document.querySelector('[data-agent-tbody]')?.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const link = e.target.closest('[data-agent-detail]');
  if (!link) return;
  e.preventDefault();
  showAgentDetailPage(link.dataset.agentDetail);
});

document.querySelectorAll('[data-close-agent-config]').forEach(btn =>
  btn.addEventListener('click', closeAgentConfig)
);

document.querySelector('[data-agent-pagination]')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled) return;
  if (btn.dataset.pagPrev !== undefined) agentPage--;
  else if (btn.dataset.pagNext !== undefined) agentPage++;
  else if (btn.dataset.pagPage) agentPage = Number(btn.dataset.pagPage);
  renderAgentTable();
});

// Expert search / filter
document.querySelector('[data-expert-search]')?.addEventListener('input', () => { expertPage = 1; renderExpertTable(); });
document.querySelector('[data-expert-filter-cat]')?.addEventListener('change', () => { expertPage = 1; renderExpertTable(); });
document.querySelector('[data-expert-filter-status]')?.addEventListener('change', () => { expertPage = 1; renderExpertTable(); });

document.querySelector('[data-expert-pagination]')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled) return;
  if (btn.dataset.pagPrev !== undefined) expertPage--;
  else if (btn.dataset.pagNext !== undefined) expertPage++;
  else if (btn.dataset.pagPage) expertPage = Number(btn.dataset.pagPage);
  renderExpertTable();
});

// Task search / filter
document.querySelector('[data-task-search]')?.addEventListener('input', () => { taskPage = 1; renderTaskTable(); });
document.querySelector('[data-task-filter-status]')?.addEventListener('change', () => { taskPage = 1; renderTaskTable(); });

document.querySelector('[data-task-pagination]')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled) return;
  if (btn.dataset.pagPrev !== undefined) taskPage--;
  else if (btn.dataset.pagNext !== undefined) taskPage++;
  else if (btn.dataset.pagPage) taskPage = Number(btn.dataset.pagPage);
  renderTaskTable();
});

document.querySelector('[data-audit-search]')?.addEventListener('input', () => {
  auditPage = 1;
  renderAuditPage();
});
document.querySelector('[data-audit-filter-module]')?.addEventListener('change', () => {
  auditPage = 1;
  renderAuditPage();
});
document.querySelector('[data-audit-pagination]')?.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled) return;
  if (btn.dataset.pagPrev !== undefined) auditPage--;
  else if (btn.dataset.pagNext !== undefined) auditPage++;
  else if (btn.dataset.pagPage) auditPage = Number(btn.dataset.pagPage);
  renderAuditPage();
});

document.querySelector('[data-enterprise-logo-input]')?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    mockEnterpriseSettings.logoDataUrl = reader.result;
    const img = document.querySelector('[data-enterprise-logo-img]');
    if (img) {
      img.src = reader.result;
      syncEnterpriseLogoPreview(true);
    }
  };
  reader.readAsDataURL(file);
});

document.querySelector('[data-enterprise-form]')?.addEventListener('submit', ev => {
  ev.preventDefault();
  const form = ev.target;
  mockEnterpriseSettings.enterpriseName = form.querySelector('[data-enterprise-name]').value.trim();
  mockEnterpriseSettings.adminAccount = form.querySelector('[data-enterprise-admin-account]').value.trim();
  mockEnterpriseSettings.adminPhone = form.querySelector('[data-enterprise-admin-phone]').value.trim();
  mockEnterpriseSettings.adminEmail = form.querySelector('[data-enterprise-admin-email]').value.trim();
  const hint = form.querySelector('[data-enterprise-save-hint]');
  if (hint) {
    hint.textContent = '已保存（原型数据仅在当前会话内存中生效）。';
    hint.hidden = false;
  }
});

document.querySelector('[data-enterprise-reset]')?.addEventListener('click', () => {
  mockEnterpriseSettings = { ...defaultEnterpriseSettings, logoDataUrl: null };
  renderEnterprisePage();
});

// ----------------------------------------------------------
// 7. Initialization
// ----------------------------------------------------------
renderDashboard();
renderUserTable();
renderAgentTable();
renderChannelCards();
renderExpertTable();
renderTaskTable();
renderTokenPage();
setPage('dashboard');
