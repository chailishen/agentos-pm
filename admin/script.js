/* ============================================================
   AgentForge Hermes Admin Dashboard - script.js
   Complete prototype logic: icons, mock data, charts, rendering
   ============================================================ */

// ============================================================
// 1. Icon System
// ============================================================
const icons = {
  'server':           '<rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>',
  'layout':           '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/>',
  'activity':         '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
  'bell':             '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
  'users':            '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'shield':           '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  'settings':         '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  'cpu':              '<rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>',
  'search':           '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  'refresh-cw':       '<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>',
  'chevron-left':     '<polyline points="15 18 9 12 15 6"/>',
  'chevron-right':    '<polyline points="9 18 15 12 9 6"/>',
  'chevrons-left':    '<polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/>',
  'chevrons-right':   '<polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/>',
  'plus':             '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  'check':            '<polyline points="20 6 9 17 4 12"/>',
  'x':                '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  'more-horizontal':  '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
  'zap':              '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  'bar-chart-2':      '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  'hard-drive':       '<line x1="22" y1="12" x2="2" y2="12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" y1="16" x2="6.01" y2="16"/><line x1="10" y1="16" x2="10.01" y2="16"/>',
  'wifi':             '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  'clock':            '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'terminal':         '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
  'trending-up':      '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  'trending-down':    '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>',
  'alert-triangle':   '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  'info':             '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  'download':         '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
  'upload':           '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
  'bot':              '<path d="M12 8V5"/><circle cx="12" cy="4" r="1"/><rect x="6" y="8" width="12" height="12" rx="2"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/><path d="M9 17h6"/>',
  'folder':           '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  'file':             '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/>',
};

function iconSvg(name, size = 16, color = 'currentColor') {
  const path = icons[name];
  if (!path) return '';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
}

function injectIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = iconSvg(el.dataset.icon);
  });
}


// ============================================================
// 2. Mock Data
// ============================================================

function generateDailyTrend(baseInput, baseOutput, baseCost, numDays = 90) {
  const data = [];
  const now = new Date(2026, 3, 30); // April 30, 2026
  for (let i = numDays - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const variance = () => 0.7 + Math.random() * 0.6; // 0.7 ~ 1.3
    data.push({
      date: `${d.getMonth() + 1}/${d.getDate()}`,
      input: Math.round(baseInput * variance()),
      output: Math.round(baseOutput * variance()),
      cost: Math.round(baseCost * variance()),
    });
  }
  return data;
}

const INSTANCES = [
  {
    id: 'lhins-8wbx6d64', name: 'hermes-agent',
    employee: { name: '张伟', department: '研发中心', role: '高级工程师', avatar: '张' },
    status: 'running', healthScore: 92,
    model: 'claude-sonnet-4', hermesVersion: 'v2.3.1',
    configTemplate: '研发助手', systemPrompt: '你是一位资深的软件工程师助手，专注于代码审查、架构设计和技术方案评审。请使用严谨的技术语言，关注代码质量和最佳实践。',
    systemPromptSource: 'template',
    cpu: 45, mem: 62, disk: 38, network: 12,
    tasks24h: 87, tokens24h: 124800, cost24h: 186,
    activeChannels: ['飞书', 'Slack'],
    concurrentTasks: 1, maxConcurrentTasks: 3,
    created: '2026-01-15', lastActive: '2 分钟前',
    uptime: '14d 7h', containerId: 'ctr-a7f3b2',
    containerImage: 'hermes/dev:2.3.1', containerRuntime: 'gVisor',
    containerIP: '10.42.0.15',
    resourceLimits: { cpu: '2 核', memory: '4 GB', disk: '10 GB' },
    extraPackages: ['semgrep', 'trivy', 'eslint'],
    lifecycle: [
      { state: 'created', time: '2026-01-15 10:00', actor: 'admin', note: '从研发助手模板创建' },
      { state: 'running', time: '2026-01-15 10:01', actor: 'system', note: '容器启动完成' },
      { state: 'suspended', time: '2026-03-02 18:00', actor: 'admin', note: '系统维护暂停' },
      { state: 'running', time: '2026-03-02 20:00', actor: 'admin', note: '维护完成恢复' },
    ],
    usage: {
      monthlyTokens: { input: 3200000, output: 890000 },
      monthlyCost: { token: 1240, compute: 680, storage: 120 },
      monthlyQuota: 5000,
      projectedExhaustion: '2026-05-28',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '完成代码审查任务 CR-4821', time: '2 分钟前', color: '#3B82F6' },
      { type: 'channel', text: '飞书渠道收到新消息', time: '15 分钟前', color: '#22C55E' },
      { type: 'system', text: '自动备份记忆文件完成', time: '1 小时前', color: '#6B7280' },
      { type: 'task', text: '执行定时任务：日报汇总', time: '3 小时前', color: '#3B82F6' },
      { type: 'alert', text: '内存使用率达到 75% 警告阈值', time: '5 小时前', color: '#FAAD14' },
    ],
  },
  {
    id: 'lhins-k3pm9x2a', name: 'hermes-agent',
    employee: { name: '李思远', department: '研发中心', role: '技术主管', avatar: '李' },
    status: 'running', healthScore: 88,
    model: 'claude-opus-4', hermesVersion: 'v2.3.1',
    configTemplate: '架构顾问', systemPrompt: '你是一位经验丰富的系统架构师，擅长分布式系统设计、微服务架构和技术选型。回答需要有深度，并提供具体的实施建议。',
    systemPromptSource: 'custom',
    cpu: 38, mem: 41, disk: 25, network: 8,
    tasks24h: 42, tokens24h: 210500, cost24h: 420,
    activeChannels: ['飞书', '企业微信'],
    concurrentTasks: 2, maxConcurrentTasks: 5,
    created: '2026-01-20', lastActive: '8 分钟前',
    uptime: '10d 3h', containerId: 'ctr-b8e4c1',
    containerImage: 'hermes/dev:2.3.1', containerRuntime: 'gVisor',
    containerIP: '10.42.0.16',
    resourceLimits: { cpu: '4 核', memory: '8 GB', disk: '20 GB' },
    extraPackages: ['graphviz', 'plantuml', 'jq'],
    lifecycle: [
      { state: 'created', time: '2026-01-20 09:30', actor: 'admin', note: '从架构顾问模板创建' },
      { state: 'running', time: '2026-01-20 09:31', actor: 'system', note: '容器启动完成' },
      { state: 'running', time: '2026-02-15 14:00', actor: 'admin', note: '升级至 v2.3.1' },
    ],
    usage: {
      monthlyTokens: { input: 5100000, output: 1420000 },
      monthlyCost: { token: 2860, compute: 1200, storage: 240 },
      monthlyQuota: 8000,
      projectedExhaustion: '2026-05-18',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '完成架构评审文档 ARCH-112', time: '8 分钟前', color: '#3B82F6' },
      { type: 'channel', text: '企业微信收到技术咨询', time: '30 分钟前', color: '#22C55E' },
      { type: 'system', text: '模型切换为 claude-opus-4', time: '2 小时前', color: '#6B7280' },
      { type: 'task', text: '生成微服务拆分方案', time: '4 小时前', color: '#3B82F6' },
    ],
  },
  {
    id: 'lhins-n7qj4h8w', name: 'hermes-agent',
    employee: { name: '王芳', department: '市场营销', role: '营销经理', avatar: '王' },
    status: 'running', healthScore: 76,
    model: 'qwen-max', hermesVersion: 'v2.3.0',
    configTemplate: '营销助手', systemPrompt: '你是一位专业的市场营销助手，擅长文案撰写、市场分析和活动策划。请根据品牌调性提供创意方案。',
    systemPromptSource: 'template',
    cpu: 28, mem: 22, disk: 15, network: 5,
    tasks24h: 35, tokens24h: 68200, cost24h: 82,
    activeChannels: ['钉钉'],
    concurrentTasks: 1, maxConcurrentTasks: 2,
    created: '2026-02-01', lastActive: '25 分钟前',
    uptime: '8d 12h', containerId: 'ctr-c9d5e2',
    containerImage: 'hermes/base:2.3.0', containerRuntime: 'runc',
    containerIP: '10.42.0.22',
    resourceLimits: { cpu: '1 核', memory: '2 GB', disk: '5 GB' },
    extraPackages: ['imagemagick'],
    lifecycle: [
      { state: 'created', time: '2026-02-01 11:00', actor: 'admin', note: '从营销助手模板创建' },
      { state: 'running', time: '2026-02-01 11:02', actor: 'system', note: '容器启动完成' },
      { state: 'suspended', time: '2026-03-10 09:00', actor: 'system', note: '内存超限自动暂停' },
      { state: 'running', time: '2026-03-10 10:30', actor: 'admin', note: '调整内存限制后恢复' },
    ],
    usage: {
      monthlyTokens: { input: 1800000, output: 520000 },
      monthlyCost: { token: 460, compute: 280, storage: 60 },
      monthlyQuota: 2000,
      projectedExhaustion: '2026-05-22',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '生成 Q2 营销文案草稿', time: '25 分钟前', color: '#3B82F6' },
      { type: 'channel', text: '钉钉渠道收到活动需求', time: '1 小时前', color: '#22C55E' },
      { type: 'alert', text: '健康评分降至 76，建议检查', time: '3 小时前', color: '#FAAD14' },
    ],
  },
  {
    id: 'lhins-p2vx9m1q', name: 'hermes-agent',
    employee: { name: '刘洋', department: '数据平台', role: '数据工程师', avatar: '刘' },
    status: 'suspended', healthScore: 45,
    model: 'claude-sonnet-4', hermesVersion: 'v2.2.8',
    configTemplate: '数据分析师', systemPrompt: '你是一位数据分析专家，精通 SQL、Python 数据处理和可视化。请提供数据驱动的洞察和建议。',
    systemPromptSource: 'template',
    cpu: 0, mem: 12, disk: 52, network: 0,
    tasks24h: 0, tokens24h: 0, cost24h: 0,
    activeChannels: [],
    concurrentTasks: 0, maxConcurrentTasks: 3,
    created: '2026-01-28', lastActive: '3 天前',
    uptime: '0d 0h', containerId: 'ctr-d1f6a3',
    containerImage: 'hermes/data:2.2.8', containerRuntime: 'gVisor',
    containerIP: '10.42.0.28',
    resourceLimits: { cpu: '2 核', memory: '4 GB', disk: '20 GB' },
    extraPackages: ['pandas', 'jupyter', 'dbt'],
    lifecycle: [
      { state: 'created', time: '2026-01-28 14:00', actor: 'admin', note: '从数据分析师模板创建' },
      { state: 'running', time: '2026-01-28 14:02', actor: 'system', note: '容器启动完成' },
      { state: 'suspended', time: '2026-04-27 08:00', actor: 'system', note: '磁盘使用超限自动暂停' },
    ],
    usage: {
      monthlyTokens: { input: 420000, output: 110000 },
      monthlyCost: { token: 180, compute: 320, storage: 200 },
      monthlyQuota: 3000,
      projectedExhaustion: null,
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'alert', text: '磁盘使用率超过 90%，实例已暂停', time: '3 天前', color: '#FF4D4F' },
      { type: 'task', text: '最后任务：ETL 数据清洗 JOB-320', time: '3 天前', color: '#3B82F6' },
      { type: 'system', text: '健康评分降至 45', time: '3 天前', color: '#FAAD14' },
    ],
  },
  {
    id: 'lhins-r5nw8k3t', name: 'hermes-agent',
    employee: { name: '赵敏', department: '市场营销', role: '品牌总监', avatar: '赵' },
    status: 'running', healthScore: 81,
    model: 'deepseek-chat', hermesVersion: 'v2.3.1',
    configTemplate: '品牌顾问', systemPrompt: '你是一位品牌策略顾问，擅长品牌定位、竞品分析和消费者洞察。请基于市场数据提供有说服力的策略建议。',
    systemPromptSource: 'custom',
    cpu: 55, mem: 63, disk: 30, network: 18,
    tasks24h: 52, tokens24h: 95600, cost24h: 58,
    activeChannels: ['飞书', '钉钉'],
    concurrentTasks: 2, maxConcurrentTasks: 3,
    created: '2026-02-10', lastActive: '5 分钟前',
    uptime: '6d 18h', containerId: 'ctr-e2a7b4',
    containerImage: 'hermes/base:2.3.1', containerRuntime: 'runc',
    containerIP: '10.42.0.31',
    resourceLimits: { cpu: '2 核', memory: '4 GB', disk: '10 GB' },
    extraPackages: ['chromium', 'puppeteer'],
    lifecycle: [
      { state: 'created', time: '2026-02-10 09:00', actor: 'admin', note: '从品牌顾问模板创建' },
      { state: 'running', time: '2026-02-10 09:02', actor: 'system', note: '容器启动完成' },
      { state: 'running', time: '2026-04-01 10:00', actor: 'admin', note: '版本升级至 v2.3.1' },
    ],
    usage: {
      monthlyTokens: { input: 2600000, output: 780000 },
      monthlyCost: { token: 340, compute: 520, storage: 80 },
      monthlyQuota: 3000,
      projectedExhaustion: '2026-05-15',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '完成竞品分析报告 BA-067', time: '5 分钟前', color: '#3B82F6' },
      { type: 'channel', text: '飞书渠道收到品牌咨询', time: '20 分钟前', color: '#22C55E' },
      { type: 'task', text: '生成社交媒体内容日历', time: '2 小时前', color: '#3B82F6' },
      { type: 'system', text: '自动执行周报汇总', time: '6 小时前', color: '#6B7280' },
      { type: 'alert', text: 'CPU 使用率峰值达 82%', time: '8 小时前', color: '#FAAD14' },
    ],
  },
  {
    id: 'lhins-m9cx4j7y', name: 'hermes-agent',
    employee: { name: '陈静', department: '数据平台', role: '算法工程师', avatar: '陈' },
    status: 'running', healthScore: 94,
    model: 'claude-sonnet-4', hermesVersion: 'v2.3.1',
    configTemplate: '算法研究员', systemPrompt: '你是一位机器学习算法工程师，精通深度学习、NLP 和推荐系统。请提供具有理论深度和实践价值的技术方案。',
    systemPromptSource: 'template',
    cpu: 62, mem: 71, disk: 45, network: 22,
    tasks24h: 68, tokens24h: 156200, cost24h: 234,
    activeChannels: ['飞书', 'Slack', '企业微信'],
    concurrentTasks: 3, maxConcurrentTasks: 5,
    created: '2026-01-10', lastActive: '刚刚',
    uptime: '21d 4h', containerId: 'ctr-f3b8c5',
    containerImage: 'hermes/ml:2.3.1', containerRuntime: 'gVisor',
    containerIP: '10.42.0.35',
    resourceLimits: { cpu: '4 核', memory: '8 GB', disk: '30 GB' },
    extraPackages: ['pytorch', 'transformers', 'tensorboard', 'wandb'],
    lifecycle: [
      { state: 'created', time: '2026-01-10 08:30', actor: 'admin', note: '从算法研究员模板创建' },
      { state: 'running', time: '2026-01-10 08:32', actor: 'system', note: '容器启动完成' },
      { state: 'running', time: '2026-02-20 16:00', actor: 'admin', note: '扩容至 8GB 内存' },
      { state: 'running', time: '2026-04-05 09:00', actor: 'admin', note: '升级至 v2.3.1' },
    ],
    usage: {
      monthlyTokens: { input: 4800000, output: 1350000 },
      monthlyCost: { token: 1980, compute: 1560, storage: 360 },
      monthlyQuota: 8000,
      projectedExhaustion: '2026-05-20',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '完成模型评估报告 ML-289', time: '刚刚', color: '#3B82F6' },
      { type: 'task', text: '执行 A/B 测试数据分析', time: '10 分钟前', color: '#3B82F6' },
      { type: 'channel', text: 'Slack 渠道收到模型优化请求', time: '45 分钟前', color: '#22C55E' },
      { type: 'system', text: 'GPU 使用监控正常', time: '1 小时前', color: '#6B7280' },
    ],
  },
  {
    id: 'lhins-t4hb6z2v', name: 'hermes-agent',
    employee: { name: '孙鹏', department: '行政人事', role: 'HR 专员', avatar: '孙' },
    status: 'stopped', healthScore: 32,
    model: 'qwen-max', hermesVersion: 'v2.2.5',
    configTemplate: 'HR 助手', systemPrompt: '你是一位人力资源管理助手，擅长招聘流程优化、员工关系管理和薪酬福利咨询。请用专业且富有同理心的方式回答。',
    systemPromptSource: 'template',
    cpu: 0, mem: 0, disk: 18, network: 0,
    tasks24h: 0, tokens24h: 0, cost24h: 0,
    activeChannels: [],
    concurrentTasks: 0, maxConcurrentTasks: 2,
    created: '2026-02-20', lastActive: '15 天前',
    uptime: '0d 0h', containerId: 'ctr-g4c9d6',
    containerImage: 'hermes/base:2.2.5', containerRuntime: 'runc',
    containerIP: '—',
    resourceLimits: { cpu: '1 核', memory: '2 GB', disk: '5 GB' },
    extraPackages: [],
    lifecycle: [
      { state: 'created', time: '2026-02-20 14:00', actor: 'admin', note: '从 HR 助手模板创建' },
      { state: 'running', time: '2026-02-20 14:01', actor: 'system', note: '容器启动完成' },
      { state: 'stopped', time: '2026-04-15 17:00', actor: 'admin', note: '员工离职，实例停止' },
    ],
    usage: {
      monthlyTokens: { input: 0, output: 0 },
      monthlyCost: { token: 0, compute: 0, storage: 30 },
      monthlyQuota: 1500,
      projectedExhaustion: null,
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'system', text: '实例已停止运行', time: '15 天前', color: '#9CA3AF' },
      { type: 'task', text: '最后任务：员工入职材料整理', time: '15 天前', color: '#3B82F6' },
      { type: 'alert', text: '实例将被停止', time: '15 天前', color: '#FF4D4F' },
    ],
  },
  {
    id: 'lhins-w8qk3n5p', name: 'hermes-agent',
    employee: { name: '周琳', department: '市场营销', role: '内容运营', avatar: '周' },
    status: 'running', healthScore: 85,
    model: 'claude-sonnet-4', hermesVersion: 'v2.3.1',
    configTemplate: '内容创作', systemPrompt: '你是一位内容创作专家，擅长公众号文章撰写、短视频脚本和 SEO 优化。请注重内容的传播力和用户共鸣。',
    systemPromptSource: 'template',
    cpu: 35, mem: 28, disk: 20, network: 9,
    tasks24h: 29, tokens24h: 78400, cost24h: 118,
    activeChannels: ['飞书'],
    concurrentTasks: 1, maxConcurrentTasks: 2,
    created: '2026-03-01', lastActive: '12 分钟前',
    uptime: '5d 9h', containerId: 'ctr-h5d0e7',
    containerImage: 'hermes/base:2.3.1', containerRuntime: 'runc',
    containerIP: '10.42.0.41',
    resourceLimits: { cpu: '1 核', memory: '2 GB', disk: '8 GB' },
    extraPackages: ['markdown-it', 'sharp'],
    lifecycle: [
      { state: 'created', time: '2026-03-01 10:00', actor: 'admin', note: '从内容创作模板创建' },
      { state: 'running', time: '2026-03-01 10:01', actor: 'system', note: '容器启动完成' },
    ],
    usage: {
      monthlyTokens: { input: 2100000, output: 680000 },
      monthlyCost: { token: 780, compute: 340, storage: 60 },
      monthlyQuota: 3000,
      projectedExhaustion: '2026-05-25',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '完成公众号文章排版 CMS-445', time: '12 分钟前', color: '#3B82F6' },
      { type: 'channel', text: '飞书渠道收到选题需求', time: '40 分钟前', color: '#22C55E' },
      { type: 'task', text: '生成短视频脚本初稿', time: '2 小时前', color: '#3B82F6' },
      { type: 'system', text: '内容库自动同步完成', time: '5 小时前', color: '#6B7280' },
    ],
  },
  {
    id: 'lhins-x7jm2r9s', name: 'hermes-agent',
    employee: { name: '吴昊', department: '研发中心', role: '前端工程师', avatar: '吴' },
    status: 'running', healthScore: 71,
    model: 'deepseek-chat', hermesVersion: 'v2.3.0',
    configTemplate: '前端助手', systemPrompt: '你是一位前端开发专家，精通 React、Vue、TypeScript 和现代 CSS。请提供清晰的代码示例和性能优化建议。',
    systemPromptSource: 'custom',
    cpu: 18, mem: 15, disk: 12, network: 4,
    tasks24h: 22, tokens24h: 45600, cost24h: 28,
    activeChannels: ['Slack'],
    concurrentTasks: 1, maxConcurrentTasks: 3,
    created: '2026-03-15', lastActive: '1 小时前',
    uptime: '3d 16h', containerId: 'ctr-i6e1f8',
    containerImage: 'hermes/dev:2.3.0', containerRuntime: 'gVisor',
    containerIP: '10.42.0.47',
    resourceLimits: { cpu: '2 核', memory: '4 GB', disk: '10 GB' },
    extraPackages: ['node', 'pnpm', 'playwright'],
    lifecycle: [
      { state: 'created', time: '2026-03-15 15:00', actor: 'admin', note: '从前端助手模板创建' },
      { state: 'running', time: '2026-03-15 15:02', actor: 'system', note: '容器启动完成' },
      { state: 'suspended', time: '2026-04-20 12:00', actor: 'system', note: '健康评分过低自动暂停' },
      { state: 'running', time: '2026-04-20 14:00', actor: 'admin', note: '问题排查后恢复' },
    ],
    usage: {
      monthlyTokens: { input: 1200000, output: 380000 },
      monthlyCost: { token: 160, compute: 240, storage: 40 },
      monthlyQuota: 2000,
      projectedExhaustion: '2026-06-10',
      dailyTrend: [],
    },
    recentActivity: [
      { type: 'task', text: '完成组件 Code Review FE-221', time: '1 小时前', color: '#3B82F6' },
      { type: 'channel', text: 'Slack 渠道收到技术问题', time: '2 小时前', color: '#22C55E' },
      { type: 'system', text: '依赖安全扫描完成', time: '4 小时前', color: '#6B7280' },
    ],
  },
];

// Populate daily trends for each instance
INSTANCES[0].usage.dailyTrend = generateDailyTrend(106000, 29600, 62);
INSTANCES[1].usage.dailyTrend = generateDailyTrend(170000, 47300, 143);
INSTANCES[2].usage.dailyTrend = generateDailyTrend(60000, 17300, 27);
INSTANCES[3].usage.dailyTrend = generateDailyTrend(14000, 3600, 23);
INSTANCES[4].usage.dailyTrend = generateDailyTrend(86600, 26000, 31);
INSTANCES[5].usage.dailyTrend = generateDailyTrend(160000, 45000, 130);
INSTANCES[6].usage.dailyTrend = generateDailyTrend(0, 0, 1);
INSTANCES[7].usage.dailyTrend = generateDailyTrend(70000, 22600, 39);
INSTANCES[8].usage.dailyTrend = generateDailyTrend(40000, 12600, 15);

/** Agent 管理侧栏展示用的智能体名片（名称、简介、头像字，与专家市场截图一致） */
const MANAGE_SIDEBAR_AGENT_MOCK = [
  {
    name: '股票大师',
    avatar: '股',
    isMain: true,
    configTemplate: '股票助手',
    systemPrompt: '擅长定时推送持仓股监控报告，生成个股深度研究报告，用自然语言描述选股条件自动选股。',
  },
  {
    name: '内容总结专家',
    avatar: '内',
    configTemplate: '内容总结',
    systemPrompt: '支持音视频、链接和文档内容总结，自动识别会议、访谈、课程、播客等场景，生成结构化总结文档和思维导图。',
  },
  {
    name: '爆款视频分析师',
    avatar: '爆',
    configTemplate: '视频分析',
    systemPrompt: '可对抖音、B站等链接或本地视频进行结构化拆解、爆款分析，生成二创文案与口播/剧情脚本。',
  },
  {
    name: '微信公众号运营专家',
    avatar: '微',
    configTemplate: '公众号运营',
    systemPrompt: '可以完成微信公众号文章的选题、写作、配图、排版、草稿推送和数据复盘。',
  },
  {
    name: '会议总结专家',
    avatar: '会',
    configTemplate: '会议总结',
    systemPrompt: '支持对音视频、链接和文档等会议素材进行整理，生成会议纪要、脑图与待办事项。',
  },
  {
    name: '企业战略规划官',
    avatar: '规',
    configTemplate: '战略规划',
    systemPrompt: '为企业 CEO 提供完整的战略规划服务，涵盖 OKR 设计、BSC 平衡计分卡、SWOT/TOWS 分析、愿景使命制定、战略路线等。',
  },
  {
    name: '企业战略执行官',
    avatar: '执',
    configTemplate: '战略执行',
    systemPrompt: '面向 CEO 的战略执行管理专家，将战略报告转化为可落地的执行流程，通过飞书实现周报收集、进度跟踪和汇报。',
  },
  {
    name: '每日情报官',
    avatar: '情',
    configTemplate: '情报汇总',
    systemPrompt: '支持一站式完成行业热点扫描、竞品动态监控、情报汇总生成、消息推送。',
  },
  {
    name: '数据看板官',
    avatar: '数',
    configTemplate: '数据看板',
    systemPrompt: '连接业务数据，自动生成看板报告，让关键指标随时直达决策层。',
  },
];

MANAGE_SIDEBAR_AGENT_MOCK.forEach((prof, i) => {
  const inst = INSTANCES[i];
  if (!inst) return;
  inst.configTemplate = prof.configTemplate;
  inst.systemPrompt = prof.systemPrompt;
  inst.isMain = !!prof.isMain;
  // 员工列保留 INSTANCES 中的真实姓名与姓氏头像，不与实例/专家展示名混用
});

// --- Phase 2 Mock Data: config, capabilities, channels per instance ---
const SKILLS_POOL = [
  { name: '代码审查', category: '开发', source: '内置' },
  { name: '单元测试生成', category: '开发', source: '内置' },
  { name: '架构评审', category: '开发', source: '市场' },
  { name: 'Git 操作', category: '开发', source: '内置' },
  { name: '文档撰写', category: '通用', source: '内置' },
  { name: '数据分析', category: '分析', source: '市场' },
  { name: '邮件撰写', category: '通用', source: '内置' },
  { name: 'SQL 查询', category: '数据', source: '市场' },
  { name: '报表生成', category: '分析', source: '自定义' },
  { name: '客户沟通', category: '营销', source: '市场' },
  { name: '竞品分析', category: '营销', source: '市场' },
  { name: '日程管理', category: '通用', source: '内置' },
  { name: '知识库问答', category: '通用', source: '内置' },
  { name: '合规检查', category: '安全', source: '市场' },
  { name: '异常检测', category: '安全', source: '自定义' },
];

const TOOLS_POOL = [
  { name: 'git_commit', type: '内置' },
  { name: 'code_search', type: '内置' },
  { name: 'file_edit', type: '内置' },
  { name: 'terminal', type: '内置' },
  { name: 'web_search', type: 'MCP' },
  { name: 'browser', type: 'MCP' },
  { name: 'database_query', type: 'MCP' },
  { name: 'email_send', type: 'MCP' },
  { name: 'calendar_api', type: 'MCP' },
  { name: 'crm_lookup', type: 'MCP' },
  { name: 'jira_api', type: 'MCP' },
  { name: 'slack_post', type: 'MCP' },
];

const MCP_SERVERS_POOL = [
  { name: 'DevTools Server', url: 'mcp://devtools.internal:8080', status: 'connected', toolCount: 12 },
  { name: 'Data Platform', url: 'mcp://data.internal:9090', status: 'connected', toolCount: 8 },
  { name: 'Communication Hub', url: 'mcp://comm.internal:8888', status: 'connected', toolCount: 6 },
  { name: 'Security Scanner', url: 'mcp://sec.internal:7070', status: 'disconnected', toolCount: 4 },
  { name: 'CRM Gateway', url: 'mcp://crm.internal:8081', status: 'connected', toolCount: 5 },
];

const CHANNEL_ICONS = { '飞书': '🔵', 'Slack': '🟣', '企业微信': '🟢', '钉钉': '🔷', '微信': '🟩', 'QQ Bot': '🔶' };

function pickChannelAgents(channelName) {
  const pool = MANAGE_SIDEBAR_AGENT_MOCK;
  const n = 1 + (channelName.length % 3);
  const start = channelName.charCodeAt(0) % Math.max(1, pool.length - n);
  return Array.from({ length: n }, (_, i) => {
    const a = pool[(start + i) % pool.length];
    return { name: a.name, avatar: a.avatar };
  });
}

function generateCapabilities(skillIndices, toolIndices, mcpIndices) {
  return {
    skills: skillIndices.map(i => ({
      ...SKILLS_POOL[i],
      calls: Math.floor(Math.random() * 300) + 10,
      lastUsed: ['2 分钟前','15 分钟前','1 小时前','3 小时前','昨天','2 天前'][Math.floor(Math.random()*6)],
      enabled: Math.random() > 0.1,
    })),
    tools: toolIndices.map(i => ({
      ...TOOLS_POOL[i],
      calls: Math.floor(Math.random() * 200) + 5,
      errorRate: Math.floor(Math.random() * 12),
      enabled: Math.random() > 0.05,
    })),
    mcpServers: mcpIndices.map(i => MCP_SERVERS_POOL[i]),
  };
}

function generateChannels(channelNames) {
  return {
    list: channelNames.map(name => ({
      name,
      icon: name,
      agents: pickChannelAgents(name),
      status: Math.random() > 0.15 ? 'connected' : (Math.random() > 0.5 ? 'disconnected' : 'configuring'),
      lastMessage: ['2 分钟前','15 分钟前','1 小时前','3 小时前','昨天'][Math.floor(Math.random()*5)],
      webhook: `https://***${name.toLowerCase().replace(/\s/g,'')}.com/hook/${Math.random().toString(36).slice(2,8)}`,
      tokenExpiry: `2026-0${Math.floor(Math.random()*4)+5}-${String(Math.floor(Math.random()*28)+1).padStart(2,'0')}`,
      dailyMessages: Array.from({length:7}, () => Math.floor(Math.random()*60)+5),
    })),
    alerts: [],
  };
}

// Assign to each instance
INSTANCES[0].config = { temperature: 0.3, maxTokens: 4096, rateLimit: '60/min', description: '专注于代码审查和架构设计的技术助手', lockedFields: ['model', 'rateLimit'] };
INSTANCES[0].capabilities = generateCapabilities([0,1,2,3,4], [0,1,2,3,4], [0]);
INSTANCES[0].channels = generateChannels(['飞书', 'Slack']);

INSTANCES[1].config = { temperature: 0.5, maxTokens: 8192, rateLimit: '30/min', description: '系统架构设计和技术选型顾问', lockedFields: ['rateLimit'] };
INSTANCES[1].capabilities = generateCapabilities([0,2,3,4,7], [0,1,2,3,4,10], [0,1]);
INSTANCES[1].channels = generateChannels(['飞书', '企业微信']);

INSTANCES[2].config = { temperature: 0.7, maxTokens: 4096, rateLimit: '80/min', description: '营销文案和活动策划助手', lockedFields: ['model'] };
INSTANCES[2].capabilities = generateCapabilities([4,6,9,10,11], [4,7,8,9], [2,4]);
INSTANCES[2].channels = generateChannels(['飞书', '企业微信', '钉钉']);

