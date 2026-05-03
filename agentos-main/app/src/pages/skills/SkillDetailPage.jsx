import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import T from "../../styles/tokens";
import Icons from "../../components/Icons";
import Btn from "../../components/Button";
import { SKILLS } from "../../data/skills";
import { TOOLS, MCP_SERVERS } from "../../data/tools";
import { AGENTS } from "../../data/agents";
import { detectDependencyConflicts } from "../../utils/policyEngine";
import { resolveAllowedTools, computeToolReadiness } from "../../utils/skillAllowedTools";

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

function MetaRow({ label, children }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 14 }}>
      <span style={{ fontSize: 12, color: T.text3, width: 80, flexShrink: 0, paddingTop: 1 }}>{label}</span>
      <span style={{ fontSize: 13, color: T.text1 }}>{children}</span>
    </div>
  );
}

function Section({ title, icon, children, style: sx }) {
  return (
    <div style={{
      background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
      padding: 0, overflow: "hidden", ...sx,
    }}>
      {title && (
        <div style={{
          padding: "14px 20px", borderBottom: `1px solid ${T.border1}`,
          display: "flex", alignItems: "center", gap: 8,
          fontSize: 14, fontWeight: 600, color: T.text0,
        }}>
          {icon}
          {title}
        </div>
      )}
      <div style={{ padding: 20 }}>{children}</div>
    </div>
  );
}

// ─── Code Viewer ─────────────────────────────────────────────
function CodeViewer({ code }) {
  const lines = code.split("\n");
  return (
    <div style={{
      background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md,
      overflow: "auto", maxHeight: 480, fontSize: 12, fontFamily: T.font.mono, lineHeight: 1.7,
    }}>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <tbody>
          {lines.map((line, i) => (
            <tr key={i} style={{ background: "transparent" }}
              onMouseEnter={(e) => e.currentTarget.style.background = T.bg2}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
            >
              <td style={{
                padding: "0 14px", textAlign: "right", color: T.text3,
                userSelect: "none", width: 50, verticalAlign: "top",
                borderRight: `1px solid ${T.border1}`,
              }}>
                {i + 1}
              </td>
              <td style={{ padding: "0 16px", color: T.text1, whiteSpace: "pre" }}>
                {line || " "}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Diff Viewer ─────────────────────────────────────────────
function DiffViewer({ filenames, selectedFile, onSelectFile, diffLines, v1, v2 }) {
  return (
    <div style={{ display: "flex", height: 520, background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg, overflow: "hidden" }}>
      {/* Sidebar: File List */}
      <div style={{ width: 200, borderRight: `1px solid ${T.border1}`, display: "flex", flexDirection: "column", background: T.bg2 }}>
        <div style={{ padding: "12px 14px", borderBottom: `1px solid ${T.border1}`, fontSize: 13, fontWeight: 700, color: T.text0 }}>
          变更文件 ({filenames.length})
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
          {filenames.map(f => (
            <div
              key={f.name}
              onClick={() => onSelectFile(f.name)}
              style={{
                padding: "8px 14px", fontSize: 12, cursor: "pointer",
                background: selectedFile === f.name ? T.blue + "15" : "transparent",
                color: selectedFile === f.name ? T.blue : T.text2,
                display: "flex", alignItems: "center", gap: 8, transition: "all 0.15s"
              }}
            >
              <span style={{
                width: 14, height: 14, fontSize: 10, fontWeight: 700, borderRadius: 3,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: f.type === 'M' ? T.yellow + "25" : f.type === 'A' ? T.green + "25" : T.red + "25",
                color: f.type === 'M' ? T.yellow : f.type === 'A' ? T.green : T.red
              }}>
                {f.type}
              </span>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content: Diff View */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "12px 16px", background: T.bg2, borderBottom: `1px solid ${T.border1}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>{selectedFile}</span>
          <div style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3 }}>{v1 || "previous"} → {v2 || "current"}</div>
        </div>
        <div style={{ flex: 1, overflow: "auto", background: T.bg1 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, fontFamily: T.font.mono, lineHeight: 1.6 }}>
            <tbody>
              {(diffLines || []).map((ln, i) => {
                let bg = "transparent";
                let prefix = " ";
                let color = T.text1;
                if (ln.type === "add") { bg = T.green + "15"; prefix = "+"; color = T.green; }
                if (ln.type === "del") { bg = T.red + "15"; prefix = "-"; color = T.red; }
                if (ln.type === "hunk") { bg = T.blue + "08"; color = T.blue; }

                return (
                  <tr key={i} style={{ background: bg }}>
                    <td style={{ padding: "0 10px", textAlign: "right", color: T.text3, width: 36, borderRight: `1px solid ${T.border1}`, userSelect: "none" }}>{ln.oldLine}</td>
                    <td style={{ padding: "0 10px", textAlign: "right", color: T.text3, width: 36, borderRight: `1px solid ${T.border1}`, userSelect: "none" }}>{ln.newLine}</td>
                    <td style={{ padding: "0 10px", width: 14, color: color, userSelect: "none", textAlign: "center", fontWeight: 700 }}>{prefix}</td>
                    <td style={{ padding: "0 10px", color: color, whiteSpace: "pre" }}>{ln.content}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── Markdown Renderer ──────────────────────────────────────
function MarkdownViewer({ content }) {
  if (!content) return <div style={{ textAlign: "center", padding: "40px 0", color: T.text3 }}>{Icons.file(24, T.text3)}<p style={{ marginTop: 10, fontSize: 13 }}>暂无内容</p></div>;
  return (
    <div style={{ fontSize: 13, color: T.text1, lineHeight: 1.9, fontFamily: T.font.sans }}>
      {content.split("\n").map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} style={{ height: 10 }} />;
        if (trimmed.startsWith("## ")) return (
          <div key={i} style={{ fontSize: 15, fontWeight: 700, color: T.text0, marginTop: 20, marginBottom: 8, paddingBottom: 6, borderBottom: `1px solid ${T.border1}` }}>
            {trimmed.slice(3)}
          </div>
        );
        if (trimmed.startsWith("# ")) return (
          <div key={i} style={{ fontSize: 18, fontWeight: 700, color: T.text0, marginBottom: 10, paddingBottom: 8, borderBottom: `2px solid ${T.border2}` }}>
            {trimmed.slice(2)}
          </div>
        );
        if (trimmed.startsWith("| ")) return (
          <div key={i} style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text2, padding: "4px 0", borderBottom: `1px solid ${T.border1}`, display: "flex" }}>
            {trimmed.split("|").filter(Boolean).map((cell, ci) => (
              <span key={ci} style={{ flex: 1, padding: "2px 10px", borderRight: `1px solid ${T.border1}`, fontWeight: i === 0 || trimmed.includes("---") ? 600 : 400, color: trimmed.includes("---") ? "transparent" : T.text2, overflow: "hidden" }}>
                {cell.trim()}
              </span>
            ))}
          </div>
        );
        if (trimmed.startsWith("- ")) return (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "3px 0", paddingLeft: 8 }}>
            <span style={{ color: T.blue, marginTop: 2, flexShrink: 0 }}>•</span>
            <span>{trimmed.slice(2)}</span>
          </div>
        );
        if (trimmed.startsWith("```")) return null;
        return <div key={i} style={{ padding: "2px 0" }}>{line}</div>;
      })}
    </div>
  );
}

// ─── File Tree ───────────────────────────────────────────────
const CATEGORY_COLORS = {
  doc: T.blue,
  config: T.text2,
  script: T.blue,
  template: T.purple,
  example: T.green,
  resource: T.orange,
};

function buildTree(files) {
  const root = [];
  const dirs = {};
  for (const f of files) {
    const parts = f.path.split("/");
    if (parts.length === 1) {
      root.push({ name: parts[0], type: "file", path: f.path, category: f.category });
    } else {
      const dirName = parts[0];
      if (!dirs[dirName]) {
        dirs[dirName] = { name: dirName + "/", type: "dir", category: f.category, children: [] };
      }
      dirs[dirName].children.push({ name: parts.slice(1).join("/"), type: "file", path: f.path, category: f.category });
    }
  }
  // Dirs first, then files
  return [...Object.values(dirs), ...root];
}

function getLoadBehavior(path, category) {
  if (!path) return null;
  if (path.startsWith('references/')) return 'context';
  if (path.startsWith('assets/') || path.startsWith('templates/') || path.startsWith('resources/')) return 'path-only';
  if (path.startsWith('scripts/')) return 'executable';

  if (category === 'script') return 'executable';
  if (category === 'doc' || category === 'example') return 'context';
  if (category === 'template' || category === 'resource' || category === 'config') return 'path-only';

  return null;
}

function LoadBehaviorBadge({ behavior }) {
  if (!behavior) return null;
  if (behavior === "context") {
    return (
      <span title="上下文 (消耗 Token)" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: T.blue + "15", flexShrink: 0 }}>
        {Icons.zap(12, T.blue)}
      </span>
    );
  }
  if (behavior === "path-only") {
    return (
      <span title="路径引用 (静态资产)" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: T.bg3, border: `1px solid ${T.border1}`, flexShrink: 0 }}>
        {Icons.link(12, T.text3)}
      </span>
    );
  }
  if (behavior === "executable") {
    return (
      <span title="可执行脚本" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: 4, background: T.orange + "15", flexShrink: 0 }}>
        {Icons.terminal(12, T.orange)}
      </span>
    );
  }
  return null;
}

