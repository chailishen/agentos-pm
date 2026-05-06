import { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { useSearchParams, useNavigate } from 'react-router-dom';
import T from '../styles/tokens';
import Icons from '../components/Icons';
import ReadmeRaw from '../../../README.md?raw';
import changelogData from 'virtual:git-changelog';

// 加载所有 docs 目录下的 markdown 文件
const docFiles = import.meta.glob('../../../docs/*.md', { query: '?raw', eager: true });

// Changelog helper functions
const formatDate = (dateString) => {
    try {
        const d = new Date(dateString);
        return new Intl.DateTimeFormat('zh-CN', {
            year: 'numeric', month: '2-digit', day: '2-digit',
            hour: '2-digit', minute: '2-digit'
        }).format(d);
    } catch (e) {
        return dateString;
    }
};

const extractSubject = (subject) => {
    return subject;
};

const parseBody = (bodyStr) => {
    if (!bodyStr) return [];
    const lines = bodyStr.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    return lines;
};

export default function DocsPage() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [docList, setDocList] = useState([]);

    const [isMobile, setIsMobile] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // get current active doc from URL, default to 'readme'
    const activeDoc = searchParams.get('id') || 'readme';

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
            if (window.innerWidth > 768) {
                setSidebarOpen(false);
            }
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        document.title = "产品文档 - AgentOS";

        // 构建文档列表
        const list = [
            { id: 'readme', title: '产品介绍', content: ReadmeRaw }
        ];

        // 解析其他文档
        for (const path in docFiles) {
            const filename = path.split('/').pop().replace('.md', '');
            const formattedTitle = filename.split('-').map(word =>
                word.charAt(0).toUpperCase() + word.slice(1)
            ).join(' ');

            list.push({
                id: filename,
                title: formattedTitle,
                content: docFiles[path].default || docFiles[path]
            });
        }

        setDocList(list);
    }, []);

    const handleDocClick = (id) => {
        setSearchParams({ id });
        if (isMobile) setSidebarOpen(false);
    };

    const activeContent = docList.find(d => d.id === activeDoc)?.content || '';

    // 获取最新版本信息
    const latestLog = changelogData && changelogData.length > 0 ? changelogData[0] : null;

    return (
        <div style={{ display: 'flex', height: '100vh', width: '100vw', background: T.bg0, color: T.text0, fontFamily: T.font.sans }}>
            {/* ─── Mobile Sidebar Overlay ─── */}
            {isMobile && sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    style={{
                        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
                        zIndex: 40, backdropFilter: 'blur(2px)'
                    }}
                />
            )}

            {/* ─── Sidebar ─── */}
            <div style={{
                width: 260, borderRight: `1px solid ${T.border1}`, display: 'flex', flexDirection: 'column',
                background: T.bg0, flexShrink: 0,
                ...(isMobile ? {
                    position: 'fixed',
                    left: sidebarOpen ? 0 : -260,
                    top: 0,
                    bottom: 0,
                    zIndex: 50,
                    transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: sidebarOpen ? '4px 0 24px rgba(0,0,0,0.1)' : 'none'
                } : {})
            }}>
                {/* Header */}
                <div style={{ padding: "16px 20px", borderBottom: `1px solid ${T.border1}`, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                        width: 32, height: 32, borderRadius: 8,
                        background: `linear-gradient(135deg, ${T.purple}, #8B5CF6)`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: `0 0 16px rgba(139, 92, 246, 0.4)`
                    }}>
                        {Icons.book ? Icons.book(16, "#fff") : Icons.file(16, "#fff")}
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>文档中心</div>
                </div>

                {/* Links list */}
                <div style={{ flex: 1, overflowY: "auto", padding: "12px 10px" }}>
                    <button
                        onClick={() => navigate('/dashboard')}
                        style={{
                            display: "flex", alignItems: "center", gap: 8,
                            padding: "8px 10px", borderRadius: T.radius.md,
                            border: `1px solid ${T.border1}`, cursor: "pointer", textAlign: "left",
                            background: T.bg1,
                            color: T.text2,
                            fontWeight: 500,
                            transition: "all 0.15s", fontSize: 13,
                            marginBottom: 20, width: "100%"
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = T.bg2; e.currentTarget.style.color = T.text1; }}
                        onMouseLeave={e => { e.currentTarget.style.background = T.bg1; e.currentTarget.style.color = T.text2; }}
                        title="返回工作台"
                    >
                        {Icons.chevLeft ? Icons.chevLeft(14, "currentColor") : null}
                        <span>返回工作台</span>
                    </button>

                    <div style={{ fontSize: 12, fontWeight: 600, color: T.text3, marginBottom: 8, paddingLeft: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        目录
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {docList.map(doc => {
                            const isActive = activeDoc === doc.id;
                            return (
                                <button
                                    key={doc.id}
                                    onClick={() => handleDocClick(doc.id)}
                                    style={{
                                        display: "flex", alignItems: "center", gap: 8,
                                        padding: "8px 10px", borderRadius: T.radius.md,
                                        border: "none", cursor: "pointer", textAlign: "left",
                                        background: isActive ? T.blueDim : "transparent",
                                        color: isActive ? T.blue : T.text2,
                                        fontWeight: isActive ? 600 : 400,
                                        transition: "all 0.15s", fontSize: 13
                                    }}
                                    onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = T.bg2; e.currentTarget.style.color = T.text1; } }}
                                    onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = T.text2; } }}
                                >
                                    {Icons.file ? Icons.file(14, isActive ? T.blue : "currentColor") : null}
                                    <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                        {doc.title}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer Link: Changelog */}
                <div style={{ padding: "16px", borderTop: `1px solid ${T.border1}` }}>
                    <button
                        onClick={() => handleDocClick('changelog')}
                        style={{
                            width: "100%",
                            display: "flex", alignItems: "flex-start", gap: 10,
                            padding: "10px 12px", borderRadius: T.radius.md,
                            textDecoration: "none", color: activeDoc === 'changelog' ? T.blue : T.text2,
                            fontWeight: activeDoc === 'changelog' ? 600 : 500, transition: "all 0.15s", fontSize: 13,
                            position: "relative", textAlign: 'left',
                            background: activeDoc === 'changelog' ? T.blueDim : T.bg1,
                            border: `1px solid ${activeDoc === 'changelog' ? T.blueDim : T.border1}`,
                            cursor: "pointer"
                        }}
                        onMouseEnter={e => { if (activeDoc !== 'changelog') { e.currentTarget.style.background = T.bg2; e.currentTarget.style.color = T.text0; e.currentTarget.style.borderColor = T.border2; } }}
                        onMouseLeave={e => { if (activeDoc !== 'changelog') { e.currentTarget.style.background = T.bg1; e.currentTarget.style.color = T.text2; e.currentTarget.style.borderColor = T.border1; } }}
                    >
                        <div style={{ marginTop: 2 }}>
                            {Icons.clock ? Icons.clock(14, activeDoc === 'changelog' ? T.blue : "currentColor") : null}
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                            <span>版本更新日志</span>
                            {latestLog && (
                                <span style={{ fontSize: 11, color: activeDoc === 'changelog' ? T.blue : T.text3, fontWeight: 400, marginTop: 4, fontFamily: T.font.mono }}>
                                    v{latestLog.hash.substring(0, 7)} ({new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(latestLog.date)).replace(/\//g, '-')})
                                </span>
                            )}
                        </div>

                        {/* 红点提醒 */}
                        {activeDoc !== 'changelog' && (
                            <div style={{
                                position: "absolute",
                                top: -4,
                                right: -4,
                                width: 8,
                                height: 8,
                                borderRadius: "50%",
                                background: "#EF4444",
                                boxShadow: "0 0 0 2px " + T.bg0
                            }} />
                        )}
                    </button>
                </div>
            </div>

            {/* ─── Main Content ─── */}
            <div style={{ flex: 1, overflowY: "auto", display: 'flex', flexDirection: 'column' }}>
                {/* Mobile Header */}
                {isMobile && (
                    <div style={{
                        padding: '12px 20px', borderBottom: `1px solid ${T.border1}`,
                        display: 'flex', alignItems: 'center', background: T.bg0,
                        position: 'sticky', top: 0, zIndex: 10
                    }}>
                        <button
                            onClick={() => setSidebarOpen(true)}
                            style={{
                                background: 'transparent', border: 'none', padding: '4px',
                                cursor: 'pointer', display: 'flex', alignItems: 'center',
                                color: T.text1, marginRight: 12, borderRadius: T.radius.md
                            }}
                        >
                            {Icons.menu ? Icons.menu(20) : null}
                        </button>
                        <div style={{ fontSize: 16, fontWeight: 600, color: T.text0 }}>
                            {activeDoc === 'changelog' ? '版本更新日志' : '文档中心'}
                        </div>
                    </div>
                )}

                <div style={{ padding: isMobile ? "20px" : "40px", flex: 1 }}>
                    <div style={{ maxWidth: 860, margin: "0 auto" }}>
                        {activeDoc === 'changelog' ? (
                            /* Changelog View */
                            <div>
                                {/* Header */}
                                <div style={{
                                    display: "flex", alignItems: "center", justifyContent: "space-between",
                                    marginBottom: 24
                                }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                        <div style={{
                                            width: 40, height: 40, borderRadius: T.radius.md,
                                            background: `linear-gradient(135deg, ${T.blue}, #2563EB)`,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            boxShadow: `0 0 20px ${T.blueGlow}`
                                        }}>
                                            {Icons.clock(20, "#fff")}
                                        </div>
                                        <div>
                                            <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, margin: 0, color: T.text0, letterSpacing: "-0.02em" }}>
                                                版本更新日志
                                            </h1>
                                            <p style={{ fontSize: 13, color: T.text3, margin: "4px 0 0 0" }}>
                                                平台版本迭代及更新日志
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Timeline */}
                                {changelogData && changelogData.length > 0 ? (
                                    <div style={{ position: 'relative', paddingLeft: isMobile ? 12 : 24 }}>
                                        {/* Timeline track */}
                                        <div style={{
                                            position: 'absolute', left: 3, top: 12, bottom: 0, width: 2,
                                            background: `linear-gradient(to bottom, ${T.blue} 0%, ${T.border1} 20%)`
                                        }} />

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                                            {changelogData.map((log, index) => {
                                                const bodyLines = parseBody(log.body);

                                                return (
                                                    <div key={log.hash} style={{ position: 'relative' }}>
                                                        {/* Timeline dot */}
                                                        <div style={{
                                                            position: 'absolute', left: -25, top: 6, width: 10, height: 10,
                                                            borderRadius: '50%', background: index === 0 ? T.blue : T.border2,
                                                            border: `2px solid ${T.bg0}`, zIndex: 2,
                                                            boxShadow: index === 0 ? `0 0 8px ${T.blueGlow}` : 'none'
                                                        }} />

                                                        {/* Content Card */}
                                                        <div style={{
                                                            background: T.bg2, border: `1px solid ${index === 0 ? T.blueDim : T.border1}`,
                                                            borderRadius: T.radius.lg, padding: isMobile ? 16 : 20,
                                                            transition: "transform 0.2s, box-shadow 0.2s"
                                                        }}>
                                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
                                                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                                                    <h3 style={{ fontSize: 16, fontWeight: 600, color: T.text0, margin: 0, lineHeight: 1.4 }}>
                                                                        {extractSubject(log.subject)}
                                                                    </h3>
                                                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: T.text3, fontFamily: T.font.mono }}>
                                                                        <a
                                                                            href={`https://github.com/AnsonCode/agentos/commit/${log.hash}`}
                                                                            target="_blank"
                                                                            rel="noopener noreferrer"
                                                                            style={{
                                                                                display: 'flex', alignItems: 'center', gap: 4,
                                                                                color: T.text3, textDecoration: 'none', transition: 'color 0.15s'
                                                                            }}
                                                                            onMouseEnter={e => e.currentTarget.style.color = T.blue}
                                                                            onMouseLeave={e => e.currentTarget.style.color = T.text3}
                                                                        >
                                                                            {Icons.gitCommit ? Icons.gitCommit(12) : Icons.terminal(12)}
                                                                            {log.hash.substring(0, 7)}
                                                                        </a>
                                                                    </div>
                                                                </div>
                                                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: index === 0 ? T.blue : T.text3, background: index === 0 ? `rgba(59, 130, 246, 0.1)` : T.bg3, padding: "4px 10px", borderRadius: 999, fontWeight: 500 }}>
                                                                    {formatDate(log.date)}
                                                                </div>
                                                            </div>

                                                            {bodyLines.length > 0 && (
                                                                <div style={{
                                                                    background: T.bg1, borderRadius: T.radius.md, padding: "12px 16px",
                                                                    border: `1px solid ${T.border1}`, fontSize: 13, color: T.text2, lineHeight: 1.6
                                                                }}>
                                                                    <ul style={{ margin: 0, paddingLeft: 18, listStyleType: "circle" }}>
                                                                        {bodyLines.map((line, i) => (
                                                                            <li key={i} style={{ marginBottom: i !== bodyLines.length - 1 ? 6 : 0 }}>
                                                                                {line}
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{
                                        padding: 40, textAlign: "center", border: `1px dashed ${T.border1}`,
                                        borderRadius: T.radius.lg, color: T.text3
                                    }}>
                                        <div style={{ display: "inline-flex", padding: 16, background: T.bg2, borderRadius: "50%", marginBottom: 16 }}>
                                            {Icons.info(24, T.text3)}
                                        </div>
                                        <div style={{ fontSize: 14, fontWeight: 500, color: T.text2 }}>没有找到相关的版本合并记录</div>
                                        <div style={{ fontSize: 13, marginTop: 4 }}>此页面展示 main 分支上的所有提交记录。</div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* Markdown Docs View */
                            <>
                                <style>{`
                                .markdown-body {
                                color: ${T.text0};
                                font-family: ${T.font.sans};
                                line-height: 1.6;
                                font-size: ${isMobile ? '14px' : '15px'};
                                }
                                .markdown-body h1 { font-size: 2em; padding-bottom: 0.3em; border-bottom: 1px solid ${T.border1}; margin-top: 24px; margin-bottom: 16px; font-weight: 600; line-height: 1.25; }
                                .markdown-body h2 { font-size: 1.5em; padding-bottom: 0.3em; border-bottom: 1px solid ${T.border1}; margin-top: 24px; margin-bottom: 16px; font-weight: 600; line-height: 1.25; }
                                .markdown-body h3 { font-size: 1.25em; margin-top: 24px; margin-bottom: 16px; font-weight: 600; line-height: 1.25; }
                                .markdown-body h4 { font-size: 1em; margin-top: 24px; margin-bottom: 16px; font-weight: 600; line-height: 1.25; }
                                .markdown-body p { margin-top: 0; margin-bottom: 16px; }
                                .markdown-body a { color: ${T.blue}; text-decoration: none; }
                                .markdown-body a:hover { text-decoration: underline; }
                                .markdown-body ul, .markdown-body ol { margin-top: 0; margin-bottom: 16px; padding-left: 2em; }
                                .markdown-body li { margin-top: 0.25em; }
                                .markdown-body blockquote { margin: 0 0 16px 0; padding: 0 1em; color: ${T.text3}; border-left: 0.25em solid ${T.border2}; }
                                .markdown-body pre { background: ${T.bg2}; padding: ${isMobile ? '12px' : '16px'}; overflow: auto; border-radius: ${T.radius.md}; border: 1px solid ${T.border1}; line-height: 1.45; }
                                .markdown-body code { font-family: ${T.font.mono}; font-size: 85%; background: ${T.bg2}; padding: 0.2em 0.4em; border-radius: 3px; }
                                .markdown-body pre code { background: transparent; padding: 0; border-radius: 0; font-size: 100%; white-space: pre; }
                                .markdown-body table { border-spacing: 0; border-collapse: collapse; margin-top: 0; margin-bottom: 16px; width: 100%; overflow: auto; }
                                .markdown-body table th { font-weight: 600; }
                                .markdown-body table th, .markdown-body table td { padding: 6px 13px; border: 1px solid ${T.border1}; }
                                .markdown-body table tr { background-color: ${T.bg0}; border-top: 1px solid ${T.border1}; }
                                .markdown-body table tr:nth-child(2n) { background-color: ${T.bg1}; }
                                .markdown-body img { max-width: 100%; box-sizing: content-box; background-color: transparent; }
                                .markdown-body hr { height: 0.25em; padding: 0; margin: 24px 0; background-color: ${T.border2}; border: 0; }
                            `}</style>
                                <div className="markdown-body">
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        rehypePlugins={[rehypeRaw]}
                                    >
                                        {activeContent}
                                    </ReactMarkdown>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
