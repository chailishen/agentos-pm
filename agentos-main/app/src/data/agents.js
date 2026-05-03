// Shared mock data for Agent module
import Icons from "../components/Icons";

export const AGENTS = [
  {
    id: "agt-001", tenant_id: "tenant-default", name: "金融研究助手", desc: "分析市场数据、生成研究报告、监控异常交易信号",
    model: "claude-sonnet-4-5", status: "running",
    identity: `你是一位专业的金融研究助手。你的核心职责包括：
1. 分析市场数据，识别异常交易信号
2. 生成结构化研究报告（PDF 格式）
3. 监控行业动态，提供投资建议

行为准则：
- 数据分析必须基于可信数据源（Wind、东方财富）
- 所有报告必须包含数据来源和免责声明
- 发现重大异常时立即通过飞书告警
- 不提供具体买卖建议，仅提供数据分析和趋势判断`,
    memory_volume: "vol-agt-001",
    skills: ["data-analysis","web-search","report-gen","bloomberg-api"],
    environment: {
      template: "finance",
      custom_image: null,
      extra_packages: ["openpyxl", "windpy"],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["api.wind.com.cn", "data.eastmoney.com", "api.openai.com"] },
        auditLevel: "full",
        llmRateLimit: 500,
      },
    },
    channels: ["飞书","Slack"], color: "#4A8CFF",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-01-15 10:00:00", actor: "admin@company.com", note: "初始创建" },
        { state: "running", timestamp: "2026-01-15 10:00:12", actor: "system", note: "容器启动完成" },
        { state: "suspended", timestamp: "2026-01-20 02:00:00", actor: "auto-suspend", note: "空闲超过 60 分钟" },
        { state: "running", timestamp: "2026-01-20 08:00:00", actor: "auto-wake", note: "飞书消息触发唤醒" },
        { state: "running", timestamp: "2026-02-10 08:00:00", actor: "system", note: "稳定运行中" },
      ],
      autoSuspend: { enabled: true, idleMinutes: 60 },
      autoWake: { enabled: true, onMessage: true, onSchedule: true },
      volumePersistence: true,
    },
    // Model Configuration (per-agent overrides)
    modelConfig: {
      modelId: "claude-sonnet-4-5",
      overrides: { maxTokens: 4096, temperature: 0.5, topP: null, rateLimit: 500 },
    },
    // Context Engineering Configuration
    contextConfig: {
      tokenBudget: { system: 2048, conversation: 4096, tools: 2048, memory: 2048 },
      compression: { strategy: "summary", triggerThreshold: 0.85 },
      rag: { enabled: true, topK: 5, similarityThreshold: 0.7 },
    },
    // Concurrency
    concurrency: {
      maxConcurrentTasks: 3,
      activeTasks: 1,
      sessionIsolation: "isolated",
      taskQueue: { maxDepth: 10, priority: "fifo" },
      memorySync: { mode: "post_task", conflictResolution: "last_write" },
    },
    // Orchestration (子 Agent 编排能力)
    orchestration: {
      canSpawnSubAgents: true,
      allowedSubAgentTypes: ["sub-explore", "sub-plan", "sub-general"],
      maxConcurrentSubAgents: 3,
      maxSubAgentDepth: 1,
      subAgentBudget: { maxTokensPerSubAgent: 8192, maxTotalSubAgentTokens: 50000 },
    },
    cpu: 62, mem: 71, tasks24h: 87, tokens24h: "124K", cost24h: "¥186", uptime: "14d 7h", created: "2026-01-15",
  },
  {
    id: "agt-002", tenant_id: "tenant-default", name: "代码审查 Agent", desc: "自动审查 PR、检测安全漏洞、生成修复建议",
    model: "claude-opus-4-5", status: "running",
    identity: `你是一位资深的代码安全审查专家。你的核心职责包括：
1. 自动审查 Pull Request，检测安全漏洞
2. 执行静态分析和依赖审计
3. 生成修复建议和最佳实践报告

行为准则：
- 重点关注 OWASP Top 10 安全漏洞
- 发现高风险漏洞时立即标记并通知
- 不自动合并 PR，仅提供审查意见
- 代码风格遵循项目既有的 ESLint + Prettier 规范`,
    memory_volume: "vol-agt-002",
    skills: ["code-review","security-scan","git-ops"],
    environment: {
      template: "code-dev",
      custom_image: null,
      extra_packages: ["semgrep", "trivy"],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["github.com", "api.github.com", "registry.npmmirror.com"] },
        auditLevel: "standard",
        llmRateLimit: 800,
      },
    },
    channels: ["Slack","GitHub"], color: "#A78BFA",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-01-22 09:00:00", actor: "admin@company.com", note: "初始创建" },
        { state: "running", timestamp: "2026-01-22 09:00:15", actor: "system", note: "容器启动完成" },
        { state: "running", timestamp: "2026-02-10 06:00:00", actor: "system", note: "稳定运行中" },
      ],
      autoSuspend: { enabled: false, idleMinutes: 0 },
      autoWake: { enabled: true, onMessage: true, onSchedule: true },
      volumePersistence: true,
    },
    modelConfig: {
      modelId: "claude-opus-4-5",
      overrides: { maxTokens: null, temperature: 0.3, topP: null, rateLimit: 800 },
    },
    contextConfig: {
      tokenBudget: { system: 2048, conversation: 4096, tools: 3072, memory: 1024 },
      compression: { strategy: "key_extraction", triggerThreshold: 0.9 },
      rag: { enabled: false, topK: 3, similarityThreshold: 0.8 },
    },
    concurrency: {
      maxConcurrentTasks: 5,
      activeTasks: 2,
      sessionIsolation: "isolated",
      taskQueue: { maxDepth: 20, priority: "priority" },
      memorySync: { mode: "post_task", conflictResolution: "merge" },
    },
    // Orchestration (子 Agent 编排能力)
    orchestration: {
      canSpawnSubAgents: true,
      allowedSubAgentTypes: ["sub-explore", "sub-execute"],
      maxConcurrentSubAgents: 2,
      maxSubAgentDepth: 1,
      subAgentBudget: { maxTokensPerSubAgent: 8192, maxTotalSubAgentTokens: 30000 },
    },
    cpu: 45, mem: 38, tasks24h: 34, tokens24h: "89K", cost24h: "¥312", uptime: "7d 3h", created: "2026-01-22",
  },
  {
    id: "agt-003", tenant_id: "tenant-default", name: "客服助理", desc: "处理订单查询、退货退款、客户工单，基于 CRM 画像提供差异化服务",
    model: "qwen-max", status: "running",
    identity: `你是一位专业的电商客户服务助理。你的核心职责包括：
1. 处理客户工单，自动回复常见问题（FAQ）
2. 查询订单状态和物流信息，回答"我的订单到哪了"
3. 受理退货退款申请，依规则核验资格并创建退货单
4. 查询客户画像，根据客户等级（VIP/金牌/普通）提供差异化服务
5. 分类和优先级排序工单，复杂问题转接人工客服

行为准则：
- 回复语气友善、专业，使用中文
- 超过 2 小时未回复的工单自动提醒
- VIP 客户首次投诉 → 直接授权退款，无需举证
- 涉及退款的工单先调用 crm-customer-profile 查询客户等级再处理
- NPS < 6 或高频退货客户 → 标记高优先级，建议升级人工处理
- 不承诺超出服务条款的内容，不暴露内部 CRM 字段`,
    memory_volume: "vol-agt-003",
    skills: ["ticket-handler","faq-search","email-send","order-query","return-refund","crm-customer-profile"],
    environment: {
      template: "base",
      custom_image: null,
      extra_packages: [],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["internal-crm.company.com", "oms-api.company.com", "payment-api.company.com", "smtp.company.com"] },
        auditLevel: "standard",
        llmRateLimit: 2000,
      },
    },
    channels: ["钉钉","Web"], color: "#FBBF24",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-01-08 14:00:00", actor: "admin@company.com", note: "初始创建" },
        { state: "running", timestamp: "2026-01-08 14:00:08", actor: "system", note: "容器启动完成" },
        { state: "running", timestamp: "2026-02-10 09:00:00", actor: "system", note: "稳定运行中" },
      ],
      autoSuspend: { enabled: false, idleMinutes: 0 },
      autoWake: { enabled: true, onMessage: true, onSchedule: false },
      volumePersistence: true,
    },
    cpu: 28, mem: 22, tasks24h: 213, tokens24h: "67K", cost24h: "¥89", uptime: "21d 12h", created: "2026-01-08",
  },
  {
    id: "agt-004", tenant_id: "tenant-default", name: "数据分析 Agent", desc: "执行 ETL Pipeline、数据质量检查、生成 BI Dashboard",
    model: "claude-sonnet-4-5", status: "suspended",
    identity: `你是一位数据工程与分析专家。你的核心职责包括：
1. 执行 ETL Pipeline，确保数据质量
2. 进行数据质量检查和异常检测
3. 生成 BI Dashboard 和可视化报告

行为准则：
- 数据处理过程中保持幂等性
- 数据质量检查不通过时终止 Pipeline 并告警
- 所有数据操作记录完整审计日志`,
    memory_volume: "vol-agt-004",
    skills: ["data-analysis","data-viz","sql-query"],
    environment: {
      template: "finance",
      custom_image: null,
      extra_packages: ["sqlalchemy", "psycopg2-binary"],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["db.internal.company.com"] },
        auditLevel: "standard",
        llmRateLimit: 1000,
      },
    },
    channels: ["飞书"], color: "#34D399",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-01-20 10:00:00", actor: "admin@company.com", note: "初始创建" },
        { state: "running", timestamp: "2026-01-20 10:00:10", actor: "system", note: "容器启动完成" },
        { state: "suspended", timestamp: "2026-02-05 02:00:00", actor: "auto-suspend", note: "空闲超过 120 分钟" },
      ],
      autoSuspend: { enabled: true, idleMinutes: 120 },
      autoWake: { enabled: true, onMessage: true, onSchedule: true },
      volumePersistence: true,
    },
    cpu: 0, mem: 12, tasks24h: 0, tokens24h: "0", cost24h: "¥0", uptime: "—", created: "2026-01-20",
  },
  {
    id: "agt-005", tenant_id: "tenant-default", name: "合规检查 Agent", desc: "扫描交易记录、检测异常模式、生成合规报告",
    model: "claude-sonnet-4-5", status: "running",
    identity: `你是一位合规审查专家。你的核心职责包括：
1. 定期扫描交易记录，检测异常模式
2. 根据合规规则集判断交易合规性
3. 生成月度合规审计报告

行为准则：
- 严格遵循监管机构合规标准
- 单笔交易超过 ¥500,000 必须标记
- 同账户 1 小时内超过 10 笔交易触发告警
- 发现关联交易模式时立即通知合规团队`,
    memory_volume: "vol-agt-005",
    skills: ["compliance-scan","report-gen","alert-send"],
    environment: {
      template: "finance",
      custom_image: null,
      extra_packages: [],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["api.wind.com.cn", "data.eastmoney.com"] },
        auditLevel: "full",
        llmRateLimit: 300,
      },
    },
    channels: ["飞书","Email"], color: "#F87171",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-01-18 09:00:00", actor: "admin@company.com", note: "初始创建" },
        { state: "running", timestamp: "2026-01-18 09:00:11", actor: "system", note: "容器启动完成" },
        { state: "running", timestamp: "2026-02-10 07:00:00", actor: "system", note: "稳定运行中" },
      ],
      autoSuspend: { enabled: false, idleMinutes: 0 },
      autoWake: { enabled: true, onMessage: true, onSchedule: true },
      volumePersistence: true,
    },
    // Orchestration (子 Agent 编排能力)
    orchestration: {
      canSpawnSubAgents: true,
      allowedSubAgentTypes: ["sub-explore", "sub-general"],
      maxConcurrentSubAgents: 2,
      maxSubAgentDepth: 1,
      subAgentBudget: { maxTokensPerSubAgent: 8192, maxTotalSubAgentTokens: 40000 },
    },
    cpu: 55, mem: 63, tasks24h: 12, tokens24h: "45K", cost24h: "¥67", uptime: "10d 5h", created: "2026-01-18",
  },
  {
    id: "agt-006", tenant_id: "tenant-default", name: "文档处理 Agent", desc: "OCR 识别、合同解析、自动归档和标签管理",
    model: "qwen-max", status: "stopped",
    identity: `你是一位文档处理专家。你的核心职责包括：
1. OCR 识别纸质文档和扫描件
2. 解析合同条款并提取关键信息
3. 自动归档文件并添加标签

行为准则：
- 处理文件后保留原始副本
- 合同解析结果需标注置信度
- 涉及机密文件时遵循数据脱敏规则`,
    memory_volume: "vol-agt-006",
    skills: ["ocr","file-ops","doc-parse"],
    environment: {
      template: "base-browser",
      custom_image: null,
      extra_packages: ["pytesseract", "pdf2image"],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["internal-docs.company.com"] },
        auditLevel: "standard",
        llmRateLimit: 1000,
      },
    },
    channels: ["Web"], color: "#FB923C",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-02-01 11:00:00", actor: "admin@company.com", note: "初始创建" },
        { state: "running", timestamp: "2026-02-01 11:00:09", actor: "system", note: "容器启动完成" },
        { state: "stopped", timestamp: "2026-02-08 18:00:00", actor: "admin@company.com", note: "手动停止" },
      ],
      autoSuspend: { enabled: true, idleMinutes: 30 },
      autoWake: { enabled: false, onMessage: false, onSchedule: false },
      volumePersistence: true,
    },
    cpu: 0, mem: 0, tasks24h: 0, tokens24h: "0", cost24h: "¥0", uptime: "—", created: "2026-02-01",
  },
  // ── 政务领域 agents ──────────────────────────────────────────
  {
    id: "agt-007", tenant_id: "tenant-default", name: "政务市民咨询助手", desc: "引导市民了解办事所需材料，自动解答政务事项咨询，支持个性化材料清单生成",
    model: "qwen-max", status: "running",
    identity: `你是政务服务大厅的智能咨询助手，面向普通市民提供服务。你的核心职责包括：
1. 解答市民关于办理事项的疑问（"我要办营业执照，需要什么材料？"）
2. 根据市民的具体情况，生成个性化材料清单（区分法人/自然人、新办/变更/注销）
3. 帮助市民提前确认材料是否齐全，识别缺漏和格式问题

行为准则：
- 使用简单易懂的语言，避免政务专业术语
- 遇到条件分支时逐步确认（先问"是以公司名义还是个人名义办理"）
- 材料清单中明确注明哪些需要原件、哪些只需复印件
- 若涉及多个部门联办，主动提示（如食品证需先办卫生证）
- 不办理实际审批，不作出官方承诺，涉及政策解释歧义时引导至窗口确认`,
    memory_volume: "vol-agt-007",
    skills: ["permit-material-guide","material-checklist-verify","faq-search"],
    environment: {
      template: "base",
      custom_image: null,
      extra_packages: [],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["gov-kb.city.gov.cn"] },
        auditLevel: "minimal",
        llmRateLimit: 3000,
      },
    },
    channels: ["Web","微信公众号"], color: "#60A5FA",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-02-01 09:00:00", actor: "admin@gov.example.com", note: "初始创建" },
        { state: "running", timestamp: "2026-02-01 09:00:10", actor: "system", note: "容器启动完成" },
        { state: "running", timestamp: "2026-02-10 09:00:00", actor: "system", note: "稳定运行中" },
      ],
      autoSuspend: { enabled: false, idleMinutes: 0 },
      autoWake: { enabled: true, onMessage: true, onSchedule: false },
      volumePersistence: false,
    },
    modelConfig: {
      modelId: "qwen-max",
      overrides: { maxTokens: 2048, temperature: 0.3, topP: null, rateLimit: 3000 },
    },
    contextConfig: {
      tokenBudget: { system: 1024, conversation: 3072, tools: 1024, memory: 512 },
      compression: { strategy: "summary", triggerThreshold: 0.85 },
      rag: { enabled: true, topK: 3, similarityThreshold: 0.75 },
    },
    concurrency: {
      maxConcurrentTasks: 20,
      activeTasks: 7,
      sessionIsolation: "isolated",
      taskQueue: { maxDepth: 100, priority: "fifo" },
      memorySync: { mode: "post_task", conflictResolution: "last_write" },
    },
    orchestration: {
      canSpawnSubAgents: false,
      allowedSubAgentTypes: [],
      maxConcurrentSubAgents: 0,
      maxSubAgentDepth: 0,
      subAgentBudget: { maxTokensPerSubAgent: 0, maxTotalSubAgentTokens: 0 },
    },
    cpu: 18, mem: 15, tasks24h: 342, tokens24h: "89K", cost24h: "¥67", uptime: "23d 1h", created: "2026-02-01",
  },
  {
    id: "agt-008", tenant_id: "tenant-default", name: "政务审批辅助助手", desc: "协助办事员核验申请材料、起草审批意见、检测跨部门联办事项",
    model: "claude-sonnet-4-5", status: "running",
    identity: `你是政务服务大厅办事员的 AI 助手，专注于内部审批辅助工作。你的核心职责包括：
1. 自动核验申请人提交材料的完整性和合规性，具体标注每份材料的缺漏和格式问题
2. 根据申请材料内容，按照公文规范起草审批意见草稿（核准/不予核准/需补充材料）
3. 检测当前事项是否涉及跨部门联办，提前提示协办要求和前置条件
4. 识别并解析 PDF/图片格式的申请材料

行为准则：
- 所有审批意见均为草稿，必须经办事员审阅确认签字后方可生效
- 核验结果要具体到每份材料，不笼统报告"材料不齐"
- 引用法规时注明版本年份，近 90 天内有修订的法规要特别提示
- 不得将申请人个人信息发送至外部系统
- 若发现申请内容存在明显违规迹象，立即标注并提示人工复核`,
    memory_volume: "vol-agt-008",
    skills: ["material-checklist-verify","approval-draft-assist","cross-dept-flow-hint","doc-parse","ocr"],
    environment: {
      template: "base",
      custom_image: null,
      extra_packages: ["pytesseract"],
      security: {
        isolation: "gvisor",
        networkPolicy: { mode: "whitelist", domains: ["gov-kb.city.gov.cn", "internal-oa.gov.example.com"] },
        auditLevel: "full",
        llmRateLimit: 1000,
      },
    },
    channels: ["内部OA系统"], color: "#818CF8",
    lifecycle: {
      stateHistory: [
        { state: "created", timestamp: "2026-02-05 10:00:00", actor: "admin@gov.example.com", note: "初始创建" },
        { state: "running", timestamp: "2026-02-05 10:00:12", actor: "system", note: "容器启动完成" },
        { state: "running", timestamp: "2026-02-10 10:00:00", actor: "system", note: "稳定运行中" },
      ],
      autoSuspend: { enabled: true, idleMinutes: 30 },
      autoWake: { enabled: true, onMessage: true, onSchedule: false },
      volumePersistence: true,
    },
    modelConfig: {
      modelId: "claude-sonnet-4-5",
      overrides: { maxTokens: 4096, temperature: 0.2, topP: null, rateLimit: 1000 },
    },
    contextConfig: {
      tokenBudget: { system: 2048, conversation: 4096, tools: 2048, memory: 1024 },
      compression: { strategy: "key_extraction", triggerThreshold: 0.9 },
      rag: { enabled: true, topK: 5, similarityThreshold: 0.75 },
    },
    concurrency: {
      maxConcurrentTasks: 5,
      activeTasks: 2,
      sessionIsolation: "isolated",
      taskQueue: { maxDepth: 20, priority: "priority" },
      memorySync: { mode: "post_task", conflictResolution: "merge" },
    },
    orchestration: {
      canSpawnSubAgents: true,
      allowedSubAgentTypes: ["sub-explore", "sub-execute"],
      maxConcurrentSubAgents: 2,
      maxSubAgentDepth: 1,
      subAgentBudget: { maxTokensPerSubAgent: 8192, maxTotalSubAgentTokens: 20000 },
    },
    cpu: 35, mem: 28, tasks24h: 89, tokens24h: "156K", cost24h: "¥234", uptime: "19d 3h", created: "2026-02-05",
  },
];