function FileTreeNode({ f, selectedFile, onSelect, depth }) {
  const [hovered, setHovered] = useState(false);
  const color = CATEGORY_COLORS[f.category] || T.text3;

  return (
    <div key={f.name || f.path}>
      <div
        onClick={() => f.type === "file" && onSelect(f.path)}
        style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "5px 10px", paddingLeft: 10 + depth * 16,
          cursor: f.type === "file" ? "pointer" : "default",
          background: selectedFile === f.path ? T.blue + "18" : "transparent",
          color: selectedFile === f.path ? T.blue : T.text2,
          fontSize: 12, fontFamily: T.font.mono,
          borderRadius: T.radius.sm, transition: "all 0.1s",
        }}
        onMouseEnter={(e) => {
          if (f.type === "file" && selectedFile !== f.path) e.currentTarget.style.background = T.bg3;
          setHovered(true);
        }}
        onMouseLeave={(e) => {
          if (f.type === "file" && selectedFile !== f.path) e.currentTarget.style.background = "transparent";
          setHovered(false);
        }}
      >
        {f.type === "dir"
          ? Icons.folderOpen(13, color)
          : Icons.file(13, selectedFile === f.path ? T.blue : color)
        }
        <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</span>
        {hovered && f.type === "dir" && <LoadBehaviorBadge behavior={getLoadBehavior(f.name, f.category)} />}
        {hovered && f.type === "file" && depth === 0 && <LoadBehaviorBadge behavior={getLoadBehavior(f.path, f.category)} />}
      </div>
      {f.type === "dir" && f.children && (
        <FileTree files={f.children} selectedFile={selectedFile} onSelect={onSelect} depth={depth + 1} />
      )}
    </div>
  );
}

function FileTree({ files, selectedFile, onSelect, depth = 0 }) {
  return (
    <>
      {files.map((f) => (
        <FileTreeNode key={f.name || f.path} f={f} selectedFile={selectedFile} onSelect={onSelect} depth={depth} />
      ))}
    </>
  );
}

// ─── Mock code content for skill package files ───────────────
const MOCK_CODE = {
  "scripts/main.py": `#!/usr/bin/env python3
"""Main entry point for the skill execution."""

import asyncio
import logging
from typing import Any, Dict

from .analyzer import DataAnalyzer
from .visualizer import ChartBuilder

logger = logging.getLogger(__name__)


class SkillExecutor:
    """Primary skill executor with sandboxed runtime."""

    def __init__(self, config: Dict[str, Any]):
        self.config = config
        self.analyzer = DataAnalyzer(config)
        self.chart = ChartBuilder()
        self._initialized = False

    async def initialize(self) -> None:
        """Warm up connections and validate config."""
        await self.analyzer.connect()
        self._initialized = True
        logger.info("Skill executor initialized")

    async def execute(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """Run the skill with given parameters."""
        if not self._initialized:
            await self.initialize()

        query = params.get("query", "")
        datasource = params.get("datasource", "default")

        logger.info(f"Executing analysis: {query[:80]}...")

        result = await self.analyzer.run_query(
            query=query,
            source=datasource,
            timeout=self.config.get("timeout", 30),
        )

        if params.get("visualize", False):
            chart_url = await self.chart.render(result)
            result["chart_url"] = chart_url

        return {
            "status": "success",
            "data": result,
            "rows_processed": result.get("count", 0),
        }

    async def cleanup(self) -> None:
        """Release resources."""
        await self.analyzer.disconnect()
        self._initialized = False`,
  "scripts/analyzer.py": `"""Data analyzer module with SQL query engine."""

import pandas as pd
import sqlalchemy as sa
from typing import Any, Dict

class DataAnalyzer:
    def __init__(self, config):
        self.engine = None
        self.config = config

    async def connect(self):
        dsn = self.config.get("dsn", "sqlite:///data.db")
        self.engine = sa.create_engine(dsn)

    async def run_query(self, query, source="default", timeout=30):
        df = pd.read_sql(query, self.engine)
        return {
            "count": len(df),
            "columns": list(df.columns),
            "summary": df.describe().to_dict(),
        }

    async def disconnect(self):
        if self.engine:
            self.engine.dispose()`,
  "scripts/visualizer.py": `"""Chart visualization builder."""

import matplotlib.pyplot as plt
import io, base64

class ChartBuilder:
    def __init__(self):
        plt.style.use("dark_background")

    async def render(self, data):
        fig, ax = plt.subplots(figsize=(8, 5))
        # Render logic based on data type
        buf = io.BytesIO()
        fig.savefig(buf, format="png", bbox_inches="tight")
        plt.close(fig)
        return "data:image/png;base64," + base64.b64encode(buf.getvalue()).decode()`,
  "metadata.yaml": `name: data-analysis
version: 2.4.1
description: 数据分析引擎
author: AgentOS Core
category: data

requirements:
  runtime: python>=3.11
  packages:
    - pandas>=2.0.0
    - numpy>=1.24.0
    - sqlalchemy>=2.0.0
    - matplotlib>=3.7.0

permissions:
  - database:read
  - file:write
  - network:internal

risk_level: low`,
  "templates/report_template.html": `<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8">
  <title>{{ title }}</title>
  <style>
    body { font-family: "Noto Sans CJK SC", sans-serif; margin: 40px; }
    h1 { color: #1a1a2e; border-bottom: 2px solid #4A8CFF; padding-bottom: 10px; }
    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
    th, td { padding: 8px 12px; border: 1px solid #ddd; text-align: left; }
    th { background: #f5f5f5; font-weight: 600; }
    .chart-container { margin: 20px 0; text-align: center; }
    .footer { color: #888; font-size: 12px; margin-top: 40px; }
  </style>
</head>
<body>
  <h1>{{ title }}</h1>
  <p>生成时间：{{ generated_at }}</p>
  <div class="chart-container">{{ chart_html }}</div>
  <table>
    <thead><tr>{% for col in columns %}<th>{{ col }}</th>{% endfor %}</tr></thead>
    <tbody>{% for row in rows %}<tr>{% for val in row %}<td>{{ val }}</td>{% endfor %}</tr>{% endfor %}</tbody>
  </table>
  <div class="footer">由 AgentOS 数据分析引擎自动生成</div>
</body>
</html>`,
  "templates/chart_config.json": `{
  "defaultStyle": "dark_background",
  "figsize": [8, 5],
  "dpi": 150,
  "colorPalette": ["#4A8CFF", "#22C55E", "#F59E0B", "#EF4444", "#8B5CF6"],
  "fontFamily": "Noto Sans CJK SC",
  "exportFormats": ["png", "svg"]
}`,
  "examples/input_sample.json": `{
  "query": "SELECT product_name, SUM(revenue) as total_revenue FROM sales WHERE quarter = 'Q4' GROUP BY product_name ORDER BY total_revenue DESC LIMIT 10",
  "datasource": "warehouse",
  "visualize": true
}`,
  "examples/output_sample.json": `{
  "status": "success",
  "data": {
    "count": 10,
    "columns": ["product_name", "total_revenue"],
    "summary": {
      "total_revenue": { "mean": 125000, "min": 45000, "max": 380000, "std": 95000 }
    }
  },
  "rows_processed": 10,
  "chart_url": "data:image/png;base64,..."
}`,
  "resources/schema.sql": `-- Data Analysis Engine Schema
-- Used for local cache and intermediate results

CREATE TABLE IF NOT EXISTS query_cache (
    id          TEXT PRIMARY KEY,
    query_hash  TEXT NOT NULL,
    datasource  TEXT NOT NULL,
    result_json TEXT NOT NULL,
    row_count   INTEGER DEFAULT 0,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at  TIMESTAMP
);

CREATE INDEX idx_query_cache_hash ON query_cache(query_hash);
CREATE INDEX idx_query_cache_expires ON query_cache(expires_at);`,
  "resources/default_config.yaml": `# Default configuration for data-analysis skill
timeout: 30
max_rows: 10000
cache_ttl: 3600
datasources:
  default: "sqlite:///workspace/data.db"
  warehouse: "postgresql://readonly@db:5432/warehouse"
  realtime: "postgresql://readonly@db:5432/realtime"`,
};

// ─── Agents using this skill (derived from AGENTS data) ──────
function getAgentsForSkill(skillId) {
  return AGENTS.filter(a => (a.skills || []).includes(skillId));
}

