/**
 * Consolidated Skill definitions — single source of truth.
 *
 * Data model v2: Restructured for Agent-Skill-Environment separation.
 *
 * Key changes from v1:
 * - `environment` → `requirements` (skill declares what it needs, not infra)
 * - Removed: baseImage, sandbox, network (agent-level concerns)
 * - `dependencies` flat array removed (redundant with requirements.pythonPackages)
 * - `skillMd` moved into `package.skillMdContent`
 * - `permissions.technical` removed; allowed-tools is declared in SKILL.md frontmatter
 * - Added `package` for full SKILL directory structure
 */
import T from "../styles/tokens";
import Icons from "../components/Icons";
import { TOOLS } from "./tools";
import { getSkillRequiredPermissions } from "../utils/skillAllowedTools";

export const SKILLS = [
  {
    id: "data-analysis",
    name: "数据分析引擎",
    version: "2.4.1",
    description: "支持 SQL 查询、统计建模、数据可视化，可连接多种数据源进行自动化分析并生成结构化报告。",
    category: "data_insights",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.blue,
    agents: 6,
    executions: 18420,
    stars: 4.8,
    updated: "2 天前",
    author: "AgentOS Core",
    iconFn: Icons.activity,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "2.1.0",
    pendingVersion: "2.2.0-draft",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/data-analysis"
    },
    versions: [
      {
        version: "2.2.0-draft",
        status: "in_review",
        changelog: "新增 Excel 导出支持，修复大文件内存溢出",
        publishedAt: "3天前",
        author: "alice",
        prNumber: 45,
        prUrl: "https://github.com/agentos/skills-monorepo/pull/45",
        commitSha: "f82b1a9",
        stats: { additions: 142, deletions: 23 }
      },
      {
        version: "2.1.0",
        status: "live",
        changelog: "修复内存泄漏，优化 SQL 查询性能",
        publishedAt: "2026-02-20",
        author: "bob",
        commitSha: "a3f8c12"
      },
      {
        version: "2.0.1",
        status: "archived",
        changelog: "安全补丁：修复 SQL 注入漏洞",
        publishedAt: "2026-01-15",
        author: "system",
        commitSha: "b21e84a"
      },
      {
        version: "2.0.0",
        status: "archived",
        changelog: "重构分析引擎，支持多种数据源直连",
        publishedAt: "2025-12-01",
        author: "alice",
        commitSha: "c903f21"
      },
      {
        version: "1.5.2",
        status: "archived",
        changelog: "增加可视化图表配置项",
        publishedAt: "2025-10-11",
        author: "bob",
        commitSha: "d412e8b"
      }
    ],

    // ── Skill Package ──────────────────────────────────────
    package: {
      totalSize: "14.2 KB",
      skillMdContent: `---
name: data-analysis
description: 数据分析引擎
allowed-tools: Read, Grep, Glob, Write, mcp__database__query
model: claude-opus-4-5
---

# 数据分析引擎

## 概述
数据分析引擎是一个全能的数据处理 Skill，支持从多种数据源读取数据、执行 SQL 查询、统计建模和可视化。

## 使用场景
- 自动化数据报告生成
- 实时数据查询与统计
- 数据质量检查与异常检测
- 结构化数据可视化

## 输入参数
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| query | string | 是 | SQL 或自然语言查询 |
| datasource | enum | 否 | 数据源 (default/warehouse/realtime) |
| visualize | boolean | 否 | 是否生成图表 |

## 输出格式
返回 JSON 结构，包含 \`status\`, \`data\`, \`rows_processed\` 字段。

## 注意事项
- 查询超时默认 30 秒，可在 config 中调整
- 大数据集建议分页处理`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.2 KB" },
        { path: "metadata.yaml", type: "file", category: "config", size: "0.8 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "1.4 KB" },
        { path: "scripts/analyzer.py", type: "file", category: "script", size: "2.6 KB" },
        { path: "scripts/visualizer.py", type: "file", category: "script", size: "1.8 KB" },
        { path: "templates/report_template.html", type: "file", category: "template", size: "3.2 KB" },
        { path: "templates/chart_config.json", type: "file", category: "template", size: "0.5 KB" },
        { path: "examples/input_sample.json", type: "file", category: "example", size: "0.3 KB" },
        { path: "examples/output_sample.json", type: "file", category: "example", size: "0.6 KB" },
        { path: "resources/schema.sql", type: "file", category: "resource", size: "1.1 KB" },
        { path: "resources/default_config.yaml", type: "file", category: "resource", size: "0.7 KB" },
      ],
    },

    // ── Requirements (what the skill needs) ────────────────
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "pandas", version: ">=2.0.0" },
        { name: "numpy", version: ">=1.24.0" },
        { name: "sqlalchemy", version: ">=2.0.0" },
        { name: "matplotlib", version: ">=3.7.0" },
        { name: "aiohttp", version: ">=3.8.0" },
        { name: "pydantic", version: ">=2.0.0" },
      ],
      systemDeps: ["libpq-dev", "build-essential"],
      envVarRequirements: [
        { key: "DB_POOL_SIZE", type: "integer", required: true, source: "admin_config", description: "数据库连接池大小" },
        { key: "PYTHONUNBUFFERED", type: "string", required: false, default: "1", source: "static", description: "Python 输出缓冲控制" },
      ],
    },

    // ── Evolution Data (Mock) ──────────────────────────────
    evolution: {
      health: {
        successRate: "82%",
        satisfaction: 3.1,
        recentExecutions: 1247,
        avgDuration: "4.2s",
        p95Duration: "18s"
      },
      suggestions: [
        {
          id: "sug-1",
          confidence: 0.95,
          title: "依赖修复",
          description: "添加缺失依赖 openpyxl>=3.1.0",
          trigger: "287次 ModuleNotFoundError / 近7日",
          impact: "预计将成功率提升至 ~95%",
          actionPrimary: "立即应用",
          actionSecondary: "查看 Diff"
        },
        {
          id: "sug-2",
          confidence: 0.60,
          title: "权限瘦身",
          description: "建议移除 allowed-tools 中的 WebSearch",
          trigger: "过去500次执行中调用0次",
          actionPrimary: "提交审核",
          actionSecondary: "查看详情"
        },
        {
          id: "sug-3",
          confidence: 0.40,
          title: "功能增强",
          description: "基于23条用户反馈: 添加 Excel 汇总行输出",
          trigger: '用户原话: "缺少汇总行"(×12) "没有合计"(×8) "需要小计"(×3)',
          actionPrimary: "生成草稿",
          actionSecondary: "查看 LLM 分析"
        }
      ],
      history: [
        { version: "v2.1.1", type: "auto", changelog: "自动修复: 补充 pandas>=2.0 依赖声明", date: "2026-02-20" },
        { version: "v2.1.0", type: "manual", changelog: "人工审核: 新增 Excel 导出功能", date: "2026-02-15" },
        { version: "v2.0.2", type: "auto", changelog: "自动修复: 移除未使用的 database-write", date: "2026-01-30" }
      ]
    },

  },

  {
    id: "web-search",
    name: "Web 搜索与抓取",
    version: "1.7.3",
    description: "集成主流搜索引擎 API，支持网页内容抓取、结构化提取和自动摘要，具备反爬虫绕过能力。",
    category: "data_insights",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "medium",
    color: T.cyan,
    agents: 4,
    executions: 9870,
    stars: 4.5,
    updated: "5 天前",
    author: "AgentOS Core",
    iconFn: Icons.globe,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],

    package: {
      totalSize: "10.5 KB",
      skillMdContent: `---
name: web-search
description: Web 搜索与抓取
allowed-tools: WebSearch, WebFetch, Read, Write
---

# Web 搜索与抓取

## 概述
集成主流搜索引擎 API，支持网页内容抓取、结构化提取和自动摘要。

## 使用场景
- 实时信息检索
- 竞品内容监控
- 网页数据采集

## 输入参数
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| query | string | 是 | 搜索关键词 |
| engine | enum | 否 | 搜索引擎 (google/bing/duckduckgo) |
| max_results | int | 否 | 最大结果数 |`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.9 KB" },
        { path: "metadata.yaml", type: "file", category: "config", size: "0.6 KB" },
        { path: "scripts/search.py", type: "file", category: "script", size: "1.8 KB" },
        { path: "scripts/scraper.py", type: "file", category: "script", size: "2.2 KB" },
        { path: "scripts/parser.py", type: "file", category: "script", size: "1.4 KB" },
        { path: "examples/search_input.json", type: "file", category: "example", size: "0.2 KB" },
        { path: "examples/search_output.json", type: "file", category: "example", size: "1.5 KB" },
        { path: "resources/user_agents.txt", type: "file", category: "resource", size: "0.4 KB" },
      ],
    },

    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "requests", version: ">=2.31.0" },
        { name: "beautifulsoup4", version: ">=4.12.0" },
        { name: "selenium", version: ">=4.15.0" },
        { name: "lxml", version: ">=4.9.0" },
      ],
      systemDeps: ["chromium", "chromium-driver"],
      envVarRequirements: [
        { key: "CHROME_BIN", type: "string", required: true, source: "admin_config", description: "Chromium 浏览器路径" },
      ],
    },

  },

  {
    id: "report-gen",
    name: "报告生成器",
    version: "3.1.0",
    description: "根据数据分析结果自动生成 PDF/DOCX 格式的专业报告，支持自定义模板和多语言输出。",
    category: "finance",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "low",
    color: T.green,
    agents: 5,
    executions: 7230,
    stars: 4.6,
    updated: "1 周前",
    author: "内部工具团队",
    iconFn: Icons.file,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],

    package: {
      totalSize: "18.7 KB",
      skillMdContent: `---
name: report-gen
description: 报告生成器
allowed-tools: Read, Write, Glob
---

# 报告生成器

## 概述
自动生成 PDF/DOCX 格式的专业报告，支持自定义模板和多语言输出。

## 使用场景
- 定期业务报告自动生成
- 分析结果导出
- 多语言文档输出`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.7 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.1 KB" },
        { path: "scripts/pdf_builder.py", type: "file", category: "script", size: "3.4 KB" },
        { path: "templates/quarterly_report.html", type: "file", category: "template", size: "4.2 KB" },
        { path: "templates/summary_card.html", type: "file", category: "template", size: "2.1 KB" },
        { path: "templates/styles.css", type: "file", category: "template", size: "1.8 KB" },
        { path: "examples/report_input.json", type: "file", category: "example", size: "0.8 KB" },
        { path: "examples/report_output.pdf", type: "file", category: "example", size: "2.4 KB" },
        { path: "resources/fonts/NotoSansCJK.ttf", type: "file", category: "resource", size: "1.2 KB" },
      ],
    },

    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "jinja2", version: ">=3.1.0" },
        { name: "weasyprint", version: ">=60.0" },
        { name: "python-docx", version: ">=1.0.0" },
      ],
      systemDeps: ["libcairo2", "libpango-1.0-0", "fonts-noto-cjk"],
      envVarRequirements: [],
    },

  },

  {
    id: "bloomberg-api",
    name: "Bloomberg 终端连接器",
    version: "1.2.0",
    description: "对接 Bloomberg Terminal API，实时获取行情数据、财务报表和市场新闻，支持批量查询。",
    category: "finance",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "high",
    color: T.orange,
    agents: 2,
    executions: 4560,
    stars: 4.3,
    updated: "3 天前",
    author: "金融IT部",
    iconFn: Icons.zap,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],

    package: {
      totalSize: "8.3 KB",
      skillMdContent: `---
name: bloomberg-api
description: Bloomberg 终端连接器
allowed-tools: WebFetch, Read, Bash(python scripts/main.py)
---

# Bloomberg 终端连接器

## 概述
对接 Bloomberg Terminal API，实时获取行情数据、财务报表和市场新闻。

## 注意事项
- 需要有效的 Bloomberg 终端许可证
- 需配置 credential:access 凭据`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.5 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "1.6 KB" },
        { path: "scripts/bloomberg_client.py", type: "file", category: "script", size: "3.2 KB" },
        { path: "scripts/data_normalizer.py", type: "file", category: "script", size: "1.4 KB" },
        { path: "examples/query_example.json", type: "file", category: "example", size: "0.3 KB" },
        { path: "resources/field_mapping.yaml", type: "file", category: "resource", size: "1.3 KB" },
      ],
    },

    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "blpapi", version: ">=3.20.0" },
        { name: "pandas", version: ">=2.0.0" },
        { name: "pytz", version: ">=2023.3" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "BLPAPI_ROOT", type: "string", required: true, source: "admin_config", description: "Bloomberg API SDK 安装路径" },
      ],
    },

  },

  {
    id: "code-exec",
    name: "沙箱代码执行",
    version: "2.0.5",
    description: "在隔离沙箱环境中安全执行 Python/JS 代码，支持资源限制、超时控制和输出捕获。",
    category: "rd_efficiency",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "high",
    color: T.red,
    agents: 3,
    executions: 12890,
    stars: 4.7,
    updated: "1 天前",
    author: "AgentOS Core",
    iconFn: Icons.terminal,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],

    package: {
      totalSize: "11.8 KB",
      skillMdContent: `---
name: code-exec
description: 沙箱代码执行
allowed-tools: Bash, Read, Write
---

# 沙箱代码执行

## 概述
在隔离沙箱环境中安全执行 Python/JS 代码，支持资源限制、超时控制和输出捕获。

## 安全机制
- gVisor 内核隔离
- 资源用量上限控制
- 网络访问默认禁用`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.6 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.0 KB" },
        { path: "scripts/sandbox_runner.py", type: "file", category: "script", size: "3.8 KB" },
        { path: "scripts/resource_monitor.py", type: "file", category: "script", size: "1.6 KB" },
        { path: "templates/exec_result.json", type: "file", category: "template", size: "0.4 KB" },
        { path: "examples/python_exec.json", type: "file", category: "example", size: "0.5 KB" },
        { path: "examples/js_exec.json", type: "file", category: "example", size: "0.4 KB" },
        { path: "resources/security_policy.yaml", type: "file", category: "resource", size: "1.5 KB" },
      ],
    },

    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "docker", version: ">=7.0.0" },
        { name: "resource-limiter", version: ">=1.2.0" },
      ],
      systemDeps: ["docker-ce-cli", "nodejs"],
      envVarRequirements: [
        { key: "DOCKER_HOST", type: "string", required: true, source: "admin_config", description: "Docker daemon 连接地址" },
        { key: "SANDBOX_TIMEOUT", type: "integer", required: false, default: "60", source: "static", description: "沙箱执行超时时间（秒）" },
      ],
    },

  },

  {
    id: "custom-etl",
    name: "自定义 ETL 管道",
    version: "1.0.2",
    description: "社区贡献的可视化 ETL 流水线构建工具，支持拖拽编排数据抽取、转换和加载流程。",
    category: "data_insights",
    source: "community",
    license: "MIT",
    reviewStatus: "pending_review",
    risk: "medium",
    color: T.purple,
    agents: 1,
    executions: 2140,
    stars: 3.9,
    updated: "2 周前",
    author: "community/data-wizard",
    iconFn: Icons.layers,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],

    package: {
      totalSize: "9.4 KB",
      skillMdContent: `---
name: custom-etl
description: 自定义 ETL 管道
allowed-tools: Read, Write, mcp__database__query
---

# 自定义 ETL 管道

## 概述
社区贡献的可视化 ETL 流水线构建工具，支持拖拽编排数据抽取、转换和加载流程。

## 特性
- 可视化 DAG 编排
- 支持多种数据源连接器
- 内置数据转换算子`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.6 KB" },
        { path: "metadata.yaml", type: "file", category: "config", size: "0.5 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.4 KB" },
        { path: "scripts/dag_builder.py", type: "file", category: "script", size: "3.1 KB" },
        { path: "scripts/connectors.py", type: "file", category: "script", size: "1.8 KB" },
        { path: "examples/etl_pipeline.json", type: "file", category: "example", size: "0.5 KB" },
        { path: "resources/connector_registry.yaml", type: "file", category: "resource", size: "0.5 KB" },
      ],
    },

    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "apache-airflow", version: ">=2.7.0" },
        { name: "sqlalchemy", version: ">=2.0.0" },
        { name: "pydantic", version: ">=2.0.0" },
      ],
      systemDeps: ["libpq-dev"],
      envVarRequirements: [
        { key: "AIRFLOW_HOME", type: "string", required: false, default: "/opt/airflow", source: "static", description: "Airflow 工作目录" },
      ],
    },

  },

  // ── agt-002 skills ────────────────────────────────────────
  {
    id: "code-review",
    name: "代码审查",
    version: "2.1.0",
    description: "自动审查 Pull Request，检测代码质量问题、安全漏洞，并生成结构化修复建议。",
    category: "rd_efficiency",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.purple,
    agents: 1,
    executions: 6800,
    stars: 4.7,
    updated: "1 天前",
    author: "AgentOS Core",
    iconFn: Icons.terminal,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "9.2 KB",
      skillMdContent: `---\nname: code-review\nallowed-tools: Read, Glob, Bash(semgrep)\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.6 KB" },
        { path: "scripts/review.py", type: "file", category: "script", size: "2.4 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "semgrep", version: ">=1.30.0" }],
      systemDeps: [],
      envVarRequirements: [],
    },
  },

  {
    id: "security-scan",
    name: "安全漏洞扫描",
    version: "1.5.2",
    description: "扫描代码依赖、容器镜像和基础设施配置，检测已知 CVE 漏洞并生成修复优先级报告。",
    category: "rd_efficiency",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "medium",
    color: T.red,
    agents: 1,
    executions: 3200,
    stars: 4.5,
    updated: "3 天前",
    author: "AgentOS Core",
    iconFn: Icons.shield,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "7.8 KB",
      skillMdContent: `---\nname: security-scan\nallowed-tools: Bash(trivy), Read, Write\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.5 KB" },
        { path: "scripts/scan.sh", type: "file", category: "script", size: "1.2 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [],
      systemDeps: ["trivy"],
      envVarRequirements: [],
    },
  },

  {
    id: "git-ops",
    name: "Git 操作",
    version: "1.2.0",
    description: "对 Git 仓库执行克隆、拉取、提交、创建 PR 等操作，支持 GitHub/GitLab API 集成。",
    category: "rd_efficiency",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "medium",
    color: T.purple,
    agents: 1,
    executions: 2100,
    stars: 4.3,
    updated: "5 天前",
    author: "AgentOS Core",
    iconFn: Icons.layers,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "5.6 KB",
      skillMdContent: `---\nname: git-ops\nallowed-tools: Bash(git), WebFetch, Read, Write\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.4 KB" },
        { path: "scripts/git_helper.py", type: "file", category: "script", size: "1.8 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "pygithub", version: ">=2.1.0" }],
      systemDeps: ["git"],
      envVarRequirements: [
        { key: "GITHUB_TOKEN", type: "string", required: true, source: "credential_vault", description: "GitHub PAT 令牌" },
      ],
    },
  },

  // ── agt-003 skills ────────────────────────────────────────
  {
    id: "ticket-handler",
    name: "工单处理",
    version: "1.4.0",
    description: "自动分类、优先级排序客户工单，执行自动回复、状态更新和转接人工客服等操作。",
    category: "customer_service",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.yellow,
    agents: 1,
    executions: 9400,
    stars: 4.4,
    updated: "2 天前",
    author: "AgentOS Core",
    iconFn: Icons.mail,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "8.1 KB",
      skillMdContent: `---\nname: ticket-handler\nallowed-tools: WebFetch, Read, Write\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.6 KB" },
        { path: "scripts/handler.py", type: "file", category: "script", size: "2.0 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "httpx", version: ">=0.25.0" }],
      systemDeps: [],
      envVarRequirements: [
        { key: "CRM_API_URL", type: "string", required: true, source: "admin_config", description: "CRM 系统 API 地址" },
      ],
    },
  },

  {
    id: "faq-search",
    name: "FAQ 知识库搜索",
    version: "1.1.0",
    description: "基于向量检索在企业 FAQ 知识库中查找最相关答案，支持模糊匹配和多轮追问。",
    category: "customer_service",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.cyan,
    agents: 1,
    executions: 5600,
    stars: 4.2,
    updated: "4 天前",
    author: "AgentOS Core",
    iconFn: Icons.search,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "6.3 KB",
      skillMdContent: `---\nname: faq-search\nallowed-tools: Read, WebFetch\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.5 KB" },
        { path: "scripts/search.py", type: "file", category: "script", size: "1.6 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "sentence-transformers", version: ">=2.3.0" }],
      systemDeps: [],
      envVarRequirements: [
        { key: "FAQ_INDEX_URL", type: "string", required: true, source: "admin_config", description: "FAQ 向量索引服务地址" },
      ],
    },
  },

  {
    id: "email-send",
    name: "邮件发送",
    version: "1.0.3",
    description: "通过 SMTP 或企业邮件 API 发送通知邮件，支持 HTML 模板和附件。",
    category: "customer_service",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.green,
    agents: 1,
    executions: 3800,
    stars: 4.1,
    updated: "1 周前",
    author: "AgentOS Core",
    iconFn: Icons.mail,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "4.5 KB",
      skillMdContent: `---\nname: email-send\nallowed-tools: Bash(python scripts/send.py)\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.4 KB" },
        { path: "scripts/send.py", type: "file", category: "script", size: "0.9 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "aiosmtplib", version: ">=2.0.0" }],
      systemDeps: [],
      envVarRequirements: [
        { key: "SMTP_HOST", type: "string", required: true, source: "admin_config", description: "SMTP 服务器地址" },
        { key: "SMTP_USER", type: "string", required: true, source: "credential_vault", description: "SMTP 登录账号" },
        { key: "SMTP_PASS", type: "string", required: true, source: "credential_vault", description: "SMTP 登录密码" },
      ],
    },
  },

  // ── agt-004 skills ────────────────────────────────────────
  {
    id: "data-viz",
    name: "数据可视化",
    version: "1.3.0",
    description: "基于分析结果自动生成折线图、柱状图、热力图等可视化图表，支持 SVG/PNG 输出。",
    category: "data_insights",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.cyan,
    agents: 1,
    executions: 4500,
    stars: 4.4,
    updated: "3 天前",
    author: "AgentOS Core",
    iconFn: Icons.activity,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "7.2 KB",
      skillMdContent: `---\nname: data-viz\nallowed-tools: Read, Write, Bash(python scripts/viz.py)\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.5 KB" },
        { path: "scripts/viz.py", type: "file", category: "script", size: "2.2 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "matplotlib", version: ">=3.7.0" },
        { name: "seaborn", version: ">=0.13.0" },
        { name: "plotly", version: ">=5.17.0" },
      ],
      systemDeps: [],
      envVarRequirements: [],
    },
  },

  {
    id: "sql-query",
    name: "SQL 查询执行",
    version: "1.6.1",
    description: "在指定数据库上执行 SQL 查询，支持参数化语句、分页和结果序列化输出。",
    category: "data_insights",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "medium",
    color: T.orange,
    agents: 1,
    executions: 7800,
    stars: 4.3,
    updated: "2 天前",
    author: "AgentOS Core",
    iconFn: Icons.layers,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "6.8 KB",
      skillMdContent: `---\nname: sql-query\nallowed-tools: Bash(python scripts/query.py), Read\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.4 KB" },
        { path: "scripts/query.py", type: "file", category: "script", size: "1.5 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "sqlalchemy", version: ">=2.0.0" },
        { name: "psycopg2-binary", version: ">=2.9.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "DATABASE_URL", type: "string", required: true, source: "admin_config", description: "数据库连接字符串" },
      ],
    },
  },

  // ── agt-005 skills ────────────────────────────────────────
  {
    id: "compliance-scan",
    name: "合规扫描",
    version: "2.0.1",
    description: "对交易记录执行规则引擎扫描，检测异常模式、超阈值交易和关联交易，生成合规事件列表。",
    category: "compliance",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "high",
    color: T.red,
    agents: 1,
    executions: 2900,
    stars: 4.6,
    updated: "1 天前",
    author: "合规IT部",
    iconFn: Icons.shield,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "12.4 KB",
      skillMdContent: `---\nname: compliance-scan\nallowed-tools: Bash(python scripts/scan.py), Read, Write, mcp__database__query\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.7 KB" },
        { path: "scripts/scan.py", type: "file", category: "script", size: "3.6 KB" },
        { path: "resources/rules.yaml", type: "file", category: "resource", size: "2.1 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "pandas", version: ">=2.0.0" },
        { name: "pydantic", version: ">=2.0.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "COMPLIANCE_DB_URL", type: "string", required: true, source: "admin_config", description: "合规数据库连接地址" },
      ],
    },
  },

  {
    id: "alert-send",
    name: "告警推送",
    version: "1.0.1",
    description: "向飞书、邮件、企业微信等渠道推送告警通知，支持优先级分级和去重策略。",
    category: "customer_service",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.orange,
    agents: 1,
    executions: 1800,
    stars: 4.2,
    updated: "5 天前",
    author: "AgentOS Core",
    iconFn: Icons.alertTriangle,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "4.8 KB",
      skillMdContent: `---\nname: alert-send\nallowed-tools: WebFetch\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.4 KB" },
        { path: "scripts/alert.py", type: "file", category: "script", size: "1.1 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "httpx", version: ">=0.25.0" }],
      systemDeps: [],
      envVarRequirements: [
        { key: "FEISHU_WEBHOOK", type: "string", required: false, source: "admin_config", description: "飞书机器人 Webhook URL" },
      ],
    },
  },

  // ── agt-003 additional skills (电商 CRM/ERP) ──────────────
  {
    id: "order-query",
    name: "订单状态查询",
    version: "1.3.0",
    description: "通过订单号或手机号从 OMS/ERP 查询订单状态、物流轨迹和预计送达时间，支持多渠道订单聚合。",
    category: "customer_service",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "low",
    color: T.yellow,
    agents: 2,
    executions: 8400,
    stars: 4.6,
    updated: "1 天前",
    author: "电商技术部",
    iconFn: Icons.box,

    liveVersion: "1.3.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/company/skills-repo",
      path: "skills/order-query"
    },
    versions: [
      {
        version: "1.3.0",
        status: "live",
        changelog: "支持退款进度查询，新增预计送达时间字段",
        publishedAt: "2026-02-10",
        author: "zhang-wei",
        commitSha: "e7c2b91"
      },
      {
        version: "1.2.0",
        status: "archived",
        changelog: "增加多渠道订单聚合（天猫/京东/自有商城）",
        publishedAt: "2026-01-05",
        author: "zhang-wei",
        commitSha: "d4a8c32"
      }
    ],
    package: {
      totalSize: "8.6 KB",
      skillMdContent: `---
name: order-query
description: 订单状态查询
allowed-tools: WebFetch, Read, mcp__oms__query_order
---

# 订单状态查询

## 业务规则
- 订单状态说明：
  - \`待支付\`：已下单未付款，超 30 分钟自动取消
  - \`备货中\`：已付款，仓库处理中
  - \`已发货\`：已出库，提供物流单号
  - \`已签收\`：快递平台确认签收
  - \`异常\`：物流超过 5 天无更新，需人工介入
- 查询权限：客服可查询任意订单，不得向用户展示供应商信息和内部成本字段

## 使用场景
- 用户询问"我的订单到哪了"
- 用户提供订单号，查询当前状态和物流轨迹
- 用户问"什么时候能到"，返回预计送达时间

## 输入参数
| 参数 | 类型 | 必填 | 说明 |
|------|------|------|------|
| order_id | string | 否 | 订单号（与 phone 二选一）|
| phone | string | 否 | 手机号（查最近 3 个订单）|

## 输出格式
返回 order_id、status、logistics（carrier/tracking_no/location）、eta 字段。`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.4 KB" },
        { path: "metadata.yaml", type: "file", category: "config", size: "0.5 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "1.8 KB" },
        { path: "scripts/oms_client.py", type: "file", category: "script", size: "2.6 KB" },
        { path: "scripts/logistics_parser.py", type: "file", category: "script", size: "1.2 KB" },
        { path: "templates/order_status_reply.jinja", type: "file", category: "template", size: "0.6 KB" },
        { path: "examples/query_by_orderid.json", type: "file", category: "example", size: "0.3 KB" },
        { path: "examples/query_by_phone.json", type: "file", category: "example", size: "0.3 KB" },
        { path: "resources/status_mapping.yaml", type: "file", category: "resource", size: "0.4 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "httpx", version: ">=0.25.0" },
        { name: "pydantic", version: ">=2.0.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "OMS_API_URL", type: "string", required: true, source: "admin_config", description: "订单管理系统 API 地址" },
        { key: "OMS_API_KEY", type: "string", required: true, source: "credential_vault", description: "OMS API 密钥" },
      ],
    },
  },

  {
    id: "return-refund",
    name: "退货退款处理",
    version: "2.0.1",
    description: "依据退货政策自动核验退货资格，创建退货单并触发退款流程，支持部分退款和极速退款规则。",
    category: "customer_service",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "medium",
    color: T.orange,
    agents: 1,
    executions: 3200,
    stars: 4.5,
    updated: "3 天前",
    author: "电商技术部",
    iconFn: Icons.refresh,

    liveVersion: "2.0.1",
    gitRepo: {
      provider: "github",
      url: "https://github.com/company/skills-repo",
      path: "skills/return-refund"
    },
    versions: [
      {
        version: "2.0.1",
        status: "live",
        changelog: "支持极速退款（付款 1 小时内），修复部分退款金额计算错误",
        publishedAt: "2026-02-18",
        author: "li-na",
        commitSha: "f3a9e12"
      },
      {
        version: "2.0.0",
        status: "archived",
        changelog: "重构退货资格核验逻辑，新增运费险自动识别",
        publishedAt: "2026-01-20",
        author: "li-na",
        commitSha: "a2b7d43"
      }
    ],
    package: {
      totalSize: "12.3 KB",
      skillMdContent: `---
name: return-refund
description: 退货退款处理
allowed-tools: WebFetch, Read, Write, mcp__oms__create_return, mcp__payment__refund
---

# 退货退款处理

## 退货资格规则（核心业务逻辑）

### 7天无理由退货
- 签收后 7 个自然日内，商品未使用、不影响二次销售
- 以下商品不适用：定制品、数字内容、食品、贴身衣物（已拆封）

### 退货资格核验流程
1. 检查签收时间是否在退货窗口内
2. 检查商品类别是否在不可退列表
3. 检查订单状态（需为"已签收"，"备货中"不支持退货）
4. 识别是否有运费险（有则运费由保险承担）

### 退款时效规则
- 极速退款：付款 1 小时内取消，立即原路退回
- 普通退款：收到退货后 1 个工作日内处理，3-5 个工作日到账

## 操作步骤
1. 调用 OMS 查询订单信息
2. 运行资格核验规则（通过 eligibility_checker.py）
3. 资格通过 → 调用 OMS 创建退货单 → 发送退货地址给用户
4. 资格不通过 → 返回拒绝理由和人工处理入口`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.8 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.1 KB" },
        { path: "scripts/eligibility_checker.py", type: "file", category: "script", size: "3.4 KB" },
        { path: "scripts/refund_processor.py", type: "file", category: "script", size: "2.2 KB" },
        { path: "templates/return_instructions.jinja", type: "file", category: "template", size: "0.9 KB" },
        { path: "resources/non_returnable_categories.yaml", type: "file", category: "resource", size: "0.6 KB" },
        { path: "examples/return_approved.json", type: "file", category: "example", size: "0.4 KB" },
        { path: "examples/return_rejected.json", type: "file", category: "example", size: "0.3 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "httpx", version: ">=0.25.0" },
        { name: "pydantic", version: ">=2.0.0" },
        { name: "arrow", version: ">=1.2.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "OMS_API_URL", type: "string", required: true, source: "admin_config", description: "订单管理系统 API 地址" },
        { key: "PAYMENT_API_URL", type: "string", required: true, source: "admin_config", description: "支付退款 API 地址" },
        { key: "RETURN_WAREHOUSE_ADDRESS", type: "string", required: true, source: "admin_config", description: "退货仓库地址" },
      ],
    },
  },

  {
    id: "crm-customer-profile",
    name: "CRM 客户画像",
    version: "1.1.0",
    description: "从 CRM 系统获取客户等级、消费历史、服务记录和偏好标签，为客服决策提供上下文，支持基于客户价值的差异化处理策略。",
    category: "finance",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "low",
    color: T.cyan,
    agents: 2,
    executions: 6700,
    stars: 4.7,
    updated: "2 天前",
    author: "CRM 技术组",
    iconFn: Icons.brain,

    liveVersion: "1.1.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/company/skills-repo",
      path: "skills/crm-customer-profile"
    },
    versions: [
      {
        version: "1.1.0",
        status: "live",
        changelog: "新增 NPS 评分和最近投诉记录字段，优化超时重试",
        publishedAt: "2026-02-05",
        author: "wang-fang",
        commitSha: "c8d3f77"
      }
    ],
    package: {
      totalSize: "6.8 KB",
      skillMdContent: `---
name: crm-customer-profile
description: CRM 客户画像
allowed-tools: WebFetch, Read, mcp__crm__get_customer
---

# CRM 客户画像

## 数据字段说明
| 字段 | 说明 | 用途 |
|------|------|------|
| tier | 客户等级（普通/银牌/金牌/VIP）| 决定优先级和权益 |
| ltv | 历史消费金额 | 评估客户价值 |
| recent_orders | 最近 6 个月订单摘要 | 了解购买情况 |
| service_history | 历史工单记录 | 了解历史问题 |
| nps_score | 最近 NPS 评分 (0-10) | 了解满意度 |
| tags | 标签（价格敏感/高频退货/忠诚用户等）| 定制化策略 |

## 客服决策建议规则
- VIP 客户 + 首次投诉 → 建议直接授权退款，无需举证
- NPS < 6 的客户 → 标记高风险，建议升级人工处理
- tags 包含"高频退货" → 创建退货单前提示客服人工确认

## 隐私规定
- 不可向用户直接展示 ltv、tags 等内部字段
- 仅用于客服决策参考，不得导出或传至第三方`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.1 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "1.6 KB" },
        { path: "scripts/crm_client.py", type: "file", category: "script", size: "2.2 KB" },
        { path: "examples/vip_customer.json", type: "file", category: "example", size: "0.5 KB" },
        { path: "resources/tier_policy.yaml", type: "file", category: "resource", size: "0.4 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "httpx", version: ">=0.25.0" },
        { name: "pydantic", version: ">=2.0.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "CRM_API_URL", type: "string", required: true, source: "admin_config", description: "CRM 系统 API 地址" },
        { key: "CRM_SERVICE_TOKEN", type: "string", required: true, source: "credential_vault", description: "CRM 服务账号 Token" },
      ],
    },
  },

  // ── 政务领域 skills ────────────────────────────────────────────
  {
    id: "permit-material-guide",
    name: "政务材料智能引导",
    version: "1.5.0",
    description: "依据办理事项和申请人条件，从政务知识库检索所需材料清单，生成个性化办事指引，支持条件分支（法人/自然人、新办/变更/注销）。",
    category: "customer_service",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "low",
    color: T.blue,
    agents: 1,
    executions: 11200,
    stars: 4.8,
    updated: "1 天前",
    author: "政务数字化办",
    iconFn: Icons.list,

    liveVersion: "1.5.0",
    gitRepo: {
      provider: "gitlab",
      url: "https://gitlab.gov.example.com/digital/skills-repo",
      path: "skills/permit-material-guide"
    },
    versions: [
      {
        version: "1.5.0",
        status: "live",
        changelog: "营业执照流程更新：统一社会信用代码申请已并入工商注册，同步更新材料模板",
        publishedAt: "2026-02-01",
        author: "chen-liang",
        commitSha: "b9f4e52"
      },
      {
        version: "1.4.0",
        status: "archived",
        changelog: "新增食品经营许可证办理指引",
        publishedAt: "2025-11-20",
        author: "chen-liang",
        commitSha: "a7d3c10"
      }
    ],
    package: {
      totalSize: "16.4 KB",
      skillMdContent: `---
name: permit-material-guide
description: 政务材料智能引导
allowed-tools: Read, WebFetch, mcp__gov_kb__query_service
---

# 政务材料智能引导

## 支持事项（示例）
- 营业执照（新办/变更/注销/补办）
- 食品经营许可证
- 建筑施工许可
- 道路运输经营许可

## 申请人类型分支
| 申请人 | 事项类型 | 所需材料集 |
|--------|---------|----------|
| 自然人 | 个体工商户注册 | 身份证原件+复印件、经营场所证明 |
| 法人 | 有限公司注册 | 股东身份证、章程草案、注册地址证明、验资报告（注册资本>30万）|
| 法人 | 分支机构设立 | 总公司营业执照、总公司授权书、负责人身份证 |

## 引导策略
1. 识别事项类型（关键词匹配 + 知识库检索）
2. 确认申请人类型（自然人 / 法人 / 外资）
3. 询问必要条件（如注册资本金额）
4. 返回精准材料清单 + 注意事项

## 常见问题引导
- "我要开网店" → 引导：个体工商户注册 + 电信业务经营许可（视情况）
- "我的材料齐了吗" → 转交 material-checklist-verify Skill 核验`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "2.1 KB" },
        { path: "metadata.yaml", type: "file", category: "config", size: "0.6 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.4 KB" },
        { path: "scripts/service_matcher.py", type: "file", category: "script", size: "3.1 KB" },
        { path: "scripts/guide_generator.py", type: "file", category: "script", size: "2.0 KB" },
        { path: "templates/material_checklist.jinja", type: "file", category: "template", size: "1.2 KB" },
        { path: "resources/service_catalog.yaml", type: "file", category: "resource", size: "4.8 KB" },
        { path: "resources/material_templates.yaml", type: "file", category: "resource", size: "3.6 KB" },
        { path: "examples/company_registration.json", type: "file", category: "example", size: "0.7 KB" },
        { path: "examples/food_permit.json", type: "file", category: "example", size: "0.5 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "sentence-transformers", version: ">=2.3.0" },
        { name: "jinja2", version: ">=3.1.0" },
        { name: "pydantic", version: ">=2.0.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "GOV_KB_API_URL", type: "string", required: true, source: "admin_config", description: "政务知识库 API 地址" },
        { key: "GOV_KB_API_KEY", type: "string", required: true, source: "credential_vault", description: "政务知识库访问密钥" },
      ],
    },
  },

  {
    id: "material-checklist-verify",
    name: "申请材料核验",
    version: "1.2.0",
    description: "对照事项所需材料清单，自动核验申请人提交材料的完整性和合规性，标注缺漏、格式错误和有效期问题。",
    category: "compliance",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "low",
    color: T.green,
    agents: 1,
    executions: 7800,
    stars: 4.7,
    updated: "2 天前",
    author: "政务数字化办",
    iconFn: Icons.checkCircle,

    liveVersion: "1.2.0",
    gitRepo: {
      provider: "gitlab",
      url: "https://gitlab.gov.example.com/digital/skills-repo",
      path: "skills/material-checklist-verify"
    },
    versions: [
      {
        version: "1.2.0",
        status: "live",
        changelog: "新增证件有效期自动识别，支持身份证到期检测（30天预警）",
        publishedAt: "2026-01-25",
        author: "zhou-min",
        commitSha: "d6e8a31"
      }
    ],
    package: {
      totalSize: "14.2 KB",
      skillMdContent: `---
name: material-checklist-verify
description: 申请材料核验
allowed-tools: Read, Bash(python scripts/verify.py), mcp__gov_kb__get_checklist
---

# 申请材料核验

## 核验维度
1. **完整性**：所需材料是否全部提交
2. **时效性**：证件是否在有效期内（30天内到期提前预警）
3. **格式合规**：
   - 复印件是否注明"与原件一致"并加盖公章
   - 照片是否为近 6 个月正面免冠
   - 表格是否填写完整、无缺项
4. **一致性**：各材料中姓名、身份证号、地址是否一致

## 核验结果输出格式
\`\`\`json
{
  "passed": false,
  "missing": ["营业场所租赁合同（需公证）"],
  "expiring_soon": [{"item": "法人身份证", "expires_in_days": 18}],
  "format_errors": [{"item": "章程草案", "reason": "未签字盖章"}],
  "consistent": true
}
\`\`\`

## 规则更新机制
verify_rules.yaml 中的核验规则定期从政务知识库同步，事项政策变更时自动触发 Skill 进化建议。`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.6 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.0 KB" },
        { path: "scripts/verify.py", type: "file", category: "script", size: "4.2 KB" },
        { path: "scripts/date_checker.py", type: "file", category: "script", size: "1.1 KB" },
        { path: "templates/verify_report.jinja", type: "file", category: "template", size: "0.8 KB" },
        { path: "resources/verify_rules.yaml", type: "file", category: "resource", size: "3.6 KB" },
        { path: "examples/checklist_pass.json", type: "file", category: "example", size: "0.4 KB" },
        { path: "examples/checklist_fail.json", type: "file", category: "example", size: "0.6 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "pydantic", version: ">=2.0.0" },
        { name: "arrow", version: ">=1.2.0" },
        { name: "python-dateutil", version: ">=2.8.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "GOV_KB_API_URL", type: "string", required: true, source: "admin_config", description: "政务知识库 API 地址" },
      ],
    },
  },

  {
    id: "approval-draft-assist",
    name: "审批意见辅助起草",
    version: "1.0.3",
    description: "基于申请材料内容，按照公文规范自动起草审批意见草稿，覆盖核准/不予核准/需补充材料三种结论，供办事员审阅确认后生效。",
    category: "document",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "medium",
    color: T.purple,
    agents: 1,
    executions: 4300,
    stars: 4.5,
    updated: "3 天前",
    author: "政务数字化办",
    iconFn: Icons.file,

    liveVersion: "1.0.3",
    gitRepo: {
      provider: "gitlab",
      url: "https://gitlab.gov.example.com/digital/skills-repo",
      path: "skills/approval-draft-assist"
    },
    versions: [
      {
        version: "1.0.3",
        status: "live",
        changelog: "修复：补充材料结论模板中法律依据引用错误（工商登记条例 2024 修订版）",
        publishedAt: "2026-02-12",
        author: "xu-lei",
        commitSha: "e1c7d28"
      },
      {
        version: "1.0.2",
        status: "archived",
        changelog: "新增不予核准理由库，覆盖 36 种常见拒批场景",
        publishedAt: "2026-01-08",
        author: "xu-lei",
        commitSha: "b3f2e16"
      }
    ],
    package: {
      totalSize: "11.8 KB",
      skillMdContent: `---
name: approval-draft-assist
description: 审批意见辅助起草
allowed-tools: Read, Write, mcp__gov_kb__query_regulation
---

# 审批意见辅助起草

## 重要说明
本 Skill 生成的内容为**草稿**，必须经办事员审阅并签名后方可生效。

## 支持结论类型
| 结论 | 触发条件 | 模板文件 |
|------|---------|------|
| 核准 | 材料齐全、符合法规、无异议 | approval_grant.jinja |
| 不予核准 | 材料不符、违反法规、资质不满足 | approval_deny.jinja |
| 需补充材料 | 材料存在缺漏或格式问题 | approval_pending.jinja |

## 起草要素
- 申请人信息（全称、统一社会信用代码/身份证号）
- 申请事项和申请日期
- 核验结论及法律依据（自动检索现行有效法规）
- 告知权利（行政复议/行政诉讼救济途径）

## 法规引用策略
自动检索 gov_kb 中现行有效法规。若法规在近 90 天内有修订，输出中标注"注意：请确认法规版本"。`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.5 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "2.3 KB" },
        { path: "scripts/regulation_ref.py", type: "file", category: "script", size: "1.8 KB" },
        { path: "templates/approval_grant.jinja", type: "file", category: "template", size: "1.4 KB" },
        { path: "templates/approval_deny.jinja", type: "file", category: "template", size: "1.3 KB" },
        { path: "templates/approval_pending.jinja", type: "file", category: "template", size: "1.2 KB" },
        { path: "resources/deny_reasons.yaml", type: "file", category: "resource", size: "2.4 KB" },
        { path: "examples/grant_example.json", type: "file", category: "example", size: "0.6 KB" },
        { path: "examples/deny_example.json", type: "file", category: "example", size: "0.5 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "jinja2", version: ">=3.1.0" },
        { name: "pydantic", version: ">=2.0.0" },
        { name: "httpx", version: ">=0.25.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "GOV_KB_API_URL", type: "string", required: true, source: "admin_config", description: "政务知识库 API 地址" },
        { key: "DEPT_CODE", type: "string", required: true, source: "admin_config", description: "所属部门代码（用于公文抬头）" },
      ],
    },
  },

  {
    id: "cross-dept-flow-hint",
    name: "跨部门流程关联提示",
    version: "1.0.1",
    description: "检测当前审批事项是否涉及其他部门联办，自动提示关联流程、协办单位和前置条件，避免材料遗漏导致退件。",
    category: "compliance",
    source: "enterprise",
    license: "Proprietary",
    reviewStatus: "approved",
    risk: "low",
    color: T.cyan,
    agents: 1,
    executions: 2900,
    stars: 4.6,
    updated: "4 天前",
    author: "政务数字化办",
    iconFn: Icons.layers,

    liveVersion: "1.0.1",
    gitRepo: {
      provider: "gitlab",
      url: "https://gitlab.gov.example.com/digital/skills-repo",
      path: "skills/cross-dept-flow-hint"
    },
    versions: [
      {
        version: "1.0.1",
        status: "live",
        changelog: "新增市场监管局与税务局联办事项的自动关联检测",
        publishedAt: "2026-01-18",
        author: "chen-liang",
        commitSha: "f7b3e44"
      }
    ],
    package: {
      totalSize: "9.2 KB",
      skillMdContent: `---
name: cross-dept-flow-hint
description: 跨部门流程关联提示
allowed-tools: Read, mcp__gov_kb__query_service
---

# 跨部门流程关联提示

## 常见联办场景
| 主办事项 | 协办部门 | 说明 |
|---------|---------|------|
| 工商注册 | 税务局 | 注册完成后须 30 天内完成税务登记 |
| 食品经营许可 | 市场监管局 + 卫生健康委 | 需前置通过卫生许可才能申办食品证 |
| 建筑工程许可 | 规划局 + 消防 + 环保 | 三部门联合审批，顺序：规划→环保→消防 |
| 危险化学品经营 | 应急管理局 + 公安局 | 需同步向公安局备案 |

## 提示策略
1. 根据事项类型查询关联规则库
2. 识别是否有前置条件（如"食品证需卫生证前置"）
3. 生成结构化提示：协办部门列表、建议办理顺序、额外所需材料

## 规则更新机制
联办规则每周一从政务知识库自动同步，规则变更时触发 Skill 进化建议。`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "1.4 KB" },
        { path: "scripts/main.py", type: "file", category: "script", size: "1.8 KB" },
        { path: "scripts/relation_detector.py", type: "file", category: "script", size: "2.6 KB" },
        { path: "templates/dept_hint.jinja", type: "file", category: "template", size: "0.7 KB" },
        { path: "resources/cross_dept_rules.yaml", type: "file", category: "resource", size: "2.8 KB" },
        { path: "examples/joint_review_hint.json", type: "file", category: "example", size: "0.4 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "pydantic", version: ">=2.0.0" },
        { name: "httpx", version: ">=0.25.0" },
      ],
      systemDeps: [],
      envVarRequirements: [
        { key: "GOV_KB_API_URL", type: "string", required: true, source: "admin_config", description: "政务知识库 API 地址" },
      ],
    },
  },

  // ── agt-006 skills ────────────────────────────────────────
  {
    id: "ocr",
    name: "OCR 文字识别",
    version: "1.8.0",
    description: "对图片和 PDF 扫描件执行 OCR 识别，支持中英双语、表格结构提取和置信度标注。",
    category: "document",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.blue,
    agents: 1,
    executions: 3100,
    stars: 4.3,
    updated: "4 天前",
    author: "AgentOS Core",
    iconFn: Icons.file,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "9.6 KB",
      skillMdContent: `---\nname: ocr\nallowed-tools: Bash(python scripts/ocr.py), Read, Write\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.5 KB" },
        { path: "scripts/ocr.py", type: "file", category: "script", size: "2.4 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "pytesseract", version: ">=0.3.10" },
        { name: "pdf2image", version: ">=1.16.0" },
        { name: "Pillow", version: ">=10.0.0" },
      ],
      systemDeps: ["tesseract-ocr", "tesseract-ocr-chi-sim", "poppler-utils"],
      envVarRequirements: [],
    },
  },

  {
    id: "file-ops",
    name: "文件操作",
    version: "1.2.3",
    description: "对文件系统执行复制、移动、重命名、压缩、归档等批量操作，支持规则匹配和元数据提取。",
    category: "document",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.green,
    agents: 1,
    executions: 2700,
    stars: 4.0,
    updated: "1 周前",
    author: "AgentOS Core",
    iconFn: Icons.layers,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "5.2 KB",
      skillMdContent: `---\nname: file-ops\nallowed-tools: Read, Write, Glob\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.4 KB" },
        { path: "scripts/ops.py", type: "file", category: "script", size: "1.3 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [{ name: "watchdog", version: ">=3.0.0" }],
      systemDeps: [],
      envVarRequirements: [],
    },
  },

  {
    id: "doc-parse",
    name: "文档解析",
    version: "2.2.0",
    description: "解析 Word/PDF/Excel 文档，提取结构化内容、合同条款、表格数据，支持条款分类和关键信息标注。",
    category: "document",
    source: "platform",
    license: "Apache 2.0",
    reviewStatus: "approved",
    risk: "low",
    color: T.purple,
    agents: 1,
    executions: 1900,
    stars: 4.4,
    updated: "3 天前",
    author: "AgentOS Core",
    iconFn: Icons.file,

    // ── Version Info & Git Metadata ───────────────────────
    liveVersion: "1.0.0",
    gitRepo: {
      provider: "github",
      url: "https://github.com/agentos/skills-monorepo",
      path: "skills/generic-skill"
    },
    versions: [
      {
        version: "1.0.0",
        status: "live",
        changelog: "初始化版本",
        publishedAt: "2026-01-01",
        author: "system",
        commitSha: "a1b2c3d"
      }
    ],
    package: {
      totalSize: "11.3 KB",
      skillMdContent: `---\nname: doc-parse\nallowed-tools: Read, Write, Bash(python scripts/parse.py)\n---`,
      files: [
        { path: "SKILL.md", type: "file", category: "doc", size: "0.6 KB" },
        { path: "scripts/parse.py", type: "file", category: "script", size: "3.1 KB" },
      ],
    },
    requirements: {
      runtime: "python>=3.11",
      pythonPackages: [
        { name: "python-docx", version: ">=1.0.0" },
        { name: "pdfplumber", version: ">=0.10.0" },
        { name: "openpyxl", version: ">=3.1.0" },
      ],
      systemDeps: [],
      envVarRequirements: [],
    },
  },

];

/**
 * Derived catalog view for backward compatibility.
 * Used by AgentDetailPage and other places that need a lightweight skill list.
 */
export const SKILLS_CATALOG = SKILLS.map(s => ({
  id: s.id,
  name: s.name,
  desc: s.description,
  risk: s.risk,
  deps: s.requirements.pythonPackages.map(p => p.name),
  cat: s.category,
  iconFn: s.iconFn,
  source: s.source,
  reviewStatus: s.reviewStatus,
  permissions: getSkillRequiredPermissions(s, TOOLS),
}));
