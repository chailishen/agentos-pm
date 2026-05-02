# AgentForge - AI Agent 管理平台原型

## 项目概述

AgentForge 是一个 AI Agent 管理平台的前端原型项目，面向中文用户，包含用户端（web）和管理端（admin）两部分。

## 项目结构

```
├── web/                # 用户端原型
│   ├── index.html      # 主页面
│   ├── script.js       # 交互逻辑
│   └── styles.css      # 样式
├── admin/              # 管理端原型（开发中）
│   └── doc/
│       ├── PRD.md      # 管理端产品需求文档
│       └── UI-SPEC.md  # 管理端 UI 规范
└── CLAUDE.md
```

## 技术栈

- 纯前端：HTML5 + Vanilla JavaScript + CSS3
- 无框架依赖，原型阶段使用原生技术快速验证
- CSS 变量实现主题系统（亮色/暗色模式）
- SVG 图标系统

## 开发规范

- UI 语言：中文为主，技术标签保留英文
- 命名风格：CSS 采用 BEM-like 命名，JS 采用驼峰命名
- 每个端（web / admin）独立目录，各自包含完整的 HTML/JS/CSS
- 原型阶段使用模拟数据，无后端依赖

## 管理端 UI 规范

- **风格基准**：Ant Design 5.x（纯 CSS 实现，不引入组件库）
- **主色**：`#1677FF`
- **布局**：深色侧边栏 `#001529`（220px）+ 浅色内容区 `#F5F5F5`
- **圆角**：按钮/输入框 `6px`，卡片/弹窗 `8px`
- **字号**：基准 `14px`，页面标题 `20px`，辅助 `12px`
- **CSS 变量前缀**：`--admin-`
- **详细规范**：见 `admin/doc/UI-SPEC.md`

## 用户端核心功能

- AI 对话界面（聊天交互）
- IM 渠道集成（微信、钉钉、飞书、企业微信、QQ Bot）
- 文件管理（云盘风格）
- 定时任务管理
- 专家市场（预置 AI 技能）
- 用户设置与用量统计
- 暗色模式支持

## 常用命令

```bash
# 启动本地开发预览（用户端）
open web/index.html
# 或使用任意静态服务器
npx serve web
```