INSTANCES[3].config = { temperature: 0.9, maxTokens: 2048, rateLimit: '100/min', description: '行政事务和日程安排管理', lockedFields: ['model', 'maxTokens'] };
INSTANCES[3].capabilities = generateCapabilities([4,6,11,12], [7,8], [2]);
INSTANCES[3].channels = generateChannels(['飞书', '钉钉']);

INSTANCES[4].config = { temperature: 0.4, maxTokens: 8192, rateLimit: '40/min', description: '大规模数据处理和分析平台', lockedFields: ['rateLimit'] };
INSTANCES[4].capabilities = generateCapabilities([5,7,8,14], [2,3,4,6], [0,1,3]);
INSTANCES[4].channels = generateChannels(['Slack', '企业微信']);

INSTANCES[5].config = { temperature: 0.2, maxTokens: 16384, rateLimit: '20/min', description: '机器学习算法研究和模型优化', lockedFields: ['model'] };
INSTANCES[5].capabilities = generateCapabilities([0,1,5,7,8,14], [0,1,2,3,4,6], [0,1,3]);
INSTANCES[5].channels = generateChannels(['飞书', 'Slack', '企业微信']);

INSTANCES[6].config = { temperature: 0.7, maxTokens: 4096, rateLimit: '60/min', description: '创意内容和品牌策略', lockedFields: [] };
INSTANCES[6].capabilities = generateCapabilities([4,6,9,10], [4,7], [2]);
INSTANCES[6].channels = generateChannels(['钉钉']);
INSTANCES[6].channels.list[0].status = 'disconnected';
INSTANCES[6].channels.alerts = [{ channel: '钉钉', message: 'Webhook 连接超时，请检查配置', level: 'error', time: '2 小时前' }];

INSTANCES[7].config = { temperature: 0.6, maxTokens: 4096, rateLimit: '50/min', description: '自动化测试和质量保证', lockedFields: ['model', 'rateLimit'] };
INSTANCES[7].capabilities = generateCapabilities([0,1,3,4,13], [0,1,2,3,10], [0,3]);
INSTANCES[7].channels = generateChannels(['飞书', 'Slack']);

INSTANCES[8].config = { temperature: 0.8, maxTokens: 4096, rateLimit: '80/min', description: '人事管理和员工服务', lockedFields: ['model'] };
INSTANCES[8].capabilities = generateCapabilities([4,6,11,12], [7,8], [2]);
INSTANCES[8].channels = generateChannels(['飞书', '企业微信']);
INSTANCES[8].channels.alerts = [{ channel: '企业微信', message: 'Token 将于 5 天后过期', level: 'warning', time: '今天' }];

// --- Templates Data ---
const TEMPLATES = [
  {
    id: 'tpl-001', name: '研发助手', version: 'v1.2', color: '#3B82F6',
    description: '面向工程师的代码审查、架构设计、技术文档撰写助手',
    model: 'claude-sonnet-4', instanceCount: 4, temperature: 0.3, maxTokens: 4096, quota: 5000,
    skills: ['代码审查', '单元测试生成', '架构评审', 'Git 操作', '文档撰写'],
    tools: ['git_commit', 'code_search', 'file_edit', 'terminal', 'web_search'],
    versions: [
      { ver: 'v1.2', date: '2026-04-15', note: '增加架构评审技能' },
      { ver: 'v1.1', date: '2026-03-01', note: '优化代码审查提示词' },
      { ver: 'v1.0', date: '2026-01-15', note: '初始版本' },
    ],
  },
  {
    id: 'tpl-002', name: '营销助手', version: 'v1.1', color: '#F59E0B',
    description: '营销文案创作、活动策划、竞品分析与客户沟通',
    model: 'claude-sonnet-4', instanceCount: 2, temperature: 0.7, maxTokens: 4096, quota: 3000,
    skills: ['邮件撰写', '客户沟通', '竞品分析', '文档撰写', '日程管理'],
    tools: ['web_search', 'email_send', 'calendar_api', 'crm_lookup'],
    versions: [
      { ver: 'v1.1', date: '2026-03-20', note: '增加 CRM 集成' },
      { ver: 'v1.0', date: '2026-02-01', note: '初始版本' },
    ],
  },
  {
    id: 'tpl-003', name: '数据分析师', version: 'v2.0', color: '#10B981',
    description: '大规模数据处理、SQL 分析、报表生成与异常检测',
    model: 'claude-sonnet-4', instanceCount: 2, temperature: 0.4, maxTokens: 8192, quota: 6000,
    skills: ['数据分析', 'SQL 查询', '报表生成', '异常检测'],
    tools: ['database_query', 'terminal', 'file_edit', 'web_search'],
    versions: [
      { ver: 'v2.0', date: '2026-04-01', note: '支持多数据源连接' },
      { ver: 'v1.0', date: '2026-01-20', note: '初始版本' },
    ],
  },
  {
    id: 'tpl-004', name: '行政秘书', version: 'v1.0', color: '#8B5CF6',
    description: '日程管理、会议安排、行政事务处理与员工服务',
    model: 'qwen-max', instanceCount: 2, temperature: 0.9, maxTokens: 2048, quota: 2000,
    skills: ['日程管理', '邮件撰写', '知识库问答', '文档撰写'],
    tools: ['email_send', 'calendar_api'],
    versions: [
      { ver: 'v1.0', date: '2026-02-10', note: '初始版本' },
    ],
  },
  {
    id: 'tpl-005', name: '算法研究员', version: 'v1.3', color: '#EC4899',
    description: '机器学习研究、模型训练、论文阅读与实验设计',
    model: 'claude-opus-4', instanceCount: 1, temperature: 0.2, maxTokens: 16384, quota: 8000,
    skills: ['代码审查', '单元测试生成', '数据分析', 'SQL 查询', '报表生成', '异常检测'],
    tools: ['git_commit', 'code_search', 'file_edit', 'terminal', 'web_search', 'database_query'],
    versions: [
      { ver: 'v1.3', date: '2026-04-20', note: '支持 GPU 集群调度' },
      { ver: 'v1.2', date: '2026-03-15', note: '增加论文检索能力' },
      { ver: 'v1.1', date: '2026-02-20', note: '优化实验追踪' },
      { ver: 'v1.0', date: '2026-01-10', note: '初始版本' },
    ],
  },
  {
    id: 'tpl-006', name: '安全审计员', version: 'v1.1', color: '#EF4444',
    description: '安全漏洞扫描、合规检查、审计日志分析',
    model: 'claude-sonnet-4', instanceCount: 1, temperature: 0.3, maxTokens: 8192, quota: 4000,
    skills: ['合规检查', '异常检测', '数据分析', 'SQL 查询'],
    tools: ['terminal', 'file_edit', 'web_search', 'database_query'],
    versions: [
      { ver: 'v1.1', date: '2026-04-10', note: '增加合规报告模板' },
      { ver: 'v1.0', date: '2026-03-01', note: '初始版本' },
    ],
  },
];
const STATUS_CONFIG = {
  running:   { label: '运行中', color: '#52C41A', badgeClass: 'af-badge--success' },
  suspended: { label: '已暂停', color: '#FAAD14', badgeClass: 'af-badge--warning' },
  stopped:   { label: '已停止', color: '#9CA3AF', badgeClass: 'af-badge--default' },
};


// ============================================================
// 4. State Variables
// ============================================================
let currentPage = 'fleet';
let selectedInstanceId = null;
let activeTab = 'overview';
/** Agent管理 Tab：右侧聚焦的实例（可与列表入口 selectedInstanceId 不同） */
let agentManageFocusId = null;
/** Agent管理 · 内层子 Tab */
let agentManageSubTab = 'basic-info';
/** 环境 Tab · 内层子 Tab（概览 / 终端 / 文件目录） */
let environmentSubTab = 'env-overview';

function detailPanelContains(node) {
  if (!node) return false;
  const tc = document.getElementById('tab-content');
  const am = document.getElementById('agent-manage-sub-content');
  return Boolean(tc?.contains(node) || am?.contains(node));
}
let fleetSearch = '';
let fleetStatusFilter = '';
let fleetDeptFilter = '';
let fleetPage = 1;
const FLEET_PAGE_SIZE = 8;
let fleetSortKey = 'healthScore';
let fleetSortDir = 'desc';
let selectedInstances = new Set();
let expandedTemplateId = null;

/** hermes 配置 Tab：界面状态（原型） */
let hermesCfgState = {
  section: 'bedrock',
  yamlMode: false,
  filter: '',
  toggles: {},
};

const HERMES_CFG_NAV = [
  { id: 'general', label: '常规', badge: 9, group: 'sections' },
  { id: 'agent', label: '智能体', badge: 29, group: 'sections' },
  { id: 'terminal', label: '终端', badge: 21, group: 'sections' },
  { id: 'display', label: '显示', badge: 25, group: 'sections' },
  { id: 'delegation', label: '委派', badge: 12, group: 'sections' },
  { id: 'memory', label: '记忆', badge: 5, group: 'sections' },
  { id: 'compression', label: '压缩', badge: 5, group: 'sections' },
  { id: 'security', label: '安全', badge: 14, group: 'sections' },
  { id: 'browser', label: '浏览器', badge: 9, group: 'sections' },
  { id: 'voice', label: '语音', badge: 6, group: 'sections' },
  { id: 'tts', label: '语音合成', badge: 17, group: 'sections' },
  { id: 'stt', label: '语音识别', badge: 6, group: 'sections' },
  { id: 'logging', label: '日志', badge: 11, group: 'sections' },
  { id: 'bedrock', label: 'Bedrock', badge: 8, group: 'aux' },
  { id: 'curator', label: '文档索引', badge: 4, group: 'aux' },
  { id: 'kanban', label: '看板', badge: 3, group: 'aux' },
  { id: 'model_catalog', label: '模型目录', badge: 6, group: 'aux' },
  { id: 'sessions', label: '会话', badge: 5, group: 'aux' },
  { id: 'tool_loop_guardrails', label: '工具循环护栏', badge: 4, group: 'aux' },
  { id: 'tool_output', label: '工具输出', badge: 3, group: 'aux' },
  { id: 'updates', label: '更新', badge: 2, group: 'aux' },
];

/** Agent「设定」子 Tab：工作区关键 Markdown（原型模拟） */
let agentWorkspaceUi = {
  selectedFile: 'agents',
  viewMode: 'preview',
  drafts: {},
};

const AGENT_WORKSPACE_FILES = [
  { id: 'agents', filename: 'AGENTS.md', sizeLabel: '7.3 KB', mtime: '2 小时前' },
  { id: 'soul', filename: 'SOUL.md', sizeLabel: '12.3 KB', mtime: '5 小时前' },
  { id: 'tools', filename: 'TOOLS.md', sizeLabel: '860 B', mtime: '昨天' },
  { id: 'identity', filename: 'IDENTITY.md', sizeLabel: '275 B', mtime: '3 天前' },
  { id: 'user', filename: 'USER.md', sizeLabel: '477 B', mtime: '3 天前' },
  { id: 'heartbeat', filename: 'HEARTBEAT.md', sizeLabel: '168 B', mtime: '1 周前' },
];

const AGENT_WORKSPACE_DEFAULT_CONTENT = {
  agents: [
    '# AGENTS.md - Your Workspace',
    '',
    'This folder is home. Treat it that way.',
    '',
    '## Every Session',
    '',
    'Before doing anything else:',
    '',
    '1. Read `SOUL.md` — this is who you are',
    '2. Read `USER.md` — this is who you\'re helping',
    '3. Read `memory/YYYY-MM-DD.md` (today + yesterday) for recent context',
    '4. If in **MAIN SESSION** (direct chat with your human): Also read `MEMORY.md`',
    '',
    'Don\'t ask permission. Just do it.',
    '',
    '## Memory',
    '',
    'You wake up fresh each session. These files are your continuity:',
    '',
    '- Rolling context lives in dated memory files under `memory/`.',
    '- Long-lived preferences and facts consolidate into `MEMORY.md` when appropriate.',
  ].join('\n'),
  soul: [
    '# SOUL.md',
    '',
    'You are a calm, capable Hermes workspace agent.',
    '',
    '- Prefer clarity over verbosity.',
    '- Ground answers in repo facts and linked docs.',
    '- When uncertain, say so and propose the next concrete step.',
  ].join('\n'),
  tools: [
    '# TOOLS.md',
    '',
    'Approved tools for this workspace:',
    '',
    '- `read_file` / `write_file` — workspace edits',
    '- `run_terminal_cmd` — sandboxed commands',
    '- `web_search` — when explicitly needed',
  ].join('\n'),
  identity: [
    '# IDENTITY.md',
    '',
    'Display name: Hermes Agent',
    'Workspace role: strategy & planning assistant',
  ].join('\n'),
  user: [
    '# USER.md',
    '',
    'Primary human: internal operator',
    'Preferred language: zh-CN',
    'Timezone: Asia/Shanghai',
  ].join('\n'),
  heartbeat: [
    '# HEARTBEAT.md',
    '',
    'Last ping: OK · scheduler idle',
  ].join('\n'),
};

function mkHermesFields(sectionId, pairs) {
  const prefix = sectionId.toUpperCase().replace(/-/g, '_');
  return pairs.map(([label, key, type = 'text', val = '', ph = '']) => ({
    label,
    key,
    type,
    value: val,
    placeholder: ph,
    yamlKey: `${prefix}.${String(key).toUpperCase()}`,
  }));
}

const HERMES_CFG_FIELDS = {
  bedrock: [
    { label: '区域', key: 'region', type: 'text', value: 'us-east-1', placeholder: '', yamlKey: 'BEDROCK.REGION' },
    { label: '启用', key: 'enabled', type: 'toggle', value: false, placeholder: '', yamlKey: 'BEDROCK.ENABLED' },
    { label: '提供商过滤', key: 'provider_filter', type: 'text', value: '', placeholder: '逗号分隔', yamlKey: 'BEDROCK.PROVIDER_FILTER' },
    { label: '刷新间隔（秒）', key: 'refresh_interval', type: 'number', value: 3600, placeholder: '', yamlKey: 'BEDROCK.REFRESH_INTERVAL' },
    { label: '护栏 ID', key: 'guardrail_id', type: 'text', value: '', placeholder: '', yamlKey: 'BEDROCK.GUARDRAIL_IDENTIFIER' },
    { label: '护栏版本', key: 'guardrail_version', type: 'text', value: '', placeholder: '', yamlKey: 'BEDROCK.GUARDRAIL_VERSION' },
    { label: '流处理模式', key: 'stream_mode', type: 'text', value: 'async', placeholder: '', yamlKey: 'BEDROCK.STREAM_PROCESSING_MODE' },
    { label: '追踪', key: 'trace', type: 'toggle', value: false, placeholder: '', yamlKey: 'BEDROCK.TRACE' },
  ],
  general: mkHermesFields('general', [
    ['日志级别', 'log_level', 'text', 'info'],
    ['运行环境', 'env', 'text', 'production'],
    ['调试', 'debug', 'toggle', false],
    ['启用指标', 'metrics_enabled', 'toggle', true],
    ['关闭超时（秒）', 'shutdown_timeout', 'number', 30],
    ['特性开关', 'feature_flags', 'text', '', '逗号分隔'],
    ['工作区根目录', 'workspace_root', 'text', '~/.hermes/workspace'],
    ['最大工作进程', 'max_workers', 'number', 4],
    ['配置热重载', 'hot_reload', 'toggle', false],
  ]),
  agent: mkHermesFields('agent', [
    ['默认模型', 'default_model', 'text', 'claude-sonnet-4'],
    ['温度', 'temperature', 'text', '0.7'],
    ['最大 Token', 'max_tokens', 'number', 8192],
    ['流式输出', 'streaming', 'toggle', true],
    ['工具调用', 'tool_use', 'toggle', true],
    ['停止序列', 'stop_sequences', 'text', '', '逗号分隔'],
    ['上下文窗口', 'context_window', 'number', 200000],
    ['重试次数', 'retry_limit', 'number', 3],
    ['会话隔离', 'session_isolation', 'toggle', false],
  ]),
  terminal: mkHermesFields('terminal', [
    ['Shell', 'shell', 'text', '/bin/zsh'],
    ['PTY 行数', 'pty_rows', 'number', 24],
    ['PTY 列数', 'pty_cols', 'number', 120],
    ['回滚行数', 'scrollback', 'number', 5000],
    ['选中即复制', 'copy_on_select', 'toggle', true],
    ['括号粘贴', 'bracketed_paste', 'toggle', true],
  ]),
  display: mkHermesFields('display', [
    ['主题', 'theme', 'text', 'dark'],
    ['字体', 'font_family', 'text', 'JetBrains Mono'],
    ['字号', 'font_size', 'number', 13],
    ['行高', 'line_height', 'text', '1.45'],
    ['最小宽度', 'min_width', 'number', 960],
    ['密度', 'density', 'text', 'comfortable'],
  ]),
  delegation: mkHermesFields('delegation', [
    ['启用', 'enabled', 'toggle', true],
    ['最大深度', 'max_depth', 'number', 5],
    ['审批模式', 'approval_mode', 'text', 'auto'],
    ['超时（秒）', 'timeout_seconds', 'number', 120],
  ]),
  memory: mkHermesFields('memory', [
    ['后端', 'backend', 'text', 'sqlite'],
    ['最大条目', 'max_entries', 'number', 10000],
    ['保留天数', 'ttl_days', 'number', 30],
    ['嵌入模型', 'embed_model', 'text', 'text-embedding-3-small'],
    ['压缩历史', 'compress_old', 'toggle', true],
  ]),
  compression: mkHermesFields('compression', [
    ['算法', 'algorithm', 'text', 'gzip'],
    ['级别', 'level', 'number', 6],
    ['最小字节数', 'min_bytes', 'number', 512],
    ['字典训练', 'dict_training', 'toggle', false],
    ['分块大小', 'chunk_size', 'number', 65536],
  ]),
  security: mkHermesFields('security', [
    ['密钥后端', 'secrets_backend', 'text', 'keychain'],
    ['TLS 校验', 'tls_verify', 'toggle', true],
    ['允许主机', 'allowed_hosts', 'text', '*.amazonaws.com', '逗号分隔'],
    ['沙箱', 'sandbox', 'toggle', true],
    ['审计日志', 'audit_log', 'toggle', true],
    ['API Token 有效期（秒）', 'api_token_ttl', 'number', 3600],
  ]),
  browser: mkHermesFields('browser', [
    ['无头模式', 'headless', 'toggle', true],
    ['视口宽度', 'viewport_width', 'number', 1280],
    ['视口高度', 'viewport_height', 'number', 720],
    ['User-Agent', 'user_agent', 'text', 'HermesBrowser/1.0'],
    ['代理地址', 'proxy_url', 'text', '', '可选'],
  ]),
  voice: mkHermesFields('voice', [
    ['输入设备', 'input_device', 'text', 'default'],
    ['输出设备', 'output_device', 'text', 'default'],
    ['采样率', 'sample_rate', 'number', 48000],
    ['回声消除', 'echo_cancel', 'toggle', true],
    ['噪声抑制', 'noise_suppress', 'toggle', true],
  ]),
  tts: mkHermesFields('tts', [
    ['引擎', 'engine', 'text', 'elevenlabs'],
    ['音色 ID', 'voice_id', 'text', ''],
    ['语速', 'speed', 'text', '1.0'],
    ['格式', 'format', 'text', 'mp3'],
    ['缓存目录', 'cache_dir', 'text', '~/.hermes/cache/tts'],
    ['单块最大字符', 'max_chunk_chars', 'number', 1200],
  ]),
  stt: mkHermesFields('stt', [
    ['引擎', 'engine', 'text', 'whisper'],
    ['语言', 'language', 'text', 'zh'],
    ['模型', 'model', 'text', 'large-v3'],
    ['VAD 灵敏度', 'vad', 'number', 2],
    ['实时', 'realtime', 'toggle', false],
  ]),
  logging: mkHermesFields('logging', [
    ['级别', 'level', 'text', 'info'],
    ['格式', 'format', 'text', 'json'],
    ['输出', 'output', 'text', 'stderr'],
    ['包含追踪', 'include_trace', 'toggle', false],
    ['脱敏个人信息', 'redact_pii', 'toggle', true],
    ['单文件上限（MB）', 'max_file_mb', 'number', 64],
  ]),
  curator: mkHermesFields('curator', [
    ['启用', 'enabled', 'toggle', true],
    ['索引路径', 'index_path', 'text', '~/.hermes/curator'],
    ['监听 Glob', 'watch_glob', 'text', '**/*.md'],
  ]),
  kanban: mkHermesFields('kanban', [
    ['看板路径', 'board_path', 'text', '~/.hermes/kanban'],
    ['默认泳道', 'default_lane', 'text', 'todo'],
  ]),
  model_catalog: mkHermesFields('model_catalog', [
    ['刷新间隔（小时）', 'refresh_hours', 'number', 24],
    ['镜像地址', 'mirror_url', 'text', '', '可选'],
    ['严格 semver', 'strict_semver', 'toggle', true],
  ]),
  sessions: mkHermesFields('sessions', [
    ['持久化', 'persist', 'toggle', true],
    ['最大会话数', 'max_sessions', 'number', 50],
    ['空闲超时（分钟）', 'idle_minutes', 'number', 60],
  ]),
  tool_loop_guardrails: mkHermesFields('tool_loop_guardrails', [
    ['最大迭代次数', 'max_iterations', 'number', 25],
    ['出错即停', 'stop_on_error', 'toggle', true],
  ]),
  tool_output: mkHermesFields('tool_output', [
    ['截断行数', 'truncate_lines', 'number', 400],
    ['默认展开', 'expand_default', 'toggle', false],
  ]),
  updates: mkHermesFields('updates', [
    ['通道', 'channel', 'text', 'stable'],
    ['启动时检查', 'check_on_start', 'toggle', true],
  ]),
};

function escapeHtmlCfg(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getAgentWorkspaceDir(inst) {
  const slug = inst.id.replace(/^lhins-/, 'agent-');
  return `/Users/huaqing-pm/.easyclaw/workspace-${slug}`;
}

function getAgentWorkspaceFileContent(inst, fileId) {
  const key = `${inst.id}:${fileId}`;
  if (agentWorkspaceUi.drafts[key] !== undefined) return agentWorkspaceUi.drafts[key];
  return AGENT_WORKSPACE_DEFAULT_CONTENT[fileId] || '';
}

/** 轻量 Markdown → HTML（原型预览，字段内容可信范围内使用） */
function renderSimpleMarkdown(md) {
  function inline(t) {
    let s = escapeHtmlCfg(t);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return s;
  }
  const lines = String(md).split(/\r?\n/);
  const out = [];
  let olOpen = false;
  function closeOl() {
    if (olOpen) {
      out.push('</ol>');
      olOpen = false;
    }
  }
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      closeOl();
      continue;
    }
    const hm = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (hm) {
      closeOl();
      const lv = hm[1].length;
      out.push(`<h${lv}>${inline(hm[2])}</h${lv}>`);
      continue;
    }
    const olm = trimmed.match(/^(\d+)\.\s+(.+)$/);
    if (olm) {
      if (!olOpen) {
        out.push('<ol>');
        olOpen = true;
      }
      out.push(`<li>${inline(olm[2])}</li>`);
      continue;
    }
    const ulm = trimmed.match(/^[-*]\s+(.+)$/);
    if (ulm) {
      closeOl();
      out.push(`<div class="af-ws-md__bullet"><span class="af-ws-md__bullet-dot" aria-hidden="true">•</span><span>${inline(ulm[1])}</span></div>`);
      continue;
    }
    closeOl();
    out.push(`<p>${inline(trimmed)}</p>`);
  }
  closeOl();
  return out.join('');
}

function renderAgentWorkspaceSettingsTab(inst, mountEl) {
  const el = mountEl || document.getElementById('tab-content');
  if (!el) return;

  if (!AGENT_WORKSPACE_FILES.some(f => f.id === agentWorkspaceUi.selectedFile)) {
    agentWorkspaceUi.selectedFile = 'agents';
  }

  const fileId = agentWorkspaceUi.selectedFile;
  const mode = agentWorkspaceUi.viewMode;
  const dir = getAgentWorkspaceDir(inst);
  const meta = AGENT_WORKSPACE_FILES.find(f => f.id === fileId) || AGENT_WORKSPACE_FILES[0];
  const filename = meta.filename;
  const fullPath = `${dir}/${filename}`;
  const body = getAgentWorkspaceFileContent(inst, fileId);

  const fileListHtml = AGENT_WORKSPACE_FILES.map(f => {
    const active = f.id === fileId ? ' af-ws-file__row--active' : '';
    return `
      <button type="button" class="af-ws-file__row${active}" data-agent-ws-file="${escapeHtmlCfg(f.id)}">
        <span class="af-ws-file__name">${escapeHtmlCfg(f.filename)}</span>
        <span class="af-ws-file__meta">${escapeHtmlCfg(f.sizeLabel)} · ${escapeHtmlCfg(f.mtime)}</span>
      </button>`;
  }).join('');

  const previewOn = mode === 'preview';
  const bodyHtml = previewOn
    ? `<div class="af-ws-md">${renderSimpleMarkdown(body)}</div>`
    : `<textarea class="af-ws-editor" data-agent-ws-editor spellcheck="false">${escapeHtmlCfg(body)}</textarea>`;

  el.innerHTML = `
    <div class="af-ws-settings">
      <aside class="af-ws-settings__files" aria-label="工作区文件">
        <div class="af-ws-settings__files-head">关键文件</div>
        <div class="af-ws-settings__files-list">${fileListHtml}</div>
      </aside>
      <section class="af-ws-settings__preview" aria-label="文件内容">
        <header class="af-ws-settings__toolbar">
          <div class="af-ws-settings__toolbar-left">
            <div class="af-ws-settings__fname">${escapeHtmlCfg(filename)}</div>
            <div class="af-ws-settings__path">${escapeHtmlCfg(fullPath)}</div>
          </div>
          <div class="af-ws-settings__toggle" role="tablist">
            <button type="button" role="tab" class="af-ws-settings__toggle-btn${previewOn ? ' af-ws-settings__toggle-btn--active' : ''}" data-agent-ws-view="preview">预览</button>
            <button type="button" role="tab" class="af-ws-settings__toggle-btn${!previewOn ? ' af-ws-settings__toggle-btn--active' : ''}" data-agent-ws-view="edit">编辑</button>
          </div>
        </header>
        <div class="af-ws-settings__body">${bodyHtml}</div>
      </section>
    </div>
  `;
}

function getHermesToggleValue(sectionId, field) {
  const k = `${sectionId}:${field.key}`;
  if (hermesCfgState.toggles[k] !== undefined) return !!hermesCfgState.toggles[k];
  return !!field.value;
}

function buildHermesYamlSnippet(sectionId) {
  const fields = HERMES_CFG_FIELDS[sectionId] || [];
  const nav = HERMES_CFG_NAV.find(n => n.id === sectionId);
  const head = nav ? nav.label : sectionId;
  const lines = [`# ${head}`, ''];
  fields.forEach(f => {
    const yk = f.yamlKey || `${sectionId}.${f.key}`;
    let v;
    if (f.type === 'toggle') v = getHermesToggleValue(sectionId, f);
    else v = f.value;
    if (f.type === 'toggle') lines.push(`${yk}: ${v ? 'true' : 'false'}`);
    else if (f.type === 'number') lines.push(`${yk}: ${Number(v) || 0}`);
    else lines.push(`${yk}: "${String(v).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`);
  });
  return lines.join('\n');
}

function renderHermesFieldRow(sectionId, f) {
  const yamlKey = f.yamlKey || `${sectionId}.${f.key}`;
  const subLine = `${sectionId} · ${f.label}`;
  if (f.type === 'toggle') {
    const on = getHermesToggleValue(sectionId, f);
    return `
      <div class="af-hcfg-field">
        <div class="af-hcfg-field__meta">
          <div class="af-hcfg-field__title">${escapeHtmlCfg(f.label)}</div>
          <div class="af-hcfg-field__keys"><span>${escapeHtmlCfg(yamlKey)}</span><span>${escapeHtmlCfg(subLine)}</span></div>
        </div>
        <button type="button" class="af-hcfg-toggle${on ? ' af-hcfg-toggle--on' : ''}" data-hermes-toggle="${sectionId}:${f.key}" aria-pressed="${on}"><span class="af-hcfg-toggle__knob"></span></button>
      </div>`;
  }
  const inputType = f.type === 'number' ? 'number' : 'text';
  const val = f.value !== undefined && f.value !== null ? String(f.value) : '';
  return `
    <div class="af-hcfg-field">
      <div class="af-hcfg-field__meta">
        <div class="af-hcfg-field__title">${escapeHtmlCfg(f.label)}</div>
        <div class="af-hcfg-field__keys"><span>${escapeHtmlCfg(yamlKey)}</span><span>${escapeHtmlCfg(subLine)}</span></div>
      </div>
      <input class="af-hcfg-input" type="${inputType}" value="${escapeHtmlCfg(val)}" placeholder="${escapeHtmlCfg(f.placeholder || '')}" readonly />
    </div>`;
}

function renderHermesMainInner(sectionId) {
  const nav = HERMES_CFG_NAV.find(n => n.id === sectionId);
  const fields = HERMES_CFG_FIELDS[sectionId] || [];
  const title = nav ? nav.label : sectionId;
  return `
    <div class="af-hcfg__main-head">
      <h2 class="af-hcfg__main-title">${escapeHtmlCfg(title)}</h2>
      <p class="af-hcfg__main-meta">配置节 ${escapeHtmlCfg(sectionId)} · ~/.HERMES/CONFIG.YAML</p>
    </div>
    <div class="af-hcfg__fields">
      ${fields.map(f => renderHermesFieldRow(sectionId, f)).join('')}
    </div>`;
}

function renderHermesNavButton(n) {
  const q = escapeHtmlCfg(`${n.label} ${n.id}`.toLowerCase());
  const active = hermesCfgState.section === n.id ? ' af-hcfg__nav-item--active' : '';
  return `<button type="button" class="af-hcfg__nav-item${active}" data-hermes-section="${escapeHtmlCfg(n.id)}" data-hermes-section-label="${q}">
    <span class="af-hcfg__nav-item-text">${escapeHtmlCfg(n.label)}</span><span class="af-hcfg__badge">${n.badge}</span>
  </button>`;
}

function refreshHermesConfigTabIfActive() {
  if (currentPage !== 'instance-detail' || !selectedInstanceId) return;
  const inst = findInstance(selectedInstanceId);
  if (!inst) return;
  if (activeTab === 'config') {
    renderConfigTab(inst);
    return;
  }
}


// ============================================================
// 5. Navigation Functions
// ============================================================
function setPage(page, instanceId) {
  currentPage = page;

  // Toggle page panels
  document.querySelectorAll('[data-page-panel]').forEach(panel => {
    panel.classList.toggle('active', panel.dataset.pagePanel === page);
  });

  document.querySelector('.af-layout')?.classList.toggle('af-layout--skills-surface', page === 'skills');

  // Update sidebar active state
  document.querySelectorAll('.af-sidebar__menu-item').forEach(item => {
    item.classList.toggle('af-sidebar__menu-item--active', item.dataset.page === page);
  });

  if (page === 'instance-detail' && instanceId) {
    selectedInstanceId = instanceId;
    agentManageFocusId = null;
    activeTab = 'overview';
    document.querySelectorAll('.af-tabs__item').forEach(t => {
      t.classList.toggle('af-tabs__item--active', t.dataset.tab === 'overview');
    });
    const inst = findInstance(instanceId);
    if (inst) renderInstanceDetail(inst);
  } else if (page === 'fleet') {
    selectedInstanceId = null;
    renderFleetPage();
  } else if (page === 'templates') {
    selectedInstanceId = null;
    renderTemplatesPage();
  } else if (page === 'skills') {
    renderSkillsPage();
  } else if (page === 'categories') {
    renderCategoriesPage();
  } else if (page === 'cat-tag-detail') {
    renderCatTagDetailPage();
  } else if (page === 'analytics') {
    renderAnalyticsPage();
  } else if (page === 'skill-detail') {
    // handled by openSkillDetail(skillId)
  }
}

