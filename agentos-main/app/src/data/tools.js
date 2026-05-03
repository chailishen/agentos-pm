/**
 * Tool & MCP Server definitions — single source of truth.
 *
 * Conceptual model:
 *   Tool（原子能力）
 *   ├── builtin（系统内置）: file-read, file-write, bash, glob, grep...
 *   └── mcp（MCP 协议）:     由外部 MCP Server 通过协议暴露的工具
 *
 *   Skill = 规格说明（SKILL.md）+ 渐进式加载机制 + 可选 scripts
 *   Skill 是 Tool 的消费者：声明行为规范，运行时调用已注册的 Tool。
 *   Skill 本身不向工具注册表注册新 Tool，Tool Registry 与 Skill 概念无关。
 *
 *   Agent 有效工具集 = (builtin ∪ mcp), filtered by policy
 */
import T from "../styles/tokens";
import Icons from "../components/Icons";

// ══════════════════════════════════════════════════════════════
// Tool Categories
// ══════════════════════════════════════════════════════════════
export const TOOL_CATEGORIES = [
  { key: "all",    label: "全部分类", icon: "grid" },
  { key: "file",   label: "文件操作", icon: "file" },
  { key: "code",   label: "代码执行", icon: "terminal" },
  { key: "search", label: "搜索检索", icon: "search" },
  { key: "web",    label: "Web 访问", icon: "globe" },
  { key: "data",   label: "数据查询", icon: "db" },
  { key: "comm",   label: "通信集成", icon: "mail" },
];

export const TOOL_SOURCES = [
  { key: "all",     label: "全部来源" },
  { key: "builtin", label: "系统内置" },
  { key: "mcp",     label: "MCP 协议" },
];