// ─── Main Page ───────────────────────────────────────────────
export default function SkillDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const skill = SKILLS.find((s) => s.id === id);
  if (!skill) return <div style={{ padding: 40, textAlign: "center", color: T.text3 }}>Skill not found</div>;

  const dynamicTabs = [
    { key: "overview", label: "概览", icon: Icons.info },
    { key: "skillmd", label: "SKILL.md", icon: Icons.file },
    { key: "tools", label: "工具就绪", icon: Icons.tool },
    { key: "package", label: "Skill 包", icon: Icons.folder },
    { key: "dependencies", label: "依赖声明", icon: Icons.box },
    { key: "versions", label: "版本历史", icon: Icons.activity },
    skill.pendingVersion && { key: "review", label: "变更评审", icon: Icons.gitPullRequest },

    skill.evolution && { key: "evolution", label: "进化建议", icon: Icons.trendingUp },
  ].filter(Boolean);

  // ─── Diff Modal State ───
  const [diffModal, setDiffModal] = useState({ open: false, v1: "", v2: "" });
  const [diffSelectedFile, setDiffSelectedFile] = useState("scripts/main.py");

  const openDiff = (v1, v2) => {
    setDiffModal({ open: true, v1, v2 });
    setDiffSelectedFile("scripts/main.py");
  };

  const closeDiff = () => setDiffModal({ ...diffModal, open: false });

  // Mock diff generator
  const getMockDiff = (filename, v1, v2) => {
    const lines = [
      { type: "hunk", content: `@@ -1,15 +1,18 @@ for ${filename}` },
      { type: "context", oldLine: 1, newLine: 1, content: "import os" },
      { type: "del", oldLine: 2, content: "import time" },
      { type: "add", newLine: 2, content: "import datetime" },
      { type: "context", oldLine: 3, newLine: 3, content: "import json" },
      { type: "context", oldLine: 4, newLine: 4, content: "" },
      { type: "add", newLine: 5, content: "// Handle version change: " + (v1 || 'init') + " -> " + v2 },
      { type: "add", newLine: 6, content: "def analyze(data):" },
      { type: "context", oldLine: 5, newLine: 7, content: "    print('Analyzing...')" },
      { type: "del", oldLine: 6, content: "    # old logic" },
      { type: "add", newLine: 8, content: "    # new logic for " + filename },
      { type: "context", oldLine: 7, newLine: 9, content: "    return data.calculate()" },
    ];
    return lines;
  };

  const diffFiles = [
    { name: "scripts/main.py", type: "M" },
    { name: "scripts/analyzer.py", type: "M" },
    { name: "templates/report.html", type: "A" },
    { name: "SKILL.md", type: "M" },
  ];
  const [selectedFile, setSelectedFile] = useState(null);
  const [focusedSpec, setFocusedSpec] = useState(null);
  const [skillMdViewMode, setSkillMdViewMode] = useState("split");

  const agentsUsing = getAgentsForSkill(skill.id);
  const allPackageFiles = skill.package?.files || [];
  const packageFiles = allPackageFiles.filter((f) => f.path !== "SKILL.md");
  const fileTree = buildTree(packageFiles);
  const allowedToolsMeta = resolveAllowedTools(skill, TOOLS);
  const toolReadiness = computeToolReadiness(
    allowedToolsMeta.resolutions,
    TOOLS,
    MCP_SERVERS
  );
  const allowedToolSpecs = allowedToolsMeta.specs;
  const allowedToolResolutions = allowedToolsMeta.resolutions;
  const reqs = skill.requirements || {};
  const categoryLabel = {
    customer_service: "客户服务",
    marketing: "营销增长",
    sales: "销售支持",
    finance: "财务处理",
    hr: "人力资源",
    it_ops: "IT 运维",
    data_insights: "数据与洞察",
    rd_efficiency: "研发效能",
  };

  // Default selected file in package tab: first script or first remaining file
  const selectedInPackage = packageFiles.some((f) => f.path === selectedFile) ? selectedFile : null;
  const effectiveSelected = selectedInPackage || packageFiles.find(f => f.category === "script")?.path || packageFiles[0]?.path || "";
  const skillMdContent = skill.package?.skillMdContent || "";
  const skillMdBody = allowedToolsMeta.frontmatter.exists
    ? allowedToolsMeta.frontmatter.body
    : skillMdContent;

  // Package summary counts
  const pkgCounts = {};
  let totalReferencesSize = 0;
  for (const f of packageFiles) {
    pkgCounts[f.category] = (pkgCounts[f.category] || 0) + 1;
    if (getLoadBehavior(f.path, f.category) === 'context') {
      totalReferencesSize += (f.content ? f.content.length : 0);
    }
  }

  // Budget calculations
  const schemaBudgetCount = skill.description ? skill.description.length : 0;

  const skillMdWordEst = Math.floor(skillMdContent.length / 3);
  const refWordEst = Math.floor(totalReferencesSize / 3);
  const runtimeBudgetCount = skillMdWordEst + refWordEst;

  const schemaBudgetRatio = Math.min(schemaBudgetCount / 500, 1);
  const schemaBudgetColor = schemaBudgetCount > 500 ? T.red : (schemaBudgetCount > 400 ? T.yellow : T.green);

  const runtimeBudgetRatio = Math.min(runtimeBudgetCount / 5000, 1);
  const runtimeBudgetColor = runtimeBudgetCount > 5000 ? T.red : (runtimeBudgetCount > 4000 ? T.yellow : T.green);

  // ─── Tab: Overview ──────────────────────────────────────
  const renderOverview = () => (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Section title="描述" icon={Icons.info(14, T.blue)}>
          <p style={{ fontSize: 13, color: T.text1, lineHeight: 1.8 }}>{skill.description}</p>
        </Section>

        {/* Budget Governance Summary */}
        <Section title="资源消耗管控 (Budget Governance)" icon={Icons.zap(14, T.orange)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {/* Schema Budget */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ fontWeight: 600, color: T.text0 }}>[1] Schema 声明预算 <span style={{ fontSize: 11, fontWeight: 400, color: T.text3 }}>(影响 Agent 装载率)</span></span>
                <span style={{ fontFamily: T.font.mono, color: schemaBudgetColor, fontWeight: 600, fontSize: 12 }}>
                  {schemaBudgetCount.toLocaleString()} <span style={{ color: T.text3, fontWeight: 400 }}>字符</span>
                </span>
              </div>
              <div style={{ width: "100%", height: 6, background: T.bg3, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${schemaBudgetRatio * 100}%`, height: "100%", background: schemaBudgetColor, borderRadius: 3 }} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 6, fontSize: 11, color: T.text2, lineHeight: 1.4 }}>
                <span style={{ marginTop: 1 }}>{Icons.info(12, T.text3)}</span>
                <span>平台硬约束：当挂载到单 Agent 的所有 Skill 描述合并后 {"<"} 15k 时有效。</span>
              </div>
            </div>

            {/* Runtime Budget */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ fontWeight: 600, color: T.text0 }}>[2] Runtime 运行预算 <span style={{ fontSize: 11, fontWeight: 400, color: T.text3 }}>(影响 Token 成本与推理质量)</span></span>
                <span style={{ fontFamily: T.font.mono, color: runtimeBudgetColor, fontWeight: 600, fontSize: 12 }}>
                  {runtimeBudgetCount.toLocaleString()} <span style={{ color: T.text3, fontWeight: 400 }}>预估词数</span>
                </span>
              </div>
              <div style={{ width: "100%", height: 6, background: T.bg3, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ width: `${runtimeBudgetRatio * 100}%`, height: "100%", background: runtimeBudgetColor, borderRadius: 3 }} />
              </div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 6, fontSize: 11, color: T.text2, lineHeight: 1.4 }}>
                <span style={{ marginTop: 1 }}>{Icons.info(12, T.text3)}</span>
                <div>
                  面临软极限：建议 {"<"} 5,000 词。体积过大将增加单次调用成本，并可能降低模型指令跟随质量。<br />
                  <span style={{ color: T.text3, marginTop: 4, display: "inline-block" }}>
                    包含：SKILL.md ({skillMdWordEst.toLocaleString()} 词) + references/ ({refWordEst.toLocaleString()} 词)
                  </span>
                </div>
              </div>
            </div>

            <div style={{ paddingTop: 14, borderTop: `1px dashed ${T.border2}`, display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12 }}>
              <span style={{ color: T.text2, fontWeight: 500 }}>单次执行预估上下文：</span>
              <span style={{ fontFamily: T.font.mono, color: T.text0, fontWeight: 600 }}>~{(runtimeBudgetCount * 1.2).toLocaleString()} Tokens</span>
            </div>
          </div>
        </Section>

        <Section title="依赖项" icon={Icons.box(14, T.purple)}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {(reqs.pythonPackages || []).map((pkg) => (
              <span key={pkg.name} style={{
                display: "inline-flex", alignItems: "center", gap: 4,
                fontSize: 12, fontFamily: T.font.mono, color: T.text2,
                padding: "4px 10px", background: T.bg3, borderRadius: T.radius.sm,
                border: `1px solid ${T.border1}`,
              }}>
                {Icons.box(11, T.text3)} {pkg.name}
              </span>
            ))}
          </div>
        </Section>

        <Section title="使用此 Skill 的 Agent" icon={Icons.bot(14, T.green)}>
          {agentsUsing.length > 0 ? agentsUsing.map((agent) => (
            <div
              key={agent.id}
              onClick={() => navigate(`/agents/${agent.id}`)}
              style={{
                display: "flex", alignItems: "center", gap: 10, padding: "10px 0",
                borderBottom: `1px solid ${T.border1}`, cursor: "pointer",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.opacity = "0.8"}
              onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
            >
              <div style={{
                width: 30, height: 30, borderRadius: T.radius.sm, flexShrink: 0,
                background: (agent.color || T.blue) + "18",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {Icons.bot(14, agent.color || T.blue)}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 13, fontWeight: 500, color: T.text0 }}>{agent.name}</span>
                <span style={{
                  fontSize: 10, color: agent.status === "running" ? T.green : T.yellow,
                  marginLeft: 8, fontWeight: 500,
                }}>
                  {agent.status === "running" ? "运行中" : "已暂停"}
                </span>
              </div>
              {Icons.chevRight(14, T.text3)}
            </div>
          )) : (
            <div style={{ fontSize: 13, color: T.text3, padding: "10px 0" }}>暂无 Agent 使用此 Skill</div>
          )}
        </Section>
      </div>

      {/* Right: Metadata sidebar */}
      <div>
        <Section title="元数据" icon={Icons.layers(14, T.cyan)}>
          <MetaRow label="版本">
            <span style={{ fontFamily: T.font.mono, color: T.text0 }}>
              {skill.liveVersion || skill.version}
              {skill.pendingVersion && (
                <span style={{ marginLeft: 6, color: T.yellow, fontSize: 11 }}>
                  (待发布: {skill.pendingVersion})
                </span>
              )}
            </span>
          </MetaRow>
          {skill.gitRepo && (
            <MetaRow label="Git 仓库">
              <a href={skill.gitRepo.url} target="_blank" rel="noreferrer" style={{
                color: T.blue, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4
              }}>
                {Icons.globe(12)} {skill.gitRepo.path || "View on GitHub"}
              </a>
            </MetaRow>
          )}
          <MetaRow label="作者">{skill.author}</MetaRow>
          <MetaRow label="更新时间">{skill.updated}</MetaRow>
          <MetaRow label="分类">{categoryLabel[skill.category] || skill.category}</MetaRow>
          <MetaRow label="来源"><SourceBadge source={skill.source} /></MetaRow>
          <MetaRow label="许可证">{skill.license || "MIT"}</MetaRow>
          <MetaRow label="执行模型">
            {allowedToolsMeta.frontmatter.data?.model ? (
              <span style={{ fontFamily: T.font.mono, color: T.blue }}>
                {allowedToolsMeta.frontmatter.data.model}
              </span>
            ) : (
              <span style={{ color: T.text3 }}>继承 Agent 默认</span>
            )}
          </MetaRow>
          <MetaRow label="风险等级"><RiskBadge level={skill.risk} /></MetaRow>
          <MetaRow label="执行次数"><span style={{ fontFamily: T.font.mono, color: T.text0 }}>{skill.executions.toLocaleString()}</span></MetaRow>
          <MetaRow label="关联 Agent"><span style={{ fontFamily: T.font.mono, color: T.text0 }}>{agentsUsing.length}</span></MetaRow>
        </Section>

        <Section title="Allowed Tools" icon={Icons.lock(14, T.yellow)} style={{ marginTop: 16 }}>
          {allowedToolSpecs.length > 0 ? (
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {allowedToolSpecs.map((spec) => (
                <span
                  key={spec}
                  style={{
                    fontSize: 11,
                    padding: "2px 8px",
                    borderRadius: T.radius.sm,
                    border: `1px solid ${T.border1}`,
                    background: T.bg3,
                    color: T.text1,
                    fontFamily: T.font.mono,
                  }}
                >
                  {spec}
                </span>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: T.red }}>SKILL.md 头部缺少 `allowed-tools` 声明</div>
          )}
        </Section>
      </div>
    </div>
  );

  // ─── Tab: SKILL.md ──────────────────────────────────────
  const renderSkillMd = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <Section title="SKILL.md 头部声明" icon={Icons.file(14, T.yellow)}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {allowedToolsMeta.frontmatter.exists ? (
            <div style={{ position: "relative", background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md, padding: "10px 12px", fontFamily: T.font.mono, fontSize: 12, color: T.text1, whiteSpace: "pre-wrap" }}>
              <button
                onClick={() => {
                  const text = `---\n${allowedToolsMeta.frontmatter.raw}\n---`;
                  if (navigator?.clipboard?.writeText) {
                    navigator.clipboard.writeText(text);
                  }
                }}
                style={{
                  position: "absolute",
                  top: 6,
                  right: 6,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  border: `1px solid ${T.border1}`,
                  borderRadius: T.radius.sm,
                  background: T.bg2,
                  color: T.text2,
                  fontSize: 10,
                  padding: "2px 6px",
                  cursor: "pointer",
                }}
              >
                {Icons.copy(10, T.text3)} 复制
              </button>
              {"---\n"}
              {allowedToolsMeta.frontmatter.raw}
              {"\n---"}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: T.red }}>SKILL.md 未检测到 frontmatter（`---` 区块）</div>
          )}

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {allowedToolSpecs.length > 0 ? allowedToolSpecs.map((spec) => {
              const resolution = allowedToolResolutions.find((r) => r.spec === spec);
              const color = resolution?.status === "invalid"
                ? T.red
                : resolution?.status === "partial"
                  ? T.yellow
                  : T.green;
              const isFocused = focusedSpec === spec;
              return (
                <span
                  key={spec}
                  onClick={() => setFocusedSpec((prev) => (prev === spec ? null : spec))}
                  style={{
                    fontSize: 11,
                    padding: "2px 8px",
                    borderRadius: T.radius.sm,
                    border: `1px solid ${isFocused ? color : color + "35"}`,
                    color,
                    background: isFocused ? color + "1F" : color + "12",
                    fontFamily: T.font.mono,
                    boxShadow: isFocused ? `0 0 0 1px ${color}35` : "none",
                    cursor: "pointer",
                  }}
                >
                  {spec}
                </span>
              );
            }) : (
              <span style={{ fontSize: 12, color: T.text3 }}>未声明 allowed-tools</span>
            )}
          </div>
          {focusedSpec && (
            <div style={{ fontSize: 11, color: T.text3 }}>
              已定位声明：<span style={{ fontFamily: T.font.mono, color: T.text1 }}>{focusedSpec}</span>
            </div>
          )}
        </div>
      </Section>

      <Section title="SKILL.md 文件" icon={Icons.file(14, T.blue)}>
        {/* Runtime Budget Progress Bar */}
        <div style={{
          background: T.bg2, border: `1px dashed ${T.border2}`, borderRadius: T.radius.md,
          padding: "12px 16px", marginBottom: 16, display: "flex", flexDirection: "column", gap: 6,
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: T.text2 }}>
              {Icons.info(14, runtimeBudgetColor)}
              <span style={{ fontWeight: 500, color: T.text0 }}>Runtime 运行预算预估 (包含 SKILL.md 与 references)</span>
            </div>
            <span style={{ fontFamily: T.font.mono, color: runtimeBudgetColor, fontWeight: 600 }}>
              {runtimeBudgetCount.toLocaleString()} <span style={{ color: T.text3, fontWeight: 400 }}>/ 5,000 词最佳实践</span>
            </span>
          </div>
          <div style={{ width: "100%", height: 6, background: T.bg4, borderRadius: 3, overflow: "hidden" }}>
            <div style={{ width: `${runtimeBudgetRatio * 100}%`, height: "100%", background: runtimeBudgetColor, transition: "width 0.3s ease, background 0.3s ease" }} />
          </div>
          {runtimeBudgetCount > 5000 && (
            <div style={{ color: T.red, fontSize: 11, marginTop: 4 }}>
              ⚠ 执行上下文过长，将严重稀释模型注意力，拉低指令跟随能力。建议将静态参考资料彻底剥离至 assets/ 目录按需抽取，而非直接注入。
            </div>
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {Icons.layers(14, T.blue)}
            <span style={{ fontSize: 12, color: T.text3 }}>默认双屏并排，可切换单栏模式</span>
          </div>
          <div style={{ display: "flex", gap: 4, padding: 3, background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}` }}>
            {[
              { key: "split", label: "双屏", icon: Icons.columns },
              { key: "source", label: "仅源码", icon: Icons.file },
              { key: "preview", label: "仅预览", icon: Icons.eye },
            ].map((m) => {
              const active = skillMdViewMode === m.key;
              return (
                <button
                  key={m.key}
                  onClick={() => setSkillMdViewMode(m.key)}
                  style={{
                    display: "inline-flex", alignItems: "center", gap: 4,
                    padding: "5px 10px", borderRadius: T.radius.sm, border: "none", cursor: "pointer",
                    background: active ? T.bg4 : "transparent",
                    color: active ? T.text0 : T.text3,
                    fontSize: 11, fontWeight: active ? 600 : 400, fontFamily: T.font.sans,
                  }}
                >
                  {m.icon(11, active ? T.blue : T.text3)}
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        {skillMdViewMode === "split" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                {Icons.file(13, T.blue)}
                <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text1 }}>SKILL.md</span>
              </div>
              <CodeViewer code={skillMdContent || "# SKILL.md\n# No content"} />
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                {Icons.eye(13, T.green)}
                <span style={{ fontSize: 12, color: T.text1 }}>正文预览</span>
              </div>
              <div style={{ background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md, padding: "16px 20px", maxHeight: 480, overflow: "auto" }}>
                <MarkdownViewer content={skillMdBody} />
              </div>
            </div>
          </div>
        )}

        {skillMdViewMode === "source" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              {Icons.file(13, T.blue)}
              <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text1 }}>SKILL.md</span>
            </div>
            <CodeViewer code={skillMdContent || "# SKILL.md\n# No content"} />
          </div>
        )}

        {skillMdViewMode === "preview" && (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              {Icons.eye(13, T.green)}
              <span style={{ fontSize: 12, color: T.text1 }}>正文预览</span>
            </div>
            <div style={{ background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md, padding: "16px 20px", maxHeight: 480, overflow: "auto" }}>
              <MarkdownViewer content={skillMdBody} />
            </div>
          </div>
        )}
      </Section>
    </div>
  );

  // ─── Tab: Skill Package ─────────────────────────────────
  const renderPackage = () => {
    const isMarkdown = effectiveSelected.endsWith(".md");
    const code = MOCK_CODE[effectiveSelected] || `# ${effectiveSelected || "package"}\n# No preview available`;

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

        {/* Package summary bar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 12, marginBottom: 14,
          padding: "10px 16px", background: T.bg2, borderRadius: T.radius.md,
          border: `1px solid ${T.border1}`,
        }}>
          {[
            { cat: "script", label: "脚本", color: T.blue },
            { cat: "template", label: "模板", color: T.purple },
            { cat: "example", label: "示例", color: T.green },
            { cat: "resource", label: "资源", color: T.orange },
            { cat: "doc", label: "文档", color: T.cyan },
            { cat: "config", label: "配置", color: T.text2 },
          ].filter(c => pkgCounts[c.cat]).map((c, i, arr) => (
            <span key={c.cat} style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: T.text2 }}>
              <span style={{ fontWeight: 600, color: c.color, fontFamily: T.font.mono }}>{pkgCounts[c.cat]}</span>
              {c.label}
              {i < arr.length - 1 && <span style={{ color: T.border2, marginLeft: 8 }}>·</span>}
            </span>
          ))}
          <span style={{ marginLeft: "auto", fontSize: 11, color: T.text3 }}>{skill.package?.totalSize}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 16 }}>
          {/* File tree */}
          <div style={{
            background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
            padding: 12, alignSelf: "start",
          }}>
            <div style={{
              fontSize: 11, fontWeight: 600, color: T.text3, textTransform: "uppercase",
              letterSpacing: "0.05em", padding: "4px 10px", marginBottom: 6,
            }}>
              文件浏览
            </div>
            <FileTree files={fileTree} selectedFile={effectiveSelected} onSelect={setSelectedFile} />
          </div>

          {/* Content viewer */}
          <div>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              marginBottom: 10,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {Icons.file(14, CATEGORY_COLORS[packageFiles.find(f => f.path === effectiveSelected)?.category] || T.text2)}
                <span style={{ fontSize: 13, fontFamily: T.font.mono, color: T.text1 }}>{effectiveSelected}</span>
                {isMarkdown && <span style={{ fontSize: 10, padding: "2px 6px", background: T.blueGlow, color: T.blue, borderRadius: T.radius.sm }}>Markdown</span>}
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <Btn small onClick={() => { }}>{Icons.copy(12)} 复制</Btn>
                <Btn small onClick={() => { }}>{Icons.download(12)} 下载</Btn>
              </div>
            </div>
            {isMarkdown ? (
              <div style={{ background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.md, padding: "16px 20px", maxHeight: 480, overflow: "auto" }}>
                <MarkdownViewer content={code} />
              </div>
            ) : (
              <CodeViewer code={code} />
            )}
          </div>
        </div>
      </div>
    );
  };

  // ─── Tab: Dependencies ──────────────────────────────────
  const renderDependencies = () => {
    // Compatibility check data
    const compatChecks = agentsUsing.map(agent => {
      const agentSkillIds = agent.skills || [];
      const conflictResult = detectDependencyConflicts(agentSkillIds, SKILLS);
      const relevantConflicts = conflictResult.conflicts.filter(c =>
        c.skills.some(s => s.skillId === skill.id)
      );
      return { agent, conflicts: relevantConflicts, compatible: relevantConflicts.length === 0 };
    });

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Runtime Requirement */}
        <Section title="运行时要求" icon={Icons.code(14, T.blue)}>
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: 14, background: T.bg3, borderRadius: T.radius.md,
            border: `1px solid ${T.border1}`,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: T.radius.md, flexShrink: 0,
              background: T.blue + "15",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {Icons.code(16, T.blue)}
            </div>
            <div>
              <div style={{ fontSize: 11, color: T.text3, marginBottom: 2 }}>运行时要求</div>
              <div style={{ fontSize: 14, fontFamily: T.font.mono, color: T.text0, fontWeight: 600 }}>
                {reqs.runtime || "未指定"}
              </div>
            </div>
          </div>
        </Section>

        {/* Python packages */}
        <Section title="Python 依赖包" icon={Icons.box(14, T.blue)}>
          {(reqs.pythonPackages || []).length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {reqs.pythonPackages.map((pkg) => (
                <div key={pkg.name} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
                  border: `1px solid ${T.border1}`,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {Icons.box(13, T.blue)}
                    <span style={{ fontSize: 13, fontFamily: T.font.mono, color: T.text0, fontWeight: 500 }}>{pkg.name}</span>
                  </div>
                  <span style={{
                    fontSize: 11, fontFamily: T.font.mono, color: T.text3,
                    padding: "2px 8px", background: T.bg4, borderRadius: T.radius.sm,
                  }}>
                    {pkg.version}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 13, color: T.text3 }}>无 Python 依赖</div>
          )}
        </Section>

        {/* System deps */}
        <Section title="系统级依赖" icon={Icons.terminal(14, T.green)}>
          {(reqs.systemDeps || []).length > 0 ? (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {reqs.systemDeps.map((dep) => (
                <span key={dep} style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  fontSize: 12, fontFamily: T.font.mono, color: T.text1,
                  padding: "6px 12px", background: T.bg3, borderRadius: T.radius.sm,
                  border: `1px solid ${T.border1}`,
                }}>
                  {Icons.terminal(11, T.green)} {dep}
                </span>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 13, color: T.text3 }}>无系统级依赖</div>
          )}
        </Section>

        {/* Environment variable requirements */}
        <Section title="环境变量要求" icon={Icons.settings(14, T.yellow)}>
          {(reqs.envVarRequirements || []).length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {reqs.envVarRequirements.map((v) => (
                <div key={v.key} style={{
                  display: "flex", alignItems: "center", gap: 10,
                  padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
                  border: `1px solid ${T.border1}`,
                }}>
                  <span style={{ fontFamily: T.font.mono, fontSize: 13, color: T.yellow, fontWeight: 600, minWidth: 160 }}>{v.key}</span>
                  <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{v.type}</span>
                  {v.required ? (
                    <span style={{ fontSize: 10, padding: "1px 6px", background: T.redGlow, color: T.red, borderRadius: T.radius.sm, border: `1px solid ${T.redDim}`, fontWeight: 600 }}>必填</span>
                  ) : (
                    <span style={{ fontSize: 10, padding: "1px 6px", background: T.bg4, color: T.text3, borderRadius: T.radius.sm }}>可选</span>
                  )}
                  {v.default && <span style={{ fontSize: 11, color: T.text3 }}>默认: {v.default}</span>}
                  <span style={{ fontSize: 11, color: T.text2, marginLeft: "auto" }}>{v.description}</span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 13, color: T.text3 }}>无环境变量要求</div>
          )}
        </Section>

        {/* Compatibility Check */}
        <Section title="兼容性检查" icon={Icons.checkCircle(14, T.green)}>
          <div style={{ fontSize: 12, color: T.text3, marginBottom: 14 }}>
            检查使用此 Skill 的 Agent 环境是否满足依赖要求，以及同一 Agent 下多个 Skill 间的包版本冲突。
          </div>
          {agentsUsing.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {compatChecks.map(({ agent, conflicts, compatible }) => (
                <div key={agent.id} style={{
                  display: "flex", alignItems: "flex-start", gap: 12,
                  padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md,
                  border: `1px solid ${compatible ? T.green + "30" : T.yellow + "30"}`,
                  borderLeft: `3px solid ${compatible ? T.green : T.yellow}`,
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: T.radius.sm, flexShrink: 0,
                    background: (agent.color || T.blue) + "18",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    {Icons.bot(13, agent.color || T.blue)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>{agent.name}</span>
                      <span style={{
                        fontSize: 10, fontWeight: 600, padding: "1px 8px", borderRadius: T.radius.sm,
                        background: compatible ? T.greenGlow : T.yellowGlow,
                        color: compatible ? T.green : T.yellow,
                        border: `1px solid ${compatible ? T.greenDim : T.yellowDim}`,
                      }}>
                        {compatible ? "兼容" : `${conflicts.length} 冲突`}
                      </span>
                      <span style={{ fontSize: 11, color: T.text3 }}>
                        {(agent.skills || []).length} 个 Skill · 模板: {agent.environment?.template || "—"}
                      </span>
                    </div>
                    {conflicts.length > 0 && (
                      <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 6 }}>
                        {conflicts.map((c, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: T.yellow }}>
                            {Icons.alertTriangle(11, T.yellow)}
                            <span style={{ fontFamily: T.font.mono }}>{c.package}</span>
                            <span style={{ color: T.text3 }}>— {c.reason}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: 13, color: T.text3, padding: "10px 0" }}>暂无 Agent 使用此 Skill</div>
          )}
        </Section>
      </div>
    );
  };

  // ─── Tab: Versions ──────────────────────────────────────
  const renderVersions = () => {
    const versions = skill.versions || [];

    // Pseudo rollback handler
    const handleRollback = (ver) => {
      if (window.confirm(`确认将 Live 版本回退至 ${ver.version} 吗？\n这将影响 ${agentsUsing.length} 个正在使用此 Skill 的 Agent。`)) {
        alert("Mock: 回退操作已触发");
      }
    };

    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
        {/* Main Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Progressive Iteration Section (Live vs Draft) */}
          <Section title="迭代状态" icon={Icons.refresh(14, T.blue)}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {/* Live Version Card */}
              <div style={{ background: T.bg1, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg, padding: 16 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", background: T.greenGlow, color: T.green }}>
                      {Icons.checkCircle(14)}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>当前线上 (Live)</span>
                  </div>
                  <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.green, background: T.greenGlow, padding: "2px 8px", borderRadius: T.radius.sm }}>
                    v{skill.liveVersion || skill.version}
                  </span>
                </div>

                <div style={{ fontSize: 12, color: T.text2, marginBottom: 16, lineHeight: 1.6 }}>
                  这是当前在线上环境运行的稳定版本，共有 <strong style={{ color: T.text1 }}>{agentsUsing.length}</strong> 个 Agent 正在使用此版本。
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                  <Btn small onClick={() => alert("Mock: 查看 Live 代码")}>{Icons.code(12)} 查看代码</Btn>
                  <Btn small onClick={() => alert("Mock: 根据 Live 版本创建分支并开始开发")}>{Icons.gitBranch(12)} 开发新版</Btn>
                </div>
              </div>

              {/* Draft/Pending Version Card */}
              <div style={{ background: T.bg3, border: `1px dashed ${skill.pendingVersion ? T.yellow : T.border2}`, borderRadius: T.radius.lg, padding: 16 }}>
                {skill.pendingVersion ? (
                  <>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 24, height: 24, borderRadius: "50%", background: T.yellowGlow, color: T.yellow }}>
                          {Icons.gitPullRequest(14)}
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>迭代版本 (Draft)</span>
                      </div>
                      <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.yellow, background: T.yellowGlow, padding: "2px 8px", borderRadius: T.radius.sm }}>
                        v{skill.pendingVersion}
                      </span>
                    </div>

                    <div style={{ fontSize: 12, color: T.text2, marginBottom: 16, lineHeight: 1.6 }}>
                      当前有一个新版本正在开发/审核中。在发布到线上前，不会影响正在运行的 Agent。
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <Btn small primary onClick={() => alert("Mock: 提交审核或发布上线流程")}>{Icons.checkCircle(12)} 发布上线</Btn>
                      <Btn small onClick={() => openDiff(skill.liveVersion, skill.pendingVersion)}>{Icons.gitCommit(12)} 查看变更</Btn>
                    </div>
                  </>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: T.text3 }}>
                    {Icons.gitBranch(24, T.text3)}
                    <div style={{ fontSize: 13, marginTop: 8 }}>暂无开发中的版本</div>
                    <div style={{ fontSize: 11, marginTop: 4 }}>点击左侧"基于此开发新版本"开始迭代</div>
                  </div>
                )}
              </div>
            </div>
          </Section>

          {/* History Section */}
          <Section title="详细记录" icon={Icons.list(14, T.text3)}>
            {versions.length > 0 ? (
              <div style={{ border: `1px solid ${T.border1}`, borderRadius: T.radius.md, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: 13 }}>
                  <thead>
                    <tr style={{ background: T.bg1, borderBottom: `1px solid ${T.border1}`, color: T.text3, fontSize: 11 }}>
                      <th style={{ padding: "10px 14px", fontWeight: 500 }}>版本</th>
                      <th style={{ padding: "10px 14px", fontWeight: 500 }}>状态</th>
                      <th style={{ padding: "10px 14px", fontWeight: 500 }}>变更说明</th>
                      <th style={{ padding: "10px 14px", fontWeight: 500 }}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {versions.map((ver, idx) => (
                      <tr key={ver.version} style={{
                        borderBottom: idx < versions.length - 1 ? `1px solid ${T.border1}` : "none",
                        background: ver.status === "in_review" ? T.yellow + "0A" : "transparent"
                      }}>
                        <td style={{ padding: "12px 14px", fontFamily: T.font.mono, fontWeight: 600, color: T.text0 }}>
                          {ver.version}
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          {ver.status === "live" ? (
                            <span style={{ color: T.green, fontSize: 12 }}>● Live</span>
                          ) : ver.status === "in_review" ? (
                            <span style={{ color: T.yellow, fontSize: 12 }}>● 审核中</span>
                          ) : (
                            <span style={{ color: T.text3, fontSize: 12 }}>已存档</span>
                          )}
                        </td>
                        <td style={{ padding: "12px 14px", color: T.text1 }}>
                          <div style={{ maxWidth: 220, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {ver.changelog}
                          </div>
                        </td>
                        <td style={{ padding: "12px 14px" }}>
                          <div style={{ display: "flex", gap: 10 }}>
                            <span style={{ color: T.blue, cursor: "pointer", fontSize: 12 }} onClick={() => alert("Mock: 查看版本详情")}>详情</span>
                            <span style={{ color: T.blue, cursor: "pointer", fontSize: 12 }} onClick={() => openDiff(idx < versions.length - 1 ? versions[idx + 1].version : "", ver.version)}>比较</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0", color: T.text3, fontSize: 13 }}>暂无记录</div>
            )}
          </Section>
        </div>

        {/* Sidebar */}
        <div>
          <Section title="发布摘要" icon={Icons.activity(14, T.purple)}>
            <MetaRow label="版本总数">{versions.length}</MetaRow>
            <MetaRow label="最新发布">{versions[0]?.publishedAt || "—"}</MetaRow>
            <MetaRow label="主要作者">{versions[0]?.author || "—"}</MetaRow>
            <MetaRow label="Git 托管">GitHub</MetaRow>
            <div style={{ marginTop: 20 }}>
              <Btn primary style={{ width: "100%" }} onClick={() => alert("Mock: 发起新版本迭代流程")}>
                {Icons.plus(14)} 发起迭代
              </Btn>
            </div>
          </Section>
        </div>
      </div>
    );
  };

  // ─── Tab: Review ────────────────────────────────────────
  const renderReview = () => {
    const pendingVer = skill.versions?.find(v => v.status === "in_review") || {
      version: skill.pendingVersion,
      author: "alice",
      changelog: "初始化迭代变更",
      publishedAt: "3天前",
      commitSha: "f8b2a1a",
      prNumber: 45
    };

    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
        {/* Main Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Active PR Card */}
          <Section title={`待评审变更: PR #${pendingVer.prNumber}`} icon={Icons.gitPullRequest(14, T.yellow)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: "0 0 4px 0", color: T.text0 }}>
                  {pendingVer.changelog}
                </h3>
                <div style={{ fontSize: 12, color: T.text3 }}>
                  由 <strong>{pendingVer.author}</strong> 提交于 {pendingVer.publishedAt} · 目标版本: {pendingVer.version}
                </div>
              </div>

              <div style={{ display: "flex", gap: 40, padding: "16px", background: T.bg1, borderRadius: T.radius.lg, border: `1px solid ${T.border1}` }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: 11, color: T.text3 }}>变更范围</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: T.text1 }}>
                    <span style={{ color: T.green }}>+142</span> <span style={{ color: T.red }}>-23</span> Lines
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: 11, color: T.text3 }}>受影响文件</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: T.text1 }}>4 个文件</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontSize: 11, color: T.text3 }}>提交 SHA</span>
                  <span style={{ fontSize: 12, fontFamily: T.font.mono, color: T.text2 }}>{pendingVer.commitSha}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <Btn primary onClick={() => {
                  if (window.confirm("确认批准此变更并合并到主分支吗？")) alert("Mock: 变更已批准并开始部署。");
                }}>{Icons.checkCircle(14)} 批准并通过</Btn>
                <Btn onClick={() => openDiff(skill.liveVersion, pendingVer.version)}>{Icons.eye(14)} 变更详情</Btn>
                <Btn onClick={() => alert("Mock: 提交反馈流程")}>{Icons.x(14)} 拒绝</Btn>
              </div>
            </div>
          </Section>

          <Section title="评审意见" icon={Icons.chat(14, T.blue)}>
            <div style={{ padding: "0 0 10px 0", color: T.text3, fontSize: 13, fontStyle: "italic" }}>
              暂未发现关键风险。建议确保 pandas 依赖库版本与运行时环境完全匹配。
            </div>
          </Section>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Status Check Section */}
          <Section title="自动检查" icon={Icons.shield(14, T.green)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: T.text2 }}>CI 单元测试</span>
                <span style={{ fontSize: 11, color: T.green, fontWeight: 600 }}>Passed</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: T.text2 }}>AI 安全审计</span>
                <span style={{ fontSize: 11, color: T.green, fontWeight: 600 }}>Passed</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: T.text2 }}>依赖冲突检测</span>
                <span style={{ fontSize: 11, color: T.green, fontWeight: 600 }}>No Conflict</span>
              </div>
            </div>
          </Section>

          {/* Review Timeline */}
          <Section title="评审进度" icon={Icons.activity(14, T.blue)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { author: "bob", action: "批准了变更", time: "2天前", type: "approved" },
                { author: "system", action: "CI 测试通过", time: "3天前", type: "system" },
                { author: "alice", action: "提交申请", time: "3天前", type: "submit" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", gap: 12, position: "relative" }}>
                  {i < 2 && <div style={{ position: "absolute", left: 7, top: 20, bottom: -10, width: 1, background: T.border1 }} />}
                  <div style={{
                    width: 16, height: 16, borderRadius: "50%", background: T.bg3, border: `2px solid ${T.border1}`,
                    display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, flexShrink: 0
                  }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.type === 'approved' ? T.green : T.blue }} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ fontSize: 12, color: T.text1 }}>
                      <strong style={{ color: T.text0 }}>{item.author}</strong> {item.action}
                    </div>
                    <div style={{ fontSize: 10, color: T.text3, marginTop: 2 }}>{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    );
  };

  // ─── Tab: Evolution ──────────────────────────────────────
  const renderEvolution = () => {
    const evo = skill.evolution;
    if (!evo) {
      return (
        <div style={{ padding: "40px 0", textAlign: "center", color: T.text3, background: T.bg2, borderRadius: T.radius.lg, border: `1px solid ${T.border1}` }}>
          {Icons.trendingUp(24, T.text3)}
          <div style={{ marginTop: 8, fontSize: 13 }}>暂无进化建议数据</div>
        </div>
      );
    }

    return (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16 }}>
        {/* Main Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Pending Suggestions */}
          <Section title={`待处理建议 (${evo.suggestions.length})`} icon={Icons.sparkle(14, T.purple)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {evo.suggestions.map((sug, i) => {
                let config = { color: T.text2, label: "关注", bg: T.bg3 };
                if (sug.confidence >= 0.9) config = { color: T.green, label: "高置信", bg: T.greenGlow };
                else if (sug.confidence >= 0.6) config = { color: T.yellow, label: "中置信", bg: T.yellowGlow };

                return (
                  <div key={i} style={{
                    padding: "16px", background: T.bg2, border: `1px solid ${T.border1}`, borderRadius: T.radius.lg,
                    borderLeft: `4px solid ${config.color}`
                  }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 6px", background: config.bg, color: config.color, borderRadius: T.radius.sm, border: `1px solid ${config.color}30` }}>
                          {config.label}
                        </span>
                        <span style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>{sug.title}</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 80, height: 6, background: T.bg4, borderRadius: 3, overflow: "hidden", display: "flex" }}>
                          <div style={{ width: `${sug.confidence * 100}%`, background: config.color, height: "100%" }} />
                        </div>
                        <span style={{ fontSize: 11, fontFamily: T.font.mono, color: config.color, width: 32, textAlign: "right" }}>
                          {Math.round(sug.confidence * 100)}%
                        </span>
                      </div>
                    </div>

                    <div style={{ fontSize: 13, color: T.text1, marginBottom: 8 }}>{sug.description}</div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11, marginBottom: 16 }}>
                      <div style={{ color: T.text2 }}><strong style={{ color: T.text1, fontWeight: 500 }}>触发理由: </strong>{sug.trigger}</div>
                      {sug.impact && <div style={{ color: T.text2 }}><strong style={{ color: T.text1, fontWeight: 500 }}>预期影响: </strong>{sug.impact}</div>}
                    </div>

                    <div style={{ display: "flex", gap: 8 }}>
                      <Btn primary small onClick={() => alert(`Mock: 触发 ${sug.actionPrimary}`)}>{sug.actionPrimary}</Btn>
                      <Btn small onClick={() => alert(`Mock: 触发 ${sug.actionSecondary}`)}>{sug.actionSecondary}</Btn>
                      <Btn small onClick={() => alert("Mock: 忽略建议")} style={{ marginLeft: "auto", color: T.text3 }}>忽略</Btn>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Health Status */}
          <Section title="运行指标" icon={Icons.activity(14, T.green)}>
            <MetaRow label="成功率">
              <span style={{ color: T.green, fontWeight: 600 }}>{evo.health.successRate}</span>
            </MetaRow>
            <MetaRow label="满意度">
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ display: "flex", gap: 2 }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    i <= Math.floor(evo.health.satisfaction) ? Icons.star(12, T.yellow) : Icons.starO(12, T.text3)
                  ))}
                </div>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{evo.health.satisfaction}</span>
              </div>
            </MetaRow>
            <MetaRow label="平均耗时">{evo.health.avgDuration}</MetaRow>
            <MetaRow label="P95 耗时">{evo.health.p95Duration}</MetaRow>
          </Section>

          {/* Evolution History */}
          <Section title="进化历史" icon={Icons.list(14, T.blue)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {evo.history.map((h, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4, paddingBottom: 10, borderBottom: i < evo.history.length - 1 ? `1px solid ${T.border1}` : "none" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 11, fontFamily: T.font.mono, fontWeight: 600, color: T.text1 }}>{h.version}</span>
                    <span style={{ fontSize: 10, color: T.text3 }}>{h.date}</span>
                  </div>
                  <div style={{ fontSize: 12, color: T.text2, lineHeight: 1.4 }}>{h.changelog}</div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    );
  };

  // ─── Tab: Tool Readiness ─────────────────────────────────
  const renderToolReadiness = () => {
    const readyCount = toolReadiness.filter(t =>
      t.readyStatus === 'ready' || t.readyStatus === 'connected'
    ).length;
    const total = toolReadiness.length;

    const builtins = toolReadiness.filter(t => t.type === 'builtin');
    const mcps = toolReadiness.filter(t => ['mcp', 'mcp_unregistered'].includes(t.type));
    const unknowns = toolReadiness.filter(t => t.type === 'unknown');

    const getStatusIcon = (status) => {
      if (status === 'ready' || status === 'connected') return Icons.checkCircle(16, T.green);
      if (status === 'disconnected') return Icons.alertTriangle(16, T.yellow);
      return Icons.xCircle(16, T.red);
    };

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Summary Bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "16px 20px", background: T.bg2, borderRadius: T.radius.lg,
          border: `1px solid ${T.border1}`
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", gap: 4 }}>
              {Array.from({ length: total }).map((_, i) => (
                <div key={i} style={{ width: 24, height: 6, borderRadius: 3, background: i < readyCount ? T.green : T.bg4 }} />
              ))}
            </div>
            <span style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>
              {readyCount} / {total} 工具就绪
            </span>
            {total - readyCount > 0 && (
              <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: T.yellow, marginLeft: 16 }}>
                ● {total - readyCount} 项需要配置
              </span>
            )}
          </div>
        </div>

        {/* Builtin Tools */}
        {builtins.length > 0 && (() => {
          // 对自带范围的内置工具进行按 ID 聚合
          const groupedBuiltins = Object.values(builtins.reduce((acc, curr) => {
            const tool = curr.tools[0];
            if (!tool) return acc;
            const toolId = tool.id;

            if (!acc[toolId]) {
              acc[toolId] = {
                toolId: toolId,
                tool: tool,
                readyStatus: curr.readyStatus,
                specs: [curr.spec],
                scopes: [],
                hasGlobal: false
              };
            } else {
              if (!acc[toolId].specs.includes(curr.spec)) {
                acc[toolId].specs.push(curr.spec);
              }
            }

            if (curr.scope) {
              if (!acc[toolId].scopes.includes(curr.scope)) {
                acc[toolId].scopes.push(curr.scope);
              }
            } else {
              acc[toolId].hasGlobal = true;
            }

            return acc;
          }, {}));

          return (
            <Section title={`内置工具 (${builtins.length} 项声明，${groupedBuiltins.length} 个工具)`} icon={Icons.tool(14, T.blue)}>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {groupedBuiltins.map(g => (
                  <div key={g.toolId}
                    onClick={() => navigate(`/tools/${g.toolId}`)}
                    style={{ display: "flex", alignItems: "center", padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`, gap: 16, cursor: "pointer", transition: "all 0.15s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.border2; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.border1; }}
                  >
                    <div style={{ display: "flex", alignItems: "center", width: 24, justifyContent: "center" }}>
                      {getStatusIcon(g.readyStatus)}
                    </div>
                    <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontFamily: T.font.mono, fontSize: 13, color: T.text0 }}>{g.tool.id}</span>
                      <span style={{ fontSize: 12, color: T.text2 }}>{g.tool.name || "未知内置工具"}</span>
                      <span style={{ fontSize: 11, padding: "2px 8px", background: T.blue + "15", color: T.blue, borderRadius: T.radius.sm, fontWeight: 500 }}>系统内置</span>

                      {/* Scopes Tag List */}
                      <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginLeft: 8 }}>
                        {g.hasGlobal && g.scopes.length > 0 && (
                          <span style={{ fontSize: 11, fontFamily: T.font.mono, background: T.greenGlow, padding: "2px 8px", borderRadius: T.radius.sm, color: T.green, border: `1px solid ${T.greenDim}` }}>
                            * (全局可用)
                          </span>
                        )}
                        {g.scopes.map(s => (
                          <span key={s} style={{ fontSize: 11, fontFamily: T.font.mono, background: T.bg4, padding: "2px 8px", borderRadius: T.radius.sm, color: T.text2, border: `1px solid ${T.border1}` }}>
                            {s}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </Section>
          );
        })()}

        {/* MCP Tools */}
        {mcps.length > 0 && (
          <Section title={`MCP 工具 (${mcps.length})`} icon={Icons.server(14, T.purple)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {mcps.map(t => (
                <div key={t.spec}
                  onClick={() => t.tools[0] && navigate(`/tools/${t.tools[0].id}`)}
                  style={{ display: "flex", alignItems: "center", padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`, gap: 16, cursor: t.tools[0] ? "pointer" : "default", transition: "all 0.15s" }}
                  onMouseEnter={(e) => { if (t.tools[0]) e.currentTarget.style.borderColor = T.border2; }}
                  onMouseLeave={(e) => { if (t.tools[0]) e.currentTarget.style.borderColor = T.border1; }}
                >
                  <div style={{ display: "flex", alignItems: "center", width: 24, justifyContent: "center" }}>
                    {getStatusIcon(t.readyStatus)}
                  </div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ fontFamily: T.font.mono, fontSize: 13, color: T.text0 }}>{t.spec}</span>
                    {t.type === 'mcp' ? (
                      <span style={{ fontSize: 12, color: T.text2 }}>{t.tools[0]?.name || "未知 MCP 工具"}</span>
                    ) : (
                      <span style={{ fontSize: 12, color: T.text2 }}>未注册</span>
                    )}
                    <span style={{ fontSize: 11, padding: "2px 8px", background: T.purple + "15", color: T.purple, borderRadius: T.radius.sm, fontWeight: 500 }}>MCP</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    {t.readyStatus === 'not_configured' ? (
                      <span style={{ fontSize: 12, color: T.red, fontWeight: 500 }}>未注册 MCP Server</span>
                    ) : (
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {t.servers.map(s => (
                          <span key={s.id} style={{ display: "flex", alignItems: "center", gap: 6, background: T.bg4, padding: "4px 10px", borderRadius: T.radius.sm, fontSize: 12, color: T.text1 }}>
                            {s.name}
                            <span style={{ color: s.status === 'connected' ? T.green : T.red, fontSize: 10 }}>●</span>
                          </span>
                        ))}
                      </div>
                    )}
                    {(t.readyStatus === 'disconnected' || t.readyStatus === 'not_configured') && (
                      <div
                        onClick={(e) => { e.stopPropagation(); navigate("/tools"); }}
                        style={{ fontSize: 12, color: T.blue, cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = 0.8}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = 1}
                      >
                        [配置 MCP →]
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Unknown Tools */}
        {unknowns.length > 0 && (
          <Section title={`未能解析 (${unknowns.length})`} icon={Icons.alertTriangle(14, T.red)}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {unknowns.map(t => (
                <div key={t.spec} style={{ display: "flex", alignItems: "center", padding: "12px 16px", background: T.bg3, borderRadius: T.radius.md, border: `1px solid ${T.border1}`, gap: 16 }}>
                  <div style={{ display: "flex", alignItems: "center", width: 24, justifyContent: "center" }}>
                    {getStatusIcon(t.readyStatus)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontFamily: T.font.mono, fontSize: 13, color: T.text0 }}>{t.spec}</span>
                  </div>
                  <div style={{ fontSize: 12, color: T.red }}>
                    (无法匹配任何已注册工具)
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}
      </div>
    );
  };

  const tabContent = {
    overview: renderOverview,
    skillmd: renderSkillMd,
    package: renderPackage,
    dependencies: renderDependencies,
    versions: renderVersions,
    review: renderReview,
    evolution: renderEvolution,
    tools: renderToolReadiness,
  };

  const renderDiffModal = () => {
    if (!diffModal.open) return null;
    const lines = getMockDiff(diffSelectedFile, diffModal.v1, diffModal.v2);

    return (
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)",
        zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center",
        padding: 40, animation: "fadeUp 0.3s ease"
      }}>
        <div style={{
          width: "100%", maxWidth: 1000, background: T.bg2, borderRadius: T.radius.xl,
          boxShadow: "0 20px 25px -5px rgba(0,0,0,0.2), 0 10px 10px -5px rgba(0,0,0,0.1)", overflow: "hidden", display: "flex", flexDirection: "column",
        }}>
          {/* Header */}
          <div style={{
            padding: "16px 24px", borderBottom: `1px solid ${T.border1}`,
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: T.bg1
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: T.text0 }}>版本差异对比</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: T.bg3, padding: "2px 10px", borderRadius: T.radius.full }}>
                <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3 }}>{diffModal.v1 || 'initial'}</span>
                {Icons.chevRight(10, T.text3)}
                <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.blue, fontWeight: 700 }}>{diffModal.v2}</span>
              </div>
            </div>
            <div
              onClick={closeDiff}
              style={{ cursor: "pointer", color: T.text3, transition: "color 0.1s" }}
              onMouseEnter={e => e.currentTarget.style.color = T.text1}
              onMouseLeave={e => e.currentTarget.style.color = T.text3}
            >
              {Icons.x(20)}
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: 24 }}>
            <DiffViewer
              filenames={diffFiles}
              selectedFile={diffSelectedFile}
              onSelectFile={setDiffSelectedFile}
              diffLines={lines}
              v1={diffModal.v1}
              v2={diffModal.v2}
            />
          </div>

          {/* Footer */}
          <div style={{
            padding: "16px 24px", borderTop: `1px solid ${T.border1}`,
            display: "flex", justifyContent: "flex-end", gap: 12, background: T.bg1
          }}>
            <Btn onClick={closeDiff}>取消</Btn>
            <Btn primary onClick={closeDiff}>完成查看</Btn>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ animation: "fadeUp 0.4s ease" }}>
      {renderDiffModal()}
      {/* Back button */}
      <div
        onClick={() => navigate("/skills")}
        style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontSize: 13, color: T.text3, cursor: "pointer", marginBottom: 18,
          transition: "color 0.15s",
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = T.blue}
        onMouseLeave={(e) => e.currentTarget.style.color = T.text3}
      >
        {Icons.arrowLeft(16)} 返回 Skill 列表
      </div>

      {/* Header */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "flex-start",
        marginBottom: 24,
      }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
          <div style={{
            width: 48, height: 48, borderRadius: T.radius.lg, flexShrink: 0,
            background: skill.color + "15",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            {Icons.puzzle(22, skill.color)}
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: T.text0, letterSpacing: "-0.03em" }}>
                {skill.name}
              </h1>

              {/* Live Version Badge */}
              {skill.liveVersion ? (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, padding: "2px 8px", background: T.greenGlow, color: T.green, borderRadius: T.radius.sm, border: `1px solid ${T.greenDim}`, fontFamily: T.font.mono }}>
                  ● Live {skill.liveVersion}
                </span>
              ) : (
                <span style={{ fontSize: 11, fontFamily: T.font.mono, color: T.text3, padding: "2px 8px", background: T.bg3, borderRadius: T.radius.sm }}>
                  v{skill.version}
                </span>
              )}

              {/* Pending Version Badge */}
              {skill.pendingVersion && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, padding: "2px 8px", background: T.yellowGlow, color: T.yellow, borderRadius: T.radius.sm, border: `1px solid ${T.yellowDim}`, fontFamily: T.font.mono, cursor: "pointer" }} onClick={() => setActiveTab("versions")}>
                  {Icons.gitPullRequest(10, T.yellow)} 审核中 {skill.pendingVersion} ↗
                </span>
              )}

              <RiskBadge level={skill.risk} />
              <SourceBadge source={skill.source} />
            </div>
            <p style={{ fontSize: 13, color: T.text3, marginTop: 4 }}>
              {skill.author} · 更新于 {skill.updated} · {skill.executions.toLocaleString()} 次执行
            </p>
          </div>
        </div>

        <Btn onClick={() => { }}>
          {Icons.settings(14)} 编辑
        </Btn>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 0, marginBottom: 20,
        borderBottom: `1px solid ${T.border1}`,
      }}>
        {dynamicTabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "10px 18px", border: "none", cursor: "pointer",
                background: "transparent",
                color: active ? T.blue : T.text3,
                fontSize: 13, fontWeight: active ? 600 : 400,
                fontFamily: T.font.sans, transition: "all 0.15s",
                borderBottom: `2px solid ${active ? T.blue : "transparent"}`,
                marginBottom: -1,
              }}
            >
              {tab.icon(14, active ? T.blue : T.text3)}
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div>
        {tabContent[activeTab]?.()}
      </div>
    </div>
  );
}
