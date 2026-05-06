import { useState } from "react";
import T from "../../../styles/tokens";
import Icons from "../../../components/Icons";
import { Badge } from "../../../components/Badge";
import Btn from "../../../components/Button";
import InputField from "../../../components/InputField";
import { Card, SectionLabel, SubTabBar } from "./shared";
import { MEMORY_STRATEGIES, DEFAULT_MEMORY_STRATEGY, MEMORY_GIT_HISTORY } from "../../../data/agents";

export default function AgentMemoryTab({ agent, memoryData }) {
  const [subTab, setSubTab] = useState("files");
  const [selectedMemFile, setSelectedMemFile] = useState(memoryData.previewFile);
  const strategy = MEMORY_STRATEGIES[agent.id] || DEFAULT_MEMORY_STRATEGY;
  const gitHistory = MEMORY_GIT_HISTORY[agent.id] || [];

  // Strategy form state
  const [updateMode, setUpdateMode] = useState(strategy.updateMode);
  const [autoCommit, setAutoCommit] = useState(strategy.versionControl.autoCommit);
  const [compressionEnabled, setCompressionEnabled] = useState(strategy.compression.enabled);
  const updateModeLabels = {
    incremental: "增量追加",
    full_rewrite: "全量重写",
    diff_sync: "差异同步",
  };
  const updateModeDescriptions = {
    incremental: "将新内容追加到现有记忆文件",
    full_rewrite: "每次任务后用最新状态重写记忆文件",
    diff_sync: "计算并应用差异，精确追踪变更",
  };
  const compressionMethodLabels = {
    summary: "摘要压缩",
    key_extraction: "关键点提取",
    dedup: "去重",
  };
  const commitAuthorLabels = {
    agent: "智能体",
    system: "系统",
    user: "用户",
  };

  const subTabs = [
    { id: "files", label: "文件", icon: Icons.folder },
    { id: "settings", label: "设置", icon: Icons.settings },
    { id: "history", label: "历史", icon: Icons.clock },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Memory overview stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {[
          { label: "存储卷路径", value: memoryData.volumePath, icon: Icons.folder, color: T.yellow },
          { label: "文件总数", value: memoryData.fileCount, icon: Icons.file, color: T.blue },
          { label: "总大小", value: memoryData.totalSize, icon: Icons.db, color: T.purple },
          { label: "最后更新", value: memoryData.lastUpdated, icon: Icons.clock, color: T.green },
        ].map((s, i) => (
          <Card key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 40, height: 40, borderRadius: T.radius.md,
              background: s.color + "15", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              {s.icon(18, s.color)}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 11, color: T.text3 }}>{s.label}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: T.text0, fontFamily: T.font.mono }}>{s.value}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Sub-tab navigation */}
      <SubTabBar tabs={subTabs} active={subTab} onChange={setSubTab} />

      {/* ── Files sub-tab ── */}
      {subTab === "files" && (
        <>
          {memoryData.fileCount === 0 ? (
            <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 48 }}>
              {Icons.brain(48, T.text3)}
              <div style={{ fontSize: 15, color: T.text1, fontWeight: 600 }}>暂无记忆文件</div>
              <div style={{ fontSize: 12, color: T.text3, textAlign: "center", maxWidth: 400 }}>
                当前智能体尚未创建记忆文件。随着任务执行，系统会自动生成记忆文件。
              </div>
            </Card>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 14 }}>
              {/* File browser */}
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <div style={{
                  padding: "12px 16px", borderBottom: `1px solid ${T.border1}`,
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>记忆文件</span>
                  <Badge color={T.blue}>{memoryData.fileCount} 个文件</Badge>
                </div>
                <div style={{ maxHeight: 420, overflowY: "auto" }}>
                  {memoryData.files.map((f, i) => {
                    const isDir = f.type === "dir";
                    const isSelected = !isDir && f.name.trim() === selectedMemFile;
                    const extColors = { md: T.blue, yaml: T.yellow, json: T.green, jsonl: T.purple };
                    // Layer indicators
                    const layerMap = {
                      "sessions/": "情景记忆",
                      "knowledge/": "语义记忆",
                      "MEMORY.md": "程序性记忆",
                      "preferences.json": "语义记忆",
                      "context.yaml": "工作记忆",
                    };
                    const layer = layerMap[f.name.trim()];
                    return (
                      <div
                        key={i}
                        onClick={() => { if (!isDir) setSelectedMemFile(f.name.trim()); }}
                        style={{
                          display: "flex", alignItems: "center", gap: 8,
                          padding: "8px 14px",
                          background: isSelected ? T.blue + "12" : "transparent",
                          borderLeft: isSelected ? `2px solid ${T.blue}` : "2px solid transparent",
                          cursor: isDir ? "default" : "pointer",
                          transition: "all 0.12s",
                          borderBottom: `1px solid ${T.border1}08`,
                        }}
                      >
                        {isDir
                          ? Icons.folderOpen(14, T.yellow)
                          : Icons.file(14, extColors[f.ext] || T.text3)
                        }
                        <span style={{
                          flex: 1, fontSize: 12, fontFamily: T.font.mono,
                          color: isDir ? T.yellow : (isSelected ? T.text0 : T.text1),
                          fontWeight: isSelected ? 600 : 400,
                        }}>
                          {f.name.trim()}
                        </span>
                        {layer && (
                          <span style={{
                            fontSize: 9, padding: "1px 5px", borderRadius: 3,
                            background: T.bg4, color: T.text3, fontWeight: 500,
                          }}>{layer}</span>
                        )}
                        <span style={{ fontSize: 10, color: T.text3, fontFamily: T.font.mono }}>
                          {f.size}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </Card>

              {/* File preview */}
              <Card style={{ padding: 0, overflow: "hidden" }}>
                <div style={{
                  padding: "12px 16px", borderBottom: `1px solid ${T.border1}`,
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {Icons.file(14, T.blue)}
                    <span style={{ fontSize: 13, fontWeight: 600, color: T.text0, fontFamily: T.font.mono }}>
                      {selectedMemFile || "请选择文件"}
                    </span>
                  </div>
                  {selectedMemFile && (
                    <div style={{ display: "flex", gap: 6 }}>
                      <Btn small onClick={() => {}}>{Icons.copy(12, T.text2)} 复制</Btn>
                      <Btn small onClick={() => {}}>{Icons.download(12, T.text2)} 下载</Btn>
                    </div>
                  )}
                </div>
                <div style={{
                  padding: "16px 20px", minHeight: 300, maxHeight: 420, overflowY: "auto",
                  background: T.bg1, fontFamily: T.font.mono, fontSize: 12,
                  lineHeight: 1.8, color: T.text1, whiteSpace: "pre-wrap",
                }}>
                  {memoryData.previewContent ? (
                    memoryData.previewContent.split("\n").map((line, i) => {
                      let style = { color: T.text1 };
                      if (line.startsWith("# ")) style = { color: T.blue, fontWeight: 700, fontSize: 14 };
                      else if (line.startsWith("## ")) style = { color: T.purple, fontWeight: 600, fontSize: 13 };
                      return <div key={i} style={style}>{line}</div>;
                    })
                  ) : (
                    <div style={{ color: T.text3, fontStyle: "italic" }}>选择文件后可预览内容</div>
                  )}
                </div>
              </Card>
            </div>
          )}

          {/* Memory info note */}
          {memoryData.fileCount > 0 && (
            <Card style={{ display: "flex", alignItems: "flex-start", gap: 12, background: T.bg2 }}>
              {Icons.info(16, T.blue)}
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 12, color: T.text1, fontWeight: 600 }}>关于智能体记忆</span>
                <span style={{ fontSize: 11, color: T.text3, lineHeight: 1.6 }}>
                  记忆文件存储在持久化卷挂载路径 <span style={{ fontFamily: T.font.mono, color: T.text2 }}>{memoryData.volumePath}</span>。
                  文件在容器重启和重建后仍会保留。4 层记忆架构为：工作记忆（会话内）→ 情景记忆（跨会话历史）→ 语义记忆（知识库）→ 程序性记忆（技能与模式）。
                </span>
              </div>
            </Card>
          )}
        </>
      )}

      {/* ── Settings sub-tab ── */}
      {subTab === "settings" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 640 }}>
          {/* Update Strategy */}
          <Card>
            <SectionLabel>更新策略</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: T.text2 }}>更新模式</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {["incremental", "full_rewrite", "diff_sync"].map(mode => (
                    <button key={mode} onClick={() => setUpdateMode(mode)} style={{
                      padding: "6px 14px", borderRadius: T.radius.md, border: `1px solid ${updateMode === mode ? T.blue : T.border2}`,
                      background: updateMode === mode ? T.blue + "18" : T.bg3, color: updateMode === mode ? T.blue : T.text2,
                      fontSize: 12, cursor: "pointer", fontFamily: T.font.sans, fontWeight: 500,
                    }}>
                      {updateModeLabels[mode] || mode.replace("_", " ")}
                    </button>
                  ))}
                </div>
                <span style={{ fontSize: 11, color: T.text3 }}>
                  {updateModeDescriptions[updateMode] || "计算并应用差异，精确追踪变更"}
                </span>
              </div>
            </div>
          </Card>

          {/* Version Control */}
          <Card>
            <SectionLabel>版本控制（Git）</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
              }}>
                <div>
                  <div style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>自动提交</div>
                  <div style={{ fontSize: 11, color: T.text3 }}>每次任务后自动提交记忆变更</div>
                </div>
                <button onClick={() => setAutoCommit(!autoCommit)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                  {autoCommit ? Icons.toggleOn(24, T.green) : Icons.toggleOff(24, T.text3)}
                </button>
              </div>
              <InputField label="最大版本数" value={String(strategy.versionControl.maxVersions)} onChange={() => {}} mono />
            </div>
          </Card>

          {/* Compression */}
          <Card>
            <SectionLabel>压缩</SectionLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "10px 14px", background: T.bg3, borderRadius: T.radius.md,
              }}>
                <div>
                  <div style={{ fontSize: 13, color: T.text0, fontWeight: 600 }}>启用压缩</div>
                  <div style={{ fontSize: 11, color: T.text3 }}>自动压缩旧的情景记忆条目</div>
                </div>
                <button onClick={() => setCompressionEnabled(!compressionEnabled)} style={{ background: "none", border: "none", cursor: "pointer" }}>
                  {compressionEnabled ? Icons.toggleOn(24, T.green) : Icons.toggleOff(24, T.text3)}
                </button>
              </div>
              {compressionEnabled && (
                <div style={{ display: "flex", gap: 16 }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 12, fontWeight: 500, color: T.text2, marginBottom: 6, display: "block" }}>方法</label>
                    <div style={{ display: "flex", gap: 6 }}>
                      {["summary", "key_extraction", "dedup"].map(m => (
                        <Badge key={m} color={strategy.compression.method === m ? T.blue : T.text3}>
                          {compressionMethodLabels[m] || m}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <InputField label="阈值" value={strategy.compression.threshold} onChange={() => {}} mono />
                </div>
              )}
            </div>
          </Card>

          {/* Retention */}
          <Card>
            <SectionLabel>保留策略</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <InputField label="情景记忆（天）" value={String(strategy.retention.episodicDays)} onChange={() => {}} mono />
              <InputField label="会话日志（天）" value={String(strategy.retention.sessionLogDays)} onChange={() => {}} mono />
            </div>
          </Card>

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Btn primary onClick={() => {}}>保存记忆设置</Btn>
          </div>
        </div>
      )}

      {/* ── History sub-tab ── */}
      {subTab === "history" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {gitHistory.length === 0 ? (
            <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: 48 }}>
              {Icons.clock(48, T.text3)}
              <div style={{ fontSize: 15, color: T.text1, fontWeight: 600 }}>暂无版本历史</div>
              <div style={{ fontSize: 12, color: T.text3, textAlign: "center", maxWidth: 400 }}>
                在“设置”页签启用 Git 版本控制后，可开始追踪记忆变更。
              </div>
            </Card>
          ) : (
            <Card style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border1}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: T.text0 }}>记忆版本历史</span>
                <Badge color={T.blue}>{gitHistory.length} 次提交</Badge>
              </div>
              <div>
                {gitHistory.map((commit, i) => (
                  <div key={commit.hash} style={{
                    display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 20px",
                    borderBottom: i < gitHistory.length - 1 ? `1px solid ${T.border1A08}` : "none",
                    background: i % 2 === 0 ? "transparent" : T.bg3A30,
                  }}>
                    {/* Commit dot & line */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 4 }}>
                      <div style={{ width: 10, height: 10, borderRadius: "50%", background: i === 0 ? T.blue : T.text3, flexShrink: 0 }} />
                      {i < gitHistory.length - 1 && <div style={{ width: 2, height: 30, background: T.border2, marginTop: 4 }} />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontFamily: T.font.mono, fontSize: 12, color: T.blue, fontWeight: 600 }}>{commit.hash}</span>
                        <Badge color={commit.author === "agent" ? T.purple : commit.author === "system" ? T.text3 : T.green}>
                          {commitAuthorLabels[commit.author] || commit.author}
                        </Badge>
                        <span style={{ fontSize: 11, color: T.text3, fontFamily: T.font.mono }}>{commit.timestamp}</span>
                      </div>
                      <div style={{ fontSize: 13, color: T.text1, marginBottom: 6 }}>{commit.message}</div>
                      <div style={{ display: "flex", gap: 12, fontSize: 11 }}>
                        <span style={{ color: T.text3 }}>{commit.filesChanged} 个文件</span>
                        <span style={{ color: T.green }}>+{commit.additions}</span>
                        <span style={{ color: T.red }}>-{commit.deletions}</span>
                        {i === 0 && (
                          <Btn small onClick={() => {}} style={{ padding: "2px 8px", fontSize: 10 }}>
                            {Icons.eye(10, T.text2)} 查看差异
                          </Btn>
                        )}
                      </div>
                    </div>
                    <Btn small onClick={() => {}} style={{ fontSize: 10, padding: "3px 8px" }}>
                      {Icons.refresh(10, T.text2)} 恢复
                    </Btn>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