// ══════════════════════════════════════════════════════════════
// Tools (工具注册表)
// ══════════════════════════════════════════════════════════════
export const TOOLS = [
  // ── Built-in Tools ──────────────────────────────────────────
  {
    id: "file-read",
    claudeToolAliases: ["Read"],
    name: "文件读取",
    description: "读取指定路径文件内容，支持文本和二进制格式。可指定偏移量和行数限制。",
    category: "file",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.eye,
    color: T.green,
    riskTags: ["file-read"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        file_path: { type: "string", description: "文件绝对路径", required: true },
        offset: { type: "number", description: "起始行号（可选）", required: false },
        limit: { type: "number", description: "读取行数（可选）", required: false },
      },
      required: ["file_path"],
    },
    stats: { invocations24h: 4520, avgLatency: "12ms", errorRate: "0.1%" },
    agents: 6,
    skills: 3,
  },
  {
    id: "file-write",
    claudeToolAliases: ["Write"],
    name: "文件写入",
    description: "将内容写入指定文件路径，支持创建新文件或覆盖已有文件。",
    category: "file",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.file,
    color: T.blue,
    riskTags: ["file-write"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        file_path: { type: "string", description: "目标文件路径", required: true },
        content: { type: "string", description: "写入内容", required: true },
      },
      required: ["file_path", "content"],
    },
    stats: { invocations24h: 2180, avgLatency: "8ms", errorRate: "0.2%" },
    agents: 4,
    skills: 2,
  },
  {
    id: "file-edit",
    claudeToolAliases: ["Edit", "NotebookEdit"],
    name: "文件编辑",
    description: "对文件进行精确的字符串替换编辑操作，支持单次替换和全量替换。",
    category: "file",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.code,
    color: T.purple,
    riskTags: ["file-write"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        file_path: { type: "string", description: "文件路径", required: true },
        old_string: { type: "string", description: "待替换文本", required: true },
        new_string: { type: "string", description: "替换后文本", required: true },
        replace_all: { type: "boolean", description: "是否全量替换", required: false },
      },
      required: ["file_path", "old_string", "new_string"],
    },
    stats: { invocations24h: 1890, avgLatency: "15ms", errorRate: "0.3%" },
    agents: 3,
    skills: 2,
  },
  {
    id: "bash",
    claudeToolAliases: ["Bash", "KillShell"],
    name: "Shell 执行",
    description: "在沙箱环境中执行 Bash 命令，支持超时控制和输出捕获。高风险操作需审批。",
    category: "code",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.terminal,
    color: T.cyan,
    riskTags: ["code-execution"],
    approvalRequired: true,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        command: { type: "string", description: "要执行的 Bash 命令", required: true },
        timeout: { type: "number", description: "超时毫秒数（可选，默认 120000）", required: false },
      },
      required: ["command"],
    },
    stats: { invocations24h: 3210, avgLatency: "450ms", errorRate: "2.1%" },
    agents: 5,
    skills: 4,
  },
  {
    id: "glob",
    claudeToolAliases: ["Glob"],
    name: "文件搜索",
    description: "使用 Glob 模式匹配搜索文件系统中的文件，返回按修改时间排序的文件路径列表。",
    category: "search",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.search,
    color: T.yellow,
    riskTags: ["file-read"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        pattern: { type: "string", description: "Glob 匹配模式（如 **/*.js）", required: true },
        path: { type: "string", description: "搜索目录（可选）", required: false },
      },
      required: ["pattern"],
    },
    stats: { invocations24h: 2840, avgLatency: "25ms", errorRate: "0.1%" },
    agents: 5,
    skills: 2,
  },
  {
    id: "grep",
    claudeToolAliases: ["Grep"],
    name: "内容搜索",
    description: "基于正则表达式搜索文件内容，支持多种输出模式和上下文行控制。",
    category: "search",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.search,
    color: T.orange,
    riskTags: ["file-read"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        pattern: { type: "string", description: "正则表达式模式", required: true },
        path: { type: "string", description: "搜索路径（可选）", required: false },
        output_mode: { type: "enum", description: "输出模式：content | files_with_matches | count", required: false },
      },
      required: ["pattern"],
    },
    stats: { invocations24h: 3560, avgLatency: "35ms", errorRate: "0.2%" },
    agents: 5,
    skills: 3,
  },
  {
    id: "web-search",
    claudeToolAliases: ["WebSearch", "MCPSearch"],
    name: "Web 搜索",
    description: "搜索互联网获取实时信息，返回结构化搜索结果包含标题、链接和摘要。",
    category: "web",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.globe,
    color: "#06B6D4",
    riskTags: ["network-external"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "搜索查询关键词", required: true },
      },
      required: ["query"],
    },
    stats: { invocations24h: 1240, avgLatency: "1.2s", errorRate: "3.5%" },
    agents: 4,
    skills: 2,
  },
  {
    id: "web-fetch",
    claudeToolAliases: ["WebFetch"],
    name: "网页获取",
    description: "获取指定 URL 的页面内容，将 HTML 转换为 Markdown 并支持 AI 提取关键信息。",
    category: "web",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.browser,
    color: T.blue,
    riskTags: ["network-external"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "目标 URL 地址", required: true },
        prompt: { type: "string", description: "信息提取提示词（可选）", required: false },
      },
      required: ["url"],
    },
    stats: { invocations24h: 890, avgLatency: "2.1s", errorRate: "5.2%" },
    agents: 3,
    skills: 1,
  },
  {
    id: "code-exec",
    claudeToolAliases: [],
    name: "代码执行",
    description: "在隔离沙箱中执行 Python/Node.js 代码片段，支持输出捕获和资源限制。",
    category: "code",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.terminal,
    color: T.green,
    riskTags: ["code-execution"],
    approvalRequired: true,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        code: { type: "string", description: "代码片段", required: true },
        language: { type: "enum", description: "执行语言：python | nodejs", required: false },
        timeout: { type: "number", description: "超时毫秒数", required: false },
      },
      required: ["code"],
    },
    stats: { invocations24h: 890, avgLatency: "2.5s", errorRate: "4.1%" },
    agents: 3,
    skills: 3,
  },
  {
    id: "file-ops",
    claudeToolAliases: [],
    name: "文件操作",
    description: "高级文件操作工具：复制、移动、删除、创建目录等批量文件管理操作。",
    category: "file",
    source: "builtin",
    mcpServerId: null,
    skillId: null,
    iconFn: Icons.folder,
    color: T.orange,
    riskTags: ["file-write"],
    approvalRequired: false,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        operation: { type: "enum", description: "操作类型：copy | move | delete | mkdir", required: true },
        source: { type: "string", description: "源路径", required: true },
        destination: { type: "string", description: "目标路径（copy/move 时必填）", required: false },
      },
      required: ["operation", "source"],
    },
    stats: { invocations24h: 670, avgLatency: "20ms", errorRate: "0.5%" },
    agents: 3,
    skills: 2,
  },

  // ── MCP-provided Tools ──────────────────────────────────────
  {
    id: "mcp-github-create-pr",
    claudeToolAliases: ["mcp__github__create_pull_request", "mcp__github__create-pr", "mcp__github__*", "mcp__github"],
    name: "创建 Pull Request",
    description: "通过 GitHub MCP Server 在指定仓库创建 Pull Request，支持标题、描述和分支配置。",
    category: "code",
    source: "mcp",
    mcpServerId: "mcp-github",
    skillId: null,
    iconFn: Icons.code,
    color: T.purple,
    riskTags: ["network-external", "code-write"],
    approvalRequired: true,
    status: "active",
    version: "1.2.0",
    inputSchema: {
      type: "object",
      properties: {
        repo: { type: "string", description: "仓库名（owner/repo 格式）", required: true },
        title: { type: "string", description: "PR 标题", required: true },
        body: { type: "string", description: "PR 描述", required: false },
        head: { type: "string", description: "源分支", required: true },
        base: { type: "string", description: "目标分支", required: true },
      },
      required: ["repo", "title", "head", "base"],
    },
    stats: { invocations24h: 45, avgLatency: "1.8s", errorRate: "1.2%" },
    agents: 2,
    skills: 1,
  },
  {
    id: "mcp-github-list-issues",
    claudeToolAliases: ["mcp__github__list_issues", "mcp__github__list-issues", "mcp__github__*", "mcp__github"],
    name: "列出 Issues",
    description: "通过 GitHub MCP Server 列出指定仓库的 Issues，支持状态和标签过滤。",
    category: "code",
    source: "mcp",
    mcpServerId: "mcp-github",
    skillId: null,
    iconFn: Icons.list,
    color: T.purple,
    riskTags: ["network-external"],
    approvalRequired: false,
    status: "active",
    version: "1.2.0",
    inputSchema: {
      type: "object",
      properties: {
        repo: { type: "string", description: "仓库名", required: true },
        state: { type: "enum", description: "状态筛选：open | closed | all", required: false },
        labels: { type: "string", description: "标签筛选（逗号分隔）", required: false },
      },
      required: ["repo"],
    },
    stats: { invocations24h: 120, avgLatency: "800ms", errorRate: "0.8%" },
    agents: 2,
    skills: 1,
  },
  {
    id: "mcp-db-query",
    claudeToolAliases: ["mcp__database__query", "mcp__database__*", "mcp__database", "mcp__db__query", "mcp__db__*"],
    name: "数据库查询",
    description: "通过数据库 MCP Server 执行 SQL 查询并返回结构化结果，支持分页和行数限制。",
    category: "data",
    source: "mcp",
    mcpServerId: "mcp-database",
    skillId: null,
    iconFn: Icons.db,
    color: T.green,
    riskTags: ["database-read"],
    approvalRequired: false,
    status: "active",
    version: "2.0.1",
    inputSchema: {
      type: "object",
      properties: {
        sql: { type: "string", description: "SQL 查询语句", required: true },
        database: { type: "string", description: "目标数据库名", required: false },
        max_rows: { type: "number", description: "最大返回行数（默认 1000）", required: false },
      },
      required: ["sql"],
    },
    stats: { invocations24h: 340, avgLatency: "250ms", errorRate: "1.5%" },
    agents: 3,
    skills: 2,
  },
  {
    id: "mcp-db-schema",
    claudeToolAliases: ["mcp__database__schema", "mcp__database__*", "mcp__database", "mcp__db__schema", "mcp__db__*"],
    name: "查看数据库结构",
    description: "通过数据库 MCP Server 获取数据库表结构信息，包括字段、类型和约束。",
    category: "data",
    source: "mcp",
    mcpServerId: "mcp-database",
    skillId: null,
    iconFn: Icons.table,
    color: T.green,
    riskTags: ["database-read"],
    approvalRequired: false,
    status: "active",
    version: "2.0.1",
    inputSchema: {
      type: "object",
      properties: {
        database: { type: "string", description: "数据库名", required: false },
        table: { type: "string", description: "表名（可选，为空则列出所有表）", required: false },
      },
      required: [],
    },
    stats: { invocations24h: 180, avgLatency: "120ms", errorRate: "0.5%" },
    agents: 3,
    skills: 1,
  },
  {
    id: "mcp-slack-send",
    claudeToolAliases: ["mcp__slack__send_message", "mcp__slack__send", "mcp__slack__*", "mcp__slack"],
    name: "发送 Slack 消息",
    description: "通过 Slack MCP Server 向指定频道或用户发送消息，支持富文本格式。",
    category: "comm",
    source: "mcp",
    mcpServerId: "mcp-slack",
    skillId: null,
    iconFn: Icons.send,
    color: T.yellow,
    riskTags: ["network-external", "messaging"],
    approvalRequired: true,
    status: "active",
    version: "1.0.0",
    inputSchema: {
      type: "object",
      properties: {
        channel: { type: "string", description: "目标频道或用户 ID", required: true },
        text: { type: "string", description: "消息内容", required: true },
        thread_ts: { type: "string", description: "回复线程 ID（可选）", required: false },
      },
      required: ["channel", "text"],
    },
    stats: { invocations24h: 67, avgLatency: "500ms", errorRate: "2.0%" },
    agents: 2,
    skills: 0,
  },
  {
    id: "mcp-feishu-send",
    claudeToolAliases: ["mcp__feishu__send_message", "mcp__feishu__send", "mcp__feishu__*", "mcp__feishu"],
    name: "发送飞书消息",
    description: "通过飞书 MCP Server 向指定群组或用户发送消息和卡片，支持交互式消息。",
    category: "comm",
    source: "mcp",
    mcpServerId: "mcp-feishu",
    skillId: null,
    iconFn: Icons.send,
    color: T.blue,
    riskTags: ["network-external", "messaging"],
    approvalRequired: true,
    status: "active",
    version: "1.1.0",
    inputSchema: {
      type: "object",
      properties: {
        receive_id: { type: "string", description: "接收者 ID（群组或用户）", required: true },
        msg_type: { type: "enum", description: "消息类型：text | interactive | post", required: true },
        content: { type: "string", description: "消息内容（JSON 字符串）", required: true },
      },
      required: ["receive_id", "msg_type", "content"],
    },
    stats: { invocations24h: 156, avgLatency: "400ms", errorRate: "1.0%" },
    agents: 3,
    skills: 1,
  },

];