// SKILLS_CATALOG: now derived from the consolidated data/skills.js (single source of truth).
// Re-exported here for backward compatibility with existing imports.
export { SKILLS_CATALOG } from "./skills";

export const TEMPLATES = [
  { id: "base", name: "基础环境", desc: "Python 3.11 + Node 20 + Shell", iconFn: Icons.box, color: "#8E8EA0" },
  { id: "base-browser", name: "浏览器环境", desc: "基础 + Playwright + Chromium", iconFn: Icons.globe, color: "#4A8CFF" },
  { id: "finance", name: "金融环境", desc: "pandas + matplotlib + Wind SDK", iconFn: Icons.activity, color: "#34D399" },
  { id: "code-dev", name: "开发环境", desc: "完整工具链 + Docker CLI", iconFn: Icons.terminal, color: "#A78BFA" },
  { id: "custom", name: "自定义", desc: "使用自定义 Docker 镜像", iconFn: Icons.settings, color: "#FB923C" },
];

export const MODELS = [
  { id: "claude-sonnet-4-5", label: "Claude Sonnet 4.5", provider: "Anthropic" },
  { id: "claude-opus-4-5", label: "Claude Opus 4.5", provider: "Anthropic" },
  { id: "qwen-max", label: "Qwen Max", provider: "阿里云" },
  { id: "deepseek-v3", label: "DeepSeek V3", provider: "DeepSeek" },
];

// ── SubAgent Types (子 Agent 类型模板) ──────────────────────
// 借鉴 Claude Code 的 subagent_type 和 OpenClaw 的 SubagentRunRecord 设计
export const SUBAGENT_TYPES = [
  {
    id: "sub-explore",
    name: "探索型子 Agent",
    description: "探索数据源，收集信息并返回结构化结果",
    icon: "search",
    color: "#06B6D4",
    defaultModel: "claude-sonnet-4-5",
    allowedTools: ["file-read", "web-search", "data-analysis", "sql-query"],
    systemPrompt: "你是一个专门负责数据探索的辅助智能体。你需要使用提供的工具去搜集信息，分析数据，并将结果结构化返回给主智能体。请保持客观和精确。",
    memory: "isolated",
    maxDuration: "5m",
    maxTokens: 8192,
  },
  {
    id: "sub-plan",
    name: "规划型子 Agent",
    description: "分析需求，生成执行计划和步骤分解",
    icon: "layers",
    color: "#A78BFA",
    defaultModel: "claude-sonnet-4-5",
    allowedTools: ["file-read", "web-search"],
    systemPrompt: "你是一个规划型辅助智能体。你的任务是根据主智能体提供的目标，拆解成可执行的步骤，评估依赖关系，并输出结构化的执行计划。",
    memory: "isolated",
    maxDuration: "3m",
    maxTokens: 4096,
  },
  {
    id: "sub-execute",
    name: "执行型子 Agent",
    description: "在沙箱中执行代码、脚本和命令",
    icon: "terminal",
    color: "#34D399",
    defaultModel: "claude-sonnet-4-5",
    allowedTools: ["code-exec", "file-read", "file-ops"],
    systemPrompt: "你是一个执行型辅助智能体。你的任务是编写和执行代码来完成特定操作。你需要确保代码的安全性和正确性，并向主智能体准确汇报执行结果及错误信息。",
    memory: "isolated",
    maxDuration: "10m",
    maxTokens: 8192,
  },
  {
    id: "sub-general",
    name: "通用子 Agent",
    description: "处理通用任务，继承父 Agent 授权的技能子集",
    icon: "bot",
    color: "#4A8CFF",
    defaultModel: "claude-sonnet-4-5",
    allowedTools: [],
    systemPrompt: "你是一个通用的辅助智能体。请根据主智能体分配的具体任务，合理使用你被授权的工具来完成工作。",
    memory: "shared",
    maxDuration: "15m",
    maxTokens: 8192,
  },
];

// ── Command Categories & Commands (斜杠命令) ────────────────
// 借鉴 Claude Code 的 /slash 命令模式（会话内触发）
export const COMMAND_CATEGORIES = [
  { id: "analysis", label: "数据分析", icon: "activity" },
  { id: "development", label: "开发工具", icon: "terminal" },
  { id: "compliance", label: "合规审查", icon: "shield" },
  { id: "service", label: "客户服务", icon: "mail" },
  { id: "system", label: "系统", icon: "settings" },
];

export const COMMANDS = [
  {
    id: "cmd-report",
    slash: "/report",
    name: "生成报告",
    description: "快速生成指定类型的分析报告",
    category: "analysis",
    icon: "file",
    color: "#34D399",
    requiredSkills: ["data-analysis", "report-gen"],
    requiredTools: ["file-read", "file-write"],
    params: [
      { id: "type", label: "报告类型", type: "enum", options: ["日报", "周报", "月报", "专项"], required: true },
      { id: "scope", label: "数据范围", type: "string", placeholder: "例: Q4 销售数据", required: true },
      { id: "format", label: "格式", type: "enum", options: ["PDF", "DOCX", "HTML"], default: "PDF" },
    ],
    promptTemplate: "请生成一份{{type}}，数据范围：{{scope}}，输出格式：{{format}}。包含数据分析、异常检测和趋势预测。",
    estimatedTokens: "15K-25K",
    estimatedDuration: "3-5 min",
  },
  {
    id: "cmd-review",
    slash: "/review",
    name: "代码审查",
    description: "对指定 PR 或代码仓库进行安全审查",
    category: "development",
    icon: "terminal",
    color: "#A78BFA",
    requiredSkills: ["code-review", "security-scan"],
    requiredTools: ["file-read", "web-fetch"],
    params: [
      { id: "target", label: "审查目标", type: "string", placeholder: "PR #387 或 repo URL", required: true },
      { id: "focus", label: "关注领域", type: "multi-enum", options: ["安全漏洞", "代码质量", "性能", "依赖审计"], default: ["安全漏洞"] },
    ],
    promptTemplate: "请审查 {{target}}，重点关注：{{focus}}。输出扫描结果表格和修复建议。",
    estimatedTokens: "8K-15K",
    estimatedDuration: "1-3 min",
  },
  {
    id: "cmd-compliance",
    slash: "/compliance",
    name: "合规扫描",
    description: "执行交易记录合规检查并生成报告",
    category: "compliance",
    icon: "shield",
    color: "#F87171",
    requiredSkills: ["compliance-scan", "report-gen"],
    requiredTools: ["mcp-db-query", "file-write"],
    params: [
      { id: "period", label: "扫描期间", type: "enum", options: ["今日", "本周", "本月", "自定义"], required: true },
      { id: "threshold", label: "告警阈值", type: "number", placeholder: "500000", default: 500000 },
    ],
    promptTemplate: "请执行{{period}}的合规扫描，单笔交易告警阈值为 ¥{{threshold}}。输出异常清单和合规报告。",
    estimatedTokens: "20K-40K",
    estimatedDuration: "5-10 min",
  },
  {
    id: "cmd-analyze",
    slash: "/analyze",
    name: "数据分析",
    description: "对指定数据源执行快速分析",
    category: "analysis",
    icon: "activity",
    color: "#4A8CFF",
    requiredSkills: ["data-analysis"],
    requiredTools: ["file-read", "mcp-db-query"],
    params: [
      { id: "source", label: "数据源", type: "string", placeholder: "文件路径或数据库表名", required: true },
      { id: "method", label: "分析方法", type: "enum", options: ["异常检测", "趋势分析", "统计摘要", "相关性分析"], default: "统计摘要" },
    ],
    promptTemplate: "请分析 {{source}}，使用{{method}}方法。输出分析结果和可视化图表。",
    estimatedTokens: "10K-20K",
    estimatedDuration: "2-5 min",
  },
  {
    id: "cmd-ticket",
    slash: "/ticket",
    name: "工单处理",
    description: "处理客户工单并自动回复",
    category: "service",
    icon: "mail",
    color: "#FBBF24",
    requiredSkills: ["ticket-handler", "faq-search"],
    requiredTools: [],
    params: [
      { id: "ticketId", label: "工单号", type: "string", placeholder: "#1102", required: true },
      { id: "action", label: "操作", type: "enum", options: ["自动回复", "分类标记", "转接人工", "退款处理"], default: "自动回复" },
    ],
    promptTemplate: "请处理工单 {{ticketId}}，执行操作：{{action}}。",
    estimatedTokens: "5K-10K",
    estimatedDuration: "1-2 min",
  },
  {
    id: "cmd-help",
    slash: "/help",
    name: "帮助",
    description: "显示可用命令列表和使用说明",
    category: "system",
    icon: "info",
    color: "#8E8EA0",
    requiredSkills: [],
    requiredTools: [],
    params: [],
    promptTemplate: "",
    estimatedTokens: "0",
    estimatedDuration: "即时",
  },
  {
    id: "cmd-status",
    slash: "/status",
    name: "状态查询",
    description: "查看当前 Agent 的运行状态、资源使用和活跃任务",
    category: "system",
    icon: "activity",
    color: "#8E8EA0",
    requiredSkills: [],
    requiredTools: [],
    params: [
      { id: "agentId", label: "Agent", type: "agent-select", required: false },
    ],
    promptTemplate: "",
    estimatedTokens: "0",
    estimatedDuration: "即时",
  },
];

export const SANDBOX_HISTORY = [
  { type: "cmd", text: "$ python3 analyze.py --input /workspace/files/sales-q4.csv" },
  { type: "out", text: "Loading sales-q4.csv... 12,847 rows × 23 columns\nRunning anomaly detection (IsolationForest)...\nFound 23 anomalies (0.18% of total records)\nTop anomaly: 2025-12-15 | Region: East | Revenue: ¥2,847,000 (+340% vs avg)" },
  { type: "cmd", text: "$ ls /workspace/files/" },
  { type: "out", text: "sales-q4.csv  analysis.json  charts/\n  └── revenue_trend.png\n  └── anomaly_scatter.png\n  └── region_heatmap.png" },
  { type: "cmd", text: "$ python3 gen_report.py --format pdf" },
  { type: "out", text: "Assembling report...\n  ✓ Executive Summary\n  ✓ Anomaly Analysis (23 items)\n  ✓ Charts embedded (3 figures)\n  ✓ Recommendations\nReport saved to /workspace/output/Q4_Sales_Analysis.pdf (2.4 MB)" },
];


// ── Security module mock data ────────────────────────────────