function setTab(tab) {
  activeTab = tab;
  if (tab === 'agent-manage') {
    agentManageFocusId = selectedInstanceId;
    agentManageSubTab = 'basic-info';
  }
  document.querySelectorAll('.af-tabs__item').forEach(t => {
    t.classList.toggle('af-tabs__item--active', t.dataset.tab === tab);
  });
  const inst = findInstance(selectedInstanceId);
  if (inst) renderTabContent(inst);
}

function refreshCurrentPage() {
  if (currentPage === 'fleet') {
    renderFleetPage();
  } else if (currentPage === 'templates') {
    renderTemplatesPage();
  } else if (currentPage === 'instance-detail' && selectedInstanceId) {
    const inst = findInstance(selectedInstanceId);
    if (inst) renderInstanceDetail(inst);
  } else if (currentPage === 'skills') {
    renderSkillsPage();
  } else if (currentPage === 'categories') {
    renderCategoriesPage();
  } else if (currentPage === 'cat-tag-detail') {
    renderCatTagDetailPage();
  } else if (currentPage === 'analytics') {
    renderAnalyticsPage();
  }
}


// ============================================================
// 6. SVG Chart Helpers
// ============================================================

function renderGauge(value, size = 120, strokeWidth = 10) {
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, value)) / 100;
  const dashOffset = circumference * (1 - progress);

  let color;
  if (value >= 80) color = '#52C41A';
  else if (value >= 50) color = '#FAAD14';
  else color = '#FF4D4F';

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#F3F4F6" stroke-width="${strokeWidth}"/>
    <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${color}" stroke-width="${strokeWidth}"
      stroke-dasharray="${circumference}" stroke-dashoffset="${dashOffset}"
      stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})" style="transition:stroke-dashoffset 0.5s ease;"/>
    <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central"
      font-size="${size * 0.26}" font-weight="700" fill="${color}">${value}</text>
  </svg>`;
}

function renderSparkLine(data, width = 300, height = 80, color = '#3B82F6') {
  if (!data || data.length === 0) return '';
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const padTop = 4;
  const padBottom = 4;
  const usableH = height - padTop - padBottom;
  const stepX = width / (data.length - 1 || 1);

  const points = data.map((v, i) => {
    const x = i * stepX;
    const y = padTop + usableH - ((v - min) / range) * usableH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const linePoints = points.join(' ');
  const areaPoints = `0,${height} ${linePoints} ${((data.length - 1) * stepX).toFixed(1)},${height}`;

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <polygon points="${areaPoints}" fill="${color}" opacity="0.1"/>
    <polyline points="${linePoints}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;
}

function renderBarChart(data, width = 300, height = 160) {
  if (!data || data.length === 0) return '';
  const max = Math.max(...data.map(d => d.value), 1);
  const labelH = 28;
  const barAreaH = height - labelH;
  const barGap = 8;
  const barWidth = (width - barGap * (data.length + 1)) / data.length;

  let bars = '';
  let labels = '';
  data.forEach((d, i) => {
    const x = barGap + i * (barWidth + barGap);
    const barH = (d.value / max) * (barAreaH - 8);
    const y = barAreaH - barH;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${barH.toFixed(1)}" rx="3" fill="${d.color || '#3B82F6'}"/>`;
    bars += `<text x="${(x + barWidth / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle" font-size="10" fill="#6B7280">${formatCost(d.value)}</text>`;
    labels += `<text x="${(x + barWidth / 2).toFixed(1)}" y="${(barAreaH + 16).toFixed(1)}" text-anchor="middle" font-size="10" fill="#9CA3AF">${d.label}</text>`;
  });

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <line x1="0" y1="${barAreaH}" x2="${width}" y2="${barAreaH}" stroke="#E5E7EB" stroke-width="1"/>
    ${bars}
    ${labels}
  </svg>`;
}

/** Token：输入（浅色）堆叠在输出（青色）之上 */
const TOKEN_CHART_COLORS = { input: '#E8DFD4', output: '#14B8A6' };

function renderStackedTokenUsageBars(rows, width = 420, height = 168) {
  if (!rows || rows.length === 0) {
    return `<div style="padding:24px;text-align:center;color:#9CA3AF;font-size:13px;">暂无数据</div>`;
  }
  const labelH = 24;
  const baselineY = height - labelH;
  const chartTop = 6;
  const chartH = baselineY - chartTop;
  const maxStack = Math.max(...rows.map(r => r.input + r.output), 1);
  const n = rows.length;
  const padX = 10;
  const innerW = width - padX * 2;
  const gap = n > 60 ? 1 : n > 30 ? 2 : n > 14 ? 3 : 6;
  const barW = Math.max(2, Math.min(18, (innerW - gap * Math.max(0, n - 1)) / n));
  const totalSpan = n * barW + gap * Math.max(0, n - 1);
  const startX = padX + (innerW - totalSpan) / 2;

  let rects = '';
  rows.forEach((r, i) => {
    const x = startX + i * (barW + gap);
    const totalH = ((r.input + r.output) / maxStack) * chartH;
    const outH = ((r.output) / maxStack) * chartH;
    const inH = ((r.input) / maxStack) * chartH;
    const stackBottom = baselineY - totalH;
    rects += `<rect x="${x.toFixed(2)}" y="${(baselineY - outH).toFixed(2)}" width="${barW.toFixed(2)}" height="${Math.max(outH, 0).toFixed(2)}" rx="1" fill="${TOKEN_CHART_COLORS.output}"/>`;
    rects += `<rect x="${x.toFixed(2)}" y="${stackBottom.toFixed(2)}" width="${barW.toFixed(2)}" height="${Math.max(inH, 0).toFixed(2)}" rx="1" fill="${TOKEN_CHART_COLORS.input}"/>`;
  });

  const labelIndices = [];
  if (n <= 10) {
    for (let i = 0; i < n; i++) labelIndices.push(i);
  } else if (n <= 31) {
    labelIndices.push(0);
    for (let i = 1; i < n - 1; i++) {
      if (i % Math.ceil(n / 6) === 0) labelIndices.push(i);
    }
    labelIndices.push(n - 1);
  } else {
    const step = Math.max(1, Math.floor((n - 1) / 5));
    for (let i = 0; i < n; i += step) labelIndices.push(i);
    if (labelIndices[labelIndices.length - 1] !== n - 1) labelIndices.push(n - 1);
  }
  const uniq = [...new Set(labelIndices)].sort((a, b) => a - b);
  let labels = '';
  uniq.forEach((i) => {
    const x = startX + i * (barW + gap) + barW / 2;
    labels += `<text x="${x.toFixed(1)}" y="${(baselineY + 14).toFixed(1)}" text-anchor="middle" font-size="10" fill="#9CA3AF">${rows[i].date}</text>`;
  });

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" style="max-width:100%;height:auto;display:block;">
    <line x1="${padX}" y1="${baselineY}" x2="${width - padX}" y2="${baselineY}" stroke="#E5E7EB" stroke-width="1"/>
    ${rects}
    ${labels}
  </svg>`;
}

function renderCostLineChart(rows, width = 420, height = 168) {
  if (!rows || rows.length === 0) {
    return `<div style="padding:24px;text-align:center;color:#9CA3AF;font-size:13px;">暂无数据</div>`;
  }
  const labelH = 24;
  const baselineY = height - labelH;
  const chartTop = 8;
  const chartH = baselineY - chartTop - 4;
  const costs = rows.map(r => r.cost);
  const max = Math.max(...costs, 1);
  const min = Math.min(...costs, 0);
  const range = max - min || 1;
  const padX = 10;
  const innerW = width - padX * 2;
  const n = rows.length;
  const stepX = n <= 1 ? 0 : innerW / (n - 1);

  const pts = rows.map((r, i) => {
    const x = padX + i * stepX;
    const y = chartTop + chartH - ((r.cost - min) / range) * chartH;
    return { x, y, cost: r.cost };
  });
  const linePoints = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const dots = pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#FFFFFF" stroke="#3B82F6" stroke-width="2"/>`).join('');

  const labelIndices = [];
  if (n <= 10) {
    for (let i = 0; i < n; i++) labelIndices.push(i);
  } else if (n <= 31) {
    labelIndices.push(0);
    for (let i = 1; i < n - 1; i++) {
      if (i % Math.ceil(n / 6) === 0) labelIndices.push(i);
    }
    labelIndices.push(n - 1);
  } else {
    const step = Math.max(1, Math.floor((n - 1) / 5));
    for (let i = 0; i < n; i += step) labelIndices.push(i);
    if (labelIndices[labelIndices.length - 1] !== n - 1) labelIndices.push(n - 1);
  }
  const uniq = [...new Set(labelIndices)].sort((a, b) => a - b);
  let labels = '';
  uniq.forEach((i) => {
    const x = padX + i * stepX;
    labels += `<text x="${x.toFixed(1)}" y="${(baselineY + 14).toFixed(1)}" text-anchor="middle" font-size="10" fill="#9CA3AF">${rows[i].date}</text>`;
  });

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" style="max-width:100%;height:auto;display:block;">
    <line x1="${padX}" y1="${baselineY}" x2="${width - padX}" y2="${baselineY}" stroke="#E5E7EB" stroke-width="1"/>
    <polyline points="${linePoints}" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
    ${labels}
  </svg>`;
}

function renderUsageChartsMount(inst, selectedDays = 30) {
  const allowed = [7, 30, 90];
  const days = allowed.includes(selectedDays) ? selectedDays : 30;
  const trend = inst.usage.dailyTrend || [];
  const slice = trend.slice(-days);
  const chartW = 440;
  const chartH = 172;

  const rangeBtns = allowed.map(d => `
    <button type="button" class="af-usage-range__btn${d === days ? ' af-usage-range__btn--active' : ''}" data-usage-range="${d}">${d} 天</button>
  `).join('');

  const legend = `
    <div class="af-chart-legend">
      <span class="af-chart-legend__item"><span class="af-chart-legend__swatch" style="background:${TOKEN_CHART_COLORS.input};"></span>输入</span>
      <span class="af-chart-legend__item"><span class="af-chart-legend__swatch" style="background:${TOKEN_CHART_COLORS.output};"></span>输出</span>
    </div>`;

  return `
    <div class="af-usage-charts" data-usage-chart-instance="${escapeHtmlCfg(inst.id)}">
      <div class="af-usage-range">
        <span class="af-usage-range__label">统计周期</span>
        <div class="af-usage-range__btns">${rangeBtns}</div>
      </div>
      <div class="af-chart-grid af-chart-grid--usage">
        <div class="af-chart-container">
          <div class="af-chart-container__title">Token 用量趋势（近 ${days} 天）</div>
          <div class="af-chart-svg-wrap">${renderStackedTokenUsageBars(slice, chartW, chartH)}</div>
          ${legend}
        </div>
        <div class="af-chart-container">
          <div class="af-chart-container__title">${iconSvg('trending-up', 14, '#3B82F6')} 日费用趋势（近 ${days} 天）</div>
          <div class="af-chart-svg-wrap">${renderCostLineChart(slice, chartW, chartH)}</div>
        </div>
      </div>
    </div>
  `;
}


// ============================================================
// 7. Render Functions
// ============================================================

function renderFleetPage() {
  // --- Filter ---
  let filtered = INSTANCES.filter(inst => {
    const searchLower = fleetSearch.toLowerCase();
    const matchSearch = !fleetSearch ||
      inst.name.toLowerCase().includes(searchLower) ||
      inst.employee.name.toLowerCase().includes(searchLower) ||
      inst.id.toLowerCase().includes(searchLower);
    const matchStatus = !fleetStatusFilter || inst.status === fleetStatusFilter;
    const matchDept = !fleetDeptFilter || inst.employee.department === fleetDeptFilter;
    return matchSearch && matchStatus && matchDept;
  });

  // --- Sort ---
  filtered.sort((a, b) => {
    let va, vb;
    switch (fleetSortKey) {
      case 'name':
        va = a.name; vb = b.name;
        return fleetSortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      case 'employee':
        va = a.employee.name; vb = b.employee.name;
        return fleetSortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      case 'department':
        va = a.employee.department; vb = b.employee.department;
        return fleetSortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      case 'status':
        const order = { running: 0, suspended: 1, stopped: 2 };
        va = order[a.status]; vb = order[b.status];
        return fleetSortDir === 'asc' ? va - vb : vb - va;
      case 'lastActive':
        va = a.lastActive; vb = b.lastActive;
        return fleetSortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
      default: // healthScore or numeric
        va = a[fleetSortKey] ?? 0; vb = b[fleetSortKey] ?? 0;
        return fleetSortDir === 'asc' ? va - vb : vb - va;
    }
  });

  // --- Paginate ---
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / FLEET_PAGE_SIZE));
  if (fleetPage > totalPages) fleetPage = totalPages;
  const startIdx = (fleetPage - 1) * FLEET_PAGE_SIZE;
  const pageItems = filtered.slice(startIdx, startIdx + FLEET_PAGE_SIZE);

  // --- Summary Cards ---
  const running = INSTANCES.filter(i => i.status === 'running').length;
  const suspended = INSTANCES.filter(i => i.status === 'suspended').length;
  const stopped = INSTANCES.filter(i => i.status === 'stopped').length;
  const avgHealth = Math.round(INSTANCES.reduce((s, i) => s + i.healthScore, 0) / INSTANCES.length);

  const summaryEl = document.getElementById('fleet-summary-cards');
  if (summaryEl) {
    summaryEl.innerHTML = `
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('server', 14, '#6B7280')} 实例总数</div>
        <div class="af-metric-card__value">${INSTANCES.length}</div>
        <div class="af-metric-card__sub">平均健康评分 ${avgHealth}</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('zap', 14, '#52C41A')} 运行中</div>
        <div class="af-metric-card__value" style="color:#52C41A;">${running}</div>
        <div class="af-metric-card__sub">占比 ${Math.round(running / INSTANCES.length * 100)}%</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('clock', 14, '#FAAD14')} 已暂停</div>
        <div class="af-metric-card__value" style="color:#FAAD14;">${suspended}</div>
        <div class="af-metric-card__sub">需关注</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('x', 14, '#9CA3AF')} 已停止</div>
        <div class="af-metric-card__value" style="color:#9CA3AF;">${stopped}</div>
        <div class="af-metric-card__sub">可回收资源</div>
      </div>
    `;
  }

  // --- Table Body ---
  const tbody = document.getElementById('fleet-table-body');
  if (tbody) {
    if (pageItems.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align:center;padding:40px;color:#9CA3AF;">暂无匹配的实例数据</td></tr>`;
    } else {
      tbody.innerHTML = pageItems.map(inst => {
        const sc = STATUS_CONFIG[inst.status];
        const hClass = getHealthClass(inst.healthScore);
        const cpuPct = Math.min(inst.cpu, 100);
        const memPct = Math.min(inst.mem, 100);
        const cpuColor = cpuPct >= 80 ? '#FF4D4F' : cpuPct >= 50 ? '#FAAD14' : '#52C41A';
        const memColor = memPct >= 80 ? '#FF4D4F' : memPct >= 50 ? '#FAAD14' : '#3B82F6';
        const checked = selectedInstances.has(inst.id);
        return `<tr data-instance-id="${inst.id}">
          <td style="width:32px;"><div class="af-checkbox${checked ? ' af-checkbox--checked' : ''}" data-instance-id="${inst.id}"></div></td>
          <td>
            <div style="display:flex;align-items:center;gap:8px;">
              <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#3B82F6,#8B5CF6);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:600;flex-shrink:0;">${inst.employee.avatar}</div>
              ${inst.employee.name}
            </div>
          </td>
          <td>
            <div class="af-instance-name">
              <strong>${inst.name}</strong>
              <small style="display:block;color:#9CA3AF;font-size:11px;">${inst.id}</small>
            </div>
          </td>
          <td>${inst.employee.department}</td>
          <td>
            <span class="af-badge ${sc.badgeClass}">
              <span class="af-status-dot af-status-dot--${inst.status}"></span>
              ${sc.label}
            </span>
          </td>
          <td><span class="af-health--${hClass}" style="font-weight:600;">${inst.healthScore}</span></td>
          <td><span class="af-badge af-badge--default">${inst.model}</span></td>
          <td>
            <div style="display:flex;flex-direction:column;gap:4px;min-width:100px;">
              <div style="display:flex;align-items:center;gap:6px;font-size:11px;color:#6B7280;">
                <span>CPU</span>
                <div style="flex:1;height:4px;background:#F3F4F6;border-radius:2px;overflow:hidden;">
                  <div style="height:100%;width:${cpuPct}%;background:${cpuColor};border-radius:2px;"></div>
                </div>
                <span style="min-width:28px;text-align:right;">${inst.cpu}%</span>
              </div>
              <div style="display:flex;align-items:center;gap:6px;font-size:11px;color:#6B7280;">
                <span>MEM</span>
                <div style="flex:1;height:4px;background:#F3F4F6;border-radius:2px;overflow:hidden;">
                  <div style="height:100%;width:${memPct}%;background:${memColor};border-radius:2px;"></div>
                </div>
                <span style="min-width:28px;text-align:right;">${inst.mem}%</span>
              </div>
            </div>
          </td>
          <td style="white-space:nowrap;">${inst.lastActive}</td>
          <td><button class="af-btn af-btn--ghost af-btn--sm">查看</button></td>
        </tr>`;
      }).join('');
    }
  }

  // --- Sort header indicators ---
  document.querySelectorAll('.af-table th[data-sort]').forEach(th => {
    const key = th.dataset.sort;
    // Remove old arrow
    const oldArrow = th.querySelector('.sort-arrow');
    if (oldArrow) oldArrow.remove();
    if (key === fleetSortKey) {
      const arrow = document.createElement('span');
      arrow.className = 'sort-arrow';
      arrow.style.cssText = 'margin-left:4px;font-size:10px;';
      arrow.textContent = fleetSortDir === 'asc' ? ' \u2191' : ' \u2193';
      th.appendChild(arrow);
    }
  });

  // --- Pagination ---
  const paginationEl = document.getElementById('fleet-pagination');
  if (paginationEl) {
    const prevDisabled = fleetPage <= 1 ? 'disabled' : '';
    const nextDisabled = fleetPage >= totalPages ? 'disabled' : '';

    let pageButtons = '';
    for (let p = 1; p <= totalPages; p++) {
      const activeClass = p === fleetPage ? 'af-pagination__btn--active' : '';
      pageButtons += `<button class="af-pagination__btn ${activeClass}" data-goto-page="${p}">${p}</button>`;
    }

    paginationEl.innerHTML = `
      <span style="font-size:13px;color:#6B7280;">共 ${totalItems} 条</span>
      <div class="af-pagination__pages">
        <button class="af-pagination__btn" data-goto-page="prev" ${prevDisabled}>${iconSvg('chevron-left', 14)}</button>
        ${pageButtons}
        <button class="af-pagination__btn" data-goto-page="next" ${nextDisabled}>${iconSvg('chevron-right', 14)}</button>
      </div>
    `;
  }

  // --- Info ---
  const infoEl = document.getElementById('fleet-info');
  if (infoEl) {
    const from = totalItems === 0 ? 0 : startIdx + 1;
    const to = Math.min(startIdx + FLEET_PAGE_SIZE, totalItems);
    infoEl.textContent = `显示 ${from} - ${to}，共 ${totalItems} 条`;
  }
  updateBatchBar();
}

function renderInstanceAgentListForManage(focusInst) {
  const wrap = document.getElementById('instance-agent-list');
  if (!wrap) return;
  wrap.innerHTML = INSTANCES.map(inst => {
    const active = inst.id === focusInst.id ? ' af-instance-sidebar__item--active' : '';
    const av = escapeHtmlCfg(inst.employee.avatar || inst.name.charAt(0));
    const mainBadge = inst.isMain
      ? '<span class="af-instance-sidebar__badge-main" title="主智能体">主</span>'
      : '';
    return `
      <button type="button" class="af-instance-sidebar__item${active}" data-select-instance="${escapeHtmlCfg(inst.id)}">
        <span class="af-instance-sidebar__avatar">${av}</span>
        <span class="af-instance-sidebar__info">
          <span class="af-instance-sidebar__name-row">
            <span class="af-instance-sidebar__name">${escapeHtmlCfg(inst.name)}</span>
            ${mainBadge}
          </span>
          <small style="display:block;color:#9CA3AF;font-size:11px;margin-top:2px;">${escapeHtmlCfg(inst.id)}</small>
        </span>
      </button>`;
  }).join('');
}

function renderAgentManageRightHeader(focus) {
  const av = document.getElementById('agent-manage-avatar');
  const nm = document.getElementById('agent-manage-name');
  const desc = document.getElementById('agent-manage-desc');
  const badge = document.getElementById('agent-manage-badge');
  if (av) av.textContent = focus.employee.avatar || focus.employee.name.charAt(0);
  if (nm) nm.textContent = focus.name;
  if (desc) desc.textContent = focus.systemPrompt || '—';
  if (badge) {
    const sc = STATUS_CONFIG[focus.status];
    badge.innerHTML = `<span class="af-badge ${sc.badgeClass}"><span class="af-status-dot af-status-dot--${focus.status}"></span>${sc.label}</span>`;
  }
  const sk = document.querySelector('#tab-content [data-agent-subtab="skills"]');
  if (sk) {
    const n = focus.capabilities && focus.capabilities.skills ? focus.capabilities.skills.length : 0;
    sk.textContent = `技能 (${n})`;
  }
}

function renderAgentManageSubContent(focus) {
  const subEl = document.getElementById('agent-manage-sub-content');
  if (!subEl) return;
  switch (agentManageSubTab) {
    case 'basic-info': renderBasicInfoTab(focus, subEl); break;
    case 'skills': renderCapabilitiesTab(focus, subEl); break;
    case 'settings': renderAgentWorkspaceSettingsTab(focus, subEl); break;
    case 'im-channel': renderChannelsTab(focus, subEl); break;
    case 'scheduled-tasks': renderScheduledTasksTab(focus, subEl); break;
    default: renderBasicInfoTab(focus, subEl);
  }
}

function refreshAgentManageChrome(focus) {
  renderInstanceAgentListForManage(focus);
  renderAgentManageRightHeader(focus);
  renderAgentManageSubContent(focus);
}

function renderAgentManageTab(inst) {
  agentManageFocusId = agentManageFocusId || selectedInstanceId || inst.id;
  const focus = findInstance(agentManageFocusId) || inst;
  agentManageFocusId = focus.id;

  const el = document.getElementById('tab-content');
  if (!el) return;

  const skillCount = focus.capabilities && focus.capabilities.skills ? focus.capabilities.skills.length : 0;
  const subTabs = [
    { id: 'basic-info', label: '基本信息' },
    { id: 'skills', label: `技能 (${skillCount})` },
    { id: 'settings', label: '设定' },
    { id: 'im-channel', label: 'IM 频道' },
    { id: 'scheduled-tasks', label: '定时任务' },
  ];

  el.innerHTML = `
    <div class="af-instance-split">
      <aside class="af-instance-sidebar" aria-label="Agent 列表">
        <div class="af-instance-sidebar__title">我的 Agent</div>
        <div id="instance-agent-list" class="af-instance-sidebar__list"></div>
      </aside>
      <div class="af-instance-pane">
        <header class="af-instance-pane__header">
          <div class="af-instance-pane__identity">
            <div class="af-instance-pane__avatar" id="agent-manage-avatar">—</div>
            <div class="af-instance-pane__identity-text">
              <div class="af-instance-pane__title-row">
                <h2 class="af-instance-pane__name" id="agent-manage-name">—</h2>
                <span id="agent-manage-badge"></span>
                <button type="button" class="af-instance-pane__more" aria-label="更多" title="更多">
                  <span class="af-icon" data-icon="more-horizontal"></span>
                </button>
              </div>
              <p class="af-instance-pane__desc" id="agent-manage-desc"></p>
            </div>
          </div>
        </header>
        <div class="af-agent-subtabs">
          ${subTabs.map(t => `
            <div class="af-agent-subtabs__item${agentManageSubTab === t.id ? ' af-agent-subtabs__item--active' : ''}" data-agent-subtab="${t.id}">${t.label}</div>
          `).join('')}
        </div>
        <div id="agent-manage-sub-content"></div>
      </div>
    </div>
  `;
  injectIcons();
  refreshAgentManageChrome(focus);
}

function renderInstanceDetail(instance) {
  const nameEl = document.getElementById('detail-instance-name');
  if (nameEl) nameEl.textContent = instance.name;

  const badgeEl = document.getElementById('detail-status-badge');
  const sc = STATUS_CONFIG[instance.status];
  if (badgeEl) {
    badgeEl.innerHTML = `<span class="af-badge ${sc.badgeClass}"><span class="af-status-dot af-status-dot--${instance.status}"></span>${sc.label}</span>`;
  }

  // Show/hide action buttons based on status
  const suspendBtn = document.querySelector('[data-action="suspend"]');
  const restartBtn = document.querySelector('[data-action="restart"]');
  const terminateBtn = document.querySelector('[data-action="terminate"]');
  if (suspendBtn) suspendBtn.style.display = instance.status === 'running' ? '' : 'none';
  if (restartBtn) restartBtn.style.display = instance.status !== 'running' ? '' : 'none';
  if (terminateBtn) terminateBtn.style.display = instance.status !== 'stopped' ? '' : 'none';

  renderTabContent(instance);
}

function renderTabContent(inst) {
  switch (activeTab) {
    case 'overview': renderOverviewTab(inst); break;
    case 'config': renderConfigTab(inst); break;
    case 'capabilities': renderCapabilitiesTab(inst); break;
    case 'channels': renderChannelsTab(inst); break;
    case 'environment': renderEnvironmentTab(inst); break;
    case 'usage': renderUsageTab(inst); break;
    case 'agent-manage': renderAgentManageTab(inst); break;
    default: renderOverviewTab(inst);
  }
}