// ══════════════════════════════════════════════════════════════
// MCP Servers
// ══════════════════════════════════════════════════════════════
export const MCP_SERVERS = [
  {
    id: "mcp-github",
    name: "GitHub MCP Server",
    description: "提供 GitHub API 的 MCP 协议封装，支持仓库管理、PR 创建、Issue 追踪等操作。",
    endpoint: "stdio:///usr/local/bin/mcp-github",
    transport: "stdio",
    status: "connected",
    version: "1.2.0",
    author: "AgentOS Core",
    color: T.purple,
    iconFn: Icons.code,
    lastHealthCheck: "2026-02-20 14:30:00",
    uptime: "14d 7h",
    auth: { type: "token", configured: true, tokenMasked: "ghp_****3fK9" },
    // stdio server 使用固定 GitHub PAT，不需要透传用户 token
    userContext: { required: false },
    tools: ["mcp-github-create-pr", "mcp-github-list-issues"],
    stats: { totalInvocations: 1240, last24h: 165, avgLatency: "1.3s", errorRate: "1.0%" },
    agents: ["agt-002"],
  },
  {
    id: "mcp-database",
    name: "数据库 MCP Server",
    description: "提供关系型数据库的 MCP 协议封装，支持 PostgreSQL、MySQL 查询和 Schema 探索。",
    endpoint: "http://mcp-db.internal:8080/mcp",
    transport: "streamable-http",
    status: "connected",
    version: "2.0.1",
    author: "AgentOS Core",
    color: T.green,
    iconFn: Icons.db,
    lastHealthCheck: "2026-02-20 14:29:45",
    uptime: "21d 3h",
    auth: { type: "mtls", configured: true, tokenMasked: "证书有效至 2026-06-15" },
    // streamable-http：平台在每次请求时注入用户 token header，工具以用户身份查询数据
    userContext: {
      required: true,
      mechanism: "header",
      headerName: "X-User-Token",
      scopesHeader: "X-User-Scopes",
      description: "查询数据库时携带用户 JWT，行级权限由数据库 RLS 策略控制",
    },
    tools: ["mcp-db-query", "mcp-db-schema"],
    stats: { totalInvocations: 8900, last24h: 520, avgLatency: "180ms", errorRate: "1.2%" },
    agents: ["agt-001", "agt-004", "agt-005"],
  },
  {
    id: "mcp-slack",
    name: "Slack MCP Server",
    description: "通过 MCP 协议连接 Slack Workspace，支持消息发送、频道管理和用户交互。",
    endpoint: "stdio:///usr/local/bin/mcp-slack",
    transport: "stdio",
    status: "connected",
    version: "1.0.0",
    author: "社区",
    color: T.yellow,
    iconFn: Icons.message,
    lastHealthCheck: "2026-02-20 14:30:02",
    uptime: "7d 12h",
    auth: { type: "oauth", configured: true, tokenMasked: "xoxb-****89ab" },
    // stdio server 使用 Bot Token 发消息，不需要用户身份
    userContext: { required: false },
    tools: ["mcp-slack-send"],
    stats: { totalInvocations: 3400, last24h: 67, avgLatency: "500ms", errorRate: "2.0%" },
    agents: ["agt-002", "agt-003"],
  },
  {
    id: "mcp-feishu",
    name: "飞书 MCP Server",
    description: "通过 MCP 协议连接飞书开放平台，支持消息推送、机器人交互和文档操作。",
    endpoint: "http://mcp-feishu.internal:8080/mcp",
    transport: "streamable-http",
    status: "connected",
    version: "1.1.0",
    author: "AgentOS Core",
    color: T.blue,
    iconFn: Icons.send,
    lastHealthCheck: "2026-02-20 14:29:50",
    uptime: "10d 5h",
    auth: { type: "app_credential", configured: true, tokenMasked: "cli_****a3b2" },
    // 使用应用凭据调用飞书 API，以机器人身份发送消息
    userContext: { required: false },
    tools: ["mcp-feishu-send"],
    stats: { totalInvocations: 5600, last24h: 156, avgLatency: "400ms", errorRate: "1.0%" },
    agents: ["agt-001", "agt-003", "agt-005"],
  },
  {
    id: "mcp-confluence",
    name: "Confluence MCP Server",
    description: "连接 Atlassian Confluence，支持文档搜索、页面创建和知识空间管理。",
    endpoint: "http://mcp-confluence.internal:8080/mcp",
    transport: "streamable-http",
    status: "disconnected",
    version: "0.9.0",
    author: "社区",
    color: T.orange,
    iconFn: Icons.file,
    lastHealthCheck: "2026-02-19 10:00:00",
    uptime: "—",
    auth: { type: "token", configured: false, tokenMasked: null },
    // streamable-http：需要用户 Atlassian token 访问受权限控制的知识库内容
    userContext: {
      required: true,
      mechanism: "header",
      headerName: "X-User-Token",
      description: "读写 Confluence 页面时携带用户 Atlassian token，权限由空间 ACL 控制",
    },
    tools: [],
    stats: { totalInvocations: 0, last24h: 0, avgLatency: "—", errorRate: "—" },
    agents: [],
  },
];