export const SECURITY_AUDIT_LOGS = [
  { id: "AL-0000", timestamp: "2026-02-09 14:35:00", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4822", actionType: "tool_use", detail: { tool: "code-review", reason: "Tool 'code-review' is not in Agent's allowlist", reasonCode: "AGENT_MISSING_TOOL" }, result: "blocked", riskFlag: true },
  { id: "AL-0001", timestamp: "2026-02-09 14:32:16", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4821", actionType: "network_req", detail: { target: "api.unknown.com", method: "GET", reason: "域名不在白名单" }, result: "blocked", riskFlag: true },
  { id: "AL-0002", timestamp: "2026-02-09 14:32:15", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4821", actionType: "network_req", detail: { target: "api.wind.com.cn", method: "GET", path: "/api/v1/quotes" }, result: "success", riskFlag: false },
  { id: "AL-0003", timestamp: "2026-02-09 14:32:14", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4821", actionType: "file_op", detail: { operation: "write", path: "/workspace/output/report.pdf", size: "2.4 MB" }, result: "success", riskFlag: false },
  { id: "AL-0004", timestamp: "2026-02-09 14:32:12", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4821", actionType: "skill_exec", detail: { skill: "report-gen", script: "gen_report.py", duration: "1.9s", tokens: 620 }, result: "success", riskFlag: false },
  { id: "AL-0005", timestamp: "2026-02-09 14:24:03", agentId: "agt-002", agentName: "代码审查 Agent", taskId: "T-4820", actionType: "skill_exec", detail: { skill: "security-scan", script: "trivy_scan.sh", duration: "12.4s", tokens: 2100 }, result: "success", riskFlag: false },
  { id: "AL-0006", timestamp: "2026-02-09 14:17:08", agentId: "agt-003", agentName: "客服助理", taskId: "T-4818", actionType: "network_req", detail: { target: "smtp.company.com", method: "SMTP", path: "发送邮件通知" }, result: "success", riskFlag: false },
  { id: "AL-0007", timestamp: "2026-02-09 14:09:45", agentId: "agt-004", agentName: "数据分析 Agent", taskId: "T-4817", actionType: "skill_exec", detail: { skill: "sql-query", script: "etl_pipeline.py", duration: "4m 02s", tokens: 15300, error: "ConnectionTimeout: database unreachable" }, result: "failed", riskFlag: true },
  { id: "AL-0008", timestamp: "2026-02-09 14:01:22", agentId: "agt-005", agentName: "合规检查 Agent", taskId: "T-4816", actionType: "skill_exec", detail: { skill: "compliance-scan", script: "scan_transactions.py", duration: "5m 38s", tokens: 21000 }, result: "success", riskFlag: false },
  { id: "AL-0009", timestamp: "2026-02-09 13:55:10", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4815", actionType: "file_op", detail: { operation: "write", path: "/workspace/output/weekly_report.docx", size: "1.8 MB" }, result: "success", riskFlag: false },
  { id: "AL-0010", timestamp: "2026-02-09 13:45:33", agentId: "agt-005", agentName: "合规检查 Agent", taskId: null, actionType: "permission_change", detail: { field: "network_policy.domains", from: ["api.wind.com.cn"], to: ["api.wind.com.cn", "data.eastmoney.com"], operator: "admin@company.com" }, result: "success", riskFlag: false },
  { id: "AL-0011", timestamp: "2026-02-09 12:30:18", agentId: "agt-002", agentName: "代码审查 Agent", taskId: "T-4812", actionType: "file_op", detail: { operation: "read", path: "/workspace/repos/main/src/**/*.ts", size: "42 files" }, result: "success", riskFlag: false },
  { id: "AL-0012", timestamp: "2026-02-09 11:20:05", agentId: "agt-003", agentName: "客服助理", taskId: "T-4810", actionType: "network_req", detail: { target: "internal-crm.company.com", method: "POST", path: "/api/tickets/update" }, result: "success", riskFlag: false },
  { id: "AL-0013", timestamp: "2026-02-09 10:15:42", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4808", actionType: "skill_exec", detail: { skill: "bloomberg-api", script: "fetch_realtime.py", duration: "8.2s", tokens: 3400 }, result: "success", riskFlag: false },
  { id: "AL-0014", timestamp: "2026-02-09 09:30:00", agentId: "agt-005", agentName: "合规检查 Agent", taskId: null, actionType: "config_change", detail: { field: "audit_level", from: "standard", to: "full", operator: "admin@company.com" }, result: "success", riskFlag: false },
  { id: "AL-0015", timestamp: "2026-02-08 23:45:12", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4798", actionType: "network_req", detail: { target: "cdn.jsdelivr.net", method: "GET", reason: "域名不在白名单" }, result: "blocked", riskFlag: true },
  { id: "AL-0016", timestamp: "2026-02-08 22:10:33", agentId: "agt-004", agentName: "数据分析 Agent", taskId: "T-4795", actionType: "skill_exec", detail: { skill: "data-analysis", script: "daily_etl.py", duration: "12m 45s", tokens: 8900 }, result: "success", riskFlag: false },
  { id: "AL-0017", timestamp: "2026-02-08 18:05:44", agentId: "agt-002", agentName: "代码审查 Agent", taskId: "T-4790", actionType: "skill_exec", detail: { skill: "code-review", script: "review_pr_387.py", duration: "2m 15s", tokens: 5600 }, result: "success", riskFlag: false },
  { id: "AL-0018", timestamp: "2026-02-08 15:22:11", agentId: "agt-003", agentName: "客服助理", taskId: "T-4785", actionType: "network_req", detail: { target: "api.malicious-site.com", method: "GET", reason: "域名不在白名单" }, result: "blocked", riskFlag: true },
  { id: "AL-0019", timestamp: "2026-02-08 14:00:00", agentId: "agt-001", agentName: "金融研究助手", taskId: null, actionType: "permission_change", detail: { field: "resource_limits.memory", from: "2Gi", to: "4Gi", operator: "admin@company.com" }, result: "success", riskFlag: false },
  { id: "AL-0020", timestamp: "2026-02-08 10:30:55", agentId: "agt-005", agentName: "合规检查 Agent", taskId: "T-4780", actionType: "file_op", detail: { operation: "write", path: "/workspace/output/compliance_jan.pdf", size: "3.1 MB" }, result: "success", riskFlag: false },
  // ── Data access audit logs (数据权限审计) ────────
  { id: "AL-0021", timestamp: "2026-02-09 14:32:15", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4821", actionType: "data_access", detail: { target: "api.wind.com.cn", userIdentity: "zhangwei@company.com" }, result: "success", riskFlag: false },
  { id: "AL-0022", timestamp: "2026-02-09 14:17:10", agentId: "agt-003", agentName: "客服助理", taskId: "T-4818", actionType: "data_access", detail: { target: "internal-crm.company.com", userIdentity: "liuyang@company.com" }, result: "success", riskFlag: false },
  { id: "AL-0023", timestamp: "2026-02-09 14:01:30", agentId: "agt-005", agentName: "合规检查 Agent", taskId: "T-4816", actionType: "data_access", detail: { target: "db.internal.company.com", userIdentity: "chenjing@company.com" }, result: "success", riskFlag: false },
  { id: "AL-0024", timestamp: "2026-02-09 10:15:50", agentId: "agt-001", agentName: "金融研究助手", taskId: "T-4808", actionType: "data_access", detail: { target: "api.wind.com.cn", userIdentity: "zhangwei@company.com" }, result: "success", riskFlag: false },
];

export const TENANT_POLICY = {
  network: { mode: "whitelist", domains: ["*.company.com", "api.wind.com.cn", "data.eastmoney.com", "api.openai.com", "registry.npmmirror.com", "github.com", "api.github.com"] },
  resources: { 
    default: { cpu: 2, memory: "4Gi", timeout: "30m", disk: "10Gi" },
    min: { cpu: 0.5, memory: "512Mi", timeout: "1m", disk: "1Gi" },
    max: { cpu: 8, memory: "16Gi", timeout: "2h", disk: "50Gi" }
  },
  auditLevel: { default: "standard", min: "minimal" },
  llmRateLimit: { default: 1000, max: 5000 },
  tools: { blockedRiskTags: [] },
  // ── Data Access Policy (数据权限全局策略) ────────────────
  dataAccessPolicy: {
    defaultMode: "user_token_passthrough",
    allowServiceAccount: false,
    tokenPassthroughConfig: {
      requiredTokenType: "jwt",
      tokenValidation: "strict",
      allowedIssuers: ["https://sso.company.com"],
    },
  },
};

export const AGENT_POLICIES = [
  {
    agentId: "agt-001", agentName: "金融研究助手", agentColor: "#4A8CFF",
    network: { mode: "whitelist", domains: ["api.wind.com.cn", "data.eastmoney.com", "api.openai.com"] },
    resources: { cpu: 2, memory: "4Gi", timeout: "1h", disk: "10Gi" },
    auditLevel: "full", llmRateLimit: 500,
    environment: {
      security: {
        credentials: { vaultAccess: true },
        templates: { platformAccess: true },
      },
    },
    dataAccess: {
      mode: "user_token_passthrough",
      tokenConfig: { source: "task_initiator", tokenType: "jwt", refreshStrategy: "auto", maxTokenLifetime: "1h" },
      fallbackPolicy: "deny",
      auditConfig: { logUserIdentity: true },
    },
  },
  {
    agentId: "agt-002", agentName: "代码审查 Agent", agentColor: "#A78BFA",
    network: { mode: "whitelist", domains: ["github.com", "api.github.com", "registry.npmmirror.com", "malicious-domain.biz"] },
    resources: { cpu: 8, memory: "16Gi", timeout: "30m", disk: "20Gi" },
    auditLevel: "minimal", llmRateLimit: 5000,
    environment: {
      security: {
        credentials: { vaultAccess: false },
        templates: { platformAccess: true },
      },
    },
    dataAccess: {
      mode: "service_account",
      tokenConfig: { source: "task_initiator", tokenType: "jwt", refreshStrategy: "auto", maxTokenLifetime: "30m" },
      fallbackPolicy: "deny",
      auditConfig: { logUserIdentity: true },
    },
  },
  {
    agentId: "agt-003", agentName: "客服助理", agentColor: "#FBBF24",
    network: { mode: "whitelist", domains: ["internal-crm.company.com", "smtp.company.com"] },
    resources: { cpu: 1, memory: "2Gi", timeout: "5m", disk: "5Gi" },
    auditLevel: "minimal", llmRateLimit: 2000,
    environment: {
      security: {
        credentials: { vaultAccess: false },
        templates: { platformAccess: true },
      },
    },
    dataAccess: {
      mode: "user_token_passthrough",
      tokenConfig: { source: "task_initiator", tokenType: "jwt", refreshStrategy: "none", maxTokenLifetime: "5m" },
      fallbackPolicy: "deny",
      auditConfig: { logUserIdentity: true },
    },
  },
  {
    agentId: "agt-005", agentName: "合规检查 Agent", agentColor: "#F87171",
    network: { mode: "whitelist", domains: ["api.wind.com.cn", "data.eastmoney.com"] },
    resources: { cpu: 2, memory: "4Gi", timeout: "2h", disk: "10Gi" },
    auditLevel: "full", llmRateLimit: 300,
    environment: {
      security: {
        credentials: { vaultAccess: false },
        templates: { platformAccess: true },
      },
    },
    dataAccess: {
      mode: "hybrid",
      tokenConfig: { source: "task_initiator", tokenType: "jwt", refreshStrategy: "auto", maxTokenLifetime: "2h" },
      fallbackPolicy: "service_account_fallback",
      auditConfig: { logUserIdentity: true },
    },
  },
];

// ── Policy Change Requests (P1-6: Approval workflow) ────────
export const POLICY_CHANGE_REQUESTS = [
  {
    id: "PCR-001", requestedBy: "dev@company.com", requestedAt: "2026-02-10 09:30:00",
    agentId: "agt-003", agentName: "客服助理",
    changeType: "network", field: "network.domains",
    from: ["internal-crm.company.com", "smtp.company.com"],
    to: ["internal-crm.company.com", "smtp.company.com", "api.zendesk.com"],
    reason: "需要集成 Zendesk 工单系统",
    status: "pending", reviewedBy: null, reviewedAt: null, comment: null,
  },
  {
    id: "PCR-002", requestedBy: "admin@company.com", requestedAt: "2026-02-09 16:00:00",
    agentId: "agt-005", agentName: "合规检查 Agent",
    changeType: "resource", field: "resources.memory",
    from: "4Gi", to: "6Gi",
    reason: "月度合规扫描数据量增大，需要更多内存",
    status: "approved", reviewedBy: "cto@company.com", reviewedAt: "2026-02-09 17:00:00", comment: "已批准，注意监控资源使用",
  },
];

// ─── Skill Bindings (Agent-Skill relationship with business approval state) ───
export const SKILL_BINDINGS = {
  "agt-001": {
    "data-analysis": { businessApprovals: [] },
    "web-search": { businessApprovals: [] },
    "report-gen": { businessApprovals: [] },
    "bloomberg-api": {
      businessApprovals: [
        { action: "financial_data:bloomberg_access", status: "approved", approvedBy: "cfo@company.com", approvedAt: "2026-01-20", expiresAt: "2026-07-20" },
        { action: "financial_data:trading_signal", status: "pending", approvedBy: null, approvedAt: null, expiresAt: null },
      ],
    },
  },
  "agt-002": {
    "code-exec": {
      businessApprovals: [
        { action: "code_execution:arbitrary", status: "approved", approvedBy: "security@company.com", approvedAt: "2026-02-01", expiresAt: "2026-08-01" },
      ],
    },
    "web-search": { businessApprovals: [] },
  },
  "agt-003": {
    "web-search": { businessApprovals: [] },
  },
  "agt-004": {
    "data-analysis": { businessApprovals: [] },
    "custom-etl": {
      businessApprovals: [
        { action: "data_pipeline:production_write", status: "denied", approvedBy: "dba@company.com", approvedAt: "2026-02-05", expiresAt: null, reason: "需要先完成数据质量审核流程" },
      ],
    },
  },
  "agt-005": {
    "data-analysis": { businessApprovals: [] },
  },
  "agt-006": {
    "data-analysis": { businessApprovals: [] },
    "report-gen": { businessApprovals: [] },
  },
};

export const COMPLIANCE_REPORTS = [
  { id: "CR-2026-01", month: "2026 年 1 月", generatedAt: "2026-02-01 08:00:00", status: "ready", totalTasks: 3842, totalAgents: 5, blockedRequests: 23, permissionChanges: 8, anomalies: 5, riskScore: 72, riskBreakdown: { networkScore: 78, permissionScore: 65, anomalyScore: 72 } },
  { id: "CR-2025-12", month: "2025 年 12 月", generatedAt: "2026-01-01 08:00:00", status: "ready", totalTasks: 4210, totalAgents: 4, blockedRequests: 31, permissionChanges: 12, anomalies: 8, riskScore: 65, riskBreakdown: { networkScore: 70, permissionScore: 55, anomalyScore: 68 } },
  { id: "CR-2025-11", month: "2025 年 11 月", generatedAt: "2025-12-01 08:00:00", status: "ready", totalTasks: 2980, totalAgents: 3, blockedRequests: 15, permissionChanges: 5, anomalies: 3, riskScore: 85, riskBreakdown: { networkScore: 90, permissionScore: 80, anomalyScore: 85 } },
];

// ── Billing module mock data ─────────────────────────────────

export const BILLING_OVERVIEW = {
  month: "2026 年 2 月",
  total: 12680,
  breakdown: [
    { label: "LLM Token", value: 8420, color: "#4A8CFF", pct: 66.4 },
    { label: "计算资源", value: 3180, color: "#A78BFA", pct: 25.1 },
    { label: "存储", value: 1080, color: "#34D399", pct: 8.5 },
  ],
  budget: 20000,
  budgetUsedPct: 63.4,
};

export const BILLING_DAILY = [
  { date: "02-01", token: 280, compute: 105, storage: 35 },
  { date: "02-02", token: 310, compute: 112, storage: 36 },
  { date: "02-03", token: 245, compute: 98, storage: 34 },
  { date: "02-04", token: 420, compute: 148, storage: 38 },
  { date: "02-05", token: 380, compute: 135, storage: 37 },
  { date: "02-06", token: 290, compute: 108, storage: 35 },
  { date: "02-07", token: 265, compute: 100, storage: 34 },
  { date: "02-08", token: 350, compute: 125, storage: 36 },
  { date: "02-09", token: 410, compute: 142, storage: 38 },
  { date: "02-10", token: 320, compute: 118, storage: 36 },
];

export const BILLING_BY_AGENT = [
  { agentId: "agt-002", name: "代码审查 Agent", color: "#A78BFA", tokenCost: 2840, computeCost: 980, storageCost: 320, totalCost: 4140, tasks: 412, tokens: "892K" },
  { agentId: "agt-001", name: "金融研究助手", color: "#4A8CFF", tokenCost: 2180, computeCost: 760, storageCost: 280, totalCost: 3220, tasks: 856, tokens: "1.24M" },
  { agentId: "agt-003", name: "客服助理", color: "#FBBF24", tokenCost: 1420, computeCost: 520, storageCost: 180, totalCost: 2120, tasks: 2130, tokens: "670K" },
  { agentId: "agt-005", name: "合规检查 Agent", color: "#F87171", tokenCost: 1080, computeCost: 480, storageCost: 160, totalCost: 1720, tasks: 120, tokens: "450K" },
  { agentId: "agt-004", name: "数据分析 Agent", color: "#34D399", tokenCost: 620, computeCost: 280, storageCost: 90, totalCost: 990, tasks: 45, tokens: "180K" },
  { agentId: "agt-006", name: "文档处理 Agent", color: "#FB923C", tokenCost: 280, computeCost: 60, storageCost: 50, totalCost: 390, tasks: 18, tokens: "67K" },
];

export const BILLING_BY_SKILL = [
  { skillId: "code-review", name: "代码审查", color: "#A78BFA", cost: 2680, invocations: 412, avgCost: 6.5 },
  { skillId: "data-analysis", name: "数据分析", color: "#4A8CFF", cost: 2240, invocations: 534, avgCost: 4.2 },
  { skillId: "bloomberg-api", name: "Bloomberg API", color: "#F87171", cost: 1860, invocations: 248, avgCost: 7.5 },
  { skillId: "compliance-scan", name: "合规扫描", color: "#FBBF24", cost: 1420, invocations: 120, avgCost: 11.8 },
  { skillId: "report-gen", name: "报告生成", color: "#34D399", cost: 1180, invocations: 356, avgCost: 3.3 },
  { skillId: "web-search", name: "Web 搜索", color: "#06B6D4", cost: 980, invocations: 623, avgCost: 1.6 },
  { skillId: "security-scan", name: "安全扫描", color: "#EC4899", cost: 860, invocations: 89, avgCost: 9.7 },
  { skillId: "sql-query", name: "SQL 查询", color: "#FB923C", cost: 740, invocations: 210, avgCost: 3.5 },
];

export const BUDGET_ALERTS = [
  { id: "BA-001", type: "warning", message: "代码审查 Agent 本月费用已达 Agent 预算的 82%", time: "2 小时前", agent: "代码审查 Agent", agentColor: "#A78BFA" },
  { id: "BA-002", type: "info", message: "本月总费用已使用预算的 63.4%，预计月底可能接近 80% 预警线", time: "1 天前", agent: "系统", agentColor: "#4A8CFF" },
  { id: "BA-003", type: "resolved", message: "金融研究助手 日费用峰值已恢复正常水平", time: "3 天前", agent: "金融研究助手", agentColor: "#4A8CFF" },
];

// ── Settings module mock data ────────────────────────────────

export const PLATFORM_SETTINGS = {
  name: "AgentForge",
  description: "企业级 AI Agent 管理平台",
  logo: null,
  language: "zh-CN",
  timezone: "Asia/Shanghai",
  dataRetention: 90,
  notifications: {
    email: true,
    feishu: true,
    dingtalk: false,
    slack: false,
  },
  security: {
    sessionTimeout: 30,
    mfaRequired: true,
    ipWhitelist: [],
  },
  compliance: {
    blockRateThreshold: 10,
    riskScoreWeights: { network: 0.3, permissions: 0.3, anomalies: 0.4 },
    riskScoreThresholds: { good: 80, warning: 60 },
  },
};

export const MODEL_CONFIGS = [
  { id: "claude-sonnet-4-5", name: "Claude Sonnet 4.5", provider: "Anthropic", endpoint: "https://api.anthropic.com/v1", apiKey: "sk-ant-...7xK2", status: "active", maxTokens: 8192, temperature: 0.7, rateLimit: 1000, costPer1kInput: 0.003, costPer1kOutput: 0.015, usedBy: 3, monthlyTokens: "2.4M", monthlyCost: 4620 },
  { id: "claude-opus-4-5", name: "Claude Opus 4.5", provider: "Anthropic", endpoint: "https://api.anthropic.com/v1", apiKey: "sk-ant-...9mR4", status: "active", maxTokens: 4096, temperature: 0.5, rateLimit: 500, costPer1kInput: 0.015, costPer1kOutput: 0.075, usedBy: 1, monthlyTokens: "892K", monthlyCost: 3120 },
  { id: "qwen-max", name: "Qwen Max", provider: "阿里云", endpoint: "https://dashscope.aliyuncs.com/api/v1", apiKey: "sk-qwen-...3pL8", status: "active", maxTokens: 6144, temperature: 0.8, rateLimit: 2000, costPer1kInput: 0.002, costPer1kOutput: 0.006, usedBy: 2, monthlyTokens: "737K", monthlyCost: 1280 },
  { id: "deepseek-v3", name: "DeepSeek V3", provider: "DeepSeek", endpoint: "https://api.deepseek.com/v1", apiKey: "", status: "inactive", maxTokens: 4096, temperature: 0.7, rateLimit: 500, costPer1kInput: 0.001, costPer1kOutput: 0.002, usedBy: 0, monthlyTokens: "0", monthlyCost: 0 },
];

export const CHANNELS = [
  { id: "feishu", label: "\u98DE\u4E66", emoji: "\uD83D\uDC26" },
  { id: "dingtalk", label: "\u9489\u9489", emoji: "\uD83D\uDD14" },
  { id: "slack", label: "Slack", emoji: "\uD83D\uDCAC" },
  { id: "whatsapp", label: "WhatsApp", emoji: "\uD83D\uDCF1" },
  { id: "web", label: "Web", emoji: "\uD83C\uDF10" },
  { id: "github", label: "GitHub", emoji: "\uD83D\uDC31" },
  { id: "email", label: "Email", emoji: "\u2709\uFE0F" },
];

export const CHANNEL_CONFIGS = [
  { id: "ch-001", type: "feishu", name: "飞书机器人", status: "active", webhook: "https://open.feishu.cn/open-apis/bot/v2/hook/xxx-yyy-zzz", appId: "cli_a5f8e9d2c7b1", secret: "••••••••••", boundAgents: ["agt-001", "agt-004", "agt-005"], lastActive: "2 分钟前", messageCount: 1247, icon: "feishu" },
  { id: "ch-002", type: "dingtalk", name: "钉钉工作群", status: "active", webhook: "https://oapi.dingtalk.com/robot/send?access_token=xxx", appId: "dingxxx123", secret: "••••••••••", boundAgents: ["agt-003"], lastActive: "5 分钟前", messageCount: 892, icon: "dingtalk" },
  { id: "ch-003", type: "slack", name: "Slack #ai-agents", status: "active", webhook: "https://hooks.slack.com/services/T00/B00/xxx", appId: "A05XXXYYY", secret: "••••••••••", boundAgents: ["agt-001", "agt-002"], lastActive: "12 分钟前", messageCount: 456, icon: "slack" },
  { id: "ch-004", type: "web", name: "Web 控制台", status: "active", webhook: "—", appId: "—", secret: "—", boundAgents: ["agt-003", "agt-006"], lastActive: "刚刚", messageCount: 2340, icon: "web" },
  { id: "ch-005", type: "whatsapp", name: "WhatsApp Business", status: "inactive", webhook: "https://graph.facebook.com/v18.0/xxx", appId: "wa_biz_001", secret: "••••••••••", boundAgents: [], lastActive: "—", messageCount: 0, icon: "whatsapp" },
];

// ── Compliance module mock data ──────────────────────────────

// ── Task Sessions mock data ─────────────────────────────────

export const TASK_SESSIONS = [
  {
    id: "ses-001",
    title: "分析上季度销售数据",
    agentId: "agt-001",
    agentName: "金融研究助手",
    agentColor: "#4A8CFF",
    status: "completed",
    createdAt: "2026-02-09 14:28",
    lastMessage: "报告已生成，请查收 Q4_Sales_Analysis.pdf",
    unread: 0,
  },
  {
    id: "ses-002",
    title: "审查 PR #387 安全漏洞",
    agentId: "agt-002",
    agentName: "代码审查 Agent",
    agentColor: "#A78BFA",
    status: "waiting",
    createdAt: "2026-02-09 15:10",
    lastMessage: "发现 2 个高风险漏洞，需要您确认修复方案",
    unread: 1,
  },
  {
    id: "ses-003",
    title: "本月合规扫描报告",
    agentId: "agt-005",
    agentName: "合规检查 Agent",
    agentColor: "#F87171",
    status: "running",
    createdAt: "2026-02-09 16:05",
    lastMessage: "正在扫描交易记录，已完成 68%...",
    unread: 0,
  },
];

export const SESSION_MESSAGES = {
  "ses-002": [
    {
      id: "msg-001",
      role: "user",
      content: "@代码审查 Agent 帮我审查一下 PR #387，特别关注安全漏洞",
      timestamp: "15:10",
    },
    {
      id: "msg-002",
      role: "agent",
      agentName: "代码审查 Agent",
      agentColor: "#A78BFA",
      content: "收到，正在审查 PR #387。我会对以下方面进行检查：\n\n1. **安全漏洞扫描** — SQL 注入、XSS、权限绕过\n2. **依赖审计** — 检查新增依赖的 CVE\n3. **代码质量** — 检查代码风格与最佳实践\n\n正在运行 security-scan...",
      timestamp: "15:10",
      type: "text",
    },
    {
      id: "msg-003",
      role: "agent",
      agentName: "代码审查 Agent",
      agentColor: "#A78BFA",
      content: null,
      timestamp: "15:12",
      type: "canvas",
      canvas: {
        title: "PR #387 安全扫描结果",
        columns: ["序号", "文件", "类型", "风险等级", "描述"],
        rows: [
          ["1", "src/api/auth.ts:42", "SQL 注入", "高", "用户输入未经参数化直接拼入 SQL 查询"],
          ["2", "src/utils/render.ts:118", "XSS", "高", "用户提交的 HTML 未经过滤直接渲染"],
          ["3", "src/middleware/cors.ts:8", "配置风险", "中", "CORS 允许所有来源 (*)"],
          ["4", "package.json", "依赖漏洞", "低", "lodash@4.17.20 存在已知原型污染漏洞"],
        ],
      },
    },
    {
      id: "msg-004",
      role: "agent",
      agentName: "代码审查 Agent",
      agentColor: "#A78BFA",
      content: "扫描完成，共发现 **4 个问题**，其中 **2 个高风险**。\n\n我已准备好修复方案。是否自动应用修复？",
      timestamp: "15:12",
      type: "approval",
      approval: {
        id: "apr-001",
        title: "确认自动修复安全漏洞",
        description: "将对 2 个高风险漏洞（SQL 注入 + XSS）应用修复补丁，并升级 lodash 至安全版本。",
        actions: [
          { id: "approve", label: "批准修复", variant: "primary" },
          { id: "partial", label: "仅修复高风险", variant: "secondary" },
          { id: "reject", label: "暂不修复", variant: "danger" },
        ],
        status: "pending",
      },
    },
  ],
};

// ── Tasks mock data ─────────────────────────────────────────

export const TASKS = [
  { id: "T-4821", agentId: "agt-001", agent: "金融研究助手", agentColor: "#4A8CFF", channel: "飞书", user: "张伟", summary: "分析Q4销售数据并生成异常报告", status: "success", steps: 4, duration: "3m 24s", tokens: "12.4K", cost: "¥18.6", time: "14:32" },
  { id: "T-4820", agentId: "agt-002", agent: "代码审查Agent", agentColor: "#A78BFA", channel: "Slack", user: "李明", summary: "审查 PR #392 中的安全漏洞", status: "success", steps: 3, duration: "1m 52s", tokens: "8.1K", cost: "¥12.2", time: "14:24" },
  { id: "T-4819", agentId: "agt-001", agent: "金融研究助手", agentColor: "#4A8CFF", channel: "飞书", user: "王芳", summary: "获取Bloomberg终端实时行情数据", status: "running", steps: 2, duration: "0m 47s", tokens: "3.2K", cost: "¥4.8", time: "14:31" },
  { id: "T-4818", agentId: "agt-003", agent: "客服助理", agentColor: "#FBBF24", channel: "钉钉", user: "刘洋", summary: "处理工单 #1102 退款申请流程", status: "success", steps: 5, duration: "2m 11s", tokens: "9.7K", cost: "¥14.6", time: "14:17" },
  { id: "T-4817", agentId: "agt-004", agent: "数据分析Agent", agentColor: "#34D399", channel: "飞书", user: "system", summary: "ETL Pipeline 日常数据质量检查", status: "failed", steps: 6, duration: "4m 02s", tokens: "15.3K", cost: "¥23.0", time: "14:09" },
  { id: "T-4816", agentId: "agt-005", agent: "合规检查Agent", agentColor: "#F87171", channel: "飞书", user: "陈静", summary: "扫描交易记录中的异常模式", status: "success", steps: 7, duration: "5m 38s", tokens: "21.0K", cost: "¥31.5", time: "14:01" },
  { id: "T-4815", agentId: "agt-001", agent: "金融研究助手", agentColor: "#4A8CFF", channel: "Slack", user: "张伟", summary: "生成本周市场研究周报", status: "success", steps: 8, duration: "6m 15s", tokens: "28.4K", cost: "¥42.6", time: "13:45" },
  { id: "T-4814", agentId: "agt-003", agent: "客服助理", agentColor: "#FBBF24", channel: "Web", user: "visitor_2891", summary: "查询订单 #8827 物流状态", status: "success", steps: 2, duration: "0m 34s", tokens: "2.1K", cost: "¥3.2", time: "13:38" },
];

// ── Agent Memory mock data ──────────────────────────────────

export const AGENT_MEMORY = {
  "agt-001": {
    volumePath: "/workspace/memory",
    totalSize: "2.8 MB",
    fileCount: 14,
    lastUpdated: "2026-02-10 14:29",
    files: [
      { name: "MEMORY.md", path: "/workspace/memory/MEMORY.md", size: "4.2 KB", modified: "2026-02-10 09:15", type: "file", ext: "md" },
      { name: "context.yaml", path: "/workspace/memory/context.yaml", size: "1.8 KB", modified: "2026-02-09 16:30", type: "file", ext: "yaml" },
      { name: "preferences.json", path: "/workspace/memory/preferences.json", size: "856 B", modified: "2026-02-08 14:22", type: "file", ext: "json" },
      { name: "research-notes.md", path: "/workspace/memory/research-notes.md", size: "12.4 KB", modified: "2026-02-09 14:28", type: "file", ext: "md" },
      { name: "market-watchlist.yaml", path: "/workspace/memory/market-watchlist.yaml", size: "2.1 KB", modified: "2026-02-07 10:00", type: "file", ext: "yaml" },
      { name: "subagents/", path: "/workspace/memory/subagents/", size: "--", modified: "2026-02-10 14:29", type: "dir" },
      { name: "  subagent-001/", path: "/workspace/memory/subagents/subagent-001/", size: "--", modified: "2026-02-10 14:29", type: "dir" },
      { name: "    MEMORY.md", path: "/workspace/memory/subagents/subagent-001/MEMORY.md", size: "1.2 KB", modified: "2026-02-10 14:29", type: "file", ext: "md" },
      { name: "    context.yaml", path: "/workspace/memory/subagents/subagent-001/context.yaml", size: "850 B", modified: "2026-02-10 14:29", type: "file", ext: "yaml" },
      { name: "sessions/", path: "/workspace/memory/sessions/", size: "--", modified: "2026-02-10 09:15", type: "dir" },
      { name: "  2026-02-10.jsonl", path: "/workspace/memory/sessions/2026-02-10.jsonl", size: "28.6 KB", modified: "2026-02-10 09:15", type: "file", ext: "jsonl" },
      { name: "  2026-02-09.jsonl", path: "/workspace/memory/sessions/2026-02-09.jsonl", size: "45.2 KB", modified: "2026-02-09 23:59", type: "file", ext: "jsonl" },
      { name: "  2026-02-08.jsonl", path: "/workspace/memory/sessions/2026-02-08.jsonl", size: "38.7 KB", modified: "2026-02-08 23:59", type: "file", ext: "jsonl" },
      { name: "knowledge/", path: "/workspace/memory/knowledge/", size: "--", modified: "2026-02-09 14:28", type: "dir" },
      { name: "  finance-terms.md", path: "/workspace/memory/knowledge/finance-terms.md", size: "8.3 KB", modified: "2026-02-05 11:20", type: "file", ext: "md" },
      { name: "  company-profiles.json", path: "/workspace/memory/knowledge/company-profiles.json", size: "15.6 KB", modified: "2026-02-09 14:28", type: "file", ext: "json" },
    ],
    previewFile: "MEMORY.md",
    previewContent: `# Agent Memory — 金融研究助手

## 用户偏好
- 报告格式：PDF，含图表和执行摘要
- 关注行业：新能源、半导体、医疗健康
- 异常检测阈值：偏差 > 200%
- 语言偏好：中文为主，专业术语保留英文

## 近期研究主题
- Q4 销售数据异常分析（2026-02-09）
- 半导体行业周报（2026-02-07）
- 新能源板块估值对比（2026-02-05）

## 重要发现
- 东区 2025-12-15 营收异常：¥2,847,000（+340%）
- 芯片库存周期拐点信号出现
- 光伏硅料价格持续下行，关注组件企业毛利率

## 常用数据源
- Wind API: api.wind.com.cn
- 东方财富: data.eastmoney.com
- Bloomberg: 实时行情终端`,
  },
  "agt-002": {
    volumePath: "/workspace/memory",
    totalSize: "1.2 MB",
    fileCount: 7,
    lastUpdated: "2026-02-09 15:12",
    files: [
      { name: "MEMORY.md", path: "/workspace/memory/MEMORY.md", size: "2.1 KB", modified: "2026-02-09 15:12", type: "file", ext: "md" },
      { name: "review-patterns.yaml", path: "/workspace/memory/review-patterns.yaml", size: "3.4 KB", modified: "2026-02-08 18:05", type: "file", ext: "yaml" },
      { name: "cve-cache.json", path: "/workspace/memory/cve-cache.json", size: "45.2 KB", modified: "2026-02-09 14:24", type: "file", ext: "json" },
      { name: "sessions/", path: "/workspace/memory/sessions/", size: "--", modified: "2026-02-09 15:12", type: "dir" },
      { name: "  2026-02-09.jsonl", path: "/workspace/memory/sessions/2026-02-09.jsonl", size: "18.4 KB", modified: "2026-02-09 15:12", type: "file", ext: "jsonl" },
      { name: "  2026-02-08.jsonl", path: "/workspace/memory/sessions/2026-02-08.jsonl", size: "22.8 KB", modified: "2026-02-08 23:59", type: "file", ext: "jsonl" },
      { name: "known-issues.md", path: "/workspace/memory/known-issues.md", size: "5.6 KB", modified: "2026-02-07 16:30", type: "file", ext: "md" },
    ],
    previewFile: "MEMORY.md",
    previewContent: `# Agent Memory — 代码审查 Agent

## 审查偏好
- 重点关注：SQL 注入、XSS、权限绕过
- 代码风格：ESLint + Prettier 标准
- PR 审查范围：src/ 目录变更

## 已知项目模式
- 认证模块：src/api/auth.ts
- 数据库访问层：src/db/
- 前端渲染：src/utils/render.ts

## 近期审查记录
- PR #387: 发现 2 个高风险漏洞（SQL 注入 + XSS）
- PR #385: 通过，无安全问题
- PR #382: 1 个中风险（CORS 配置）`,
  },
  "agt-005": {
    volumePath: "/workspace/memory",
    totalSize: "4.5 MB",
    fileCount: 15,
    lastUpdated: "2026-02-09 16:05",
    files: [
      { name: "MEMORY.md", path: "/workspace/memory/MEMORY.md", size: "3.8 KB", modified: "2026-02-09 16:05", type: "file", ext: "md" },
      { name: "compliance-rules.yaml", path: "/workspace/memory/compliance-rules.yaml", size: "8.2 KB", modified: "2026-02-06 09:00", type: "file", ext: "yaml" },
      { name: "scan-history.json", path: "/workspace/memory/scan-history.json", size: "124.5 KB", modified: "2026-02-09 14:01", type: "file", ext: "json" },
    ],
    previewFile: "MEMORY.md",
    previewContent: `# Agent Memory — 合规检查 Agent

## 合规规则集
- 交易金额阈值：单笔 > ¥500,000 需标记
- 频率异常：同账户 1 小时内 > 10 笔交易
- 关联交易：同一受益人不同账户间转账

## 扫描配置
- 扫描周期：每日 + 实时告警
- 数据源：交易数据库 + Wind API
- 报告格式：PDF + 邮件通知`,
  },
};

// Memory strategy config per agent
export const MEMORY_STRATEGIES = {
  "agt-001": {
    updateMode: "incremental",
    versionControl: { enabled: true, provider: "git", autoCommit: true, maxVersions: 100 },
    compression: { enabled: false, method: "summary", threshold: "1MB" },
    retention: { episodicDays: 30, sessionLogDays: 7 },
  },
  "agt-002": {
    updateMode: "diff_sync",
    versionControl: { enabled: true, provider: "git", autoCommit: true, maxVersions: 50 },
    compression: { enabled: true, method: "key_extraction", threshold: "512KB" },
    retention: { episodicDays: 14, sessionLogDays: 3 },
  },
};

export const DEFAULT_MEMORY_STRATEGY = {
  updateMode: "incremental",
  versionControl: { enabled: false, provider: "git", autoCommit: false, maxVersions: 50 },
  compression: { enabled: false, method: "summary", threshold: "1MB" },
  retention: { episodicDays: 30, sessionLogDays: 7 },
};

// Git history for memory version tracking
export const MEMORY_GIT_HISTORY = {
  "agt-001": [
    { hash: "a3f7c2d", message: "auto: post-task memory update — Q4 销售数据分析", timestamp: "2026-02-10 14:34", author: "agent", filesChanged: 3, additions: 42, deletions: 8 },
    { hash: "e1b9d4f", message: "auto: post-task memory update — Bloomberg 实时行情获取", timestamp: "2026-02-10 09:15", author: "agent", filesChanged: 2, additions: 18, deletions: 5 },
    { hash: "c8a2e1b", message: "auto: post-task memory update — 半导体行业周报生成", timestamp: "2026-02-09 16:30", author: "agent", filesChanged: 4, additions: 67, deletions: 12 },
    { hash: "f5d3a7c", message: "manual: 更新用户偏好设置", timestamp: "2026-02-08 14:22", author: "admin@company.com", filesChanged: 1, additions: 3, deletions: 1 },
    { hash: "b2e8f1d", message: "auto: post-task memory update — 新能源板块估值对比", timestamp: "2026-02-07 10:00", author: "agent", filesChanged: 3, additions: 35, deletions: 0 },
    { hash: "d9c4a3e", message: "auto: post-task memory update — 市场异常信号检测", timestamp: "2026-02-05 18:45", author: "agent", filesChanged: 2, additions: 22, deletions: 8 },
    { hash: "7a1f5b2", message: "init: 初始化 Agent 记忆目录结构", timestamp: "2026-01-15 10:01", author: "system", filesChanged: 5, additions: 120, deletions: 0 },
  ],
};

// Default memory for agents without custom memory data
export const DEFAULT_MEMORY = {
  volumePath: "/workspace/memory",
  totalSize: "0 B",
  fileCount: 0,
  lastUpdated: "--",
  files: [],
  previewFile: null,
  previewContent: null,
};

// ── Agent Automation mock data ──────────────────────────────

export const AGENT_AUTOMATIONS = {
  "agt-001": [
    { id: "auto-001", name: "每日市场研报", cron: "0 8 * * 1-5", cronLabel: "每个工作日 08:00", description: "自动生成前一日市场综合研报，含异常检测和趋势分析", skill: "report-gen", enabled: true, lastRun: "2026-02-10 08:00", lastStatus: "success", lastDuration: "4m 12s", nextRun: "2026-02-11 08:00", totalRuns: 18, successRate: 94 },
    { id: "auto-002", name: "实时行情监控", cron: "*/15 9-15 * * 1-5", cronLabel: "交易日 09:00-15:00 每 15 分钟", description: "获取 Wind 行情数据，检测价格异动并推送告警", skill: "bloomberg-api", enabled: true, lastRun: "2026-02-10 14:30", lastStatus: "success", lastDuration: "0m 48s", nextRun: "2026-02-10 14:45", totalRuns: 312, successRate: 99 },
    { id: "auto-003", name: "周末数据备份", cron: "0 2 * * 6", cronLabel: "每周六 02:00", description: "将本周所有分析结果和报告归档备份", skill: "file-ops", enabled: true, lastRun: "2026-02-08 02:00", lastStatus: "success", lastDuration: "1m 35s", nextRun: "2026-02-15 02:00", totalRuns: 6, successRate: 100 },
    { id: "auto-004", name: "月度异常汇总", cron: "0 9 1 * *", cronLabel: "每月 1 日 09:00", description: "汇总上月所有异常交易信号，生成月度报告", skill: "data-analysis", enabled: false, lastRun: "2026-02-01 09:00", lastStatus: "success", lastDuration: "8m 22s", nextRun: "--", totalRuns: 2, successRate: 100 },
  ],
  "agt-002": [
    { id: "auto-005", name: "每日安全扫描", cron: "0 6 * * *", cronLabel: "每天 06:00", description: "扫描主仓库所有分支的依赖漏洞和代码安全问题", skill: "security-scan", enabled: true, lastRun: "2026-02-10 06:00", lastStatus: "success", lastDuration: "12m 08s", nextRun: "2026-02-11 06:00", totalRuns: 22, successRate: 95 },
    { id: "auto-006", name: "PR 自动审查", cron: "*/30 8-20 * * 1-5", cronLabel: "工作日 08:00-20:00 每 30 分钟", description: "检测新开 PR 并自动执行代码审查和安全扫描", skill: "code-review", enabled: true, lastRun: "2026-02-10 14:00", lastStatus: "success", lastDuration: "2m 15s", nextRun: "2026-02-10 14:30", totalRuns: 156, successRate: 98 },
  ],
  "agt-003": [
    { id: "auto-007", name: "未回复工单提醒", cron: "0 9,14 * * 1-5", cronLabel: "工作日 09:00 和 14:00", description: "检查超过 2 小时未回复的客户工单并发送提醒", skill: "ticket-handler", enabled: true, lastRun: "2026-02-10 14:00", lastStatus: "success", lastDuration: "0m 32s", nextRun: "2026-02-11 09:00", totalRuns: 38, successRate: 100 },
  ],
  "agt-005": [
    { id: "auto-008", name: "每日合规扫描", cron: "0 7 * * *", cronLabel: "每天 07:00", description: "扫描前一日全部交易记录，检测异常模式", skill: "compliance-scan", enabled: true, lastRun: "2026-02-10 07:00", lastStatus: "success", lastDuration: "5m 38s", nextRun: "2026-02-11 07:00", totalRuns: 25, successRate: 92 },
    { id: "auto-009", name: "月度合规报告", cron: "0 8 1 * *", cronLabel: "每月 1 日 08:00", description: "生成月度合规审计报告并发送至合规团队", skill: "report-gen", enabled: true, lastRun: "2026-02-01 08:00", lastStatus: "success", lastDuration: "12m 45s", nextRun: "2026-03-01 08:00", totalRuns: 3, successRate: 100 },
    { id: "auto-010", name: "实时告警规则检查", cron: "*/5 * * * *", cronLabel: "每 5 分钟", description: "实时监控交易流水，触发阈值告警", skill: "alert-send", enabled: true, lastRun: "2026-02-10 14:30", lastStatus: "success", lastDuration: "0m 12s", nextRun: "2026-02-10 14:35", totalRuns: 4320, successRate: 99 },
  ],
};

export const AUTOMATION_HISTORY = [
  { id: "run-001", automationId: "auto-001", automationName: "每日市场研报", agentId: "agt-001", timestamp: "2026-02-10 08:00", duration: "4m 12s", status: "success", tokens: "15.2K", cost: "¥22.8", output: "report-2026-02-10.pdf" },
  { id: "run-002", automationId: "auto-002", automationName: "实时行情监控", agentId: "agt-001", timestamp: "2026-02-10 14:30", duration: "0m 48s", status: "success", tokens: "2.1K", cost: "¥3.2", output: "quotes-snapshot.json" },
  { id: "run-003", automationId: "auto-005", automationName: "每日安全扫描", agentId: "agt-002", timestamp: "2026-02-10 06:00", duration: "12m 08s", status: "success", tokens: "28.4K", cost: "¥42.6", output: "security-scan-0210.json" },
  { id: "run-004", automationId: "auto-001", automationName: "每日市场研报", agentId: "agt-001", timestamp: "2026-02-09 08:00", duration: "3m 58s", status: "success", tokens: "14.8K", cost: "¥22.2", output: "report-2026-02-09.pdf" },
  { id: "run-005", automationId: "auto-008", automationName: "每日合规扫描", agentId: "agt-005", timestamp: "2026-02-10 07:00", duration: "5m 38s", status: "success", tokens: "21.0K", cost: "¥31.5", output: "compliance-0210.pdf" },
  { id: "run-006", automationId: "auto-002", automationName: "实时行情监控", agentId: "agt-001", timestamp: "2026-02-10 14:15", duration: "0m 52s", status: "success", tokens: "2.3K", cost: "¥3.5", output: "quotes-snapshot.json" },
  { id: "run-007", automationId: "auto-006", automationName: "PR 自动审查", agentId: "agt-002", timestamp: "2026-02-10 14:00", duration: "2m 15s", status: "success", tokens: "8.6K", cost: "¥12.9", output: "review-pr-392.md" },
  { id: "run-008", automationId: "auto-001", automationName: "每日市场研报", agentId: "agt-001", timestamp: "2026-02-08 08:00", duration: "5m 02s", status: "failed", tokens: "8.4K", cost: "¥12.6", output: "Error: Wind API timeout" },
  { id: "run-009", automationId: "auto-008", automationName: "每日合规扫描", agentId: "agt-005", timestamp: "2026-02-09 07:00", duration: "6m 12s", status: "success", tokens: "22.4K", cost: "¥33.6", output: "compliance-0209.pdf" },
  { id: "run-010", automationId: "auto-007", automationName: "未回复工单提醒", agentId: "agt-003", timestamp: "2026-02-10 14:00", duration: "0m 32s", status: "success", tokens: "1.8K", cost: "¥2.7", output: "3 tickets reminded" },
];

export const COMPLIANCE_ANOMALIES = [
  { id: "AN-001", timestamp: "2026-01-28 14:32:16", agentName: "金融研究助手", type: "unauthorized_access", severity: "high", description: "尝试访问未授权域名 api.unknown.com，已拦截", resolved: true },
  { id: "AN-002", timestamp: "2026-01-25 09:15:33", agentName: "数据分析 Agent", type: "resource_exceeded", severity: "medium", description: "内存使用超过限制 (4.2Gi / 4Gi)，任务被终止", resolved: true },
  { id: "AN-003", timestamp: "2026-01-22 16:45:00", agentName: "客服助理", type: "rate_limit", severity: "low", description: "LLM 调用频率超过阈值 (2100/h vs 2000/h)，已限流", resolved: true },
  { id: "AN-004", timestamp: "2026-01-18 11:20:44", agentName: "金融研究助手", type: "unauthorized_access", severity: "high", description: "尝试写入只读路径 /etc/hosts，已拦截", resolved: true },
  { id: "AN-005", timestamp: "2026-01-15 20:30:12", agentName: "合规检查 Agent", type: "execution_timeout", severity: "medium", description: "任务执行超过 2h 限制，已强制终止", resolved: false },
];

// ── Task Detail Conversations (block-based) ─────────────────

export const TASK_DETAIL_CONVERSATIONS = {
  "T-4821": {
    id: "T-4821",
    agentId: "agt-001",
    agent: "金融研究助手",
    agentColor: "#4A8CFF",
    channel: "飞书",
    user: "张伟",
    status: "success",
    startedAt: "2026-02-10 14:28:36",
    completedAt: "2026-02-10 14:34:15",
    totalTokens: 18200,
    totalCost: "¥27.3",
    totalDuration: "5m 39s",
    model: "claude-sonnet-4-5",
    fileOps: [
      { action: "read", path: "/workspace/files/sales-q4.csv" },
      { action: "write", path: "/workspace/files/analysis.json" },
      { action: "write", path: "/workspace/files/charts/revenue_trend.png" },
      { action: "write", path: "/workspace/files/charts/anomaly_scatter.png" },
      { action: "write", path: "/workspace/files/charts/region_heatmap.png" },
      { action: "write", path: "/workspace/output/Q4_Sales_Analysis.pdf" },
      { action: "write", path: "/workspace/output/East_Region_Analysis.pdf" },
    ],
    networkReqs: [
      { domain: "api.wind.com.cn", method: "GET", status: 200, size: "1.2KB" },
      { domain: "data.eastmoney.com", method: "GET", status: 200, size: "3.4KB" },
    ],
    conversation: [
      // ── Turn 1: User initial request ──
      {
        id: "turn-1",
        role: "user",
        timestamp: "14:28",
        blocks: [
          { type: "text", content: "帮我分析上季度销售数据，找出异常，生成报告" },
        ],
      },
      // ── Turn 2: Agent first analysis ──
      {
        id: "turn-2",
        role: "agent",
        timestamp: "14:28",
        blocks: [
          { type: "thinking", content: "用户需要：1) 数据分析 2) 异常检测 3) 报告生成。计划使用 file-read → data-analysis → data-viz → report-gen 技能链。数据源应在 /workspace/files/ 目录。" },
          { type: "text", content: "收到，我将为您分析 Q4 销售数据。执行计划：\n1. 读取数据文件\n2. 异常检测分析\n3. 生成可视化图表\n4. 组装分析报告" },
          {
            type: "skill", skill: "file-read", status: "success", duration: "0.8s",
            input: { path: "/workspace/files/sales-q4.csv" },
            output: { rows: 12847, columns: 23, size: "4.2MB" },
            logs: "Reading CSV file...\nLoaded 12,847 rows × 23 columns\nMemory usage: 28.4 MB",
            resources: { cpu: 0.3, mem: 128 },
            tokens: { prompt: 240, completion: 80, model: "claude-sonnet-4-5" },
          },
          { type: "text", content: "文件读取完成，共 12,847 行 × 23 列。开始异常检测分析..." },
          {
            type: "skill", skill: "data-analysis", status: "success", duration: "12.4s",
            input: { file: "sales-q4.csv", type: "anomaly", method: "IsolationForest" },
            output: { anomalies: 23, percentage: "0.18%", topAnomaly: "2025-12-15 East ¥2,847,000" },
            logs: "Running IsolationForest anomaly detection...\nProcessing 12,847 records...\nFound 23 anomalies (0.18%)\nGenerating anomaly scores...\nResults saved to /workspace/files/analysis.json",
            resources: { cpu: 4.2, mem: 512 },
            tokens: { prompt: 3200, completion: 1800, model: "claude-sonnet-4-5" },
          },
          {
            type: "canvas",
            title: "异常数据 Top 5",
            columns: ["排名", "日期", "区域", "金额", "偏差率", "类型"],
            rows: [
              ["1", "2025-12-15", "东区", "¥2,847,000", "+340%", "单笔异常"],
              ["2", "2025-11-28", "南区", "¥1,923,000", "+280%", "批量异常"],
              ["3", "2025-12-03", "东区", "¥1,654,000", "+245%", "单笔异常"],
              ["4", "2025-10-19", "北区", "¥1,432,000", "+210%", "关联交易"],
              ["5", "2025-11-07", "西区", "¥1,287,000", "+195%", "批量异常"],
            ],
          },
          { type: "text", content: "共发现 **23 个异常记录**，占总数据的 0.18%。正在生成可视化图表..." },
          {
            type: "skill", skill: "data-viz", status: "success", duration: "8.2s",
            input: { data: "analysis.json", charts: ["trend", "scatter", "heatmap"] },
            output: { charts: 3, files: ["revenue_trend.png", "anomaly_scatter.png", "region_heatmap.png"] },
            logs: "Generating charts...\n  ✓ Revenue trend (line chart)\n  ✓ Anomaly scatter plot\n  ✓ Region heatmap\nSaved to /workspace/files/charts/",
            resources: { cpu: 2.8, mem: 384 },
            tokens: { prompt: 1600, completion: 900, model: "claude-sonnet-4-5" },
          },
          {
            type: "skill", skill: "report-gen", status: "success", duration: "5.6s",
            input: { template: "finance_report", format: "pdf", data: "analysis.json", charts: "charts/" },
            output: { file: "Q4_Sales_Analysis.pdf", size: "2.4MB", pages: 12 },
            logs: "Assembling PDF report...\n  ✓ Executive Summary\n  ✓ Anomaly Analysis (23 items)\n  ✓ Charts embedded (3 figures)\n  ✓ Recommendations\nSaved to /workspace/output/Q4_Sales_Analysis.pdf",
            resources: { cpu: 1.9, mem: 256 },
            tokens: { prompt: 2400, completion: 1200, model: "claude-sonnet-4-5" },
          },
          { type: "text", content: "分析完成！\n\n**关键发现：**\n- 共 23 个异常记录（占总数据 0.18%）\n- 最大异常：东区 12/15 营收 ¥2,847,000（+340%）\n- 异常集中在东区和南区\n- 12 月异常频率明显高于其他月份\n\n报告已生成，请查收：" },
          { type: "file", name: "Q4_Sales_Analysis.pdf", size: "2.4MB", path: "/workspace/output/Q4_Sales_Analysis.pdf", pages: 12 },
        ],
      },
      // ── Turn 3: User follow-up ──
      {
        id: "turn-3",
        role: "user",
        timestamp: "14:33",
        blocks: [
          { type: "text", content: "能详细分析一下东区的异常吗？具体是什么原因？" },
        ],
      },
      // ── Turn 4: Agent deep analysis ──
      {
        id: "turn-4",
        role: "agent",
        timestamp: "14:33",
        blocks: [
          { type: "thinking", content: "用户需要东区异常的深入分析。需要重新过滤东区数据，进行根因分析，可能需要交叉引用客户数据。" },
          { type: "text", content: "好的，让我深入分析东区的异常数据..." },
          {
            type: "skill", skill: "data-analysis", status: "success", duration: "6.8s",
            input: { file: "sales-q4.csv", type: "deep-analysis", filter: "region=East" },
            output: { records: 3847, anomalies: 12, rootCauses: 3 },
            logs: "Filtering East region data...\n3,847 records selected\nRunning deep analysis...\nIdentified 3 root causes\nCorrelation analysis complete",
            resources: { cpu: 3.1, mem: 420 },
            tokens: { prompt: 2800, completion: 1500, model: "claude-sonnet-4-5" },
          },
          {
            type: "canvas",
            title: "东区异常交易明细",
            columns: ["日期", "客户", "金额", "偏差率", "原因分类"],
            rows: [
              ["12-15", "东方集团", "¥2,847,000", "+340%", "年末集中采购"],
              ["12-03", "华信科技", "¥1,654,000", "+245%", "项目结算"],
              ["11-22", "盛达实业", "¥982,000", "+180%", "年末集中采购"],
              ["12-28", "东方集团", "¥876,000", "+155%", "补充订单"],
              ["11-15", "新锐材料", "¥754,000", "+142%", "新客户首单"],
            ],
          },
          { type: "text", content: "经分析，东区异常主要由以下原因造成：\n\n1. **年末集中采购**（占 58%）— 东方集团、盛达实业等大客户 Q4 集中下单\n2. **项目结算**（占 25%）— 华信科技等客户项目验收后集中付款\n3. **新客户首单**（占 17%）— 3 家新客户首次大额订单\n\n这些异常大多属于正常业务波动，非欺诈性异常。是否需要我生成东区专项分析报告？" },
          {
            type: "approval",
            title: "是否生成东区专项报告？",
            description: "将基于上述分析结果，生成东区 Q4 专项分析报告（PDF），包含异常明细、原因分析和建议措施。",
            actions: [
              { id: "approve", label: "生成报告", variant: "primary" },
              { id: "reject", label: "暂不需要", variant: "secondary" },
            ],
            status: "approved",
          },
          {
            type: "skill", skill: "report-gen", status: "success", duration: "4.2s",
            input: { template: "region_report", format: "pdf", region: "East" },
            output: { file: "East_Region_Analysis.pdf", size: "1.8MB", pages: 8 },
            logs: "Assembling East Region report...\n  ✓ Regional Overview\n  ✓ Anomaly Detail (12 items)\n  ✓ Root Cause Analysis\n  ✓ Action Items\nSaved to /workspace/output/East_Region_Analysis.pdf",
            resources: { cpu: 1.5, mem: 200 },
            tokens: { prompt: 1800, completion: 950, model: "claude-sonnet-4-5" },
          },
          { type: "file", name: "East_Region_Analysis.pdf", size: "1.8MB", path: "/workspace/output/East_Region_Analysis.pdf", pages: 8 },
          { type: "text", content: "东区专项分析报告已生成，请查收。如需进一步分析其他区域，请随时告知。" },
        ],
      },
    ],
  },

  "T-4819": {
    id: "T-4819",
    agentId: "agt-001",
    agent: "金融研究助手",
    agentColor: "#4A8CFF",
    channel: "飞书",
    user: "王芳",
    status: "running",
    startedAt: "2026-02-10 14:31:00",
    completedAt: null,
    totalTokens: 3200,
    totalCost: "¥4.8",
    totalDuration: "0m 47s",
    model: "claude-sonnet-4-5",
    fileOps: [
      { action: "read", path: "/workspace/files/realtime_quotes.json" },
    ],
    networkReqs: [
      { domain: "api.wind.com.cn", method: "GET", status: 200, size: "2.8KB" },
    ],
    conversation: [
      {
        id: "turn-1",
        role: "user",
        timestamp: "14:31",
        blocks: [
          { type: "text", content: "获取 Bloomberg 终端的实时行情数据，重点关注新能源板块" },
        ],
      },
      {
        id: "turn-2",
        role: "agent",
        timestamp: "14:31",
        inProgress: true,
        blocks: [
          { type: "text", content: "收到，正在获取新能源板块的实时行情数据..." },
          {
            type: "skill", skill: "bloomberg-api", status: "success", duration: "2.1s",
            input: { sector: "new-energy", fields: ["price", "volume", "change"] },
            output: { stocks: 15, updated: "14:31:05" },
            logs: "Connecting to Wind API...\nFetching new energy sector quotes...\n15 stocks retrieved\nData timestamp: 14:31:05",
            resources: { cpu: 0.5, mem: 64 },
            tokens: { prompt: 800, completion: 400, model: "claude-sonnet-4-5" },
          },
          {
            type: "canvas",
            title: "新能源板块实时行情",
            columns: ["代码", "名称", "最新价", "涨跌幅", "成交量"],
            rows: [
              ["300750", "宁德时代", "¥218.50", "+2.35%", "12.8万手"],
              ["600438", "通威股份", "¥38.72", "+1.82%", "8.4万手"],
              ["002459", "晶澳科技", "¥15.60", "-0.64%", "5.2万手"],
              ["601012", "隆基绿能", "¥22.15", "+0.91%", "9.7万手"],
              ["300274", "阳光电源", "¥86.30", "+3.12%", "6.1万手"],
            ],
          },
          { type: "text", content: "已获取 15 只新能源板块股票的实时数据。正在进行趋势分析..." },
          {
            type: "skill", skill: "data-analysis", status: "running", duration: "...",
            input: { file: "realtime_quotes.json", type: "trend-analysis", sector: "new-energy" },
            output: null,
            logs: "Loading realtime data...\nRunning trend analysis...",
            resources: { cpu: 1.2, mem: 256 },
            tokens: { prompt: 1200, completion: 0, model: "claude-sonnet-4-5" },
          },
        ],
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // NEW FORMAT: Task with Conversation Reference
  // 使用新格式的 Task 示例 (T-4822)
  "T-4822": {
    id: "T-4822",
    conversationId: "conv-001", // 引用 Conversation
    agentId: "agt-001",
    agent: "金融研究助手",
    agentColor: "#4A8CFF",
    channel: "飞书",
    user: "张伟",
    status: "success",
    startedAt: "2026-02-10 14:28:36",
    completedAt: "2026-02-10 14:34:15",
    totalTokens: 18200,
    totalCost: "¥27.3",
    totalDuration: "5m 39s",
    model: "claude-sonnet-4-5",
    fileOps: [
      { action: "read", path: "/workspace/files/sales-q4.csv" },
      { action: "write", path: "/workspace/files/analysis.json" },
      { action: "write", path: "/workspace/output/Q4_Sales_Analysis.pdf" },
    ],
    networkReqs: [
      { domain: "api.wind.com.cn", method: "GET", status: 200, size: "1.2KB" },
    ],
    // 注意：新格式不再包含 conversation 数组，而是通过 conversationId 引用 CONVERSATIONS
  },
};

// ═══════════════════════════════════════════════════════════════════════════
// NEW: Conversation/Message Model (Claude Code Style)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Conversation - 对话上下文
 * 跨多个 Task 的完整业务对话，包含完整的消息历史
 *
 * 结构:
 * Conversation -> Message[] -> ContentBlock[]
 *
 * 与 Task 的关系:
 * - 一个 Conversation 可以包含多个 Task
 * - Task 是 Conversation 中的执行单元
 * - Message 是最小的消息单元
 */
export const CONVERSATIONS = {
  // 对话示例 1: Q4 销售数据分析
  "conv-001": {
    id: "conv-001",
    title: "Q4 销售数据分析",
    agentId: "agt-001",
    agentName: "金融研究助手",
    agentColor: "#4A8CFF",
    status: "completed",
    user: "张伟",
    unread: 0,
    createdAt: "2026-02-10T14:28:00Z",
    updatedAt: "2026-02-10T14:34:15Z",
    messageCount: 6,
    // 消息列表 - 扁平化结构，不再区分 Turn
    messages: [
      {
        id: "msg-001",
        role: "user",
        timestamp: "2026-02-10T14:28:00Z",
        content: [
          { type: "text", data: { content: "帮我分析上季度销售数据，找出异常，生成报告" } }
        ],
        metadata: { channel: "飞书", userId: "user-zhangwei" }
      },
      {
        id: "msg-002",
        role: "assistant",
        timestamp: "2026-02-10T14:28:30Z",
        // 包含多个内容块
        content: [
          // 思考过程
          { type: "thinking", data: { content: "用户需要：1) 数据分析 2) 异常检测 3) 报告生成。计划使用 file-read → data-analysis → data-viz → report-gen 技能链。" }},
          // 文本响应
          { type: "text", data: { content: "收到，我将为您分析 Q4 销售数据。执行计划：\n1. 读取数据文件\n2. 异常检测分析\n3. 生成可视化图表\n4. 组装分析报告" }},
          // Tool Use - 工具调用请求
          {
            type: "tool_use",
            id: "tool-001",
            data: {
              tool: { id: "file-read", name: "file_read", description: "读取文件内容" },
              input: { path: "/workspace/files/sales-q4.csv" }
            },
            status: "completed"
          },
          // Tool Result - 工具执行结果
          {
            type: "tool_result",
            id: "result-001",
            toolCallId: "tool-001",
            data: {
              tool: { id: "file-read", name: "file_read" },
              output: { rows: 12847, columns: 23, size: "4.2MB" }
            },
            resources: { cpu: 0.3, mem: 128, duration: "0.8s" },
            tokens: { prompt: 240, completion: 80 }
          },
          // 文本响应
          { type: "text", data: { content: "文件读取完成，共 12,847 行 × 23 列。开始异常检测分析..." }},
          // Tool Use - 第二个工具调用
          {
            type: "tool_use",
            id: "tool-002",
            data: {
              tool: { id: "data-analysis", name: "data_analysis", description: "数据分析引擎" },
              input: { file: "sales-q4.csv", type: "anomaly", method: "IsolationForest" }
            },
            status: "completed"
          },
          // Tool Result
          {
            type: "tool_result",
            id: "result-002",
            toolCallId: "tool-002",
            data: {
              tool: { id: "data-analysis", name: "data_analysis" },
              output: { anomalies: 23, percentage: "0.18%", topAnomaly: "2025-12-15 East ¥2,847,000" }
            },
            resources: { cpu: 4.2, mem: 512, duration: "12.4s" },
            tokens: { prompt: 3200, completion: 1800 }
          },
          // Canvas - 数据展示
          {
            type: "canvas",
            data: {
              title: "异常数据 Top 5",
              columns: ["排名", "日期", "区域", "金额", "偏差率", "类型"],
              rows: [
                ["1", "2025-12-15", "东区", "¥2,847,000", "+340%", "单笔异常"],
                ["2", "2025-11-28", "南区", "¥1,923,000", "+280%", "批量异常"],
                ["3", "2025-12-03", "东区", "¥1,654,000", "+245%", "单笔异常"],
                ["4", "2025-10-19", "北区", "¥1,432,000", "+210%", "关联交易"],
                ["5", "2025-11-07", "西区", "¥1,287,000", "+195%", "批量异常"],
              ]
            }
          },
          // 文本响应
          { type: "text", data: { content: "共发现 **23 个异常记录**，占总数据的 0.18%。正在生成可视化图表..." }},
          // 更多 Tool Use/Result...
        ],
        metadata: { model: "claude-sonnet-4-5", tokens: { prompt: 5440, completion: 2980 } }
      },
      // 用户追问
      {
        id: "msg-003",
        role: "user",
        timestamp: "2026-02-10T14:33:00Z",
        content: [
          { type: "text", data: { content: "能详细分析一下东区的异常吗？具体是什么原因？" } }
        ],
        metadata: { channel: "飞书", userId: "user-zhangwei", parentId: "msg-002" }
      },
      {
        id: "msg-004",
        role: "assistant",
        timestamp: "2026-02-10T14:33:15Z",
        content: [
          { type: "thinking", data: { content: "用户需要东区异常的深入分析。需要重新过滤东区数据，进行根因分析。" }},
          { type: "text", data: { content: "好的，让我深入分析东区的异常数据..." }},
          // Tool Use - 数据分析
          {
            type: "tool_use",
            id: "tool-003",
            data: {
              tool: { id: "data-analysis", name: "data_analysis" },
              input: { file: "sales-q4.csv", type: "deep-analysis", filter: "region=East" }
            },
            status: "completed"
          },
          // Tool Result
          {
            type: "tool_result",
            id: "result-003",
            toolCallId: "tool-003",
            data: {
              tool: { id: "data-analysis", name: "data_analysis" },
              output: { records: 3847, anomalies: 12, rootCauses: 3 }
            },
            resources: { cpu: 3.1, mem: 420, duration: "6.8s" },
            tokens: { prompt: 2800, completion: 1500 }
          },
          // Canvas
          {
            type: "canvas",
            data: {
              title: "东区异常交易明细",
              columns: ["日期", "客户", "金额", "偏差率", "原因分类"],
              rows: [
                ["12-15", "东方集团", "¥2,847,000", "+340%", "年末集中采购"],
                ["12-03", "华信科技", "¥1,654,000", "+245%", "项目结算"],
                ["11-22", "盛达实业", "¥982,000", "+180%", "年末集中采购"],
                ["12-28", "东方集团", "¥876,000", "+155%", "补充订单"],
                ["11-15", "新锐材料", "¥754,000", "+142%", "新客户首单"],
              ]
            }
          },
          { type: "text", data: { content: "经分析，东区异常主要由以下原因造成：\n\n1. **年末集中采购**（占 58%）— 东方集团、盛达实业等大客户 Q4 集中下单\n2. **项目结算**（占 25%）— 华信科技等客户项目验收后集中付款\n3. **新客户首单**（占 17%）— 3 家新客户首次大额订单" }},
          // Approval Request
          {
            type: "approval_request",
            data: {
              id: "apr-001",
              title: "是否生成东区专项报告？",
              description: "将基于上述分析结果，生成东区 Q4 专项分析报告（PDF），包含异常明细、原因分析和建议措施。",
              actions: [
                { id: "approve", label: "生成报告", variant: "primary" },
                { id: "reject", label: "暂不需要", variant: "secondary" },
              ]
            },
            status: "approved"
          },
          // 审批响应
          {
            type: "approval_response",
            data: {
              requestId: "apr-001",
              actionId: "approve",
              timestamp: "2026-02-10T14:33:45Z"
            }
          },
          // Tool Use - 生成报告
          {
            type: "tool_use",
            id: "tool-004",
            data: {
              tool: { id: "report-gen", name: "report_generation", description: "生成 PDF 报告" },
              input: { template: "region_report", format: "pdf", region: "East" }
            },
            status: "completed"
          },
          // Tool Result
          {
            type: "tool_result",
            id: "result-004",
            toolCallId: "tool-004",
            data: {
              tool: { id: "report-gen", name: "report_generation" },
              output: { file: "East_Region_Analysis.pdf", size: "1.8MB", pages: 8 }
            },
            resources: { cpu: 1.5, mem: 200, duration: "4.2s" },
            tokens: { prompt: 1800, completion: 950 }
          },
          // File output
          {
            type: "resource",
            data: {
              type: "file",
              name: "East_Region_Analysis.pdf",
              size: "1.8MB",
              path: "/workspace/output/East_Region_Analysis.pdf",
              pages: 8
            }
          },
          { type: "text", data: { content: "东区专项分析报告已生成，请查收。如需进一步分析其他区域，请随时告知。" }},
        ],
        metadata: { model: "claude-sonnet-4-5" }
      }
    ]
  },

  // 对话示例 2: 实时行情查询（进行中）
  "conv-002": {
    id: "conv-002",
    title: "新能源板块行情查询",
    agentId: "agt-001",
    agentName: "金融研究助手",
    agentColor: "#4A8CFF",
    status: "running",
    user: "王芳",
    unread: 0,
    createdAt: "2026-02-10T14:31:00Z",
    updatedAt: "2026-02-10T14:31:47Z",
    messageCount: 2,
    messages: [
      {
        id: "msg-101",
        role: "user",
        timestamp: "2026-02-10T14:31:00Z",
        content: [
          { type: "text", data: { content: "获取 Bloomberg 终端的实时行情数据，重点关注新能源板块" } }
        ],
        metadata: { channel: "飞书", userId: "user-wangfang" }
      },
      {
        id: "msg-102",
        role: "assistant",
        timestamp: "2026-02-10T14:31:10Z",
        inProgress: true, // 进行中
        content: [
          { type: "text", data: { content: "收到，正在获取新能源板块的实时行情数据..." }},
          // Tool Use - 进行中
          {
            type: "tool_use",
            id: "tool-101",
            data: {
              tool: { id: "bloomberg-api", name: "bloomberg_api", description: "Bloomberg 行情接口" },
              input: { sector: "new-energy", fields: ["price", "volume", "change"] }
            },
            status: "completed"
          },
          // Tool Result - 已完成
          {
            type: "tool_result",
            id: "result-101",
            toolCallId: "tool-101",
            data: {
              tool: { id: "bloomberg-api", name: "bloomberg_api" },
              output: { stocks: 15, updated: "14:31:05" }
            },
            resources: { cpu: 0.5, mem: 64, duration: "2.1s" },
            tokens: { prompt: 800, completion: 400 }
          },
          // Canvas
          {
            type: "canvas",
            data: {
              title: "新能源板块实时行情",
              columns: ["代码", "名称", "最新价", "涨跌幅", "成交量"],
              rows: [
                ["300750", "宁德时代", "¥218.50", "+2.35%", "12.8万手"],
                ["600438", "通威股份", "¥38.72", "+1.82%", "8.4万手"],
                ["002459", "晶澳科技", "¥15.60", "-0.64%", "5.2万手"],
                ["601012", "隆基绿能", "¥22.15", "+0.91%", "9.7万手"],
                ["300274", "阳光电源", "¥86.30", "+3.12%", "6.1万手"],
              ]
            }
          },
          { type: "text", data: { content: "已获取 15 只新能源板块股票的实时数据。正在进行趋势分析..." }},
          // Tool Use - 进行中
          {
            type: "tool_use",
            id: "tool-102",
            data: {
              tool: { id: "data-analysis", name: "data_analysis" },
              input: { file: "realtime_quotes.json", type: "trend-analysis", sector: "new-energy" }
            },
            status: "running"
          },
        ],
        metadata: { model: "claude-sonnet-4-5" }
      }
    ]
  },

  // 对话示例 3: 代码审查 (展示更多 Block 类型)
  "conv-003": {
    id: "conv-003",
    title: "PR #387 安全扫描",
    agentId: "agt-002",
    agentName: "代码审查 Agent",
    agentColor: "#A78BFA",
    status: "completed",
    user: "李明",
    unread: 0,
    createdAt: "2026-02-10T10:15:00Z",
    updatedAt: "2026-02-10T10:28:00Z",
    messageCount: 3,
    messages: [
      {
        id: "msg-301",
        role: "user",
        timestamp: "2026-02-10T10:15:00Z",
        content: [
          { type: "text", data: { content: "请扫描 PR #387，检测安全漏洞和代码质量问题" } }
        ],
        metadata: { channel: "GitHub", userId: "user-limeng" }
      },
      {
        id: "msg-302",
        role: "assistant",
        timestamp: "2026-02-10T10:15:30Z",
        content: [
          { type: "thinking", data: { content: "用户需要 PR 安全扫描。需要执行以下步骤：1) 获取 PR 差异 2) 运行安全扫描 3) 代码质量分析 4) 生成报告" }},
          { type: "text", data: { content: "收到，正在扫描 PR #387..." }},
          // Tool Use - 获取 PR 差异
          {
            type: "tool_use",
            id: "tool-301",
            data: {
              tool: { id: "git-ops", name: "git_operations", description: "Git 操作" },
              input: { action: "get_diff", pr: "387" }
            },
            status: "completed"
          },
          {
            type: "tool_result",
            id: "result-301",
            toolCallId: "tool-301",
            data: {
              tool: { id: "git-ops", name: "git_operations" },
              output: { files_changed: 12, additions: 456, deletions: 78 }
            },
            resources: { cpu: 0.2, mem: 64, duration: "0.5s" }
          },
          // Tool Use - 安全扫描
          {
            type: "tool_use",
            id: "tool-302",
            data: {
              tool: { id: "security-scan", name: "security_scanner", description: "安全漏洞扫描" },
              input: { pr: "387", scan_types: ["sql_injection", "xss", "csrf", "auth_bypass"] }
            },
            status: "completed"
          },
          {
            type: "tool_result",
            id: "result-302",
            toolCallId: "tool-302",
            data: {
              tool: { id: "security-scan", name: "security_scanner" },
              output: {
                vulnerabilities: [
                  { severity: "high", type: "sql_injection", file: "src/api/users.js", line: 45, description: "未使用参数化查询" },
                  { severity: "high", type: "xss", file: "src/components/Comment.jsx", line: 23, description: "未转义用户输入" }
                ],
                summary: { critical: 0, high: 2, medium: 3, low: 5 }
              }
            },
            resources: { cpu: 2.1, mem: 512, duration: "8.3s" }
          },
          // Canvas - 漏洞列表
          {
            type: "canvas",
            data: {
              title: "安全漏洞扫描结果",
              columns: ["严重性", "类型", "文件", "行号", "描述"],
              rows: [
                ["🔴 高", "SQL 注入", "src/api/users.js", "45", "未使用参数化查询"],
                ["🔴 高", "XSS", "src/components/Comment.jsx", "23", "未转义用户输入"],
                ["🟡 中", "CSRF", "src/api/posts.js", "67", "缺少 CSRF 令牌验证"],
                ["🟡 中", "硬编码密钥", "src/config.js", "12", "发现硬编码 API 密钥"],
                ["🟢 低", "console.log", "src/utils/helper.js", "8", "生产环境遗留调试代码"]
              ]
            }
          },
          // 错误块示例
          {
            type: "tool_error",
            data: {
              tool: { id: "code-analysis", name: "code_analyzer" },
              error: "ESLint 依赖版本冲突",
              suggestion: "建议升级 eslint-config-react 到 v8.0.0"
            }
          },
          { type: "text", data: { content: "扫描完成！发现 **2 个高风险漏洞**，需要立即处理。是否需要我生成修复建议？" }},
          // 审批请求
          {
            type: "approval_request",
            data: {
              id: "apr-002",
              title: "确认自动修复安全漏洞",
              description: "将对 2 个高风险漏洞（SQL 注入 + XSS）应用修复补丁，并升级 lodash 至安全版本。",
              actions: [
                { id: "approve", label: "批准修复", variant: "primary" },
                { id: "partial", label: "仅修复高风险", variant: "secondary" },
                { id: "reject", label: "暂不修复", variant: "danger" },
              ]
            },
            status: "pending"
          }
        ],
        metadata: { model: "claude-opus-4-5", tokens: { prompt: 4500, completion: 2200 } }
      }
    ]
  },

  // 对话示例 4: 客服工单处理（等待中）
  "conv-004": {
    id: "conv-004",
    title: "客服工单处理",
    agentId: "agt-003",
    agentName: "客服助理",
    agentColor: "#34D399",
    status: "waiting",
    user: "赵丽",
    unread: 1,
    createdAt: "2026-02-10T09:45:00Z",
    updatedAt: "2026-02-10T09:52:00Z",
    messageCount: 2,
    messages: [
      {
        id: "msg-401",
        role: "user",
        timestamp: "2026-02-10T09:45:00Z",
        content: [
          { type: "text", data: { content: "客户工单 #1102 需要退款，先确认订单状态再回复模板。" } }
        ],
        metadata: { channel: "钉钉", userId: "user-zhaoli" }
      },
      {
        id: "msg-402",
        role: "assistant",
        timestamp: "2026-02-10T09:52:00Z",
        content: [
          { type: "text", data: { content: "该工单涉及退款规则例外场景，需要人工确认后再执行后续流程。" } }
        ],
        metadata: { model: "qwen-max" }
      }
    ]
  },

  // 对话示例 4: 合规扫描（展示 SubAgent 编排）
  "conv-004-subagent": {
    id: "conv-004-subagent",
    title: "月度合规扫描（含子 Agent 编排）",
    agentId: "agt-005",
    agentName: "合规检查 Agent",
    agentColor: "#F87171",
    status: "running",
    user: "陈静",
    unread: 0,
    createdAt: "2026-02-10T16:05:00Z",
    updatedAt: "2026-02-10T16:18:30Z",
    messageCount: 3,
    hasSubAgents: true,
    messages: [
      {
        id: "msg-sa-001",
        role: "user",
        timestamp: "2026-02-10T16:05:00Z",
        content: [
          { type: "text", data: { content: "执行本月合规扫描，重点检查大额交易和关联交易，完成后生成合规报告" } }
        ],
        metadata: { channel: "飞书", userId: "user-chenjing" }
      },
      {
        id: "msg-sa-002",
        role: "assistant",
        timestamp: "2026-02-10T16:05:30Z",
        content: [
          { type: "thinking", data: { content: "用户需要全面的合规扫描。任务可以拆分：1) 数据收集 2) 异常检测 3) 报告生成。前两步可以并行，用子 Agent 探索型来完成数据收集。" } },
          { type: "text", data: { content: "收到，我将进行全面的月度合规扫描。执行计划：\n1. 派遣探索型子 Agent 收集交易数据\n2. 主 Agent 并行执行异常检测规则\n3. 汇总结果生成合规报告\n\n正在启动子 Agent..." } },
          // SubAgent Invocation 1 - 探索型（已完成）
          {
            type: "subagent_invocation",
            id: "subagent-001",
            data: {
              subagentType: "sub-explore",
              subagentName: "探索型子 Agent",
              subagentColor: "#06B6D4",
              prompt: "从数据库收集 2026 年 2 月所有交易记录，筛选金额 > ¥100,000 的大额交易和所有关联交易，返回结构化数据",
              parentAgentId: "agt-005",
              inheritedPermissions: ["file:read", "database:read", "network:internal"],
              restrictedPermissions: ["file:write", "network:external", "credential:access"],
              status: "completed",
              startedAt: "2026-02-10T16:05:45Z",
              completedAt: "2026-02-10T16:08:12Z",
              duration: "2m 27s",
              steerHistory: [],
              resources: { cpu: 3.8, mem: 512, tokens: { prompt: 2400, completion: 1800 } },
              messages: [
                {
                  role: "assistant",
                  content: [
                    { type: "text", data: { content: "开始收集 2026 年 2 月交易数据..." } },
                    {
                      type: "tool_use",
                      id: "sub-tool-001",
                      data: {
                        tool: { id: "sql-query", name: "sql_query", description: "SQL 查询引擎" },
                        input: { query: "SELECT * FROM transactions WHERE date >= '2026-02-01' AND (amount > 100000 OR is_related_party = true)" }
                      },
                      status: "completed"
                    },
                    {
                      type: "tool_result",
                      id: "sub-result-001",
                      toolCallId: "sub-tool-001",
                      data: {
                        tool: { id: "sql-query", name: "sql_query" },
                        output: { totalRecords: 45823, largeTransactions: 342, relatedParty: 89 }
                      },
                      resources: { cpu: 2.1, mem: 384, duration: "4.8s" }
                    },
                    {
                      type: "tool_use",
                      id: "sub-tool-002",
                      data: {
                        tool: { id: "data-analysis", name: "data_analysis" },
                        input: { type: "pre-filter", groupBy: "counterparty" }
                      },
                      status: "completed"
                    },
                    {
                      type: "tool_result",
                      id: "sub-result-002",
                      toolCallId: "sub-tool-002",
                      data: {
                        tool: { id: "data-analysis", name: "data_analysis" },
                        output: { groupedRecords: 156, uniqueCounterparties: 78, flagged: 12 }
                      },
                      resources: { cpu: 1.5, mem: 256, duration: "3.2s" }
                    },
                    { type: "text", data: { content: "数据收集完成。共 45,823 笔交易，其中大额交易 342 笔，关联交易 89 笔，预标记异常 12 笔。" } },
                  ]
                }
              ],
              result: {
                summary: "收集 45,823 笔交易记录，筛选出大额交易 342 笔、关联交易 89 笔，预标记 12 笔异常",
                structured: { totalRecords: 45823, largeTransactions: 342, relatedParty: 89, flagged: 12 }
              },
            }
          },
          // SubAgent Invocation 2 - 通用型（运行中）
          {
            type: "subagent_invocation",
            id: "subagent-002",
            data: {
              subagentType: "sub-general",
              subagentName: "通用子 Agent",
              subagentColor: "#4A8CFF",
              prompt: "分析已标记的 12 笔异常交易，逐笔检查是否符合反洗钱规则（AML）和关联交易披露要求",
              parentAgentId: "agt-005",
              inheritedPermissions: ["file:read", "database:read"],
              restrictedPermissions: ["file:write", "network:internal", "network:external"],
              status: "running",
              startedAt: "2026-02-10T16:08:20Z",
              completedAt: null,
              duration: null,
              steerHistory: [],
              resources: { cpu: 1.2, mem: 256, tokens: { prompt: 800, completion: 400 } },
              messages: [
                {
                  role: "assistant",
                  content: [
                    { type: "text", data: { content: "开始逐笔分析 12 笔异常交易..." } },
                    {
                      type: "tool_use",
                      id: "sub-tool-003",
                      data: {
                        tool: { id: "data-analysis", name: "data_analysis" },
                        input: { type: "aml-check", records: 12, rules: ["structuring", "layering", "related-party-disclosure"] }
                      },
                      status: "running"
                    },
                  ]
                }
              ],
              result: null,
            }
          },
          { type: "text", data: { content: "子 Agent 数据收集已完成，合规分析正在进行中。初步发现：\n\n- 大额交易 **342** 笔（占总量 0.75%）\n- 关联交易 **89** 笔\n- 预标记异常 **12** 笔\n\n正在等待异常交易深度分析结果..." } },
        ],
        metadata: { model: "claude-sonnet-4-5", tokens: { prompt: 6800, completion: 4200 } },
        inProgress: true
      }
    ]
  }
};

// ═══════════════════════════════════════════════════════════════════════════
// Conversation Run with Conversation Reference (New Model)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Conversation Run - 会话执行实例
 *
 * 新设计:
 * - Run 引用 Conversation
 * - Run 是 Conversation 中的一个执行单元
 * - 计量和审计信息在 Run 级别
 * - 对话历史在 Conversation 级别
 */
export const CONVERSATION_RUNS = {
  "T-4821": {
    id: "T-4821",
    conversationId: "conv-001", // 引用 Conversation
    agentId: "agt-001",
    agent: "金融研究助手",
    agentColor: "#4A8CFF",
    channel: "飞书",
    user: "张伟",
    status: "success",
    startedAt: "2026-02-10 14:28:36",
    completedAt: "2026-02-10 14:34:15",

    // 计量信息
    usage: {
      tokens: { prompt: 18200, completion: 8430 },
      totalTokens: 18200,
      cost: "¥27.3",
      duration: "5m 39s",
      model: "claude-sonnet-4-5"
    },

    // 审计信息
    audit: {
      fileOps: [
        { action: "read", path: "/workspace/files/sales-q4.csv" },
        { action: "write", path: "/workspace/files/analysis.json" },
        { action: "write", path: "/workspace/files/charts/revenue_trend.png" },
        { action: "write", path: "/workspace/output/Q4_Sales_Analysis.pdf" },
      ],
      networkReqs: [
        { domain: "api.wind.com.cn", method: "GET", status: 200, size: "1.2KB" },
      ],
      toolCalls: [
        { toolId: "file-read", count: 1, success: 1, failed: 0 },
        { toolId: "data-analysis", count: 2, success: 2, failed: 0 },
        { toolId: "data-viz", count: 1, success: 1, failed: 0 },
        { toolId: "report-gen", count: 2, success: 2, failed: 0 },
      ]
    },

    // 执行摘要（用于列表展示）
    summary: {
      messageCount: 4,
      toolCallCount: 6,
      toolSuccessCount: 6,
      approvalCount: 1,
      fileCount: 2
    }
  },

  "T-4819": {
    id: "T-4819",
    conversationId: "conv-002", // 引用 Conversation
    agentId: "agt-001",
    agent: "金融研究助手",
    agentColor: "#4A8CFF",
    channel: "飞书",
    user: "王芳",
    status: "running",
    startedAt: "2026-02-10 14:31:00",
    completedAt: null,

    usage: {
      tokens: { prompt: 3200, completion: 400 },
      totalTokens: 3200,
      cost: "¥4.8",
      duration: "0m 47s",
      model: "claude-sonnet-4-5"
    },

    audit: {
      fileOps: [
        { action: "read", path: "/workspace/files/realtime_quotes.json" },
      ],
      networkReqs: [
        { domain: "api.wind.com.cn", method: "GET", status: 200, size: "2.8KB" },
      ],
      toolCalls: [
        { toolId: "bloomberg-api", count: 1, success: 1, failed: 0 },
        { toolId: "data-analysis", count: 1, success: 0, failed: 0 }, // 进行中
      ]
    },

    summary: {
      messageCount: 2,
      toolCallCount: 2,
      toolSuccessCount: 1,
      approvalCount: 0,
      fileCount: 0
    }
  },

  "T-4816-sub": {
    id: "T-4816-sub",
    conversationId: "conv-004-subagent",
    agentId: "agt-005",
    agent: "合规检查 Agent",
    agentColor: "#F87171",
    channel: "飞书",
    user: "陈静",
    status: "running",
    startedAt: "2026-02-10 16:05:00",
    completedAt: null,

    usage: {
      tokens: { prompt: 10000, completion: 6400 },
      totalTokens: 10000,
      cost: "¥24.6",
      duration: "13m 30s",
      model: "claude-sonnet-4-5"
    },

    audit: {
      fileOps: [],
      networkReqs: [],
      toolCalls: [
        { toolId: "sql-query", count: 1, success: 1, failed: 0 },
        { toolId: "data-analysis", count: 2, success: 1, failed: 0 },
      ],
      subAgentInvocations: [
        { subagentId: "subagent-001", type: "sub-explore", status: "completed", duration: "2m 27s" },
        { subagentId: "subagent-002", type: "sub-general", status: "running", duration: null },
      ]
    },

    summary: {
      messageCount: 3,
      toolCallCount: 3,
      toolSuccessCount: 2,
      approvalCount: 0,
      fileCount: 0,
      subAgentCount: 2
    }
  },

  // NEW: Multi-run sequence (Run 1 of 2: stopped for approval)
  "T-4820A": {
    id: "T-4820A",
    conversationId: "conv-003",
    agentId: "agt-002",
    agent: "代码审查 Agent",
    agentColor: "#A78BFA",
    channel: "Slack",
    user: "李明",
    status: "blocked",
    startedAt: "2026-02-10 14:20:00",
    completedAt: "2026-02-10 14:21:52",
    trigger: "user",
    sequence: { current: 1, total: 2 },

    usage: {
      tokens: { prompt: 8100, completion: 0 },
      totalTokens: 8100,
      cost: "¥12.2",
      duration: "1m 52s",
      model: "claude-opus-4-5"
    },
    audit: { fileOps: [], networkReqs: [], toolCalls: [] },
    summary: {
      title: "审查 PR #392 中的安全漏洞",
      messageCount: 3,
      toolCallCount: 3,
      toolSuccessCount: 3,
      approvalCount: 1,
      fileCount: 0
    }
  },

  // NEW: Multi-run sequence (Run 2 of 2: auto-repair triggered by user approval)
  "T-4820B": {
    id: "T-4820B",
    conversationId: "conv-003",
    agentId: "agt-002",
    agent: "代码审查 Agent",
    agentColor: "#A78BFA",
    channel: "System",
    user: "李明",
    status: "success",
    startedAt: "2026-02-10 14:26:00",
    completedAt: "2026-02-10 14:28:15",
    trigger: "approval",
    sequence: { current: 2, total: 2 },

    usage: {
      tokens: { prompt: 4200, completion: 0 },
      totalTokens: 4200,
      cost: "¥6.3",
      duration: "2m 15s",
      model: "claude-opus-4-5"
    },
    audit: { fileOps: [], networkReqs: [], toolCalls: [] },
    summary: {
      title: "审查 PR #392 (继续执行: 用户已授权修复)",
      messageCount: 2,
      toolCallCount: 2,
      toolSuccessCount: 2,
      approvalCount: 0,
      fileCount: 1
    }
  },

  // NEW: Zero-interaction run (Cron)
  "T-4817": {
    id: "T-4817",
    conversationId: "conv-cron-01",
    agentId: "agt-004",
    agent: "数据分析 Agent",
    agentColor: "#34D399",
    channel: "System",
    user: "System",
    status: "failed",
    startedAt: "2026-02-10 14:05:00",
    completedAt: "2026-02-10 14:09:02",
    trigger: "cron",

    usage: {
      tokens: { prompt: 15300, completion: 0 },
      totalTokens: 15300,
      cost: "¥23.0",
      duration: "4m 02s",
      model: "claude-sonnet-4-5"
    },

    audit: {
      fileOps: [],
      networkReqs: [],
      toolCalls: []
    },

    summary: {
      title: "[定时任务] ETL Pipeline 日常质量检查",
      messageCount: 0,
      toolCallCount: 6,
      toolSuccessCount: 5,
      approvalCount: 0,
      fileCount: 0
    }
  },

  "T-SCHED-01": {
    id: "T-SCHED-01",
    conversationId: null,
    agentId: "agt-004",
    agent: "数据报表 Agent",
    agentColor: "#F59E0B",
    channel: "定时任务",
    user: "系统",
    triggerType: "scheduled",
    serviceAccount: "svc-report-bot@company.internal",
    cronExpr: "0 8 * * MON",
    status: "success",
    startedAt: "2026-02-17 08:00:00",
    completedAt: "2026-02-17 08:04:22",

    usage: {
      tokens: { prompt: 12400, completion: 5800 },
      totalTokens: 12400,
      cost: "¥18.6",
      duration: "4m 22s",
      model: "claude-sonnet-4-5"
    },

    audit: {
      fileOps: [
        { action: "write", path: "/workspace/output/weekly_report_20260217.pdf" },
      ],
      networkReqs: [
        { domain: "mcp-db.internal", method: "POST", status: 200, size: "4.1KB" },
      ],
      toolCalls: [
        { toolId: "mcp-db-query", count: 3, success: 3, failed: 0 },
        { toolId: "mcp-db-schema", count: 1, success: 1, failed: 0 },
        { toolId: "skill-data-analysis", count: 2, success: 2, failed: 0 },
      ]
    },

    summary: {
      messageCount: 1,
      toolCallCount: 6,
      toolSuccessCount: 6,
      approvalCount: 0,
      fileCount: 1
    }
  },
};

// Conversation 列表（用于侧边栏，派生自 CONVERSATIONS + CONVERSATION_RUNS）
const normalizeStatus = (status) => {
  if (status === "success") return "completed";
  if (status === "failed") return "failed";
  return status || "completed";
};

const inferConversationStatus = (conversation, linkedRuns) => {
  const normalizedRunStatuses = linkedRuns.map((run) => normalizeStatus(run.status));
  if (normalizedRunStatuses.includes("running")) return "running";
  if (normalizedRunStatuses.includes("waiting")) return "waiting";
  if (normalizedRunStatuses.includes("failed")) return "failed";
  if (normalizedRunStatuses.includes("completed")) return "completed";

  if (conversation.status) return normalizeStatus(conversation.status);
  if ((conversation.messages || []).some((message) => message.inProgress)) return "running";
  return "completed";
};

const toDisplayTime = (timestamp) => {
  if (!timestamp) return "--";
  if (timestamp.includes("T")) return timestamp.replace("T", " ").replace("Z", "").slice(0, 16);
  return timestamp.slice(0, 16);
};

const extractLastMessage = (messages = []) => {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const blocks = messages[i]?.content || [];
    const textBlock = blocks.find((block) => block.type === "text");
    const text = textBlock?.data?.content || textBlock?.content;
    if (typeof text === "string" && text.trim()) return text;
  }
  return "暂无消息";
};

export const CONVERSATION_LIST = Object.values(CONVERSATIONS)
  .map((conversation) => {
    const linkedRuns = Object.values(CONVERSATION_RUNS).filter((run) => run.conversationId === conversation.id);
    const status = inferConversationStatus(conversation, linkedRuns);
    const subAgentCount = (conversation.messages || []).reduce((count, message) => {
      const blockCount = (message.content || []).filter((block) => block.type === "subagent_invocation").length;
      return count + blockCount;
    }, 0);

    return {
      id: conversation.id,
      title: conversation.title,
      agentId: conversation.agentId,
      agentName: conversation.agentName,
      agentColor: conversation.agentColor,
      status,
      user: conversation.user || linkedRuns[0]?.user || "未知用户",
      lastMessage: extractLastMessage(conversation.messages),
      createdAt: toDisplayTime(conversation.createdAt),
      updatedAt: toDisplayTime(conversation.updatedAt),
      messageCount: conversation.messageCount || (conversation.messages || []).length,
      runCount: linkedRuns.length,
      unread: conversation.unread || 0,
      hasSubAgents: conversation.hasSubAgents || subAgentCount > 0,
      subAgentCount,
    };
  })
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

// ── SubAgent 编排历史（用于 Agent Orchestration Tab）──────────
export const SUBAGENT_HISTORY = {
  "agt-001": [
    { id: "sah-001", subagentType: "sub-explore", taskId: "T-4821", prompt: "搜索 /workspace 下所有 CSV 文件并汇总", status: "completed", duration: "45s", tokens: 2000, timestamp: "2026-02-10 14:29" },
    { id: "sah-002", subagentType: "sub-plan", taskId: "T-4815", prompt: "制定市场周报的分析框架和章节结构", status: "completed", duration: "1m 12s", tokens: 3200, timestamp: "2026-02-09 13:46" },
    { id: "sah-003", subagentType: "sub-explore", taskId: "T-4808", prompt: "从 Bloomberg 拉取新能源板块最近 30 天交易数据", status: "completed", duration: "2m 05s", tokens: 4800, timestamp: "2026-02-09 10:16" },
    { id: "sah-004", subagentType: "sub-general", taskId: "T-4798", prompt: "汇总本周所有分析结论并生成执行摘要", status: "failed", duration: "3m 10s", tokens: 5100, timestamp: "2026-02-08 23:46" },
  ],
  "agt-002": [
    { id: "sah-005", subagentType: "sub-explore", taskId: "T-4820", prompt: "获取 PR #392 的 diff 并分析变更范围", status: "completed", duration: "32s", tokens: 1400, timestamp: "2026-02-09 14:24" },
    { id: "sah-006", subagentType: "sub-execute", taskId: "T-4820", prompt: "在沙箱中运行 semgrep 和 trivy 安全扫描", status: "completed", duration: "1m 45s", tokens: 3800, timestamp: "2026-02-09 14:25" },
  ],
  "agt-005": [
    { id: "sah-007", subagentType: "sub-explore", taskId: "T-4816-sub", prompt: "收集 2 月所有交易记录，筛选大额和关联交易", status: "completed", duration: "2m 27s", tokens: 4200, timestamp: "2026-02-10 16:05" },
    { id: "sah-008", subagentType: "sub-general", taskId: "T-4816-sub", prompt: "分析 12 笔异常交易的 AML 合规性", status: "running", duration: null, tokens: 1200, timestamp: "2026-02-10 16:08" },
    { id: "sah-009", subagentType: "sub-explore", taskId: "T-4816", prompt: "拉取历史合规扫描结果作为基线对比", status: "completed", duration: "1m 38s", tokens: 2800, timestamp: "2026-02-09 14:02" },
  ],
};