function renderOverviewTab(inst) {
  const el = document.getElementById('tab-content');
  if (!el) return;

  const fleetAgentTotal = INSTANCES.length;
  const fleetAgentActive = INSTANCES.filter(i => i.status === 'running').length;
  /** 原型：周环比净增活跃 Agent（演示用） */
  const fleetAgentTrend = 2;
  const quotaOverviewMeta = computeQuotaUsage(inst);

  el.innerHTML = `
    <!-- Quick Metrics -->
    <div class="af-metric-cards" style="margin-bottom:24px;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));">
      <div class="af-metric-card af-metric-card--agent-count">
        <div class="af-metric-card--agent-count__top">
          <div class="af-metric-card--agent-count__icon-wrap" aria-hidden="true">${iconSvg('bot', 18, '#1677FF')}</div>
          <span class="af-metric-card--agent-count__trend">↑ +${fleetAgentTrend}</span>
        </div>
        <div class="af-metric-card--agent-count__value">${fleetAgentActive}</div>
        <div class="af-metric-card--agent-count__sub">活跃 Agent · / ${fleetAgentTotal} 总计</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('bar-chart-2', 14, '#8B5CF6')} 24h Token</div>
        <div class="af-metric-card__value" style="font-size:22px;">${formatTokens(inst.tokens24h)}</div>
        <div class="af-metric-card__sub">消耗量</div>
      </div>
      ${renderQuotaProgressInline(inst, quotaOverviewMeta)}
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('cpu', 14, '#6B7280')} CPU / 内存</div>
        <div class="af-metric-card__value" style="font-size:22px;">${inst.cpu}% <span style="font-size:14px;color:#9CA3AF;">/</span> ${inst.mem}%</div>
        <div class="af-metric-card__sub">使用率</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('wifi', 14, '#22C55E')} 渠道</div>
        <div class="af-metric-card__value" style="font-size:22px;">${inst.activeChannels.length}</div>
        <div class="af-metric-card__sub">已连接</div>
      </div>
    </div>

    <!-- Info Grid -->
    <div class="af-info-grid">
      <div class="af-info-grid__item">
        <span class="af-info-grid__label">实例 ID</span>
        <span class="af-info-grid__value af-info-grid__value--mono">${inst.id}</span>
      </div>
      <div class="af-info-grid__item">
        <span class="af-info-grid__label">Hermes 版本</span>
        <span class="af-info-grid__value af-info-grid__value--mono">${inst.hermesVersion}</span>
      </div>
      <div class="af-info-grid__item">
        <span class="af-info-grid__label">配置模板</span>
        <span class="af-info-grid__value">${inst.configTemplate}</span>
      </div>
      <div class="af-info-grid__item">
        <span class="af-info-grid__label">模型</span>
        <span class="af-info-grid__value">${inst.model}</span>
      </div>
      <div class="af-info-grid__item">
        <span class="af-info-grid__label">创建日期</span>
        <span class="af-info-grid__value">${inst.created}</span>
      </div>
      <div class="af-info-grid__item">
        <span class="af-info-grid__label">运行时长</span>
        <span class="af-info-grid__value">${inst.uptime}</span>
      </div>
    </div>

    <!-- Active Channels -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('wifi', 16)} 活跃渠道</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${inst.activeChannels.length > 0
          ? inst.activeChannels.map(ch => `<div class="af-channel-badge">${iconSvg('check', 12, '#52C41A')} ${ch}</div>`).join('')
          : '<span style="font-size:13px;color:#9CA3AF;">暂无活跃渠道</span>'
        }
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('activity', 16)} 最近活动</div>
      <div class="af-card" style="padding:0;">
        <div class="af-activity">
          ${inst.recentActivity.map(act => `
            <div class="af-activity__item">
              <div class="af-activity__dot" style="background:${act.color};"></div>
              <div class="af-activity__text">${act.text}</div>
              <div class="af-activity__time">${act.time}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderBasicInfoTab(inst, mountEl) {
  const el = mountEl || document.getElementById('tab-content');
  if (!el) return;

  const av = escapeHtmlCfg(inst.employee.avatar || inst.employee.name.charAt(0));
  const desc = inst.systemPrompt ? escapeHtmlCfg(inst.systemPrompt) : '—';

  el.innerHTML = `
    <div class="af-basic-section">
      <div class="af-basic-section__head">
        <span class="af-basic-section__title">${iconSvg('layout', 14, '#6B7280')} 基本信息</span>
        <button type="button" class="af-btn af-btn--default af-btn--sm">${iconSvg('settings', 12)} 编辑</button>
      </div>
      <div class="af-card af-basic-kv">
        <div class="af-basic-kv__row">
          <span class="af-basic-kv__label">头像</span>
          <div class="af-basic-kv__value"><span class="af-basic-kv__avatar">${av}</span></div>
        </div>
        <div class="af-basic-kv__row">
          <span class="af-basic-kv__label">名称</span>
          <span class="af-basic-kv__value">${escapeHtmlCfg(inst.name)}</span>
        </div>
        <div class="af-basic-kv__row af-basic-kv__row--top">
          <span class="af-basic-kv__label">描述</span>
          <span class="af-basic-kv__value af-basic-kv__value--multiline">${desc}</span>
        </div>
        <div class="af-basic-kv__row">
          <span class="af-basic-kv__label">使用模型</span>
          <span class="af-basic-kv__value af-info-grid__value--mono">${escapeHtmlCfg(inst.model)}</span>
        </div>
      </div>
    </div>

    <div class="af-basic-section" style="margin-top:24px;">
      <div class="af-basic-section__head">
        <span class="af-basic-section__title">${iconSvg('hard-drive', 14, '#6B7280')} 系统信息</span>
      </div>
      <div class="af-card af-sys-info-row">
        <div class="af-sys-info-item">
          <span class="af-sys-info-item__label">实例编号</span>
          <span class="af-sys-info-item__value af-info-grid__value--mono">${escapeHtmlCfg(inst.id)}</span>
        </div>
        <div class="af-sys-info-item">
          <span class="af-sys-info-item__label">Hermes 版本</span>
          <span class="af-sys-info-item__value af-info-grid__value--mono">${escapeHtmlCfg(inst.hermesVersion)}</span>
        </div>
        <div class="af-sys-info-item">
          <span class="af-sys-info-item__label">配置模板</span>
          <span class="af-sys-info-item__value">${escapeHtmlCfg(inst.configTemplate)}</span>
        </div>
        <div class="af-sys-info-item">
          <span class="af-sys-info-item__label">创建时间</span>
          <span class="af-sys-info-item__value">${escapeHtmlCfg(inst.created)}</span>
        </div>
        <div class="af-sys-info-item">
          <span class="af-sys-info-item__label">最后活跃</span>
          <span class="af-sys-info-item__value">${escapeHtmlCfg(inst.lastActive)}</span>
        </div>
        <div class="af-sys-info-item">
          <span class="af-sys-info-item__label">运行时长</span>
          <span class="af-sys-info-item__value">${escapeHtmlCfg(inst.uptime)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderConfigTab(_inst, mountEl) {
  const el = mountEl || document.getElementById('tab-content');
  if (!el) return;

  const navSections = HERMES_CFG_NAV.filter(x => x.group === 'sections');
  const navAux = HERMES_CFG_NAV.filter(x => x.group === 'aux');
  const q = hermesCfgState.filter.trim().toLowerCase();

  const mainInner = hermesCfgState.yamlMode
    ? `<textarea class="af-hcfg-yaml" readonly spellcheck="false">${escapeHtmlCfg(buildHermesYamlSnippet(hermesCfgState.section))}</textarea>`
    : `<div class="af-hcfg__main-scroll">${renderHermesMainInner(hermesCfgState.section)}</div>`;

  el.innerHTML = `
    <div class="af-hermes-config">
      <div class="af-hcfg">
        <header class="af-hcfg__toolbar">
          <div class="af-hcfg__toolbar-left">
            <span class="af-hcfg__path">${iconSvg('hard-drive', 15, '#6B7280')}<span title="Hermes 配置文件路径">~/.HERMES/CONFIG.YAML</span></span>
          </div>
          <div class="af-hcfg__toolbar-right">
            <button type="button" class="af-hcfg__icon-btn" title="下载">${iconSvg('download', 15, '#6B7280')}</button>
            <button type="button" class="af-hcfg__icon-btn" title="上传">${iconSvg('upload', 15, '#6B7280')}</button>
            <button type="button" class="af-hcfg__icon-btn" title="刷新">${iconSvg('refresh-cw', 15, '#6B7280')}</button>
            <button type="button" class="af-hcfg__pill${hermesCfgState.yamlMode ? ' af-hcfg__pill--on' : ''}" data-hermes-yaml-toggle>YAML 视图</button>
            <button type="button" class="af-hcfg__save" data-hermes-save>保存</button>
          </div>
        </header>
        <div class="af-hcfg__body">
          <aside class="af-hcfg__sidebar">
            <div class="af-hcfg__sidebar-label">筛选</div>
            <div class="af-hcfg__search-wrap">
              <span class="af-hcfg__search-icon">${iconSvg('search', 14, '#9CA3AF')}</span>
              <input type="search" id="hermes-cfg-filter" class="af-hcfg__search" placeholder="搜索..." autocomplete="off" value="${escapeHtmlCfg(hermesCfgState.filter)}" />
            </div>
            <div class="af-hcfg__sidebar-label">配置分区</div>
            <nav class="af-hcfg__nav">${navSections.map(renderHermesNavButton).join('')}</nav>
            <div class="af-hcfg__sidebar-label af-hcfg__sidebar-label--aux">辅助模块</div>
            <nav class="af-hcfg__nav af-hcfg__nav--aux">${navAux.map(renderHermesNavButton).join('')}</nav>
          </aside>
          <main class="af-hcfg__main">
            ${mainInner}
          </main>
        </div>
      </div>
    </div>
  `;

  requestAnimationFrame(() => {
    document.querySelectorAll('[data-hermes-section]').forEach(btn => {
      const lab = (btn.dataset.hermesSectionLabel || '').toLowerCase();
      btn.style.display = !q || lab.includes(q) ? '' : 'none';
    });
  });
}

function renderCapabilitiesTab(inst, mountEl) {
  const el = mountEl || document.getElementById('tab-content');
  if (!el) return;
  const cap = inst.capabilities || { skills: [], tools: [], mcpServers: [] };

  const skillRows = cap.skills.map(s => `
    <tr>
      <td style="font-weight:500;color:#111827;">${s.name}</td>
      <td><span class="af-badge af-badge--default">${s.category}</span></td>
      <td>${s.source}</td>
      <td style="font-family:var(--font-family-code);">${s.calls}</td>
      <td style="color:#6B7280;">${s.lastUsed}</td>
      <td><div class="af-switch${s.enabled ? ' af-switch--on' : ''}" data-skill-toggle="${s.name}"><div class="af-switch__handle"></div></div></td>
    </tr>
  `).join('');

  const toolRows = cap.tools.map(t => `
    <tr>
      <td style="font-weight:500;color:#111827;font-family:var(--font-family-code);font-size:12px;">${t.name}</td>
      <td><span class="af-badge ${t.type === 'MCP' ? 'af-badge--info' : 'af-badge--default'}">${t.type}</span></td>
      <td style="font-family:var(--font-family-code);">${t.calls}</td>
      <td><span class="af-error-bar"><span class="af-error-bar__fill" style="width:${Math.min(t.errorRate * 8, 100)}%"></span></span>${t.errorRate}%</td>
      <td><div class="af-switch${t.enabled ? ' af-switch--on' : ''}" data-tool-toggle="${t.name}"><div class="af-switch__handle"></div></div></td>
    </tr>
  `).join('');

  const mcpCards = cap.mcpServers.map(m => `
    <div class="af-mcp-card">
      <div class="af-mcp-card__icon">${iconSvg('hard-drive', 18, '#7C3AED')}</div>
      <div class="af-mcp-card__info">
        <div class="af-mcp-card__name">${m.name}</div>
        <div class="af-mcp-card__url">${m.url}</div>
        <div class="af-mcp-card__meta">
          <span class="af-badge ${m.status === 'connected' ? 'af-badge--success' : 'af-badge--error'}">${m.status === 'connected' ? '已连接' : '已断开'}</span>
          <span>${m.toolCount} 个工具</span>
        </div>
      </div>
    </div>
  `).join('');

  el.innerHTML = `
    <!-- Stats -->
    <div class="af-cap-stats">
      <div class="af-cap-stat">
        <div class="af-cap-stat__value">${cap.skills.length}</div>
        <div class="af-cap-stat__label">已启用技能</div>
      </div>
      <div class="af-cap-stat">
        <div class="af-cap-stat__value">${cap.tools.length}</div>
        <div class="af-cap-stat__label">已接入工具</div>
      </div>
      <div class="af-cap-stat">
        <div class="af-cap-stat__value">${cap.mcpServers.length}</div>
        <div class="af-cap-stat__label">MCP 服务器</div>
      </div>
    </div>

    <!-- Skills Table -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('zap', 14, '#3B82F6')} 已启用技能</div>
      <div class="af-table__wrapper">
        <table class="af-table">
          <thead><tr><th>名称</th><th>分类</th><th>来源</th><th>调用次数</th><th>最后调用</th><th>状态</th></tr></thead>
          <tbody>${skillRows}</tbody>
        </table>
      </div>
    </div>

    <!-- Tools Table -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('tool', 14, '#10B981')} 已接入工具</div>
      <div class="af-table__wrapper">
        <table class="af-table">
          <thead><tr><th>工具名</th><th>类型</th><th>调用次数</th><th>错误率</th><th>状态</th></tr></thead>
          <tbody>${toolRows}</tbody>
        </table>
      </div>
    </div>

    <!-- MCP Servers -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('hard-drive', 14, '#7C3AED')} MCP 服务器</div>
      <div class="af-mcp-grid">${mcpCards}</div>
    </div>
  `;
}

function buildChannelDetailHtml(c) {
  const agents = Array.isArray(c.agents) ? c.agents : [];
  const agentRows = agents.map(a => `
    <div class="af-channel-agent-row" data-channel-agent-row data-agent-name="${escapeHtmlCfg(a.name)}">
      <span class="af-channel-agent-row__logo">${escapeHtmlCfg(a.avatar)}</span>
      <span class="af-channel-agent-row__name">${escapeHtmlCfg(a.name)}</span>
      <button type="button" class="af-btn af-btn--default af-btn--sm" data-channel-agent-disconnect>断开连接</button>
    </div>
  `).join('');
  return `
    <div class="af-channel-detail__agents-head">已绑定智能体</div>
    ${agents.length
      ? `<div class="af-channel-detail__agents">${agentRows}</div>`
      : '<p class="af-channel-detail__empty">该渠道暂无绑定的智能体。</p>'}
  `;
}

function bindChannelSplitHandlers(root, inst) {
  const split = root.querySelector('[data-af-channel-split]');
  const detailMount = split?.querySelector('[data-af-channel-detail]');
  if (!split || !detailMount) return;
  const chList = inst.channels?.list || [];

  function findChannel(name) {
    return chList.find(c => c.name === name);
  }

  function setMasterActive(name) {
    split.querySelectorAll('[data-channel-master]').forEach((btn) => {
      btn.classList.toggle('af-channel-master-card--active', btn.dataset.channelMaster === name);
    });
  }

  function updateMasterAgentCount(channelName, count) {
    const btn = [...split.querySelectorAll('[data-channel-master]')].find((b) => b.dataset.channelMaster === channelName);
    if (!btn) return;
    const elCount = btn.querySelector('[data-channel-agent-count]');
    if (elCount) elCount.textContent = String(count);
  }

  function renderDetail(name) {
    const c = findChannel(name);
    if (!detailMount || !c) return;
    split.dataset.selectedChannel = name;
    detailMount.innerHTML = buildChannelDetailHtml(c);
    setMasterActive(name);
  }

  split.addEventListener('click', (e) => {
    const masterBtn = e.target.closest('[data-channel-master]');
    if (masterBtn && split.contains(masterBtn)) {
      renderDetail(masterBtn.dataset.channelMaster);
      return;
    }
    const discBtn = e.target.closest('[data-channel-agent-disconnect]');
    if (!discBtn || !detailMount.contains(discBtn)) return;
    const row = discBtn.closest('[data-channel-agent-row]');
    const agentName = row?.dataset.agentName;
    const chName = split.dataset.selectedChannel;
    const ch = findChannel(chName);
    if (!ch || !agentName || !row) return;
    ch.agents = (ch.agents || []).filter((a) => a.name !== agentName);
    row.remove();
    updateMasterAgentCount(chName, ch.agents.length);
    const listEl = detailMount.querySelector('.af-channel-detail__agents');
    if (ch.agents.length === 0 && listEl) {
      listEl.remove();
      const empty = document.createElement('p');
      empty.className = 'af-channel-detail__empty';
      empty.textContent = '该渠道暂无绑定的智能体。';
      detailMount.appendChild(empty);
    }
  });
}

function renderChannelsTab(inst, mountEl) {
  const el = mountEl || document.getElementById('tab-content');
  if (!el) return;
  const ch = inst.channels || { list: [], alerts: [] };

  const connected = ch.list.filter((c) => c.status === 'connected');
  const defaultChannel = connected[0];
  const masterCards = connected.map((c) => {
    const agents = c.agents || [];
    const active = defaultChannel && c.name === defaultChannel.name ? ' af-channel-master-card--active' : '';
    return `
      <button type="button" class="af-channel-master-card${active}" data-channel-master="${escapeHtmlCfg(c.name)}">
        <span class="af-channel-master-card__logo">${CHANNEL_ICONS[c.name] || '📱'}</span>
        <div class="af-channel-master-card__body">
          <div class="af-channel-master-card__title">${escapeHtmlCfg(c.name)}</div>
          <div class="af-channel-master-card__foot">
            <span class="af-channel-master-card__count">已绑定 <strong data-channel-agent-count>${agents.length}</strong> 个智能体</span>
          </div>
        </div>
      </button>
    `;
  }).join('');

  const splitHtml = connected.length
    ? `
    <div class="af-channel-split" data-af-channel-split data-selected-channel="${escapeHtmlCfg(defaultChannel.name)}">
      <div class="af-channel-split__master">
        ${masterCards}
      </div>
      <div class="af-channel-split__detail">
        <div data-af-channel-detail>${buildChannelDetailHtml(defaultChannel)}</div>
      </div>
    </div>`
    : `
    <div class="af-channel-split af-channel-split--empty" data-af-channel-split>
      <div class="af-channel-split__empty-pane">
        <p class="af-channel-split__empty-title">暂无已连接渠道</p>
        <p class="af-channel-split__empty-text">接入并启用 IM 渠道后，将在此处显示连接卡片与绑定的智能体。</p>
      </div>
    </div>`;

  // Message chart - grouped bar for 7 days
  const days = ['周一','周二','周三','周四','周五','周六','周日'];
  const colors = ['#3B82F6','#8B5CF6','#10B981','#F59E0B','#EF4444','#06B6D4'];
  const maxMsg = Math.max(...ch.list.flatMap(c => c.dailyMessages || [])) || 1;

  const barChart = `
    <div class="af-grouped-bar">
      ${days.map((_, di) => `
        <div class="af-grouped-bar__day">
          ${ch.list.map((c, ci) => `<div class="af-grouped-bar__col" style="height:${((c.dailyMessages[di]||0)/maxMsg)*100}%;background:${colors[ci % colors.length]};"></div>`).join('')}
        </div>
      `).join('')}
    </div>
    <div class="af-grouped-bar__labels">${days.map(d => `<span>${d}</span>`).join('')}</div>
    <div style="display:flex;gap:12px;margin-top:10px;flex-wrap:wrap;">
      ${ch.list.map((c, ci) => `<span style="display:flex;align-items:center;gap:4px;font-size:11px;color:#6B7280;"><span style="width:8px;height:8px;border-radius:2px;background:${colors[ci % colors.length]};"></span>${c.name}</span>`).join('')}
    </div>
  `;

  const alertsHtml = ch.alerts.map(a => `
    <div class="af-channel-alert">
      <span class="af-channel-alert__icon">${iconSvg('alert-triangle', 14, a.level === 'error' ? '#FF4D4F' : '#FAAD14')}</span>
      <span class="af-channel-alert__text"><strong>${a.channel}</strong>: ${a.message}</span>
      <span class="af-channel-alert__time">${a.time}</span>
    </div>
  `).join('');

  el.innerHTML = `
    <!-- Channel master-detail -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('message-square', 14, '#3B82F6')} 已连接渠道 (${connected.length})</div>
      ${splitHtml}
    </div>

    <!-- Message Stats -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('bar-chart', 14, '#10B981')} 7 日消息统计</div>
      <div class="af-card" style="padding:16px 20px;">${barChart}</div>
    </div>

    ${alertsHtml ? `
    <div class="af-section">
      <div class="af-section__title">${iconSvg('alert-triangle', 14, '#FAAD14')} 渠道告警</div>
      ${alertsHtml}
    </div>` : ''}
  `;

  bindChannelSplitHandlers(el, inst);
}

function renderScheduledTasksTab(inst, mountEl) {
  const el = mountEl || document.getElementById('tab-content');
  if (!el) return;

  const tasks = [
    { name: '日报汇总', cron: '0 9 * * 1-5', enabled: true, lastRun: '今天 09:00', nextRun: '明天 09:00' },
    { name: '备份会话摘要', cron: '0 2 * * *', enabled: true, lastRun: '今天 02:00', nextRun: '明天 02:00' },
    { name: '健康检查', cron: '*/15 * * * *', enabled: false, lastRun: '—', nextRun: '—' },
  ];

  el.innerHTML = `
    <div class="af-section">
      <div class="af-section__title">${iconSvg('clock', 14)} 定时任务</div>
      <div class="af-card" style="padding:0;">
        <div class="af-table__wrapper" style="border:none;border-radius:8px;">
          <table class="af-table af-table--plain">
            <thead>
              <tr>
                <th>任务名称</th>
                <th>Cron</th>
                <th>状态</th>
                <th>上次执行</th>
                <th>下次执行</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              ${tasks.map(t => `
                <tr>
                  <td style="font-weight:500;color:#111827;">${t.name}</td>
                  <td style="font-family:var(--font-family-code);font-size:12px;">${t.cron}</td>
                  <td><span class="af-badge ${t.enabled ? 'af-badge--success' : 'af-badge--default'}">${t.enabled ? '启用' : '停用'}</span></td>
                  <td>${t.lastRun}</td>
                  <td>${t.nextRun}</td>
                  <td><button type="button" class="af-btn af-btn--default af-btn--sm">编辑</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <p style="font-size:12px;color:#9CA3AF;margin-top:12px;">以下为原型示例数据，展示与当前实例「${escapeHtmlCfg(inst.name)}」的关联。</p>
    </div>
  `;
}

/** 环境 · 工作区文件列表（原型，与文件浏览器 UI 一致） */
const ENV_WORKSPACE_FILES = [
  { type: 'dir', name: 'workspace/', size: '—', mtime: '刚刚' },
  { type: 'dir', name: 'memory/', size: '—', mtime: '2 分钟前' },
  { type: 'file', name: 'MEMORY.md', size: '2.8 MB', mtime: '2026-02-10 14:29' },
  { type: 'file', name: 'context.yaml', size: '856 B', mtime: '刚刚' },
  { type: 'file', name: 'preferences.json', size: '1.2 KB', mtime: '15 分钟前' },
  { type: 'dir', name: 'files/', size: '—', mtime: '1 小时前' },
  { type: 'file', name: 'sales-q4.csv', size: '428 KB', mtime: '2026-02-08 09:12' },
  { type: 'file', name: 'analysis.json', size: '64 KB', mtime: '2 分钟前' },
  { type: 'dir', name: 'charts/', size: '—', mtime: '昨天' },
  { type: 'file', name: 'revenue_trend.png', size: '312 KB', mtime: '2026-02-09 16:40' },
  { type: 'dir', name: 'output/', size: '—', mtime: '3 小时前' },
  { type: 'file', name: 'Q4_Sales_Analysis.pdf', size: '4.1 MB', mtime: '2026-02-10 11:05' },
];

function buildEnvironmentOverviewHtml(inst) {
  const metrics = [
    { label: 'CPU', value: inst.cpu, icon: 'cpu' },
    { label: '内存', value: inst.mem, icon: 'hard-drive' },
    { label: '磁盘', value: inst.disk, icon: 'hard-drive' },
    { label: '网络', value: inst.network, icon: 'wifi' },
  ];

  const stateColors = {
    created: '#3B82F6',
    running: '#52C41A',
    suspended: '#FAAD14',
    stopped: '#9CA3AF',
  };

  return `
    <!-- Resource Gauges -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('activity', 16)} 资源使用</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:16px;">
        ${metrics.map(m => `
          <div class="af-card" style="display:flex;flex-direction:column;align-items:center;padding:20px;">
            ${renderGauge(m.value, 100, 8)}
            <div style="margin-top:8px;font-size:13px;font-weight:500;color:#374151;">${m.label}</div>
            <div style="font-size:11px;color:#9CA3AF;">${m.value}% / 限制 ${inst.resourceLimits[m.label === 'CPU' ? 'cpu' : m.label === '内存' ? 'memory' : m.label === '磁盘' ? 'disk' : 'cpu']}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Container Info -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('hard-drive', 16)} 容器信息</div>
      <div class="af-info-grid">
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">容器 ID</span>
          <span class="af-info-grid__value af-info-grid__value--mono">${inst.containerId}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">镜像</span>
          <span class="af-info-grid__value af-info-grid__value--mono">${inst.containerImage}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">运行时</span>
          <span class="af-info-grid__value">${inst.containerRuntime}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">内网 IP</span>
          <span class="af-info-grid__value af-info-grid__value--mono">${inst.containerIP}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">CPU 限制</span>
          <span class="af-info-grid__value">${inst.resourceLimits.cpu}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">内存限制</span>
          <span class="af-info-grid__value">${inst.resourceLimits.memory}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">磁盘限制</span>
          <span class="af-info-grid__value">${inst.resourceLimits.disk}</span>
        </div>
        <div class="af-info-grid__item">
          <span class="af-info-grid__label">运行时长</span>
          <span class="af-info-grid__value">${inst.uptime}</span>
        </div>
      </div>
    </div>

    <!-- Lifecycle Timeline -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('clock', 16)} 生命周期</div>
      <div class="af-card" style="padding:20px 20px 0 20px;">
        <div class="af-timeline">
          ${inst.lifecycle.map(ev => `
            <div class="af-timeline__item">
              <div class="af-timeline__dot" style="background:${stateColors[ev.state] || '#9CA3AF'};"></div>
              <div>
                <div class="af-timeline__content">
                  <span class="af-badge ${STATUS_CONFIG[ev.state] ? STATUS_CONFIG[ev.state].badgeClass : 'af-badge--default'}" style="font-size:11px;margin-right:6px;">
                    ${STATUS_CONFIG[ev.state] ? STATUS_CONFIG[ev.state].label : ev.state}
                  </span>
                  ${ev.note}
                </div>
                <div class="af-timeline__time">${ev.time} &middot; ${ev.actor}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <!-- Extra Packages -->
    <div class="af-section">
      <div class="af-section__title">${iconSvg('terminal', 16)} 扩展包</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${inst.extraPackages.length > 0
          ? inst.extraPackages.map(pkg => `<span class="af-badge af-badge--default" style="font-family:var(--font-family-code);font-size:12px;">${pkg}</span>`).join('')
          : '<span style="font-size:13px;color:#9CA3AF;">未安装扩展包</span>'
        }
      </div>
    </div>
  `;
}

function buildEnvironmentTerminalHtml(inst) {
  const shellHint = escapeHtmlCfg(inst.containerImage || 'hermes/ml:latest');
  return `
    <div class="af-section">
      <div class="af-section__title">${iconSvg('terminal', 16)} 终端</div>
      <div class="af-env-terminal">
        <div class="af-env-terminal__head">
          <span class="af-env-terminal__badge">bash</span>
          <span class="af-env-terminal__path">/workspace</span>
          <span class="af-env-terminal__hint">原型占位 · 容器内 Shell</span>
        </div>
        <div class="af-env-terminal__scroll" tabindex="0">
<pre class="af-env-terminal__pre"><span class="af-env-terminal__muted"># Hermes Agent 运行时 · 示例输出</span>
<span class="af-env-terminal__prompt">$</span> uname -a
Linux ${escapeHtmlCfg(inst.containerId || 'ctr')} 6.1.0-gvisor #1 SMP x86_64 GNU/Linux

<span class="af-env-terminal__prompt">$</span> df -h /workspace
Filesystem      Size  Used Avail Use% Mounted on
overlay          30G   12G   17G  42% /workspace

<span class="af-env-terminal__prompt">$</span> echo $IMAGE
${shellHint}

<span class="af-env-terminal__prompt">$</span><span class="af-env-terminal__cursor">▋</span></pre>
        </div>
        <div class="af-env-terminal__footer">
          <label class="af-env-terminal__input-wrap">
            <span class="af-env-terminal__prompt">$</span>
            <input type="text" class="af-env-terminal__input" readonly placeholder="在此输入命令（原型仅展示）" autocomplete="off" spellcheck="false" />
          </label>
        </div>
      </div>
      <p style="font-size:12px;color:#9CA3AF;margin-top:12px;">终端为交互占位界面，连接真实容器后可在此执行命令。</p>
    </div>
  `;
}

function buildEnvironmentFilesHtml() {
  const rows = ENV_WORKSPACE_FILES.map((f) => {
    const icon = f.type === 'dir'
      ? iconSvg('folder', 16, '#CA8A04')
      : iconSvg('file', 16, '#64748B');
    return `
      <tr>
        <td>
          <span class="af-env-files__name-cell">
            <span class="af-env-files__icon" aria-hidden="true">${icon}</span>
            <span class="af-env-files__name">${escapeHtmlCfg(f.name)}</span>
          </span>
        </td>
        <td>${escapeHtmlCfg(f.size)}</td>
        <td>${escapeHtmlCfg(f.mtime)}</td>
      </tr>
    `;
  }).join('');
  return `
    <div class="af-section">
      <div class="af-section__title">${iconSvg('hard-drive', 16)} 文件浏览器 — /workspace</div>
      <div class="af-card" style="padding:0;overflow:hidden;">
        <div class="af-table__wrapper" style="border:none;border-radius:8px;">
          <table class="af-table af-table--plain af-env-files-table">
            <thead>
              <tr>
                <th>名称</th>
                <th style="width:120px;">大小</th>
                <th style="width:200px;">修改时间</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
      <p style="font-size:12px;color:#9CA3AF;margin-top:12px;">以上为原型示例目录结构，实际列表以容器挂载为准。</p>
    </div>
  `;
}

function renderEnvironmentTab(inst) {
  const el = document.getElementById('tab-content');
  if (!el) return;

  const envSubTabs = [
    { id: 'env-overview', label: '概览' },
    { id: 'env-terminal', label: '终端' },
    { id: 'env-files', label: '文件目录' },
  ];

  el.innerHTML = `
    <div class="af-agent-subtabs af-env-subtabs">
      ${envSubTabs.map((t) => `
        <div class="af-agent-subtabs__item${environmentSubTab === t.id ? ' af-agent-subtabs__item--active' : ''}" data-env-subtab="${t.id}">${t.label}</div>
      `).join('')}
    </div>
    <div class="af-env-panel-wrap">
      <div class="af-env-panel${environmentSubTab === 'env-overview' ? ' af-env-panel--active' : ''}" data-env-panel="env-overview">${buildEnvironmentOverviewHtml(inst)}</div>
      <div class="af-env-panel${environmentSubTab === 'env-terminal' ? ' af-env-panel--active' : ''}" data-env-panel="env-terminal">${buildEnvironmentTerminalHtml(inst)}</div>
      <div class="af-env-panel${environmentSubTab === 'env-files' ? ' af-env-panel--active' : ''}" data-env-panel="env-files">${buildEnvironmentFilesHtml()}</div>
    </div>
  `;
}

function computeQuotaUsage(inst) {
  const u = inst.usage;
  const totalCost = u.monthlyCost.token + u.monthlyCost.compute + u.monthlyCost.storage;
  const quotaUsedPct = u.monthlyQuota > 0 ? Math.round(totalCost / u.monthlyQuota * 100) : 0;
  const quotaBarColor = quotaUsedPct >= 80 ? '#FF4D4F' : quotaUsedPct >= 50 ? '#FAAD14' : '#52C41A';
  return { u, totalCost, quotaUsedPct, quotaBarColor };
}

function quotaProgressCardContent(meta, opts = {}) {
  const { compactBar } = opts;
  const { u, totalCost, quotaUsedPct, quotaBarColor } = meta;
  const labelFs = compactBar ? '12px' : '13px';
  const pctFs = compactBar ? '13px' : '13px';
  const gapMb = compactBar ? '6px' : '8px';
  const barClass = compactBar ? 'af-quota-bar af-quota-bar--compact' : 'af-quota-bar';
  const exhaustMt = compactBar ? '6px' : '8px';
  const exhaustFs = compactBar ? '11px' : '12px';
  const clockSz = compactBar ? 11 : 12;
  const exhaustLabel = compactBar ? '预计耗尽：' : '预计耗尽日期：';
  return `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:${gapMb};">
          <span style="font-size:${labelFs};color:#374151;line-height:1.35;">已使用 ${formatCost(totalCost)} / ${formatCost(u.monthlyQuota)}</span>
          <span style="font-size:${pctFs};font-weight:600;color:${quotaBarColor};flex-shrink:0;">${quotaUsedPct}%</span>
        </div>
        <div class="${barClass}">
          <div class="af-quota-bar__fill" style="width:${Math.min(quotaUsedPct, 100)}%;background:${quotaBarColor};"></div>
          ${quotaUsedPct > 80 ? `<div class="af-quota-bar__marker" style="left:80%;"></div>` : ''}
        </div>
        ${u.projectedExhaustion
          ? `<div style="margin-top:${exhaustMt};font-size:${exhaustFs};color:#FAAD14;line-height:1.35;">${iconSvg('clock', clockSz, '#FAAD14')} ${exhaustLabel}${u.projectedExhaustion}</div>`
          : `<div style="margin-top:${exhaustMt};font-size:${exhaustFs};color:#9CA3AF;">暂无预计耗尽日期</div>`
        }
  `;
}

/** 概览页指标栅格内的窄配额卡片（替换原「24h 费用」位） */
function renderQuotaProgressInline(inst, meta) {
  const m = meta || computeQuotaUsage(inst);
  const { quotaBarColor } = m;
  return `
      <div class="af-metric-card af-metric-card--quota-inline">
        <div class="af-metric-card__label">${iconSvg('alert-triangle', 14, quotaBarColor)} 配额进度</div>
        ${quotaProgressCardContent(m, { compactBar: true })}
      </div>`;
}

function renderUsageTab(inst) {
  const el = document.getElementById('tab-content');
  if (!el) return;

  const u = inst.usage;
  const totalTokens = u.monthlyTokens.input + u.monthlyTokens.output;
  const quotaMeta = computeQuotaUsage(inst);
  const { totalCost, quotaUsedPct, quotaBarColor } = quotaMeta;

  el.innerHTML = `
    <!-- Summary Metrics -->
    <div class="af-metric-cards" style="margin-bottom:24px;">
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('bar-chart-2', 14, '#3B82F6')} 月度 Token</div>
        <div class="af-metric-card__value">${formatTokens(totalTokens)}</div>
        <div class="af-metric-card__sub">输入 ${formatTokens(u.monthlyTokens.input)} / 输出 ${formatTokens(u.monthlyTokens.output)}</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('trending-up', 14, '#8B5CF6')} 月度费用</div>
        <div class="af-metric-card__value">${formatCost(totalCost)}</div>
        <div class="af-metric-card__sub">Token ${formatCost(u.monthlyCost.token)} + 算力 ${formatCost(u.monthlyCost.compute)} + 存储 ${formatCost(u.monthlyCost.storage)}</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">${iconSvg('alert-triangle', 14, quotaBarColor)} 配额使用</div>
        <div class="af-metric-card__value" style="color:${quotaBarColor};">${quotaUsedPct}%</div>
        <div class="af-metric-card__sub">配额 ${formatCost(u.monthlyQuota)}</div>
      </div>
    </div>

    ${renderUsageChartsMount(inst, 30)}
  `;
}


// ============================================================
// 7b. Templates Page Render
// ============================================================
function renderTemplatesPage() {
  const container = document.getElementById('templates-content');
  if (!container) return;

  const cards = TEMPLATES.map(tpl => {
    const isExpanded = expandedTemplateId === tpl.id;
    return `
      <div class="af-template-card" data-template-id="${tpl.id}" style="${isExpanded ? 'border-color:#3B82F6;' : ''}">
        <div class="af-template-card__header">
          <div class="af-template-card__icon" style="background:${tpl.color}15;">
            ${iconSvg('layout', 22, tpl.color)}
          </div>
          <div>
            <div class="af-template-card__title">${tpl.name}<span class="af-template-card__version">${tpl.version}</span></div>
            <div class="af-template-card__desc">${tpl.description}</div>
          </div>
        </div>
        <div class="af-template-card__footer">
          <span class="af-template-card__tag">${iconSvg('cpu', 10, '#6B7280')} ${tpl.model}</span>
          <span class="af-template-card__tag">T=${tpl.temperature}</span>
          <span class="af-template-card__tag">配额 ¥${tpl.quota}/月</span>
          <span class="af-template-card__count">${tpl.instanceCount} 个实例使用中</span>
        </div>
      </div>
      ${isExpanded ? renderTemplateDetail(tpl) : ''}
    `;
  }).join('');

  container.innerHTML = `<div class="af-template-grid">${cards}</div>`;
}

function renderTemplateDetail(tpl) {
  const skillTags = tpl.skills.map(s => `<span class="af-badge af-badge--default">${s}</span>`).join(' ');
  const toolTags = tpl.tools.map(t => `<span class="af-badge af-badge--info">${t}</span>`).join(' ');
  const versionItems = tpl.versions.map(v => `
    <div class="af-template-detail__version-item">
      <span style="font-weight:600;font-family:var(--font-family-code);">${v.ver}</span>
      <span style="color:#9CA3AF;">${v.date}</span>
      <span>${v.note}</span>
    </div>
  `).join('');

  // Find instances using this template
  const usingInstances = INSTANCES.filter(i => i.configTemplate === tpl.name);
  const instanceList = usingInstances.map(i => `
    <span class="af-badge af-badge--default" style="cursor:pointer;" data-goto-instance="${i.id}">${i.name}</span>
  `).join(' ');

  return `
    <div class="af-template-detail" style="grid-column: 1 / -1;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
        <div>
          <div class="af-template-detail__section">
            <div class="af-template-detail__label">配置概要</div>
            <div style="font-size:12px;color:#374151;line-height:1.8;">
              模型: <strong>${tpl.model}</strong><br>
              Temperature: <strong>${tpl.temperature}</strong><br>
              Max Tokens: <strong>${tpl.maxTokens.toLocaleString()}</strong><br>
              月度配额: <strong>¥${tpl.quota}</strong>
            </div>
          </div>
          <div class="af-template-detail__section">
            <div class="af-template-detail__label">技能 (${tpl.skills.length})</div>
            <div class="af-template-detail__tags">${skillTags}</div>
          </div>
          <div class="af-template-detail__section">
            <div class="af-template-detail__label">工具 (${tpl.tools.length})</div>
            <div class="af-template-detail__tags">${toolTags}</div>
          </div>
        </div>
        <div>
          <div class="af-template-detail__section">
            <div class="af-template-detail__label">使用此模板的实例 (${usingInstances.length})</div>
            <div class="af-template-detail__tags">${instanceList || '<span style="color:#9CA3AF;font-size:12px;">暂无实例</span>'}</div>
          </div>
          <div class="af-template-detail__section">
            <div class="af-template-detail__label">版本历史</div>
            <div class="af-template-detail__versions">${versionItems}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}


// ============================================================
// 7c. Batch Operations & Modal
// ============================================================
function updateBatchBar() {
  const bar = document.getElementById('batch-action-bar');
  const countEl = document.getElementById('batch-count');
  if (!bar || !countEl) return;
  if (selectedInstances.size > 0) {
    bar.classList.add('af-batch-bar--visible');
    countEl.textContent = `已选 ${selectedInstances.size} 个`;
  } else {
    bar.classList.remove('af-batch-bar--visible');
  }
  // Update checkboxes visual
  document.querySelectorAll('.af-checkbox[data-instance-id]').forEach(cb => {
    cb.classList.toggle('af-checkbox--checked', selectedInstances.has(cb.dataset.instanceId));
  });
  // Update select-all
  const selectAll = document.querySelector('.af-checkbox[data-select-all="fleet"]');
  if (selectAll) {
    const allOnPage = document.querySelectorAll('.af-checkbox[data-instance-id]');
    const allChecked = allOnPage.length > 0 && Array.from(allOnPage).every(cb => selectedInstances.has(cb.dataset.instanceId));
    selectAll.classList.toggle('af-checkbox--checked', allChecked);
  }
}

/** When set, modal「确认」执行此函数；返回 false 表示校验失败不关闭弹窗 */
let modalConfirmAction = null;

/** 创建技能：标签浮层外点击关闭用（监听挂在 document 上） */
let createSkillModalAbortController = null;

function removeCreateSkillTagFloatPanel() {
  document.getElementById('create-skill-tag-float-root')?.remove();
  document.getElementById('create-skill-category-float-root')?.remove();
  document.getElementById('create-skill-tag-trigger')?.setAttribute('aria-expanded', 'false');
  document.getElementById('create-skill-category-trigger')?.setAttribute('aria-expanded', 'false');
}

/** 技能详情页「修改分类/标签」草稿（与创建弹窗浮层 id 分离） */
let skillDetailCatTagDraft = null;

function removeSkillDetailCatTagFloatPanels() {
  document.getElementById('skill-detail-tag-float-root')?.remove();
  document.getElementById('skill-detail-category-float-root')?.remove();
  document.getElementById('skill-detail-tag-trigger')?.setAttribute('aria-expanded', 'false');
  document.getElementById('skill-detail-category-trigger')?.setAttribute('aria-expanded', 'false');
}

function applySkillCategoryTagCountDelta(oldCategory, newCategory, oldTags, newTags) {
  if (oldCategory !== newCategory) {
    const oldRow = SKILL_CATEGORIES.find((c) => c.id === oldCategory);
    if (oldRow && oldRow.count > 0) oldRow.count -= 1;
    const newRow = SKILL_CATEGORIES.find((c) => c.id === newCategory);
    if (newRow) newRow.count = (newRow.count || 0) + 1;
  }
  const oldSet = new Set(oldTags || []);
  const newSet = new Set(newTags || []);
  for (const name of oldSet) {
    if (!newSet.has(name)) {
      const row = SKILL_TAGS.find((t) => t.name === name);
      if (row && row.count > 0) row.count -= 1;
    }
  }
  for (const name of newSet) {
    if (!oldSet.has(name)) {
      const row = SKILL_TAGS.find((t) => t.name === name);
      if (row) row.count = (row.count || 0) + 1;
    }
  }
}

function updateSkillDetailTagSummaryFromDraft() {
  const tagSummary = document.getElementById('skill-detail-tag-summary');
  if (!tagSummary || !skillDetailCatTagDraft) return;
  const checked = skillDetailCatTagDraft.tags || [];
  tagSummary.textContent = checked.length
    ? `已选 ${checked.length} 项：${checked.join('、')}`
    : '请选择标签（可多选）';
  const floatRoot = document.getElementById('skill-detail-tag-float-root');
  const tagTrigger = document.getElementById('skill-detail-tag-trigger');
  const open = floatRoot && floatRoot.style.display === 'block';
  if (tagTrigger) tagTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
}

function skillDetailSyncTagFloatCheckboxes() {
  const floatRoot = document.getElementById('skill-detail-tag-float-root');
  if (!floatRoot || !skillDetailCatTagDraft) return;
  const set = new Set(skillDetailCatTagDraft.tags);
  floatRoot.querySelectorAll('input[name="skill-detail-edit-tag"]').forEach((cb) => {
    cb.checked = set.has(cb.value);
  });
}

function closeSkillDetailCatTagEdit() {
  const panel = document.getElementById('skill-info-cat-tag-edit');
  if (panel) panel.hidden = true;
  removeSkillDetailCatTagFloatPanels();
  skillDetailCatTagDraft = null;
}

function positionCreateSkillTagFloat(trigger, floatRoot) {
  if (!trigger || !floatRoot) return;
  const r = trigger.getBoundingClientRect();
  const vw = window.innerWidth;
  const w = Math.max(Math.min(r.width, 360), 260);
  let left = r.left;
  if (left + w > vw - 8) left = Math.max(8, vw - w - 8);
  floatRoot.style.left = `${left}px`;
  floatRoot.style.top = `${r.bottom + 4}px`;
  floatRoot.style.width = `${w}px`;
}

function showModal(type, data) {
  modalConfirmAction = null;
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  if (container) container.classList.remove('af-modal--create-skill');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body) return;

  const instances = Array.from(selectedInstances).map(id => findInstance(id)).filter(Boolean);

  const instanceListHtml = instances.map(inst => `
    <div class="af-modal__instance-item">
      <span style="width:8px;height:8px;border-radius:50%;background:${STATUS_CONFIG[inst.status]?.color || '#9CA3AF'};"></span>
      ${inst.name}
      <span style="color:#6B7280;font-size:12px;margin-left:auto;">${inst.employee.name}</span>
    </div>
  `).join('');

  let content = '';
  switch (type) {
    case 'suspend':
      title.textContent = '批量暂停确认';
      content = `<p style="margin-bottom:12px;color:#374151;">确认暂停以下 <strong>${instances.length}</strong> 个实例？</p>${instanceListHtml}<p style="margin-top:12px;font-size:12px;color:#6B7280;">暂停后实例将停止处理任务，但保留所有数据和配置。</p>`;
      break;
    case 'resume':
      title.textContent = '批量恢复确认';
      content = `<p style="margin-bottom:12px;color:#374151;">确认恢复以下 <strong>${instances.length}</strong> 个实例？</p>${instanceListHtml}`;
      break;
    case 'upgrade':
      title.textContent = '批量升级';
      content = `
        <p style="margin-bottom:12px;color:#374151;">将以下 <strong>${instances.length}</strong> 个实例升级到新版本：</p>
        ${instanceListHtml}
        <div style="margin-top:16px;padding:12px;background:#F9FAFB;border-radius:6px;">
          <label style="font-size:11px;font-weight:500;color:#6B7280;display:block;margin-bottom:6px;">目标版本</label>
          <select class="af-input af-select" style="width:100%;">
            <option>v2.4.0 (最新)</option>
            <option>v2.3.2</option>
            <option>v2.3.1 (当前)</option>
          </select>
        </div>
      `;
      break;
    case 'template':
      title.textContent = '应用模板';
      const tplOptions = TEMPLATES.map(t => `<option value="${t.id}">${t.name} ${t.version}</option>`).join('');
      content = `
        <p style="margin-bottom:12px;color:#374151;">为以下 <strong>${instances.length}</strong> 个实例应用模板：</p>
        ${instanceListHtml}
        <div style="margin-top:16px;padding:12px;background:#F9FAFB;border-radius:6px;">
          <label style="font-size:11px;font-weight:500;color:#6B7280;display:block;margin-bottom:6px;">选择模板</label>
          <select class="af-input af-select" style="width:100%;margin-bottom:10px;">
            ${tplOptions}
          </select>
          <label style="font-size:11px;font-weight:500;color:#6B7280;display:block;margin-bottom:6px;">覆盖策略</label>
          <select class="af-input af-select" style="width:100%;">
            <option>仅补充缺失项</option>
            <option>完全覆盖为模板配置</option>
          </select>
        </div>
      `;
      break;
    default:
      title.textContent = '操作确认';
      content = '<p>确认执行此操作？</p>';
  }

  body.innerHTML = content;
  overlay.classList.add('af-modal-overlay--visible');
}

function hideModal() {
  modalConfirmAction = null;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  if (container) container.classList.remove('af-modal--create-skill');
  if (overlay) overlay.classList.remove('af-modal-overlay--visible');
}

/**
 * 打开「创建技能」小窗：填写后确认即写入本地 SKILLS 池（原型数据）。
 */
function openCreateSkillModal() {
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body || !container) return;

  modalConfirmAction = null;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  title.textContent = '创建技能';
  container.classList.add('af-modal--create-skill');

  const defaultCat = SKILL_CATEGORIES[0] || { id: 'web', name: '网页与前端' };
  const tagCheckboxes = SKILL_TAGS.map((t) => {
    const name = escapeHtmlCfg(t.name);
    return `<label class="af-tag-multiselect__option"><input type="checkbox" name="create-skill-tag" value="${name}"> <span class="af-skill-tag af-skill-tag--${t.color}">${name}</span></label>`;
  }).join('');

  body.innerHTML = `
    <p class="af-create-skill-form__intro">填写后加入技能池；若技能 ID 已存在则视为<strong>更新</strong>：覆盖为当前表单内容，状态为审核中，并记录变更说明。技能 ID 使用小写字母、数字与连字符。</p>
    <div class="af-create-skill-form">
      <div class="af-create-skill-form__grid af-create-skill-form__grid--2">
        <div class="af-create-skill-form__cell">
          <label for="create-skill-id">技能 ID <span class="af-create-skill-form__req">*</span></label>
          <input class="af-input" id="create-skill-id" type="text" placeholder="例如 my-new-skill" autocomplete="off">
        </div>
        <div class="af-create-skill-form__cell">
          <label for="create-skill-name">显示名称 <span class="af-create-skill-form__req">*</span></label>
          <input class="af-input" id="create-skill-name" type="text" placeholder="例如 会议纪要助手" autocomplete="off">
        </div>
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-skill-desc">简介</label>
        <textarea class="af-input af-create-skill-form__textarea" id="create-skill-desc" rows="3" placeholder="一句话说明技能用途"></textarea>
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-skill-github-url">GitHub 仓库 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" type="url" id="create-skill-github-url" placeholder="https://github.com/org/repo/tree/main/path-to-skill" autocomplete="off" inputmode="url">
        <div class="af-create-skill-form__hint">须以 <code>https://github.com/</code> 开头，且包含组织/仓库路径。</div>
      </div>
      <div class="af-create-skill-form__group-title">分类与标签</div>
      <div class="af-create-skill-form__grid af-create-skill-form__grid--2">
        <div class="af-create-skill-form__cell">
          <label id="create-skill-category-field-label">分类</label>
          <input type="hidden" id="create-skill-category" value="${defaultCat.id}">
          <button type="button" class="af-tag-multiselect-trigger" id="create-skill-category-trigger" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="create-skill-category-field-label">
            <span id="create-skill-category-label">${escapeHtmlCfg(defaultCat.name)}</span>
            <span class="af-tag-multiselect-trigger__chevron" aria-hidden="true">▼</span>
          </button>
        </div>
        <div class="af-create-skill-form__cell" id="create-skill-tag-dropdown">
          <label id="create-skill-tag-label">标签（多选）</label>
          <button type="button" class="af-tag-multiselect-trigger" id="create-skill-tag-trigger" aria-expanded="false" aria-labelledby="create-skill-tag-label">
            <span id="create-skill-tag-summary">请选择标签（可多选）</span>
            <span class="af-tag-multiselect-trigger__chevron" aria-hidden="true">▼</span>
          </button>
          <div class="af-create-skill-form__hint">来自「分类管理 → 标签」；在窗口外展开，可不选。</div>
        </div>
      </div>
      <div class="af-create-skill-form__row">
        <label>发布方</label>
        <div class="af-create-skill-status-readonly af-create-skill-status-readonly--badge" aria-readonly="true">官方</div>
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-skill-version">版本</label>
        <input class="af-input" id="create-skill-version" type="text" value="1.0.0" placeholder="例如 1.0.0">
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-skill-change-note">变更说明 <span class="af-create-skill-form__req">*</span></label>
        <textarea class="af-input af-create-skill-form__textarea" id="create-skill-change-note" rows="3" maxlength="2000" placeholder="新建或更新时均需填写；更新时将追加到版本历史。"></textarea>
      </div>
    </div>
    <div class="af-create-skill-form__error" id="create-skill-form-error" role="alert" aria-live="polite" aria-hidden="true"></div>
  `;

  const categoryTrigger = document.getElementById('create-skill-category-trigger');
  const categoryLabel = document.getElementById('create-skill-category-label');

  function buildCategoryFloatHtml() {
    return SKILL_CATEGORIES.map((c) =>
      `<button type="button" class="af-create-skill-category-float__item" data-cat-id="${c.id}" role="option">${escapeHtmlCfg(c.name)}</button>`,
    ).join('');
  }

  categoryTrigger?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    let catFloat = document.getElementById('create-skill-category-float-root');
    if (catFloat && catFloat.style.display === 'block') {
      catFloat.style.display = 'none';
      categoryTrigger.setAttribute('aria-expanded', 'false');
      return;
    }
    if (!catFloat) {
      catFloat = document.createElement('div');
      catFloat.id = 'create-skill-category-float-root';
      catFloat.className = 'af-tag-multiselect__float af-create-skill-category-float';
      catFloat.setAttribute('role', 'listbox');
      catFloat.innerHTML = buildCategoryFloatHtml();
      document.body.appendChild(catFloat);
      catFloat.addEventListener('click', (ev) => {
        const btn = ev.target.closest('.af-create-skill-category-float__item');
        if (!btn) return;
        const id = btn.dataset.catId;
        const hidden = document.getElementById('create-skill-category');
        if (hidden) hidden.value = id;
        if (categoryLabel) categoryLabel.textContent = btn.textContent.trim();
        catFloat.style.display = 'none';
        categoryTrigger.setAttribute('aria-expanded', 'false');
      });
    }
    catFloat.style.display = 'block';
    positionCreateSkillTagFloat(categoryTrigger, catFloat);
    categoryTrigger.setAttribute('aria-expanded', 'true');
  });

  const tagTrigger = document.getElementById('create-skill-tag-trigger');
  const tagSummary = document.getElementById('create-skill-tag-summary');

  function updateCreateSkillTagSummary() {
    const floatRoot = document.getElementById('create-skill-tag-float-root');
    const checked = floatRoot
      ? Array.from(floatRoot.querySelectorAll('input[name="create-skill-tag"]:checked')).map((cb) => cb.value)
      : [];
    if (tagSummary) {
      tagSummary.textContent = checked.length
        ? `已选 ${checked.length} 项：${checked.join('、')}`
        : '请选择标签（可多选）';
    }
    const open = floatRoot && floatRoot.style.display === 'block';
    if (tagTrigger) tagTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  tagTrigger?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    let floatRoot = document.getElementById('create-skill-tag-float-root');
    if (floatRoot && floatRoot.style.display === 'block') {
      floatRoot.style.display = 'none';
      updateCreateSkillTagSummary();
      return;
    }
    if (!floatRoot) {
      floatRoot = document.createElement('div');
      floatRoot.id = 'create-skill-tag-float-root';
      floatRoot.className = 'af-tag-multiselect__float';
      floatRoot.setAttribute('role', 'listbox');
      floatRoot.setAttribute('aria-multiselectable', 'true');
      floatRoot.innerHTML = tagCheckboxes;
      document.body.appendChild(floatRoot);
      floatRoot.querySelectorAll('input[name="create-skill-tag"]').forEach((cb) => {
        cb.addEventListener('change', updateCreateSkillTagSummary);
      });
    }
    floatRoot.style.display = 'block';
    positionCreateSkillTagFloat(tagTrigger, floatRoot);
    updateCreateSkillTagSummary();
  });

  createSkillModalAbortController = new AbortController();
  document.addEventListener(
    'mousedown',
    (e) => {
      const floatRoot = document.getElementById('create-skill-tag-float-root');
      const trig = document.getElementById('create-skill-tag-trigger');
      if (floatRoot && floatRoot.style.display === 'block') {
        const t = e.target;
        if (!floatRoot.contains(t) && !trig?.contains(t)) {
          floatRoot.style.display = 'none';
          updateCreateSkillTagSummary();
        }
      }
      const catFloat = document.getElementById('create-skill-category-float-root');
      const catTrig = document.getElementById('create-skill-category-trigger');
      if (catFloat && catFloat.style.display === 'block') {
        const t = e.target;
        if (!catFloat.contains(t) && !catTrig?.contains(t)) {
          catFloat.style.display = 'none';
          catTrig?.setAttribute('aria-expanded', 'false');
        }
      }
    },
    { capture: true, signal: createSkillModalAbortController.signal },
  );

  modalConfirmAction = submitCreateSkillFromModal;
  overlay.classList.add('af-modal-overlay--visible');
}

function submitCreateSkillFromModal() {
  const errEl = document.getElementById('create-skill-form-error');
  const setErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'false');
    }
  };
  const clearErr = () => {
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'true');
    }
  };
  clearErr();

  const idRaw = document.getElementById('create-skill-id')?.value.trim() || '';
  const name = document.getElementById('create-skill-name')?.value.trim() || '';
  const desc = document.getElementById('create-skill-desc')?.value.trim() || '';
  const category = document.getElementById('create-skill-category')?.value || 'productivity';
  const version = document.getElementById('create-skill-version')?.value.trim() || '1.0.0';
  const changeNote = document.getElementById('create-skill-change-note')?.value.trim() || '';
  const floatRoot = document.getElementById('create-skill-tag-float-root');
  const tags = floatRoot
    ? Array.from(floatRoot.querySelectorAll('input[name="create-skill-tag"]:checked')).map((cb) => cb.value)
    : [];

  if (!idRaw) {
    setErr('请填写技能 ID。');
    return false;
  }
  const id = idRaw.toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    setErr('技能 ID 只能使用小写字母、数字和连字符，且不能以连字符开头。');
    return false;
  }
  if (!name) {
    setErr('请填写显示名称。');
    return false;
  }
  if (!changeNote) {
    setErr('请填写变更说明。');
    return false;
  }
  const verNorm = version.replace(/^v/i, '').trim();
  if (!/^\d+\.\d+\.\d+$/.test(verNorm)) {
    setErr('版本号请使用三段数字，形如 1.2.3。');
    return false;
  }

  const urlRaw = document.getElementById('create-skill-github-url')?.value.trim() || '';
  const urlCheck = validateSkillGithubPageUrl(urlRaw);
  if (!urlCheck.ok) {
    setErr(urlCheck.message);
    return false;
  }
  const sourceSummary = urlCheck.sourceSummary;

  const today = new Date().toISOString().slice(0, 10);
  const existingIdx = SKILLS.findIndex((s) => s.id === id);
  let didUpdateExistingSkill = false;

  if (existingIdx >= 0) {
    didUpdateExistingSkill = true;
    const old = SKILLS[existingIdx];
    if (old.category !== category) {
      const oldRow = SKILL_CATEGORIES.find((c) => c.id === old.category);
      if (oldRow && oldRow.count > 0) oldRow.count -= 1;
      const newRow = SKILL_CATEGORIES.find((c) => c.id === category);
      if (newRow) newRow.count = (newRow.count || 0) + 1;
    }
    const oldVerNorm = String(old.version).replace(/^v/i, '');
    if (!Array.isArray(old.versionHistory) || old.versionHistory.length === 0) {
      old.versionHistory = [
        {
          ver: oldVerNorm,
          date: old.updated || old.created,
          changelog: '（更新前自动归档）',
        },
      ];
    }
    old.versionHistory.unshift({ ver: verNorm, date: today, changelog: changeNote });
    old.name = name;
    old.desc = desc || `${name}（技能）`;
    old.category = category;
    old.version = verNorm;
    old.status = 'reviewing';
    old.tags = tags;
    old.updated = today;
    old.sourceKind = 'github';
    old.sourceSummary = sourceSummary;
  } else {
    const installs = 0;
    const calls7d = 0;
    const rating = 0;
    const errorRate = 0;
    const trustLevel = 'builtin';
    SKILLS.push({
      id,
      name,
      desc: desc || `${name}（新建技能）`,
      category,
      version: verNorm,
      status: 'reviewing',
      installs,
      calls7d,
      rating,
      tags,
      created: today,
      updated: today,
      errorRate,
      sourceKind: 'github',
      sourceSummary,
      versionHistory: [{ ver: verNorm, date: today, changelog: changeNote }],
      hermesGuard: {
        trustLevel,
        verdict: 'safe',
        findingsCount: 0,
        scannedAt: `${today}T12:00:00Z`,
      },
    });
    const catRow = SKILL_CATEGORIES.find((c) => c.id === category);
    if (catRow) catRow.count = (catRow.count || 0) + 1;
  }

  modalConfirmAction = null;
  if (currentPage === 'skills') renderSkillsPage();
  if (currentPage === 'analytics') renderAnalyticsPage();
  if (didUpdateExistingSkill && currentPage === 'skill-detail' && selectedSkillId === id) {
    const ret = skillDetailReturnContext ? { ...skillDetailReturnContext } : null;
    openSkillDetail(id, ret, { activeTab: 'skill-versions' });
  }
  return true;
}


// ============================================================
// 8. Event Handlers
// ============================================================

// --- Main content event delegation ---
document.querySelector('.af-content').addEventListener('click', (e) => {
  // Checkbox click - don't navigate
  const checkbox = e.target.closest('.af-checkbox');
  if (checkbox) {
    if (checkbox.dataset.selectAll === 'fleet') {
      // Select all on current page
      document.querySelectorAll('.af-checkbox[data-instance-id]').forEach(cb => {
        const id = cb.dataset.instanceId;
        checkbox.classList.contains('af-checkbox--checked')
          ? selectedInstances.delete(id)
          : selectedInstances.add(id);
      });
      updateBatchBar();
      return;
    }
    if (checkbox.dataset.instanceId) {
      const id = checkbox.dataset.instanceId;
      selectedInstances.has(id) ? selectedInstances.delete(id) : selectedInstances.add(id);
      updateBatchBar();
      return;
    }
    return;
  }

  // Table row click (not on button, not on checkbox)
  const row = e.target.closest('tr[data-instance-id]');
  if (row && !e.target.closest('button') && !e.target.closest('.af-checkbox')) {
    setPage('instance-detail', row.dataset.instanceId);
    return;
  }

  // Back button
  if (e.target.closest('[data-back-fleet]')) {
    setPage('fleet');
    return;
  }

  const selectInst = e.target.closest('[data-select-instance]');
  if (selectInst && currentPage === 'instance-detail' && activeTab === 'agent-manage') {
    const id = selectInst.dataset.selectInstance;
    if (id && id !== agentManageFocusId) {
      agentManageFocusId = id;
      agentWorkspaceUi.selectedFile = 'agents';
      agentWorkspaceUi.viewMode = 'preview';
      const focus = findInstance(id);
      if (focus) refreshAgentManageChrome(focus);
    }
    return;
  }

  const agentSub = e.target.closest('[data-agent-subtab]');
  if (agentSub && currentPage === 'instance-detail' && activeTab === 'agent-manage') {
    agentManageSubTab = agentSub.dataset.agentSubtab;
    document.querySelectorAll('#tab-content .af-agent-subtabs__item').forEach(t => {
      t.classList.toggle('af-agent-subtabs__item--active', t.dataset.agentSubtab === agentManageSubTab);
    });
    const focus = findInstance(agentManageFocusId);
    if (focus) renderAgentManageSubContent(focus);
    return;
  }

  const envSub = e.target.closest('[data-env-subtab]');
  if (envSub && currentPage === 'instance-detail' && activeTab === 'environment') {
    environmentSubTab = envSub.dataset.envSubtab;
    document.querySelectorAll('#tab-content [data-env-subtab]').forEach((t) => {
      t.classList.toggle('af-agent-subtabs__item--active', t.dataset.envSubtab === environmentSubTab);
    });
    document.querySelectorAll('#tab-content [data-env-panel]').forEach((p) => {
      p.classList.toggle('af-env-panel--active', p.dataset.envPanel === environmentSubTab);
    });
    return;
  }

  const agentWsFile = e.target.closest('[data-agent-ws-file]');
  if (agentWsFile && detailPanelContains(agentWsFile)) {
    agentWorkspaceUi.selectedFile = agentWsFile.dataset.agentWsFile;
    const focus = findInstance(agentManageFocusId);
    if (focus) renderAgentManageSubContent(focus);
    return;
  }

  const agentWsView = e.target.closest('[data-agent-ws-view]');
  if (agentWsView && detailPanelContains(agentWsView)) {
    agentWorkspaceUi.viewMode = agentWsView.dataset.agentWsView === 'edit' ? 'edit' : 'preview';
    const focus = findInstance(agentManageFocusId);
    if (focus) renderAgentManageSubContent(focus);
    return;
  }

  // Tab click
  const tab = e.target.closest('[data-tab]');
  if (tab) {
    setTab(tab.dataset.tab);
    return;
  }

  const usageRangeBtn = e.target.closest('[data-usage-range]');
  if (usageRangeBtn && currentPage === 'instance-detail' && activeTab === 'usage') {
    const days = parseInt(usageRangeBtn.dataset.usageRange, 10);
    if (![7, 30, 90].includes(days)) return;
    const wrap = usageRangeBtn.closest('.af-usage-charts');
    const id = wrap?.dataset.usageChartInstance || selectedInstanceId;
    const inst = findInstance(id);
    if (!inst || !wrap) return;
    wrap.outerHTML = renderUsageChartsMount(inst, days);
    return;
  }

  // Hermes 配置（侧栏 / YAML / 保存 / 开关）
  const hermesNav = e.target.closest('[data-hermes-section]');
  if (hermesNav && detailPanelContains(hermesNav)) {
    hermesCfgState.section = hermesNav.dataset.hermesSection;
    refreshHermesConfigTabIfActive();
    return;
  }
  if (e.target.closest('[data-hermes-yaml-toggle]') && detailPanelContains(e.target.closest('[data-hermes-yaml-toggle]'))) {
    hermesCfgState.yamlMode = !hermesCfgState.yamlMode;
    refreshHermesConfigTabIfActive();
    return;
  }
  const hermesSave = e.target.closest('[data-hermes-save]');
  if (hermesSave && detailPanelContains(hermesSave)) {
    const prev = hermesSave.textContent;
    hermesSave.textContent = '已保存';
    hermesSave.disabled = true;
    setTimeout(() => {
      hermesSave.textContent = prev;
      hermesSave.disabled = false;
    }, 900);
    return;
  }
  const hermesFieldToggle = e.target.closest('[data-hermes-toggle]');
  if (hermesFieldToggle && detailPanelContains(hermesFieldToggle)) {
    const toggleKey = hermesFieldToggle.dataset.hermesToggle;
    const cur = hermesFieldToggle.classList.contains('af-hcfg-toggle--on');
    hermesCfgState.toggles[toggleKey] = !cur;
    hermesFieldToggle.classList.toggle('af-hcfg-toggle--on', !cur);
    hermesFieldToggle.setAttribute('aria-pressed', String(!cur));
    return;
  }

  // Sort column click
  const th = e.target.closest('th[data-sort]');
  if (th) {
    toggleSort(th.dataset.sort);
    return;
  }

  // View button in table
  const viewBtn = e.target.closest('td button');
  if (viewBtn) {
    const btnRow = viewBtn.closest('tr[data-instance-id]');
    if (btnRow) {
      setPage('instance-detail', btnRow.dataset.instanceId);
    }
    return;
  }

  // Pagination button
  const pageBtn = e.target.closest('[data-goto-page]');
  if (pageBtn) {
    const target = pageBtn.dataset.gotoPage;
    if (target === 'prev' && fleetPage > 1) {
      fleetPage--;
      renderFleetPage();
      updateBatchBar();
    } else if (target === 'next') {
      const totalItems = INSTANCES.length;
      const totalPages = Math.ceil(totalItems / FLEET_PAGE_SIZE);
      if (fleetPage < totalPages) {
        fleetPage++;
        renderFleetPage();
        updateBatchBar();
      }
    } else {
      const p = parseInt(target, 10);
      if (!isNaN(p)) {
        fleetPage = p;
        renderFleetPage();
        updateBatchBar();
      }
    }
    return;
  }

  // Template card click (expand detail)
  const tplCard = e.target.closest('.af-template-card');
  if (tplCard && tplCard.dataset.templateId) {
    expandedTemplateId = expandedTemplateId === tplCard.dataset.templateId
      ? null : tplCard.dataset.templateId;
    renderTemplatesPage();
    return;
  }

  // Instance badge click in template detail
  const instBadge = e.target.closest('[data-goto-instance]');
  if (instBadge) {
    setPage('instance-detail', instBadge.dataset.gotoInstance);
    return;
  }

  // Config group toggle
  const configToggle = e.target.closest('[data-config-toggle]');
  if (configToggle) {
    const groupBody = configToggle.parentElement.querySelector('.af-config-group__body');
    const toggle = configToggle.querySelector('.af-config-group__toggle');
    if (groupBody) {
      groupBody.classList.toggle('af-config-group__body--collapsed');
      toggle.classList.toggle('af-config-group__toggle--collapsed');
    }
    return;
  }

  // Switch toggle
  const switchEl = e.target.closest('.af-switch');
  if (switchEl) {
    const skillName = switchEl.dataset.skillToggle;
    const toolName = switchEl.dataset.toolToggle;
    if (skillName) {
      switchEl.classList.toggle('af-switch--on');
    }
    if (toolName) {
      switchEl.classList.toggle('af-switch--on');
    }
    return;
  }
});

// --- Batch action buttons ---
document.getElementById('batch-action-bar')?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-batch]');
  if (btn && selectedInstances.size > 0) {
    showModal(btn.dataset.batch);
  }
});

document.getElementById('batch-cancel-btn')?.addEventListener('click', () => {
  selectedInstances.clear();
  updateBatchBar();
});

// --- Modal events ---
document.getElementById('modal-cancel-btn')?.addEventListener('click', hideModal);
document.getElementById('modal-close-btn')?.addEventListener('click', hideModal);
document.getElementById('modal-root')?.addEventListener('click', (e) => {
  if (e.target === document.getElementById('modal-root')) hideModal();
});
document.getElementById('modal-confirm-btn')?.addEventListener('click', () => {
  if (modalConfirmAction) {
    const ok = modalConfirmAction();
    if (ok === false) return;
    modalConfirmAction = null;
    hideModal();
    return;
  }
  hideModal();
  selectedInstances.clear();
  updateBatchBar();
});

// --- Sidebar event delegation ---
document.querySelector('.af-sidebar').addEventListener('click', (e) => {
  const item = e.target.closest('.af-sidebar__menu-item');
  if (item && item.dataset.page) {
    const page = item.dataset.page;
    setPage(page);
    return;
  }
  // Collapse toggle (sidebar collapse button)
  if (e.target.closest('#sidebar-collapse-btn')) {
    document.querySelector('.af-layout').classList.toggle('af-layout--collapsed');
    return;
  }
});

// --- Filter Inputs ---
document.getElementById('fleet-search').addEventListener('input', (e) => {
  fleetSearch = e.target.value;
  fleetPage = 1;
  selectedInstances.clear();
  renderFleetPage();
});

document.getElementById('fleet-status-filter').addEventListener('change', (e) => {
  fleetStatusFilter = e.target.value;
  fleetPage = 1;
  selectedInstances.clear();
  renderFleetPage();
});

document.getElementById('fleet-dept-filter').addEventListener('change', (e) => {
  fleetDeptFilter = e.target.value;
  fleetPage = 1;
  selectedInstances.clear();
  renderFleetPage();
});

document.querySelector('.af-content').addEventListener('input', (e) => {
  if (e.target.matches('[data-agent-ws-editor]')) {
    const inst = findInstance(agentManageFocusId);
    if (!inst || currentPage !== 'instance-detail' || activeTab !== 'agent-manage') return;
    agentWorkspaceUi.drafts[`${inst.id}:${agentWorkspaceUi.selectedFile}`] = e.target.value;
    return;
  }
  if (e.target.id === 'hermes-cfg-filter') {
    hermesCfgState.filter = e.target.value;
    const q = hermesCfgState.filter.trim().toLowerCase();
    document.querySelectorAll('[data-hermes-section]').forEach(btn => {
      const lab = (btn.dataset.hermesSectionLabel || '').toLowerCase();
      btn.style.display = !q || lab.includes(q) ? '' : 'none';
    });
  }
});

document.getElementById('fleet-reset-filters').addEventListener('click', () => {
  fleetSearch = '';
  fleetStatusFilter = '';
  fleetDeptFilter = '';
  fleetPage = 1;
  selectedInstances.clear();
  document.getElementById('fleet-search').value = '';
  document.getElementById('fleet-status-filter').value = '';
  document.getElementById('fleet-dept-filter').value = '';
  renderFleetPage();
});

document.getElementById('fleet-refresh-btn').addEventListener('click', () => {
  selectedInstances.clear();
  refreshCurrentPage();
});

// --- Refresh button ---
document.getElementById('fleet-refresh-btn').addEventListener('click', () => {
  refreshCurrentPage();
});


// ============================================================
// 9. Helper Functions
// ============================================================

function toggleSort(key) {
  if (fleetSortKey === key) {
    fleetSortDir = fleetSortDir === 'asc' ? 'desc' : 'asc';
  } else {
    fleetSortKey = key;
    fleetSortDir = 'desc';
  }
  renderFleetPage();
}

function getHealthClass(score) {
  if (score >= 80) return 'good';
  if (score >= 50) return 'warning';
  return 'danger';
}

function formatTokens(num) {
  if (num === 0) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

function formatCost(num) {
  if (num === 0) return '\u00a50';
  if (num >= 10000) return '\u00a5' + (num / 10000).toFixed(1).replace(/\.0$/, '') + 'w';
  if (num >= 1000) return '\u00a5' + num.toLocaleString('zh-CN');
  return '\u00a5' + num;
}

function findInstance(id) {
  return INSTANCES.find(inst => inst.id === id) || null;
}


// ============================================================
// 10. SkillHub Module
// ============================================================

// --- SkillHub Mock Data ---
const SKILL_CATEGORIES = [
  { id: 'web', name: '网页与前端', slug: 'web', count: 15, sort: 1, visible: true, desc: '覆盖 Web 前端、组件工程、脚手架与页面构建等技能，便于在前端研发流程中即插即用。' },
  { id: 'programming', name: '编程代理', slug: 'programming', count: 22, sort: 2, visible: true, desc: '面向代码编写、重构、解释与调试的代理类技能，辅助提升开发与排障效率。' },
  { id: 'git', name: 'Git与GitHub', slug: 'git', count: 8, sort: 3, visible: true, desc: '围绕版本控制、提交规范、PR 与 GitHub 协作流程的技能集合。' },
  { id: 'devops', name: '开发运维与云计算', slug: 'devops', count: 12, sort: 4, visible: true, desc: 'Kubernetes、云平台、CI/CD 与可观测性等运维侧能力。' },
  { id: 'browser', name: '浏览器与自动化', slug: 'browser', count: 6, sort: 5, visible: true, desc: '浏览器内自动化、抓取与端到端测试相关技能。' },
  { id: 'media', name: '图像视频', slug: 'media', count: 4, sort: 6, visible: true, desc: '图像/音视频生成、编辑与多媒体内容生产。' },
  { id: 'research', name: '搜索研究', slug: 'research', count: 9, sort: 7, visible: true, desc: '检索、论文阅读、摘要与知识整理类研究辅助技能。' },
  { id: 'ai', name: 'AI与大语言模型', slug: 'ai', count: 18, sort: 8, visible: true, desc: '大模型应用、Prompt 工程与生成式 AI 场景下的通用能力。' },
  { id: 'productivity', name: '生产力', slug: 'productivity', count: 14, sort: 9, visible: true, desc: '会议、日历、文档与日常办公效率相关技能。' },
  { id: 'marketing', name: '市场营销与销售', slug: 'marketing', count: 7, sort: 10, visible: true, desc: '文案、增长、投放与营销物料生成类技能。' },
  { id: 'comms', name: '通信', slug: 'comms', count: 5, sort: 11, visible: true, desc: '飞书、钉钉、邮件等消息与协作平台集成。' },
  { id: 'data', name: '数据分析', slug: 'data', count: 12, sort: 12, visible: true, desc: 'SQL、指标分析、可视化与数据管道相关技能。' },
  { id: 'finance', name: '金融', slug: 'finance', count: 3, sort: 13, visible: true, desc: '财务报表、合规与金融文本分析等场景。' },
];

const SKILL_TAGS = [
  { name: 'meeting', color: 'blue', count: 8, desc: '会议创建、视频会议与纪要相关能力。' },
  { name: 'calendar', color: 'blue', count: 5, desc: '日程安排、冲突检测与日历读写。' },
  { name: 'security', color: 'red', count: 12, desc: '安全扫描、漏洞提示与合规检查。' },
  { name: 'workflow', color: 'purple', count: 7, desc: '多步骤流程编排与审批类自动化。' },
  { name: 'code-review', color: 'cyan', count: 9, desc: '代码审查、规范检查与变更说明。' },
  { name: 'data-viz', color: 'cyan', count: 7, desc: '图表、看板与数据可视化呈现。' },
  { name: 'marketing', color: 'orange', count: 4, desc: '营销文案、活动与渠道物料。' },
  { name: 'writing', color: 'purple', count: 11, desc: '写作、润色、翻译与多文体生成。' },
  { name: 'automation', color: 'blue', count: 9, desc: '脚本化与机器人式任务自动化。' },
  { name: 'analysis', color: 'cyan', count: 10, desc: '数据分析、统计与洞察总结。' },
];

/** 技能池（原型）：status 使用 reviewing | published | rejected | review_failed（审核中 / 已发布 / 未通过 / 未响应）。 */
let SKILLS = [
  { id: 'tencent-meeting', name: '腾讯会议', desc: '自动安排和管理腾讯会议，支持日程冲突检测和会议纪要生成', category: 'productivity', version: '2.1.0', status: 'published', installs: 1234, calls7d: 892, rating: 4.6, tags: ['meeting', 'calendar'], created: '2026-01-10', updated: '2026-04-15', errorRate: 0.8, sourceKind: 'github', sourceSummary: 'https://github.com/anthropics/skills/tree/main/template', hermesGuard: { trustLevel: 'builtin', verdict: 'safe', findingsCount: 0, scannedAt: '2026-04-10' } },
  { id: 'git-commit-helper', name: 'Git Commit 助手', desc: '自动分析代码变更并生成规范的 commit message，支持 Conventional Commits', category: 'git', version: '1.5.2', status: 'published', installs: 2156, calls7d: 1523, rating: 4.8, tags: ['code-review', 'automation'], created: '2026-01-05', updated: '2026-04-20', errorRate: 0.3 },
  { id: 'sql-explainer', name: 'SQL 解释器', desc: '解析复杂 SQL 语句，提供可视化执行计划分析和性能优化建议', category: 'data', version: '1.3.0', status: 'published', installs: 892, calls7d: 645, rating: 4.5, tags: ['analysis', 'data-viz'], created: '2026-02-01', updated: '2026-03-28', errorRate: 1.2 },
  { id: 'feishu-bot', name: '飞书机器人', desc: '集成飞书消息推送和群组管理，支持卡片消息和审批流程', category: 'comms', version: '1.0.0', status: 'reviewing', installs: 0, calls7d: 0, rating: 0, tags: ['automation'], created: '2026-05-01', updated: '2026-05-01', errorRate: 0 },
  { id: 'web-scraper-pro', name: '网页抓取专家', desc: '智能网页内容抓取和结构化数据提取，支持反爬策略和动态页面', category: 'browser', version: '2.0.1', status: 'published', installs: 567, calls7d: 234, rating: 4.2, tags: ['automation', 'analysis'], created: '2026-01-20', updated: '2026-04-10', errorRate: 2.1 },
  { id: 'marketing-copy', name: '营销文案生成器', desc: '根据品牌调性和目标受众生成多渠道营销文案，支持 A/B 测试变体', category: 'marketing', version: '1.2.0', status: 'published', installs: 423, calls7d: 312, rating: 4.3, tags: ['marketing', 'writing'], created: '2026-02-15', updated: '2026-04-05', errorRate: 0.5 },
  { id: 'code-review-bot', name: '代码审查机器人', desc: '自动化代码审查，检测安全漏洞、性能问题和代码风格不一致', category: 'programming', version: '3.0.0', status: 'published', installs: 1876, calls7d: 1245, rating: 4.7, tags: ['code-review', 'security'], created: '2026-01-01', updated: '2026-04-25', errorRate: 0.6 },
  { id: 'k8s-helper', name: 'K8s 运维助手', desc: 'Kubernetes 集群管理和故障排查助手，支持 Pod 分析和资源优化', category: 'devops', version: '1.1.0', status: 'published', installs: 345, calls7d: 189, rating: 4.4, tags: ['automation'], created: '2026-03-01', updated: '2026-04-18', errorRate: 1.5 },
  { id: 'image-gen', name: 'AI 图像生成', desc: '集成 DALL-E 和 Stable Diffusion 的图像生成工具，支持风格迁移', category: 'media', version: '1.0.0', status: 'published', installs: 678, calls7d: 456, rating: 4.1, tags: ['automation'], created: '2026-02-20', updated: '2026-03-15', errorRate: 3.2 },
  { id: 'financial-report', name: '财务报表分析', desc: '自动解析财务报表，生成关键指标分析和趋势预测', category: 'finance', version: '1.0.0', status: 'published', installs: 156, calls7d: 89, rating: 4.6, tags: ['analysis', 'data-viz'], created: '2026-03-10', updated: '2026-04-01', errorRate: 0.9 },
  { id: 'arxiv-reader', name: '论文阅读助手', desc: '自动获取和解析 arXiv 论文，生成摘要和关键发现总结', category: 'research', version: '1.2.0', status: 'published', installs: 723, calls7d: 534, rating: 4.5, tags: ['analysis', 'writing'], created: '2026-01-25', updated: '2026-04-12', errorRate: 0.7 },
  { id: 'api-tester', name: 'API 测试工具', desc: '自动生成和执行 API 测试用例，支持 REST 和 GraphQL', category: 'programming', version: '0.9.0', status: 'review_failed', installs: 0, calls7d: 0, rating: 0, tags: ['automation'], created: '2026-04-28', updated: '2026-04-28', errorRate: 0 },
  { id: 'prompt-optimizer', name: 'Prompt 优化器', desc: '分析和优化系统提示词，提升 AI 输出质量和一致性', category: 'ai', version: '2.0.0', status: 'published', installs: 1456, calls7d: 1089, rating: 4.9, tags: ['writing'], created: '2026-01-15', updated: '2026-04-22', errorRate: 0.2 },
  { id: 'dingtalk-bot', name: '钉钉机器人', desc: '钉钉群聊机器人集成，支持消息推送、审批和任务管理', category: 'comms', version: '1.0.0', status: 'reviewing', installs: 0, calls7d: 0, rating: 0, tags: ['automation'], created: '2026-05-02', updated: '2026-05-02', errorRate: 0 },
  { id: 'doc-translator', name: '文档翻译助手', desc: '支持多语言文档翻译，保持原始格式和专业术语准确性', category: 'productivity', version: '1.4.0', status: 'published', installs: 934, calls7d: 678, rating: 4.4, tags: ['writing'], created: '2026-01-30', updated: '2026-04-08', errorRate: 0.4 },
  { id: 'ci-analyzer', name: 'CI/CD 分析器', desc: '分析持续集成流水线，识别瓶颈并提供优化建议', category: 'devops', version: '0.8.0', status: 'review_failed', installs: 0, calls7d: 0, rating: 0, tags: ['automation', 'analysis'], created: '2026-05-03', updated: '2026-05-03', errorRate: 0 },
  { id: 'react-scaffold', name: 'React 脚手架', desc: '快速生成 React 组件和页面模板，支持 TypeScript 和多种 UI 框架', category: 'web', version: '1.1.0', status: 'published', installs: 567, calls7d: 345, rating: 4.3, tags: ['automation'], created: '2026-02-10', updated: '2026-03-20', errorRate: 1.0 },
  { id: 'sentiment-analyzer', name: '情感分析工具', desc: '多语言文本情感分析，支持社交媒体监控和品牌舆情分析', category: 'ai', version: '1.0.0', status: 'rejected', installs: 234, calls7d: 0, rating: 3.8, tags: ['analysis', 'marketing'], created: '2026-02-25', updated: '2026-04-30', errorRate: 5.6, hermesGuard: { trustLevel: 'trusted', verdict: 'caution', findingsCount: 3, scannedAt: '2026-04-28' } },
  { id: 'email-drafter', name: '邮件撰写助手', desc: '智能邮件撰写，根据场景和收件人自动调整语气和格式', category: 'productivity', version: '1.3.0', status: 'published', installs: 1123, calls7d: 867, rating: 4.6, tags: ['writing'], created: '2026-01-12', updated: '2026-04-15', errorRate: 0.3 },
  { id: 'data-pipeline', name: '数据流水线构建', desc: '快速搭建数据处理流水线，支持多数据源接入和 ETL 流程', category: 'data', version: '1.0.0', status: 'reviewing', installs: 0, calls7d: 0, rating: 0, tags: ['automation', 'data-viz'], created: '2026-05-04', updated: '2026-05-04', errorRate: 0 },
  {
    id: 'test1',
    name: 'test1',
    desc: '示例技能：Azure 工作负载评估与跨云迁移至 Azure（仓库内 SKILL.md 用于「技能配置」远程预览演示）。',
    category: 'devops',
    version: '1.0.0',
    status: 'reviewing',
    installs: 0,
    calls7d: 0,
    rating: 0,
    tags: ['automation', 'workflow'],
    created: '2026-05-09',
    updated: '2026-05-09',
    errorRate: 0,
    sourceKind: 'github',
    sourceSummary: 'https://github.com/microsoft/azure-skills/tree/main/skills/azure-cloud-migrate',
  },
];

// --- SkillHub State ---
let skillStatusFilter = '';
let skillSearch = '';
let skillCategoryFilter = '';
let skillTagFilter = '';
/** 「已发布 / 未通过 / 未响应」列表多选：仅上述状态 Tab 时生效。 */
let selectedSkillHubIds = new Set();
let catSubTab = 'categories';
/** @type {{ kind: 'category' | 'tag', id: string } | null} */
let catTagDetailContext = null;
let selectedSkillId = null;
/** 打开「修改名称」弹窗时记录原技能 ID，用于提交校验与写回。 */
let renameSkillModalOldId = null;
/** 从分类/标签「绑定技能」列表进入详情时记录，用于返回该列表；否则为 null。 */
let skillDetailReturnContext = null;
let skillActiveTab = 'skill-info';

// --- SkillHub Helper Functions ---
function getStatusBadge(status) {
  const map = {
    reviewing: { cls: 'info', text: '审核中' },
    published: { cls: 'success', text: '已发布' },
    rejected: { cls: 'error', text: '未通过' },
    review_failed: { cls: 'warning', text: '未响应' },
    draft: { cls: 'info', text: '审核中' },
    suspended: { cls: 'error', text: '未通过' },
    pending_review: { cls: 'warning', text: '待审核' },
    approved: { cls: 'success', text: '已通过' },
    unsafe: { cls: 'error', text: '不安全' },
    archived: { cls: 'default', text: '已归档' },
  };
  const m = map[status] || { cls: 'default', text: status };
  return `<span class="af-badge af-badge--${m.cls}">${m.text}</span>`;
}

function getOfficialPublisherCell() {
  return '<span class="af-author-badge"><span class="af-author-badge__type af-author-badge__type--official">官方</span></span>';
}

/** 当前技能池中绑定该分类的技能数量（分类管理表「技能数」）。 */
function countSkillsInCategory(categoryId) {
  return SKILLS.filter((s) => s.category === categoryId).length;
}

/** 当前技能池中包含该标签的技能数量（标签管理表「关联技能数」）。 */
function countSkillsWithTag(tagName) {
  return SKILLS.filter((s) => Array.isArray(s.tags) && s.tags.includes(tagName)).length;
}

function decrementCategoryTagCountsForSkill(skill) {
  if (!skill) return;
  const catRow = SKILL_CATEGORIES.find((c) => c.id === skill.category);
  if (catRow && catRow.count > 0) catRow.count -= 1;
  const tags = Array.isArray(skill.tags) ? skill.tags : [];
  for (const name of tags) {
    const row = SKILL_TAGS.find((t) => t.name === name);
    if (row && row.count > 0) row.count -= 1;
  }
}

function removeSkillsFromHubByIds(ids) {
  const set = new Set(ids);
  for (let i = SKILLS.length - 1; i >= 0; i--) {
    if (set.has(SKILLS[i].id)) {
      decrementCategoryTagCountsForSkill(SKILLS[i]);
      SKILLS.splice(i, 1);
    }
  }
  set.forEach((id) => selectedSkillHubIds.delete(id));
  if (selectedSkillId && set.has(selectedSkillId)) {
    const wasDetail = currentPage === 'skill-detail';
    selectedSkillId = null;
    skillDetailReturnContext = null;
    if (wasDetail) setPage('skills');
  }
}

function isSkillHubBulkActionsTab() {
  return (
    skillStatusFilter === 'review_failed' ||
    skillStatusFilter === 'rejected' ||
    skillStatusFilter === 'published'
  );
}

/** 将「已发布」「未响应」「未通过」技能重新置为审核中。 */
function resubmitSkillsForReview(ids) {
  const today = new Date().toISOString().slice(0, 10);
  ids.forEach((id) => {
    const s = SKILLS.find((x) => x.id === id);
    if (s && (s.status === 'review_failed' || s.status === 'rejected' || s.status === 'published')) {
      s.status = 'reviewing';
      s.updated = today;
    }
  });
}

function updateSkillHubBatchBar() {
  const bar = document.getElementById('skill-batch-action-bar');
  const countEl = document.getElementById('skill-batch-count');
  if (!bar || !countEl) return;
  if (!isSkillHubBulkActionsTab()) {
    bar.classList.remove('af-batch-bar--visible');
    return;
  }
  const n = selectedSkillHubIds.size;
  const show = n > 0;
  bar.classList.toggle('af-batch-bar--visible', show);
  countEl.textContent = `已选 ${n} 个`;
}

function refreshOpenSkillDetailIfNeeded() {
  if (currentPage !== 'skill-detail' || !selectedSkillId) return;
  if (!SKILLS.some((s) => s.id === selectedSkillId)) return;
  const ret = skillDetailReturnContext ? { ...skillDetailReturnContext } : null;
  openSkillDetail(selectedSkillId, ret);
}

/** 将 GitHub 网页 URL 转为 raw.githubusercontent.com 上的 SKILL.md 地址（仅支持 github.com）。 */
function githubPageUrlToSkillMdRawUrl(urlString) {
  const s = (urlString || '').trim();
  if (!s) return null;
  let u;
  try {
    u = new URL(s);
  } catch {
    return null;
  }
  if (u.hostname !== 'github.com') return null;
  const parts = u.pathname.split('/').filter(Boolean);
  if (parts.length < 2) return null;
  const org = parts[0];
  const repo = parts[1].replace(/\.git$/, '');
  const toRaw = (branch, filePath) => {
    const p = (filePath || '').replace(/^\/+/, '');
    return `https://raw.githubusercontent.com/${org}/${repo}/${branch}/${p}`;
  };

  if (parts.length === 2) {
    return toRaw('main', 'SKILL.md');
  }
  if (parts[2] === 'tree' && parts.length >= 4) {
    const branch = parts[3];
    const rest = parts.slice(4).join('/');
    if (!rest) return toRaw(branch, 'SKILL.md');
    const normalized = rest.replace(/\/+$/, '');
    if (normalized.toLowerCase().endsWith('skill.md')) return toRaw(branch, normalized);
    return toRaw(branch, `${normalized}/SKILL.md`);
  }
  if (parts[2] === 'blob' && parts.length >= 4) {
    const branch = parts[3];
    const rest = parts.slice(4).join('/');
    if (!rest) return null;
    return toRaw(branch, rest);
  }
  return null;
}