// ══════════════════════════════════════════════════════════════
// Agent-Tool Bindings
// ══════════════════════════════════════════════════════════════
export const AGENT_TOOL_BINDINGS = {
  "agt-001": {
    tools: [
      "file-read", "file-write", "glob", "grep", "web-search", "web-fetch",
      "bash", "mcp-db-query", "mcp-db-schema", "mcp-feishu-send",
    ],
    disabledTools: [],
  },
  "agt-002": {
    tools: [
      "file-read", "file-write", "file-edit", "bash", "glob", "grep",
      "code-exec", "mcp-github-create-pr", "mcp-github-list-issues",
      "mcp-slack-send",
    ],
    disabledTools: [],
  },
  "agt-003": {
    tools: [
      "file-read", "web-search", "web-fetch",
      "mcp-feishu-send", "mcp-slack-send",
    ],
    disabledTools: ["bash", "file-write"],
  },
  "agt-004": {
    tools: [
      "file-read", "file-write", "glob", "grep", "bash",
      "mcp-db-query", "mcp-db-schema",
    ],
    disabledTools: [],
  },
  "agt-005": {
    tools: [
      "file-read", "glob", "grep",
      "mcp-db-query", "mcp-feishu-send",
    ],
    disabledTools: ["bash", "file-write"],
  },
  "agt-006": {
    tools: ["file-read", "file-write", "file-ops", "glob"],
    disabledTools: ["bash"],
  },
};

// ══════════════════════════════════════════════════════════════
// Helper functions
// ══════════════════════════════════════════════════════════════
export function getToolById(id) {
  return TOOLS.find(t => t.id === id) || null;
}

export function getToolsForAgent(agentId) {
  const binding = AGENT_TOOL_BINDINGS[agentId];
  if (!binding) return { enabled: [], disabled: [] };
  return {
    enabled: binding.tools.map(getToolById).filter(Boolean),
    disabled: binding.disabledTools.map(getToolById).filter(Boolean),
  };
}

export function getToolsForMcpServer(serverId) {
  return TOOLS.filter(t => t.mcpServerId === serverId);
}

export function getToolsForSkill(skillId) {
  return TOOLS.filter(t => t.skillId === skillId);
}