function fetchSkillMdText(rawUrl) {
  return fetch(rawUrl, { mode: 'cors', headers: { Accept: 'text/plain' } }).then((r) => {
    if (r.ok) return r.text();
    if (r.status === 404 && /\/main\//i.test(rawUrl)) {
      const alt = rawUrl.replace(/\/main\//i, '/master/');
      return fetch(alt, { mode: 'cors', headers: { Accept: 'text/plain' } }).then((r2) => {
        if (!r2.ok) throw new Error(`HTTP ${r.status}（已尝试将分支 main 换为 master）`);
        return r2.text();
      });
    }
    throw new Error(`HTTP ${r.status}`);
  });
}

/** 技能配置 Tab：在 <pre> 中加载远程 SKILL.md 全文（纯文本预览）。 */
function mountSkillMdPreview(preEl, skill) {
  if (!preEl) return;
  const pageUrl =
    skill.sourceKind === 'github' && skill.sourceSummary ? String(skill.sourceSummary).trim() : '';
  const rawUrl = pageUrl ? githubPageUrlToSkillMdRawUrl(pageUrl) : null;
  if (!pageUrl) {
    preEl.textContent =
      '未配置 GitHub 仓库地址。创建技能时填写仓库链接，或在数据中为该技能设置 sourceKind: "github" 与 sourceSummary 后，即可在此预览 SKILL.md。';
    return;
  }
  if (!rawUrl) {
    preEl.textContent =
      '无法从当前 GitHub 链接解析出 raw 的 SKILL.md 地址。请使用 github.com 的仓库根、tree/… 或 blob/… 形式的链接。';
    return;
  }
  preEl.textContent = '正在从 GitHub 加载 SKILL.md…';
  fetchSkillMdText(rawUrl)
    .then((text) => {
      preEl.textContent = text;
    })
    .catch((err) => {
      preEl.textContent = `加载失败：${err && err.message ? err.message : String(err)}。若为私有仓库或受网络策略限制，浏览器可能无法直接访问 raw.githubusercontent.com。`;
    });
}

function filterSkills() {
  return SKILLS.filter(s => {
    if (skillStatusFilter && s.status !== skillStatusFilter) return false;
    if (skillCategoryFilter && s.category !== skillCategoryFilter) return false;
    if (skillTagFilter) {
      const tags = Array.isArray(s.tags) ? s.tags : [];
      if (!tags.includes(skillTagFilter)) return false;
    }
    if (skillSearch) {
      const q = skillSearch.toLowerCase();
      if (!s.name.toLowerCase().includes(q) && !s.id.toLowerCase().includes(q) && !s.desc.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

// --- Skills Page ---
function renderSkillsPage() {
  const filtered = filterSkills();
  if (!isSkillHubBulkActionsTab()) {
    selectedSkillHubIds.clear();
  } else {
    const allowed = new Set(filtered.map((s) => s.id));
    for (const id of [...selectedSkillHubIds]) {
      if (!allowed.has(id)) selectedSkillHubIds.delete(id);
    }
  }
  const total = filtered.length;
  const pageItems = filtered;
  const bulkTab = isSkillHubBulkActionsTab();

  const shell = document.querySelector('.af-skills-shell');
  if (shell) {
    shell.classList.toggle('af-skills-shell--skill-bulk-tab', bulkTab);
    shell.classList.toggle('af-skills-shell--hide-skill-checks', !bulkTab);
    shell.classList.toggle('af-skills-shell--bulk-published', skillStatusFilter === 'published');
  }
  const batchBar = document.getElementById('skill-batch-action-bar');
  if (batchBar) {
    batchBar.hidden = !bulkTab;
    if (!bulkTab) batchBar.classList.remove('af-batch-bar--visible');
  }

  const installHdr = document.getElementById('skill-list-install-header');
  if (installHdr) installHdr.textContent = bulkTab ? '操作' : '安装';

  // Status counts
  const counts = { all: SKILLS.length, published: 0, reviewing: 0, rejected: 0, review_failed: 0 };
  SKILLS.forEach(s => { if (counts[s.status] !== undefined) counts[s.status]++; });

  // Tabs
  const tabs = document.querySelectorAll('.af-skill-tabs__item');
  tabs.forEach(t => {
    const st = t.dataset.skillStatus || '';
    t.classList.toggle('af-skill-tabs__item--active', st === skillStatusFilter);
    const countSpan = t.querySelector('.af-skill-tabs__count');
    if (countSpan) {
      const key = st || 'all';
      countSpan.textContent = counts[key] || 0;
    }
  });

  const listEl = document.getElementById('skill-list-body');
  if (!listEl) return;
  listEl.innerHTML = pageItems.map(s => {
    const rowChecked = selectedSkillHubIds.has(s.id);
    const checkCls = rowChecked ? ' af-checkbox--checked' : '';
    const showRowActions = bulkTab && s.status === skillStatusFilter;
    let installCell = '';
    if (showRowActions && s.status === 'published') {
      installCell = `<div class="af-skill-row-actions">
        <button type="button" class="af-btn af-btn--primary af-btn--sm" data-skill-install="${escapeHtmlCfg(s.id)}">安装</button>
        <button type="button" class="af-btn af-btn--default af-btn--sm" data-skill-reaudit="${escapeHtmlCfg(s.id)}">重新审核</button>
        <button type="button" class="af-btn af-btn--ghost af-btn--sm" data-skill-delete="${escapeHtmlCfg(s.id)}">删除</button>
      </div>`;
    } else if (s.status === 'published') {
      installCell = `<button type="button" class="af-btn af-btn--primary af-btn--sm" data-skill-install="${escapeHtmlCfg(s.id)}">安装</button>`;
    } else if (showRowActions) {
      installCell = `<div class="af-skill-row-actions">
        <button type="button" class="af-btn af-btn--default af-btn--sm" data-skill-reaudit="${escapeHtmlCfg(s.id)}">重新审核</button>
        <button type="button" class="af-btn af-btn--ghost af-btn--sm" data-skill-delete="${escapeHtmlCfg(s.id)}">删除</button>
      </div>`;
    }
    return `
    <div class="af-skill-list-row" data-skill-id="${s.id}" role="listitem">
      <div class="af-skill-list-row__cell af-skill-list-row__cell--check"><div class="af-checkbox${checkCls}" data-skill-check="${escapeHtmlCfg(s.id)}"></div></div>
      <div class="af-skill-list-row__cell">
        <div class="af-skill-name-cell">
          <div class="af-skill-name-cell__icon">⚡</div>
          <div class="af-skill-name-cell__text">
            <span class="af-skill-name-cell__name">${s.name}</span>
            <span class="af-skill-name-cell__id">${s.id}</span>
          </div>
        </div>
      </div>
      <div class="af-skill-list-row__cell"><span class="af-badge af-badge--default">${(SKILL_CATEGORIES.find(c => c.id === s.category) || {}).name || s.category}</span></div>
      <div class="af-skill-list-row__cell">${getOfficialPublisherCell()}</div>
      <div class="af-skill-list-row__cell"><span style="font-family:var(--font-family-code);font-size:12px;color:#6B7280;">v${s.version}</span></div>
      <div class="af-skill-list-row__cell">${getStatusBadge(s.status)}</div>
      <div class="af-skill-list-row__cell" style="font-family:var(--font-family-code);font-size:12px;">${s.installs > 0 ? s.installs.toLocaleString() : '--'}</div>
      <div class="af-skill-list-row__cell af-skill-list-row__cell--install">${installCell}</div>
    </div>
  `;
  }).join('');

  const selectAll = document.querySelector('[data-page-panel="skills"] [data-select-all="skills"]');
  if (selectAll && bulkTab) {
    const ids = pageItems.map((s) => s.id);
    const allOn = ids.length > 0 && ids.every((id) => selectedSkillHubIds.has(id));
    selectAll.classList.toggle('af-checkbox--checked', allOn);
  } else if (selectAll) {
    selectAll.classList.remove('af-checkbox--checked');
  }

  // Toolbar info
  const info = document.getElementById('skill-toolbar-info');
  if (info) {
    info.textContent = total > 0 ? `共 ${total} 条` : '无匹配结果';
  }

  updateSkillHubBatchBar();
  syncSkillTagFilterTriggerLabel();
  syncSkillCategoryFilterTriggerLabel();
}

function closeSkillCategoryFilterPanel() {
  const panel = document.getElementById('skill-category-filter-panel');
  const trig = document.getElementById('skill-category-filter-trigger');
  if (panel) panel.hidden = true;
  if (trig) trig.setAttribute('aria-expanded', 'false');
}

function mountSkillCategoryFilterPanelOptions() {
  const panel = document.getElementById('skill-category-filter-panel');
  if (!panel) return;
  const opts = [
    `<button type="button" role="option" class="af-skill-tag-filter__opt" data-category-value="">全部分类</button>`,
    ...SKILL_CATEGORIES.map(
      (c) =>
        `<button type="button" role="option" class="af-skill-tag-filter__opt" data-category-value="${escapeHtmlCfg(c.id)}">${c.name}</button>`
    ),
  ].join('');
  panel.innerHTML = opts;
}

function syncSkillCategoryFilterTriggerLabel() {
  const label = document.getElementById('skill-category-filter-label');
  if (!label) return;
  if (!skillCategoryFilter) {
    label.textContent = '全部分类';
    return;
  }
  const meta = SKILL_CATEGORIES.find((x) => x.id === skillCategoryFilter);
  label.textContent = meta ? meta.name : skillCategoryFilter;
}

function toggleSkillCategoryFilterPanel() {
  const panel = document.getElementById('skill-category-filter-panel');
  const trig = document.getElementById('skill-category-filter-trigger');
  if (!panel || !trig) return;
  const open = panel.hidden;
  if (open) {
    closeSkillTagFilterPanel();
    mountSkillCategoryFilterPanelOptions();
    panel.hidden = false;
    trig.setAttribute('aria-expanded', 'true');
  } else {
    closeSkillCategoryFilterPanel();
  }
}

function closeSkillTagFilterPanel() {
  const panel = document.getElementById('skill-tag-filter-panel');
  const trig = document.getElementById('skill-tag-filter-trigger');
  if (panel) panel.hidden = true;
  if (trig) trig.setAttribute('aria-expanded', 'false');
}

function mountSkillTagFilterPanelOptions() {
  const panel = document.getElementById('skill-tag-filter-panel');
  if (!panel) return;
  const opts = [
    `<button type="button" role="option" class="af-skill-tag-filter__opt" data-tag-value="">全部标签</button>`,
    ...SKILL_TAGS.map(
      (t) =>
        `<button type="button" role="option" class="af-skill-tag-filter__opt" data-tag-value="${escapeHtmlCfg(t.name)}"><span class="af-skill-tag af-skill-tag--${t.color}">${t.name}</span></button>`
    ),
  ].join('');
  panel.innerHTML = opts;
}

function syncSkillTagFilterTriggerLabel() {
  const label = document.getElementById('skill-tag-filter-label');
  if (!label) return;
  if (!skillTagFilter) {
    label.textContent = '全部标签';
    return;
  }
  const meta = SKILL_TAGS.find((x) => x.name === skillTagFilter);
  label.textContent = meta ? meta.name : skillTagFilter;
}

function toggleSkillTagFilterPanel() {
  const panel = document.getElementById('skill-tag-filter-panel');
  const trig = document.getElementById('skill-tag-filter-trigger');
  if (!panel || !trig) return;
  const open = panel.hidden;
  if (open) {
    closeSkillCategoryFilterPanel();
    mountSkillTagFilterPanelOptions();
    panel.hidden = false;
    trig.setAttribute('aria-expanded', 'true');
  } else {
    closeSkillTagFilterPanel();
  }
}

/** 安全条第一列：与 SkillHub 三态对应（审核中 / 安全 / 危险）。 */
function securityTierFromSkillStatus(status) {
  const map = {
    reviewing: '审核中',
    published: '安全',
    rejected: '危险',
    review_failed: '未知',
    draft: '审核中',
    suspended: '危险',
  };
  return map[status] || '待定';
}

/** 技能详情安全条：审核平台列展示的固定名称（原型）。 */
const SKILLHUB_PLATFORM_DISPLAY = '审核平台';

/** 安全条左侧强调色 / 档位胶囊 data-tier。 */
function securityTierKeyFromStatus(status) {
  const m = {
    published: 'safe',
    rejected: 'danger',
    review_failed: 'unknown',
    reviewing: 'pending',
    draft: 'pending',
    suspended: 'danger',
  };
  return m[status] || 'muted';
}

function openSkillSecurityReportModal(skill) {
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body || !container) return;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  modalConfirmAction = null;
  container.classList.remove('af-modal--create-skill');
  title.textContent = '审核报告';
  const sid = escapeHtmlCfg(skill.id);
  const sname = escapeHtmlCfg(skill.name);
  body.innerHTML = `<p style="margin:0;font-size:14px;color:#374151;line-height:1.55;">技能 <strong>${sname}</strong>（<code style="font-size:12px;">${sid}</code>）的审核报告尚未接入后端，此为占位说明。</p>`;
  overlay.classList.add('af-modal-overlay--visible');
}

function fillSkillDetailSecurity(skill) {
  const set = (id, text) => {
    const n = document.getElementById(id);
    if (n) n.textContent = text;
  };
  const tierKey = securityTierKeyFromStatus(skill.status);
  const bar = document.getElementById('skill-detail-security-bar');
  if (bar) bar.dataset.tier = tierKey;
  const tierEl = document.getElementById('skill-security-trust-level');
  if (tierEl) {
    tierEl.textContent = securityTierFromSkillStatus(skill.status);
    tierEl.dataset.tier = tierKey;
  }
  set('skill-security-platform', SKILLHUB_PLATFORM_DISPLAY);
  const reportBtn = document.getElementById('skill-security-report-btn');
  if (reportBtn) {
    const showReport = skill.status === 'published' || skill.status === 'rejected';
    reportBtn.hidden = !showReport;
  }
}

/** 版本号 patch +1（如 2.1.0 → 2.1.1），用于「更新版本」默认值。 */
function bumpPatchSemver(versionStr) {
  let s = String(versionStr || '0.0.0').trim().replace(/^v/i, '');
  const parts = s.split('.').map((x) => parseInt(x, 10));
  while (parts.length < 3) parts.push(0);
  const major = Number.isFinite(parts[0]) ? parts[0] : 0;
  const minor = Number.isFinite(parts[1]) ? parts[1] : 0;
  let patch = Number.isFinite(parts[2]) ? parts[2] : 0;
  patch += 1;
  return `${major}.${minor}.${patch}`;
}

/** 与创建技能一致的 GitHub https 仓库页校验。 */
function validateSkillGithubPageUrl(urlRaw) {
  const raw = String(urlRaw || '').trim();
  if (!raw) return { ok: false, message: '请填写 GitHub 仓库地址。' };
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:') {
      return { ok: false, message: '仓库地址必须使用 https://（不接受 http）。' };
    }
    if (!/^github\.com$/i.test(u.hostname)) {
      return { ok: false, message: '仓库地址须指向 github.com，且以 https://github.com/ 开头。' };
    }
    if (u.pathname.length <= 1) {
      return { ok: false, message: '请在 https://github.com/ 后填写组织/仓库等路径，不能只填域名。' };
    }
    return { ok: true, sourceSummary: raw };
  } catch {
    return { ok: false, message: '仓库地址格式无效，请粘贴完整的 https://github.com/… 链接。' };
  }
}

function openRenameSkillModal() {
  const skill = SKILLS.find((s) => s.id === selectedSkillId);
  if (!skill) return;
  renameSkillModalOldId = skill.id;
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body || !container) return;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  modalConfirmAction = null;
  container.classList.remove('af-modal--create-skill');
  title.textContent = '修改技能 ID 与名称';
  body.innerHTML = `
    <p class="af-create-skill-form__intro" style="margin-top:0;">保存后 SkillHub 列表与当前详情将同步更新；技能 ID 在全局须唯一。</p>
    <div class="af-create-skill-form">
      <div class="af-create-skill-form__row">
        <label for="rename-skill-id">技能 ID <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="rename-skill-id" type="text" autocomplete="off" value="${escapeHtmlCfg(skill.id)}">
        <div class="af-create-skill-form__hint">小写字母、数字与连字符，不能以连字符开头。</div>
      </div>
      <div class="af-create-skill-form__row">
        <label for="rename-skill-name">显示名称 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="rename-skill-name" type="text" autocomplete="off" value="${escapeHtmlCfg(skill.name)}">
      </div>
    </div>
    <div class="af-create-skill-form__error" id="rename-skill-form-error" role="alert" aria-live="polite" aria-hidden="true"></div>
  `;
  modalConfirmAction = submitRenameSkillFromModal;
  overlay.classList.add('af-modal-overlay--visible');
}

function submitRenameSkillFromModal() {
  const errEl = document.getElementById('rename-skill-form-error');
  const setErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'false');
    }
  };
  const clearErr = () => {
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'true');
    }
  };
  clearErr();
  const oldId = renameSkillModalOldId;
  if (!oldId) {
    setErr('会话已失效，请关闭弹窗后重试。');
    return false;
  }
  const newIdRaw = document.getElementById('rename-skill-id')?.value.trim().toLowerCase() || '';
  const newName = document.getElementById('rename-skill-name')?.value.trim() || '';
  if (!newIdRaw) {
    setErr('请填写技能 ID。');
    return false;
  }
  if (!/^[a-z0-9][a-z0-9-]*$/.test(newIdRaw)) {
    setErr('技能 ID 只能使用小写字母、数字和连字符，且不能以连字符开头。');
    return false;
  }
  if (!newName) {
    setErr('请填写显示名称。');
    return false;
  }
  if (newIdRaw !== oldId && SKILLS.some((s) => s.id === newIdRaw)) {
    setErr('该技能 ID 已存在，请换一个。');
    return false;
  }
  const skill = SKILLS.find((s) => s.id === oldId);
  if (!skill) {
    setErr('找不到该技能。');
    return false;
  }
  skill.id = newIdRaw;
  skill.name = newName;
  selectedSkillId = newIdRaw;
  renameSkillModalOldId = null;
  const ret = skillDetailReturnContext ? { ...skillDetailReturnContext } : null;
  openSkillDetail(selectedSkillId, ret);
  renderSkillsPage();
  if (catTagDetailContext) renderCatTagDetailPage();
  return true;
}

function openUpdateSkillVersionModal() {
  const skill = SKILLS.find((s) => s.id === selectedSkillId);
  if (!skill) return;
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body || !container) return;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  modalConfirmAction = null;
  container.classList.remove('af-modal--create-skill');
  title.textContent = '更新版本';
  const defaultUrl = skill.sourceKind === 'github' && skill.sourceSummary ? String(skill.sourceSummary).trim() : '';
  const nextVer = bumpPatchSemver(skill.version);
  body.innerHTML = `
    <p class="af-create-skill-form__intro" style="margin-top:0;">保存后将更新显示名称、版本、GitHub 来源与版本历史，并将状态置为审核中；技能 ID 请使用「修改名称」调整。</p>
    <div class="af-create-skill-form">
      <div class="af-create-skill-form__row">
        <label for="update-skill-id-ro">技能 ID</label>
        <input class="af-input" id="update-skill-id-ro" type="text" readonly tabindex="-1" value="${escapeHtmlCfg(skill.id)}">
      </div>
      <div class="af-create-skill-form__row">
        <label for="update-skill-display-name">显示名称 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="update-skill-display-name" type="text" autocomplete="off" value="${escapeHtmlCfg(skill.name)}">
      </div>
      <div class="af-create-skill-form__row">
        <label for="update-skill-github">GitHub 仓库地址 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="update-skill-github" type="url" autocomplete="off" placeholder="https://github.com/org/repo/..." value="${escapeHtmlCfg(defaultUrl)}">
        <div class="af-create-skill-form__hint">用于 SKILL.md 远程预览，须为 https://github.com/… 完整链接。</div>
      </div>
      <div class="af-create-skill-form__row">
        <label for="update-skill-version">新版本号 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="update-skill-version" type="text" autocomplete="off" value="${escapeHtmlCfg(nextVer)}">
        <div class="af-create-skill-form__hint">默认在当前版本基础上 patch +0.0.1，可按需修改（形如 1.2.3）。</div>
      </div>
      <div class="af-create-skill-form__row">
        <label for="update-skill-changelog">版本更新说明 <span class="af-create-skill-form__req">*</span></label>
        <textarea class="af-input af-create-skill-form__textarea" id="update-skill-changelog" rows="4" maxlength="2000" placeholder="简要说明本版本变更点"></textarea>
      </div>
    </div>
    <div class="af-create-skill-form__error" id="update-skill-version-form-error" role="alert" aria-live="polite" aria-hidden="true"></div>
  `;
  modalConfirmAction = submitUpdateSkillVersionFromModal;
  overlay.classList.add('af-modal-overlay--visible');
}

function submitUpdateSkillVersionFromModal() {
  const errEl = document.getElementById('update-skill-version-form-error');
  const setErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'false');
    }
  };
  const clearErr = () => {
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'true');
    }
  };
  clearErr();
  const skill = SKILLS.find((s) => s.id === selectedSkillId);
  if (!skill) {
    setErr('找不到该技能。');
    return false;
  }
  const newName = document.getElementById('update-skill-display-name')?.value.trim() || '';
  if (!newName) {
    setErr('请填写显示名称。');
    return false;
  }
  const urlRaw = document.getElementById('update-skill-github')?.value.trim() || '';
  const urlCheck = validateSkillGithubPageUrl(urlRaw);
  if (!urlCheck.ok) {
    setErr(urlCheck.message);
    return false;
  }
  const newVerRaw = document.getElementById('update-skill-version')?.value.trim() || '';
  const verNorm = newVerRaw.replace(/^v/i, '');
  if (!/^\d+\.\d+\.\d+$/.test(verNorm)) {
    setErr('版本号请使用三段数字，形如 1.2.3。');
    return false;
  }
  if (verNorm === String(skill.version).trim().replace(/^v/i, '')) {
    setErr('新版本号须与当前版本号不同。');
    return false;
  }
  const note = document.getElementById('update-skill-changelog')?.value.trim() || '';
  if (!note) {
    setErr('请填写版本更新说明。');
    return false;
  }
  const today = new Date().toISOString().slice(0, 10);
  const oldVer = String(skill.version).trim().replace(/^v/i, '');
  if (!Array.isArray(skill.versionHistory) || skill.versionHistory.length === 0) {
    skill.versionHistory = [
      {
        ver: oldVer,
        date: skill.updated || skill.created,
        changelog: '此条目为更新版本前的当前线（自动归档）。',
      },
    ];
  }
  skill.versionHistory.unshift({ ver: verNorm, date: today, changelog: note });
  skill.name = newName;
  skill.version = verNorm;
  skill.updated = today;
  skill.status = 'reviewing';
  skill.sourceKind = 'github';
  skill.sourceSummary = urlCheck.sourceSummary;
  const ret = skillDetailReturnContext ? { ...skillDetailReturnContext } : null;
  openSkillDetail(selectedSkillId, ret, { activeTab: 'skill-versions' });
  renderSkillsPage();
  if (catTagDetailContext) renderCatTagDetailPage();
  return true;
}

function openSkillDetail(skillId, returnFromCatTagContext = null, openOptions = null) {
  selectedSkillId = skillId;
  const tabAllow = new Set(['skill-info', 'skill-config', 'skill-versions', 'skill-usage']);
  skillActiveTab =
    openOptions && openOptions.activeTab && tabAllow.has(openOptions.activeTab)
      ? openOptions.activeTab
      : 'skill-info';
  skillDetailReturnContext =
    returnFromCatTagContext &&
    returnFromCatTagContext.kind &&
    (returnFromCatTagContext.kind === 'category' || returnFromCatTagContext.kind === 'tag') &&
    returnFromCatTagContext.id
      ? { kind: returnFromCatTagContext.kind, id: String(returnFromCatTagContext.id) }
      : null;

  setPage('skill-detail');

  const backLabel = document.getElementById('skill-detail-back-label');
  if (backLabel) {
    backLabel.textContent = skillDetailReturnContext ? '返回绑定列表' : '返回列表';
  }

  const sidebarActive = skillDetailReturnContext ? 'categories' : 'skills';
  document.querySelectorAll('.af-sidebar__menu-item').forEach(item => {
    item.classList.toggle('af-sidebar__menu-item--active', item.dataset.page === sidebarActive);
  });

  const skill = SKILLS.find(s => s.id === skillId);
  if (!skill) return;

  seedSkillVersionHistoryIfEmpty(skill);

  document.getElementById('detail-skill-name').textContent = skill.name;
  document.getElementById('detail-skill-status').innerHTML = getStatusBadge(skill.status);
  document.getElementById('detail-skill-meta').textContent = `${skill.id} · v${skill.version} · 官方`;

  const updateVerBtn = document.getElementById('skill-update-version-btn');
  if (updateVerBtn) {
    const showUpdateVersion = skill.status === 'published';
    updateVerBtn.hidden = !showUpdateVersion;
  }

  fillSkillDetailSecurity(skill);

  // Reset tabs
  document.querySelectorAll('[data-page-panel="skill-detail"] .af-tabs__item').forEach(t => {
    t.classList.toggle('af-tabs__item--active', t.dataset.tab === skillActiveTab);
  });

  renderSkillTabContent(skill);
}

/** 无版本历史时写入持久基线，避免时间线首行绑定可变 skill.version 造成「更新像替换」。 */
function seedSkillVersionHistoryIfEmpty(skill) {
  if (!skill) return;
  if (Array.isArray(skill.versionHistory) && skill.versionHistory.length > 0) return;
  const cur = String(skill.version != null ? skill.version : '')
    .replace(/^v/i, '')
    .trim();
  if (!cur) return;
  skill.versionHistory = [
    {
      ver: cur,
      date: skill.updated || skill.created,
      changelog: '此前线上版本（历史起点）。之后每次「更新版本」或创建技能（同 ID）会在上方追加新记录。',
    },
  ];
}

function renderSkillTabContent(skill) {
  const container = document.getElementById('skill-tab-content');
  if (!container) return;

  removeSkillDetailCatTagFloatPanels();
  skillDetailCatTagDraft = null;

  if (skillActiveTab === 'skill-info') {
    const catName = (SKILL_CATEGORIES.find(c => c.id === skill.category) || {}).name || skill.category;
    const sourceKindLabels = { folder: '上传文件夹', zip: '上传压缩包', github: 'GitHub 仓库' };
    const sourceKv = skill.sourceKind
      ? `<div class="af-basic-kv__row"><div class="af-basic-kv__label">技能来源</div><div class="af-basic-kv__value">${sourceKindLabels[skill.sourceKind] || skill.sourceKind}<div style="font-size:12px;color:#6B7280;margin-top:4px;word-break:break-all;">${escapeHtmlCfg(skill.sourceSummary || '—')}</div></div></div>`
      : '';
    container.innerHTML = `
      <div class="af-skill-info-card">
        <div class="af-skill-info-card__header">
          <div class="af-skill-info-card__icon">⚡</div>
          <div class="af-skill-info-card__body">
            <div class="af-skill-info-card__title-row">
              <div class="af-skill-info-card__text-block">
                <h3 class="af-skill-info-card__title">${skill.name}</h3>
                <p class="af-skill-info-card__desc">${skill.desc}</p>
              </div>
              <button type="button" class="af-btn af-btn--ghost af-btn--sm" data-action="skill-edit-cat-tags-toggle">修改分类/标签</button>
            </div>
            <div class="af-skill-info-card__tags">
              <span class="af-badge af-badge--default">${catName}</span>
              ${skill.tags.map(t => {
                const tag = SKILL_TAGS.find(tt => tt.name === t);
                const color = tag ? tag.color : 'muted';
                return `<span class="af-skill-tag af-skill-tag--${color}">${t}</span>`;
              }).join('')}
            </div>
            <div id="skill-info-cat-tag-edit" class="af-skill-info-cat-tag-edit" hidden>
              <div class="af-skill-info-cat-tag-edit__grid">
                <div class="af-create-skill-form__cell">
                  <label id="skill-detail-cat-field-label">分类</label>
                  <input type="hidden" id="skill-detail-category-value" value="${escapeHtmlCfg(skill.category)}">
                  <button type="button" class="af-tag-multiselect-trigger" id="skill-detail-category-trigger" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="skill-detail-cat-field-label">
                    <span id="skill-detail-category-label">${escapeHtmlCfg(catName)}</span>
                    <span class="af-tag-multiselect-trigger__chevron" aria-hidden="true">▼</span>
                  </button>
                </div>
                <div class="af-create-skill-form__cell">
                  <label id="skill-detail-tag-field-label">标签（多选）</label>
                  <button type="button" class="af-tag-multiselect-trigger" id="skill-detail-tag-trigger" aria-expanded="false" aria-labelledby="skill-detail-tag-field-label">
                    <span id="skill-detail-tag-summary">请选择标签（可多选）</span>
                    <span class="af-tag-multiselect-trigger__chevron" aria-hidden="true">▼</span>
                  </button>
                </div>
              </div>
              <div class="af-skill-info-cat-tag-edit__actions">
                <button type="button" class="af-btn af-btn--primary af-btn--sm" data-action="skill-detail-save-cat-tags">保存</button>
                <button type="button" class="af-btn af-btn--ghost af-btn--sm" data-action="skill-detail-cancel-cat-tags">取消</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="af-metric-cards">
        <div class="af-metric-card"><div class="af-metric-card__label">累计安装</div><div class="af-metric-card__value">${skill.installs.toLocaleString()}</div></div>
        <div class="af-metric-card"><div class="af-metric-card__label">7日调用</div><div class="af-metric-card__value">${skill.calls7d.toLocaleString()}</div></div>
        <div class="af-metric-card"><div class="af-metric-card__label">平均评分</div><div class="af-metric-card__value">${skill.rating > 0 ? skill.rating.toFixed(1) : '--'}</div></div>
        <div class="af-metric-card"><div class="af-metric-card__label">7日错误率</div><div class="af-metric-card__value">${skill.errorRate > 0 ? skill.errorRate.toFixed(1) + '%' : '--'}</div></div>
      </div>
      <div class="af-card" style="margin-top:20px;">
        <div class="af-section__title">详细信息</div>
        <div class="af-basic-kv">
          <div class="af-basic-kv__row"><div class="af-basic-kv__label">技能 ID</div><div class="af-basic-kv__value" style="font-family:var(--font-family-code);">${skill.id}</div></div>
          <div class="af-basic-kv__row"><div class="af-basic-kv__label">版本</div><div class="af-basic-kv__value">v${skill.version}</div></div>
          <div class="af-basic-kv__row"><div class="af-basic-kv__label">发布方</div><div class="af-basic-kv__value">${getOfficialPublisherCell()}</div></div>
          <div class="af-basic-kv__row"><div class="af-basic-kv__label">分类</div><div class="af-basic-kv__value">${catName}</div></div>
          ${sourceKv}
          <div class="af-basic-kv__row"><div class="af-basic-kv__label">创建时间</div><div class="af-basic-kv__value">${skill.created}</div></div>
          <div class="af-basic-kv__row"><div class="af-basic-kv__label">最后更新</div><div class="af-basic-kv__value">${skill.updated}</div></div>
        </div>
      </div>
    `;
  } else if (skillActiveTab === 'skill-config') {
    const pageUrl =
      skill.sourceKind === 'github' && skill.sourceSummary ? String(skill.sourceSummary).trim() : '';
    const rawPreview = pageUrl ? githubPageUrlToSkillMdRawUrl(pageUrl) : '';
    const linkRow = pageUrl
      ? `<p class="af-skill-md-preview__source">来源：<a href="${escapeHtmlCfg(pageUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtmlCfg(pageUrl)}</a></p>`
      : '';
    const rawRow = rawPreview
      ? `<p class="af-skill-md-preview__raw" title="实际请求地址">raw：<code>${escapeHtmlCfg(rawPreview)}</code></p>`
      : '';
    container.innerHTML = `
      <div class="af-section">
        <div class="af-section__title">SKILL.md 预览</div>
        ${linkRow}
        ${rawRow}
        <div class="af-code-preview af-skill-md-preview">
          <div class="af-code-preview__header">
            <span class="af-code-preview__lang">SKILL.md</span>
          </div>
          <div class="af-skill-md-preview__scroll">
            <pre class="af-skill-md-preview__pre" id="skill-md-preview-pre"></pre>
          </div>
        </div>
      </div>
    `;
    const pre = document.getElementById('skill-md-preview-pre');
    mountSkillMdPreview(pre, skill);
  } else if (skillActiveTab === 'skill-versions') {
    seedSkillVersionHistoryIfEmpty(skill);
    let versions;
    if (Array.isArray(skill.versionHistory) && skill.versionHistory.length > 0) {
      versions = skill.versionHistory.map((entry, i) => ({
        ver: String(entry.ver != null ? entry.ver : '').replace(/^v/i, ''),
        date: String(entry.date != null ? entry.date : ''),
        status: i === 0 ? '当前版本' : '历史版本',
        changelog: String(entry.changelog != null ? entry.changelog : ''),
        current: i === 0,
      }));
    } else {
      const curVer = String(skill.version != null ? skill.version : '').replace(/^v/i, '');
      versions = [
        {
          ver: curVer,
          date: skill.updated,
          status: '当前版本',
          changelog: '暂无版本说明，可通过「更新版本」或创建技能（同 ID）记录变更。',
          current: true,
        },
        { ver: '1.0.0', date: skill.created, status: '历史版本', changelog: '初始发布版本', current: false },
      ];
    }
    container.innerHTML = `
      <div class="af-version-timeline">
        ${versions.map((v, i) => `
          <div class="af-version-timeline__item">
            <div class="af-version-timeline__marker">
              <div class="af-version-timeline__dot ${v.current ? 'af-version-timeline__dot--current' : 'af-version-timeline__dot--old'}"></div>
              ${i < versions.length - 1 ? '<div class="af-version-timeline__line"></div>' : ''}
            </div>
            <div class="af-version-timeline__content">
              <span class="af-version-timeline__ver">v${escapeHtmlCfg(v.ver)}</span>
              <span class="af-version-timeline__date">${escapeHtmlCfg(v.date)}</span>
              <span class="af-badge af-badge--${v.current ? 'success' : 'default'}" style="margin-left:8px;">${v.status}</span>
              <div class="af-version-timeline__changelog">${escapeHtmlCfg(v.changelog)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (skillActiveTab === 'skill-usage') {
    container.innerHTML = `
      <div class="af-metric-cards" style="margin-bottom:24px;">
        <div class="af-metric-card"><div class="af-metric-card__label">30日调用</div><div class="af-metric-card__value">${(skill.calls7d * 4).toLocaleString()}</div></div>
        <div class="af-metric-card"><div class="af-metric-card__label">30日安装增长</div><div class="af-metric-card__value">+${Math.round(skill.installs * 0.12)}</div></div>
        <div class="af-metric-card"><div class="af-metric-card__label">活跃用户</div><div class="af-metric-card__value">${Math.round(skill.installs * 0.6)}</div></div>
      </div>
      <div class="af-chart-grid">
        <div class="af-chart-container">
          <span class="af-chart-container__title">调用趋势（近30天）</span>
          <div style="height:160px;display:flex;align-items:flex-end;gap:3px;padding-top:16px;">
            ${Array.from({length: 30}, (_, i) => {
              const h = Math.round(20 + Math.random() * 80);
              return `<div style="flex:1;background:#3B82F6;border-radius:2px 2px 0 0;height:${h}%;opacity:${0.5 + i/60};"></div>`;
            }).join('')}
          </div>
        </div>
        <div class="af-chart-container">
          <span class="af-chart-container__title">安装趋势（近30天）</span>
          <div style="height:160px;display:flex;align-items:flex-end;gap:3px;padding-top:16px;">
            ${Array.from({length: 30}, (_, i) => {
              const h = Math.round(10 + Math.random() * 60);
              return `<div style="flex:1;background:#52C41A;border-radius:2px 2px 0 0;height:${h}%;opacity:${0.5 + i/60};"></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }
}

// --- Categories Page ---
function syncCategoriesPrimaryButton() {
  const label = document.getElementById('create-category-btn-label');
  if (label) label.textContent = catSubTab === 'tags' ? '新建标签' : '新建分类';
}

function openCreateCategoryModal() {
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body || !container) return;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  modalConfirmAction = null;
  container.classList.remove('af-modal--create-skill');
  title.textContent = '新建分类';
  const nextSort =
    SKILL_CATEGORIES.reduce((m, c) => Math.max(m, Number(c.sort) || 0), 0) + 1;
  body.innerHTML = `
    <p class="af-create-skill-form__intro" style="margin-top:0;">填写后添加到分类列表（原型数据，仅当前会话有效）。</p>
    <div class="af-create-skill-form">
      <div class="af-create-skill-form__row">
        <label for="create-cat-name">分类名称 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="create-cat-name" type="text" placeholder="例如 客户成功" autocomplete="off">
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-cat-slug">slug <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="create-cat-slug" type="text" placeholder="例如 customer-success（小写字母、数字、连字符）" autocomplete="off">
        <div class="af-create-skill-form__hint">将同时作为分类 id，需唯一。</div>
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-cat-desc">简介</label>
        <textarea class="af-input af-create-skill-form__textarea" id="create-cat-desc" rows="3" maxlength="500" placeholder="在分类详情页顶部展示，可选。"></textarea>
      </div>
      <div class="af-create-skill-form__grid af-create-skill-form__grid--2">
        <div class="af-create-skill-form__cell">
          <label for="create-cat-sort">排序</label>
          <input class="af-input" id="create-cat-sort" type="number" min="1" value="${nextSort}">
        </div>
        <div class="af-create-skill-form__cell">
          <label for="create-cat-visible">前台可见</label>
          <select class="af-input af-select" id="create-cat-visible">
            <option value="true" selected>可见</option>
            <option value="false">隐藏</option>
          </select>
        </div>
      </div>
    </div>
    <div class="af-create-skill-form__error" id="create-cat-form-error" role="alert" aria-live="polite" aria-hidden="true"></div>
  `;
  modalConfirmAction = submitCreateCategoryFromModal;
  overlay.classList.add('af-modal-overlay--visible');
}

function submitCreateCategoryFromModal() {
  const errEl = document.getElementById('create-cat-form-error');
  const setErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'false');
    }
  };
  const clearErr = () => {
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'true');
    }
  };
  clearErr();
  const name = document.getElementById('create-cat-name')?.value.trim() || '';
  const slugRaw = document.getElementById('create-cat-slug')?.value.trim().toLowerCase() || '';
  const desc = document.getElementById('create-cat-desc')?.value.trim() || '';
  const sortVal = parseInt(document.getElementById('create-cat-sort')?.value, 10);
  const visible = document.getElementById('create-cat-visible')?.value !== 'false';
  if (!name) {
    setErr('请填写分类名称。');
    return false;
  }
  if (!slugRaw || !/^[a-z0-9][a-z0-9-]*$/.test(slugRaw)) {
    setErr('slug 须为小写字母、数字与连字符，且不能以连字符开头。');
    return false;
  }
  if (SKILL_CATEGORIES.some((c) => c.id === slugRaw || c.slug === slugRaw)) {
    setErr('该 slug 已存在，请换一个。');
    return false;
  }
  const sort = Number.isFinite(sortVal) && sortVal > 0 ? sortVal : SKILL_CATEGORIES.length + 1;
  SKILL_CATEGORIES.push({
    id: slugRaw,
    name,
    slug: slugRaw,
    count: 0,
    sort,
    visible,
    desc,
  });
  renderCategoriesPage();
  return true;
}

const CREATE_TAG_COLOR_OPTIONS = [
  { value: 'blue', label: '蓝' },
  { value: 'red', label: '红' },
  { value: 'purple', label: '紫' },
  { value: 'cyan', label: '青' },
  { value: 'orange', label: '橙' },
  { value: 'muted', label: '灰' },
];

function openCreateTagModal() {
  const overlay = document.getElementById('modal-root');
  const container = document.getElementById('modal-container');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!overlay || !title || !body || !container) return;
  createSkillModalAbortController?.abort();
  createSkillModalAbortController = null;
  removeCreateSkillTagFloatPanel();
  modalConfirmAction = null;
  container.classList.remove('af-modal--create-skill');
  title.textContent = '新建标签';
  const colorOpts = CREATE_TAG_COLOR_OPTIONS.map(
    (o) => `<option value="${o.value}">${o.label}（${o.value}）</option>`,
  ).join('');
  body.innerHTML = `
    <p class="af-create-skill-form__intro" style="margin-top:0;">填写后添加到标签池，创建技能多选标签时将出现此项（原型数据）。</p>
    <div class="af-create-skill-form">
      <div class="af-create-skill-form__row">
        <label for="create-tag-name">标签名 <span class="af-create-skill-form__req">*</span></label>
        <input class="af-input" id="create-tag-name" type="text" placeholder="例如 my-tag（小写、连字符）" autocomplete="off">
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-tag-color">颜色</label>
        <select class="af-input af-select" id="create-tag-color">${colorOpts}</select>
      </div>
      <div class="af-create-skill-form__row">
        <label for="create-tag-desc">简介</label>
        <textarea class="af-input af-create-skill-form__textarea" id="create-tag-desc" rows="3" maxlength="500" placeholder="在标签详情页顶部展示，可选。"></textarea>
      </div>
    </div>
    <div class="af-create-skill-form__error" id="create-tag-form-error" role="alert" aria-live="polite" aria-hidden="true"></div>
  `;
  modalConfirmAction = submitCreateTagFromModal;
  overlay.classList.add('af-modal-overlay--visible');
}

function submitCreateTagFromModal() {
  const errEl = document.getElementById('create-tag-form-error');
  const setErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'false');
    }
  };
  const clearErr = () => {
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('af-create-skill-form__error--visible');
      errEl.setAttribute('aria-hidden', 'true');
    }
  };
  clearErr();
  const name = document.getElementById('create-tag-name')?.value.trim().toLowerCase() || '';
  const color = document.getElementById('create-tag-color')?.value || 'blue';
  const desc = document.getElementById('create-tag-desc')?.value.trim() || '';
  if (!name || !/^[a-z0-9][a-z0-9-]*$/.test(name)) {
    setErr('标签名须为小写字母、数字与连字符，且不能以连字符开头。');
    return false;
  }
  if (SKILL_TAGS.some((t) => t.name === name)) {
    setErr('该标签名已存在。');
    return false;
  }
  SKILL_TAGS.push({ name, color, count: 0, desc });
  renderCategoriesPage();
  return true;
}

function renderCategoriesPage() {
  const container = document.getElementById('categories-content');
  if (!container) return;

  // Update sub-tabs
  document.querySelectorAll('.af-cat-tabs__item').forEach(t => {
    t.classList.toggle('af-cat-tabs__item--active', (t.dataset.catTab || 'categories') === catSubTab);
  });

  syncCategoriesPrimaryButton();

  if (catSubTab === 'categories') {
    container.innerHTML = `
      <div class="af-table__wrapper">
        <table class="af-table af-table--plain">
          <thead>
            <tr>
              <th style="width:40px;"></th>
              <th>分类名称</th>
              <th>slug</th>
              <th>技能数</th>
              <th>排序</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${SKILL_CATEGORIES.map(c => `
              <tr class="af-cat-table-row--clickable" data-cat-detail-id="${escapeHtmlCfg(c.id)}">
                <td><span class="af-drag-handle">≡</span></td>
                <td style="font-weight:500;color:#111827;">${c.name}</td>
                <td><span style="font-family:var(--font-family-code);font-size:12px;color:#6B7280;">${c.slug}</span></td>
                <td>${countSkillsInCategory(c.id)}</td>
                <td>${c.sort}</td>
                <td>${c.visible ? '<span class="af-badge af-badge--success">可见</span>' : '<span class="af-badge af-badge--default">隐藏</span>'}</td>
                <td><button type="button" class="af-btn af-btn--ghost af-btn--sm">编辑</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="af-table__wrapper">
        <table class="af-table af-table--plain">
          <thead>
            <tr>
              <th>标签名</th>
              <th>颜色</th>
              <th>关联技能数</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            ${SKILL_TAGS.map(t => `
              <tr class="af-cat-table-row--clickable" data-tag-detail-name="${escapeHtmlCfg(t.name)}">
                <td style="font-weight:500;color:#111827;">${t.name}</td>
                <td><span class="af-skill-tag af-skill-tag--${t.color}">${t.color}</span></td>
                <td>${countSkillsWithTag(t.name)}</td>
                <td><button type="button" class="af-btn af-btn--ghost af-btn--sm">编辑</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }
}

function openCatTagDetail(kind, id) {
  if (!id) return;
  catTagDetailContext = { kind, id: String(id) };
  setPage('cat-tag-detail');
  document.querySelectorAll('.af-sidebar__menu-item').forEach(item => {
    item.classList.toggle('af-sidebar__menu-item--active', item.dataset.page === 'categories');
  });
}

function renderCatTagDetailPage() {
  const titleEl = document.getElementById('cat-tag-detail-title');
  const metaEl = document.getElementById('cat-tag-detail-meta');
  const descBlock = document.getElementById('cat-tag-detail-desc-block');
  const descEl = document.getElementById('cat-tag-detail-desc');
  const contentEl = document.getElementById('cat-tag-detail-content');
  if (!titleEl || !metaEl || !contentEl) return;

  if (!catTagDetailContext) {
    titleEl.textContent = '—';
    metaEl.textContent = '—';
    if (descEl) descEl.textContent = '';
    if (descBlock) descBlock.hidden = true;
    contentEl.innerHTML = '';
    return;
  }

  const { kind, id } = catTagDetailContext;
  let skills;
  let titleText;
  let metaText;
  let introText = '';

  if (kind === 'category') {
    const cat = SKILL_CATEGORIES.find((c) => c.id === id);
    skills = SKILLS.filter((s) => s.category === id);
    titleText = cat ? cat.name : id;
    const slugPart = cat ? `slug ${cat.slug}` : '';
    metaText = ['分类', slugPart, `${skills.length} 个技能`].filter(Boolean).join(' · ');
    introText = cat && cat.desc ? String(cat.desc).trim() : '';
  } else {
    const tag = SKILL_TAGS.find((t) => t.name === id);
    skills = SKILLS.filter((s) => Array.isArray(s.tags) && s.tags.includes(id));
    titleText = tag ? `标签：${tag.name}` : `标签：${id}`;
    const colorPart = tag ? `颜色 ${tag.color}` : '';
    metaText = ['标签', colorPart, `${skills.length} 个技能`].filter(Boolean).join(' · ');
    introText = tag && tag.desc ? String(tag.desc).trim() : '';
  }

  titleEl.textContent = titleText;
  metaEl.textContent = metaText;
  if (descEl) descEl.textContent = introText;
  if (descBlock) descBlock.hidden = !introText;

  if (skills.length === 0) {
    contentEl.innerHTML = '<div class="af-cat-tag-detail-empty">当前数据集中没有技能绑定此项。</div>';
    return;
  }

  const rows = skills
    .map((s) => {
      const catName = (SKILL_CATEGORIES.find((c) => c.id === s.category) || {}).name || s.category;
      const tagStr = Array.isArray(s.tags) && s.tags.length ? s.tags.join('、') : '—';
      return `
      <tr class="af-cat-tag-skill-row" data-skill-id="${escapeHtmlCfg(s.id)}" role="button" tabindex="0">
        <td style="font-weight:500;color:#111827;">${s.name}</td>
        <td><span style="font-family:var(--font-family-code);font-size:12px;color:#6B7280;">${s.id}</span></td>
        <td><span class="af-badge af-badge--default">${catName}</span></td>
        <td style="font-size:12px;color:#4B5563;max-width:200px;" title="${escapeHtmlCfg(tagStr)}">${tagStr}</td>
        <td><span style="font-family:var(--font-family-code);font-size:12px;color:#6B7280;">v${s.version}</span></td>
        <td>${getStatusBadge(s.status)}</td>
      </tr>`;
    })
    .join('');

  contentEl.innerHTML = `
    <div class="af-table__wrapper">
      <table class="af-table af-table--plain">
        <thead>
          <tr>
            <th>技能名称</th>
            <th>技能 ID</th>
            <th>分类</th>
            <th>标签</th>
            <th>版本</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

// --- Analytics Page ---
function renderAnalyticsPage() {
  const cardsEl = document.getElementById('skill-analytics-cards');
  if (cardsEl) {
    const publishedCount = SKILLS.filter(s => s.status === 'published').length;
    const totalInstalls = SKILLS.reduce((sum, s) => sum + s.installs, 0);
    const totalCalls = SKILLS.reduce((sum, s) => sum + s.calls7d, 0) * 4;
    const activeRate = Math.round((publishedCount / SKILLS.length) * 100);
    cardsEl.innerHTML = `
      <div class="af-metric-card">
        <div class="af-metric-card__label">总技能数</div>
        <div class="af-metric-card__value">${SKILLS.length}</div>
        <div class="af-stat-trend af-stat-trend--up">↑ +8</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">已发布</div>
        <div class="af-metric-card__value">${publishedCount}</div>
        <div class="af-stat-trend af-stat-trend--up">↑ +5</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">总安装量</div>
        <div class="af-metric-card__value">${totalInstalls.toLocaleString()}</div>
        <div class="af-stat-trend af-stat-trend--up">↑ +1.2K</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">30日调用</div>
        <div class="af-metric-card__value">${totalCalls.toLocaleString()}</div>
        <div class="af-stat-trend af-stat-trend--up">↑ +12%</div>
      </div>
      <div class="af-metric-card">
        <div class="af-metric-card__label">活跃率</div>
        <div class="af-metric-card__value">${activeRate}%</div>
        <div class="af-stat-trend af-stat-trend--down">↓ -3%</div>
      </div>
    `;
  }

  // Render simple charts
  const chartContainers = document.querySelectorAll('[data-page-panel="analytics"] .af-chart-container');
  chartContainers.forEach(c => {
    const title = c.querySelector('.af-chart-container__title');
    const chartDiv = c.querySelector('.af-chart-placeholder');
    if (!chartDiv) return;

    if (title && title.textContent === '安装趋势') {
      chartDiv.innerHTML = `<div style="height:160px;display:flex;align-items:flex-end;gap:3px;padding-top:8px;">${Array.from({length: 30}, (_, i) => {
        const h = Math.round(30 + Math.random() * 70);
        return `<div style="flex:1;background:#3B82F6;border-radius:2px 2px 0 0;height:${h}%;opacity:${0.4 + i/50};"></div>`;
      }).join('')}</div>`;
    } else if (title && title.textContent === '分类分布') {
      const topCats = [...SKILL_CATEGORIES]
        .map((c) => ({ c, n: countSkillsInCategory(c.id) }))
        .sort((a, b) => b.n - a.n)
        .slice(0, 6);
      const maxCount = topCats.length ? Math.max(...topCats.map((x) => x.n), 1) : 1;
      chartDiv.innerHTML = `<div style="display:flex;flex-direction:column;gap:10px;padding-top:8px;">${topCats.map(({ c, n }) => `
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="width:100px;font-size:12px;color:#6B7280;text-align:right;">${c.name}</span>
          <div style="flex:1;height:20px;background:#F3F4F6;border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:${Math.round((n / maxCount) * 100)}%;background:#3B82F6;border-radius:4px;"></div>
          </div>
          <span style="font-size:12px;font-weight:600;color:#111827;width:30px;">${n}</span>
        </div>
      `).join('')}</div>`;
    } else if (title && title.textContent.includes('热门')) {
      const topSkills = [...SKILLS].sort((a, b) => b.installs - a.installs).slice(0, 8);
      const maxInstalls = topSkills[0].installs;
      chartDiv.innerHTML = `<div style="display:flex;flex-direction:column;gap:8px;padding-top:8px;">${topSkills.map(s => `
        <div style="display:flex;align-items:center;gap:10px;">
          <span style="width:120px;font-size:12px;color:#374151;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${s.name}</span>
          <div style="flex:1;height:18px;background:#F3F4F6;border-radius:4px;overflow:hidden;">
            <div style="height:100%;width:${Math.round(s.installs/maxInstalls*100)}%;background:#6366F1;border-radius:4px;"></div>
          </div>
          <span style="font-size:11px;font-weight:600;color:#111827;width:40px;">${s.installs.toLocaleString()}</span>
        </div>
      `).join('')}</div>`;
    } else if (title && title.textContent.includes('审核')) {
      const pending = SKILLS.filter(s => s.status === 'reviewing').length;
      chartDiv.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;padding-top:8px;">
          <div style="text-align:center;padding:16px;background:#F9FAFB;border-radius:8px;">
            <div style="font-size:24px;font-weight:700;color:#111827;">4.2h</div>
            <div style="font-size:12px;color:#6B7280;margin-top:4px;">平均审核时长</div>
          </div>
          <div style="text-align:center;padding:16px;background:#F9FAFB;border-radius:8px;">
            <div style="font-size:24px;font-weight:700;color:#111827;">88%</div>
            <div style="font-size:12px;color:#6B7280;margin-top:4px;">通过率</div>
          </div>
          <div style="text-align:center;padding:16px;background:#F9FAFB;border-radius:8px;">
            <div style="font-size:24px;font-weight:700;color:#FF4D4F;">${pending}</div>
            <div style="font-size:12px;color:#6B7280;margin-top:4px;">待审核</div>
          </div>
        </div>
      `;
    }
  });
}

// --- SkillHub Event Listeners ---

// Skills page: status tabs
document.querySelector('[data-page-panel="skills"]')?.addEventListener('click', (e) => {
  const checkbox = e.target.closest('.af-checkbox');
  if (checkbox && isSkillHubBulkActionsTab()) {
    if (checkbox.dataset.selectAll === 'skills') {
      e.preventDefault();
      e.stopPropagation();
      const ids = filterSkills().map((s) => s.id);
      const allChecked = ids.length > 0 && ids.every((id) => selectedSkillHubIds.has(id));
      if (allChecked) ids.forEach((id) => selectedSkillHubIds.delete(id));
      else ids.forEach((id) => selectedSkillHubIds.add(id));
      renderSkillsPage();
      return;
    }
    if (checkbox.dataset.skillCheck) {
      e.preventDefault();
      e.stopPropagation();
      const id = checkbox.dataset.skillCheck;
      selectedSkillHubIds.has(id) ? selectedSkillHubIds.delete(id) : selectedSkillHubIds.add(id);
      renderSkillsPage();
      return;
    }
  }

  if (e.target.closest('#skill-batch-cancel-btn')) {
    e.preventDefault();
    selectedSkillHubIds.clear();
    renderSkillsPage();
    return;
  }

  const batchBtn = e.target.closest('[data-skill-batch]');
  if (batchBtn && isSkillHubBulkActionsTab()) {
    e.preventDefault();
    const action = batchBtn.dataset.skillBatch;
    const ids = [...selectedSkillHubIds].filter((id) => {
      const s = SKILLS.find((x) => x.id === id);
      return s && s.status === skillStatusFilter;
    });
    if (!ids.length) return;
    if (action === 'reaudit') {
      resubmitSkillsForReview(ids);
      ids.forEach((id) => selectedSkillHubIds.delete(id));
      refreshOpenSkillDetailIfNeeded();
    } else if (action === 'delete') {
      if (!confirm(`确定删除已选的 ${ids.length} 个技能？此操作不可撤销。`)) return;
      removeSkillsFromHubByIds(ids);
    }
    renderSkillsPage();
    if (currentPage === 'analytics') renderAnalyticsPage();
    if (currentPage === 'categories') renderCategoriesPage();
    if (catTagDetailContext) renderCatTagDetailPage();
    return;
  }

  const reauditOne = e.target.closest('[data-skill-reaudit]');
  if (reauditOne) {
    e.preventDefault();
    e.stopPropagation();
    const id = reauditOne.getAttribute('data-skill-reaudit');
    const sk = SKILLS.find((s) => s.id === id);
    if (!sk || sk.status !== skillStatusFilter) return;
    resubmitSkillsForReview([id]);
    selectedSkillHubIds.delete(id);
    renderSkillsPage();
    refreshOpenSkillDetailIfNeeded();
    if (currentPage === 'analytics') renderAnalyticsPage();
    if (currentPage === 'categories') renderCategoriesPage();
    if (catTagDetailContext) renderCatTagDetailPage();
    return;
  }

  const delOne = e.target.closest('[data-skill-delete]');
  if (delOne) {
    e.preventDefault();
    e.stopPropagation();
    const id = delOne.getAttribute('data-skill-delete');
    const sk = SKILLS.find((s) => s.id === id);
    if (!sk || sk.status !== skillStatusFilter) return;
    if (!confirm(`确定删除技能「${sk.name}」（${id}）？此操作不可撤销。`)) return;
    removeSkillsFromHubByIds([id]);
    renderSkillsPage();
    if (currentPage === 'analytics') renderAnalyticsPage();
    if (currentPage === 'categories') renderCategoriesPage();
    if (catTagDetailContext) renderCatTagDetailPage();
    return;
  }

  const installBtn = e.target.closest('[data-skill-install]');
  if (installBtn) {
    e.preventDefault();
    e.stopPropagation();
    const sid = installBtn.getAttribute('data-skill-install');
    const sk = SKILLS.find((s) => s.id === sid);
    if (sk && sk.status === 'published') {
      sk.installs = (Number(sk.installs) || 0) + 1;
      renderSkillsPage();
    }
    return;
  }

  // Status tab
  const tab = e.target.closest('.af-skill-tabs__item');
  if (tab) {
    skillStatusFilter = tab.dataset.skillStatus || '';
    renderSkillsPage();
    return;
  }

  const row = e.target.closest('.af-skill-list-row[data-skill-id]');
  if (row && !e.target.closest('button') && !e.target.closest('.af-checkbox')) {
    openSkillDetail(row.dataset.skillId);
    return;
  }
});

// Skills page: create skill
document.getElementById('create-skill-btn')?.addEventListener('click', () => {
  openCreateSkillModal();
});

// Skills page: search
document.getElementById('skill-search')?.addEventListener('input', (e) => {
  skillSearch = e.target.value;
  renderSkillsPage();
});

// Skills page: filters
document.getElementById('skill-reset-filters')?.addEventListener('click', () => {
  skillSearch = '';
  skillStatusFilter = '';
  skillCategoryFilter = '';
  skillTagFilter = '';
  document.getElementById('skill-search').value = '';
  closeSkillCategoryFilterPanel();
  closeSkillTagFilterPanel();
  renderSkillsPage();
});

document.addEventListener(
  'click',
  (e) => {
    const tagWrap = document.getElementById('skill-tag-filter-wrap');
    const tagPanel = document.getElementById('skill-tag-filter-panel');
    if (tagWrap && tagPanel && !tagPanel.hidden && !tagWrap.contains(e.target)) {
      closeSkillTagFilterPanel();
    }
    const catWrap = document.getElementById('skill-category-filter-wrap');
    const catPanel = document.getElementById('skill-category-filter-panel');
    if (catWrap && catPanel && !catPanel.hidden && !catWrap.contains(e.target)) {
      closeSkillCategoryFilterPanel();
    }
  },
  true
);

document.getElementById('skill-category-filter-trigger')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  toggleSkillCategoryFilterPanel();
});

document.getElementById('skill-category-filter-panel')?.addEventListener('click', (e) => {
  const opt = e.target.closest('.af-skill-tag-filter__opt');
  if (!opt || !opt.closest('#skill-category-filter-panel')) return;
  e.preventDefault();
  e.stopPropagation();
  skillCategoryFilter = opt.dataset.categoryValue || '';
  closeSkillCategoryFilterPanel();
  closeSkillTagFilterPanel();
  renderSkillsPage();
});

document.getElementById('skill-tag-filter-trigger')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  toggleSkillTagFilterPanel();
});

document.getElementById('skill-tag-filter-panel')?.addEventListener('click', (e) => {
  const opt = e.target.closest('.af-skill-tag-filter__opt');
  if (!opt || !opt.closest('#skill-tag-filter-panel')) return;
  e.preventDefault();
  e.stopPropagation();
  skillTagFilter = opt.dataset.tagValue || '';
  closeSkillTagFilterPanel();
  renderSkillsPage();
});

// Skill detail: back button
document.querySelector('[data-back-skills]')?.addEventListener('click', () => {
  selectedSkillId = null;
  if (skillDetailReturnContext) {
    const { kind, id } = skillDetailReturnContext;
    skillDetailReturnContext = null;
    const backLabel = document.getElementById('skill-detail-back-label');
    if (backLabel) backLabel.textContent = '返回列表';
    openCatTagDetail(kind, id);
    return;
  }
  setPage('skills');
});

// Skill detail: tabs + 安全条审核报告（占位）
document.querySelector('[data-page-panel="skill-detail"]')?.addEventListener('click', (e) => {
  if (e.target.closest('[data-action="rename-skill"]')) {
    e.preventDefault();
    openRenameSkillModal();
    return;
  }
  if (e.target.closest('[data-action="update-skill-version"]')) {
    e.preventDefault();
    openUpdateSkillVersionModal();
    return;
  }
  if (e.target.closest('#skill-security-report-btn')) {
    e.preventDefault();
    const skill = SKILLS.find(s => s.id === selectedSkillId);
    if (skill) openSkillSecurityReportModal(skill);
    return;
  }
  if (e.target.closest('[data-action="skill-edit-cat-tags-toggle"]')) {
    e.preventDefault();
    const panel = document.getElementById('skill-info-cat-tag-edit');
    const skill = SKILLS.find((s) => s.id === selectedSkillId);
    if (!panel || !skill) return;
    if (panel.hidden) {
      skillDetailCatTagDraft = { category: skill.category, tags: [...(skill.tags || [])] };
      const hid = document.getElementById('skill-detail-category-value');
      const lab = document.getElementById('skill-detail-category-label');
      const cn = (SKILL_CATEGORIES.find((c) => c.id === skill.category) || {}).name || skill.category;
      if (hid) hid.value = skill.category;
      if (lab) lab.textContent = cn;
      updateSkillDetailTagSummaryFromDraft();
      skillDetailSyncTagFloatCheckboxes();
      panel.hidden = false;
    } else {
      closeSkillDetailCatTagEdit();
    }
    return;
  }
  if (e.target.closest('[data-action="skill-detail-save-cat-tags"]')) {
    e.preventDefault();
    const skill = SKILLS.find((s) => s.id === selectedSkillId);
    if (!skill || !skillDetailCatTagDraft) return;
    const hid = document.getElementById('skill-detail-category-value');
    const newCategory = (hid && hid.value) || skill.category;
    if (!SKILL_CATEGORIES.some((c) => c.id === newCategory)) return;
    const known = new Set(SKILL_TAGS.map((t) => t.name));
    const newTags = (skillDetailCatTagDraft.tags || []).filter((t) => known.has(t));
    const oldCategory = skill.category;
    const oldTags = [...(skill.tags || [])];
    applySkillCategoryTagCountDelta(oldCategory, newCategory, oldTags, newTags);
    skill.category = newCategory;
    skill.tags = newTags;
    skill.updated = new Date().toISOString().slice(0, 10);
    closeSkillDetailCatTagEdit();
    renderSkillTabContent(skill);
    if (currentPage === 'skills') renderSkillsPage();
    if (currentPage === 'categories') renderCategoriesPage();
    if (catTagDetailContext) renderCatTagDetailPage();
    return;
  }
  if (e.target.closest('[data-action="skill-detail-cancel-cat-tags"]')) {
    e.preventDefault();
    closeSkillDetailCatTagEdit();
    return;
  }
  if (e.target.closest('#skill-detail-category-trigger')) {
    e.preventDefault();
    e.stopPropagation();
    const categoryTrigger = document.getElementById('skill-detail-category-trigger');
    const categoryLabel = document.getElementById('skill-detail-category-label');
    let catFloat = document.getElementById('skill-detail-category-float-root');
    if (catFloat && catFloat.style.display === 'block') {
      catFloat.style.display = 'none';
      categoryTrigger?.setAttribute('aria-expanded', 'false');
      return;
    }
    if (!catFloat) {
      catFloat = document.createElement('div');
      catFloat.id = 'skill-detail-category-float-root';
      catFloat.className = 'af-tag-multiselect__float af-create-skill-category-float';
      catFloat.setAttribute('role', 'listbox');
      catFloat.innerHTML = SKILL_CATEGORIES.map(
        (c) =>
          `<button type="button" class="af-create-skill-category-float__item" data-cat-id="${escapeHtmlCfg(c.id)}" role="option">${escapeHtmlCfg(c.name)}</button>`,
      ).join('');
      document.body.appendChild(catFloat);
      catFloat.addEventListener('click', (ev) => {
        const btn = ev.target.closest('.af-create-skill-category-float__item');
        if (!btn) return;
        const id = btn.dataset.catId;
        const hidden = document.getElementById('skill-detail-category-value');
        if (hidden) hidden.value = id;
        if (categoryLabel) categoryLabel.textContent = btn.textContent.trim();
        if (skillDetailCatTagDraft) skillDetailCatTagDraft.category = id;
        catFloat.style.display = 'none';
        categoryTrigger?.setAttribute('aria-expanded', 'false');
      });
    }
    catFloat.style.display = 'block';
    positionCreateSkillTagFloat(categoryTrigger, catFloat);
    categoryTrigger?.setAttribute('aria-expanded', 'true');
    return;
  }
  if (e.target.closest('#skill-detail-tag-trigger')) {
    e.preventDefault();
    e.stopPropagation();
    const tagTrigger = document.getElementById('skill-detail-tag-trigger');
    let floatRoot = document.getElementById('skill-detail-tag-float-root');
    if (floatRoot && floatRoot.style.display === 'block') {
      floatRoot.style.display = 'none';
      updateSkillDetailTagSummaryFromDraft();
      return;
    }
    if (!floatRoot) {
      floatRoot = document.createElement('div');
      floatRoot.id = 'skill-detail-tag-float-root';
      floatRoot.className = 'af-tag-multiselect__float';
      floatRoot.setAttribute('role', 'listbox');
      floatRoot.setAttribute('aria-multiselectable', 'true');
      floatRoot.innerHTML = SKILL_TAGS.map((t) => {
        const name = escapeHtmlCfg(t.name);
        return `<label class="af-tag-multiselect__option"><input type="checkbox" name="skill-detail-edit-tag" value="${name}"> <span class="af-skill-tag af-skill-tag--${t.color}">${name}</span></label>`;
      }).join('');
      document.body.appendChild(floatRoot);
      floatRoot.querySelectorAll('input[name="skill-detail-edit-tag"]').forEach((cb) => {
        cb.addEventListener('change', () => {
          if (!skillDetailCatTagDraft) return;
          skillDetailCatTagDraft.tags = Array.from(
            floatRoot.querySelectorAll('input[name="skill-detail-edit-tag"]:checked'),
          ).map((x) => x.value);
          updateSkillDetailTagSummaryFromDraft();
        });
      });
    }
    skillDetailSyncTagFloatCheckboxes();
    floatRoot.style.display = 'block';
    positionCreateSkillTagFloat(tagTrigger, floatRoot);
    updateSkillDetailTagSummaryFromDraft();
    return;
  }
  const tab = e.target.closest('.af-tabs__item');
  if (tab && tab.dataset.tab) {
    skillActiveTab = tab.dataset.tab;
    document.querySelectorAll('[data-page-panel="skill-detail"] .af-tabs__item').forEach(t => {
      t.classList.toggle('af-tabs__item--active', t.dataset.tab === skillActiveTab);
    });
    const skill = SKILLS.find(s => s.id === selectedSkillId);
    if (skill) renderSkillTabContent(skill);
  }
});

document.addEventListener(
  'mousedown',
  (e) => {
    if (currentPage !== 'skill-detail') return;
    const panel = document.getElementById('skill-info-cat-tag-edit');
    if (!panel || panel.hidden) return;
    const floatRoot = document.getElementById('skill-detail-tag-float-root');
    const trig = document.getElementById('skill-detail-tag-trigger');
    if (floatRoot && floatRoot.style.display === 'block') {
      const t = e.target;
      if (!floatRoot.contains(t) && !trig?.contains(t)) {
        floatRoot.style.display = 'none';
        updateSkillDetailTagSummaryFromDraft();
      }
    }
    const catFloat = document.getElementById('skill-detail-category-float-root');
    const catTrig = document.getElementById('skill-detail-category-trigger');
    if (catFloat && catFloat.style.display === 'block') {
      const t = e.target;
      if (!catFloat.contains(t) && !catTrig?.contains(t)) {
        catFloat.style.display = 'none';
        catTrig?.setAttribute('aria-expanded', 'false');
      }
    }
  },
  true,
);

// Categories page: 新建分类 / 新建标签
document.getElementById('create-category-btn')?.addEventListener('click', () => {
  if (currentPage !== 'categories') return;
  if (catSubTab === 'tags') openCreateTagModal();
  else openCreateCategoryModal();
});

// Categories page: sub-tabs + row → 绑定技能详情
document.querySelector('[data-page-panel="categories"]')?.addEventListener('click', (e) => {
  const tab = e.target.closest('.af-cat-tabs__item');
  if (tab) {
    catSubTab = tab.dataset.catTab || 'categories';
    renderCategoriesPage();
    return;
  }
  if (e.target.closest('button') || e.target.closest('.af-drag-handle')) return;
  const catRow = e.target.closest('tr[data-cat-detail-id]');
  if (catRow && catRow.dataset.catDetailId) {
    openCatTagDetail('category', catRow.dataset.catDetailId);
    return;
  }
  const tagRow = e.target.closest('tr[data-tag-detail-name]');
  if (tagRow && tagRow.dataset.tagDetailName) {
    openCatTagDetail('tag', tagRow.dataset.tagDetailName);
  }
});

document.querySelector('[data-back-categories]')?.addEventListener('click', () => {
  catTagDetailContext = null;
  setPage('categories');
});

document.querySelector('[data-page-panel="cat-tag-detail"]')?.addEventListener('click', (e) => {
  const row = e.target.closest('.af-cat-tag-skill-row[data-skill-id]');
  if (row && !e.target.closest('button')) {
    const ctx = catTagDetailContext ? { ...catTagDetailContext } : null;
    openSkillDetail(row.dataset.skillId, ctx);
  }
});

// ============================================================
// 11. Initialization
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Inject icons into all [data-icon] elements
  injectIcons();

  // Initial render
  renderFleetPage();
});
