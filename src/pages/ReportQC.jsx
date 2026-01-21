import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity,
    FileText,
    AlertCircle,
    Search,
    ChevronRight,
    CheckCircle,
    Shield,
    Zap,
    Info,
    RefreshCw
} from 'lucide-react';

const ORIGINAL_REPORT_MARKDOWN = `### 所见：
脑实质内未见明显异常密度影，脑室系统未见明显变形及移位，脑沟、脑裂显示可，中线结构居中。
胸廓对称，双肺纹理增多，双肺野透亮度增强，各段支气管通畅。**右肺多发结节灶**，大者位于右肺下叶后基底段，长径约 12mm，内见小空洞，实性部分部分强化，见血管进入，边缘带毛刺，邻近胸膜肥厚，双肺下叶斑片状云絮影。气管纵隔居中，纵隔内肿大淋巴结影，心影大小形态正常。

### 结论：
1. 颅脑CT平扫未见明显异常。
2. 慢性支气管炎并肺气肿表现。
3. 右肺中叶不规则结节灶，考虑恶性结节灶。
4. 甲状腺体积增大并多发高密度结节灶。`;

const ReportQC = () => {
    // Stage Flow: waiting -> analyzing -> thinking -> finished
    const [status, setStatus] = useState('waiting');
    const [progress, setProgress] = useState(0);
    const [thinkingLog, setThinkingLog] = useState([]);
    const [reportContent, setReportContent] = useState('');
    const [appraisalData, setAppraisalData] = useState([]);
    const fileInputRef = useRef(null);

    // Timeline Configuration
    const steps = [
        { id: 'waiting', label: '准备载入', Icon: FileText },
        { id: 'analyzing', label: '特征扫描', Icon: Search },
        { id: 'thinking', label: '逻辑推理', Icon: Activity },
        { id: 'finished', label: '审计报表', Icon: CheckCircle }
    ];

    // Helper function to highlight error keywords in the report
    const highlightErrors = (text) => {
        if (!text) return null;

        // Define error keywords to highlight
        const errorKeywords = ['强化', '中叶', '高密度'];

        // Split text by lines to preserve formatting
        const lines = text.split('\n');

        return lines.map((line, lineIndex) => {
            let parts = [line];

            // For each error keyword, split and wrap
            errorKeywords.forEach(keyword => {
                const newParts = [];
                parts.forEach(part => {
                    if (typeof part === 'string') {
                        const segments = part.split(keyword);
                        segments.forEach((segment, i) => {
                            newParts.push(segment);
                            if (i < segments.length - 1) {
                                newParts.push(
                                    <span key={`${lineIndex}-${keyword}-${i}`} style={{
                                        textDecoration: 'underline',
                                        textDecorationColor: '#ef4444',
                                        textDecorationThickness: '2px',
                                        textUnderlineOffset: '3px'
                                    }}>
                                        {keyword}
                                    </span>
                                );
                            }
                        });
                    } else {
                        newParts.push(part);
                    }
                });
                parts = newParts;
            });

            return (
                <div key={lineIndex}>
                    {parts.map((part, i) =>
                        typeof part === 'string' && part.startsWith('### ') ? (
                            <h3 key={i} style={{ marginTop: '16px', marginBottom: '8px', fontWeight: 700 }}>{part.replace('### ', '')}</h3>
                        ) : typeof part === 'string' && part.includes('**') ? (
                            <span key={i}><strong>{part.replace(/\*\*/g, '')}</strong></span>
                        ) : (
                            <React.Fragment key={i}>{part}</React.Fragment>
                        )
                    )}
                </div>
            );
        });
    };

    const startAnalysisFlow = () => {
        setStatus('analyzing');
        setProgress(0);

        let p = 0;
        const interval = setInterval(() => {
            p += 4;
            if (p <= 100) {
                setProgress(p);
            }
            if (p >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    setStatus('thinking');
                }, 400);
            }
        }, 60);
    };

    const resetAnalysis = () => {
        setStatus('waiting');
        setProgress(0);
        setThinkingLog([]);
        setReportContent('');
        setAppraisalData([]);
    };

    useEffect(() => {
        let logTimer = null;
        let finishTimer = null;

        if (status === 'thinking') {
            setThinkingLog([]);
            const logs = [
                'SYS: 链接医学知识图谱...',
                'NLP: 解析临床实体关系...',
                'ERR: 检测到解剖定位偏差 (下叶 vs 中叶)',
                'ERR: 检测到密度描述矛盾 (低 vs 高)',
                'AI: 正在执行多模态一致性校验...',
                'AUDIT: 逻辑链权重计算成功',
                'DONE: 质控报表生成就绪'
            ];

            let i = 0;
            logTimer = setInterval(() => {
                if (i < logs.length) {
                    setThinkingLog(prev => [...prev, logs[i]]);
                    i++;
                } else {
                    clearInterval(logTimer);
                    logTimer = null;

                    // Final transition to finished - batch all state updates
                    finishTimer = setTimeout(() => {
                        setReportContent(ORIGINAL_REPORT_MARKDOWN);
                        setAppraisalData([
                            { id: 1, type: '严重', deviation: '检查项目与结果矛盾', evaluation: '标题注明为“CT平扫”，但内容出现“强化”描述，属于严重逻辑冲突。' },
                            { id: 2, type: '中度', deviation: '结论3：右肺中叶结节', evaluation: '解剖定位错误：所见描述位于“下叶”，结论定位至“中叶”。' },
                            { id: 3, type: '轻度', deviation: '结论5：高密度结节', evaluation: '密度特征矛盾：影像所见描述为“低密度”，结论表述为“高密度”。' }
                        ]);
                        setStatus('finished');
                    }, 600);
                }
            }, 500);
        }

        return () => {
            if (logTimer) clearInterval(logTimer);
            if (finishTimer) clearTimeout(finishTimer);
        };
    }, [status]);

    return (
        <div className="qc-page container" style={{ paddingBottom: '60px' }}>
            <header className="page-header" style={{ marginBottom: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h1>报告智能质控中心</h1>
                        <p>基于知识图谱与语义逻辑网的生成式报告自动审计系统</p>
                    </div>
                </div>

                <div className="qc-stepper glass" style={{
                    marginTop: '32px', display: 'flex', padding: '8px', borderRadius: '16px', background: 'white', border: '1px solid var(--border-medium)', maxWidth: '800px'
                }}>
                    {steps.map((step, idx) => {
                        const currentIndex = steps.findIndex(s => s.id === status);
                        const isActive = status === step.id;
                        const isPast = currentIndex > idx;
                        return (
                            <React.Fragment key={step.id}>
                                <div style={{
                                    flex: 1, display: 'flex', alignItems: 'center', gap: '8px', padding: '10px',
                                    borderRadius: '12px', background: isActive ? 'var(--primary-soft)' : 'transparent',
                                    color: isActive ? 'var(--primary)' : (isPast ? 'var(--secondary)' : 'var(--text-muted)'),
                                    justifyContent: 'center'
                                }}>
                                    {isPast ? <CheckCircle size={16} /> : <step.Icon size={16} />}
                                    <span style={{ fontSize: '0.85rem', fontWeight: isActive ? 700 : 500 }}>{step.label}</span>
                                </div>
                                {idx < steps.length - 1 && <ChevronRight size={14} style={{ color: 'var(--border-medium)', margin: '0 4px' }} />}
                            </React.Fragment>
                        );
                    })}
                </div>
            </header>

            <AnimatePresence mode="wait">
                {status === 'waiting' && (
                    <motion.div key="stage-waiting" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="panel" onClick={() => fileInputRef.current?.click()} style={{ padding: '80px', textAlign: 'center', cursor: 'pointer', background: 'white' }}>
                        <input type="file" ref={fileInputRef} style={{ display: 'none' }} onChange={startAnalysisFlow} />
                        <div style={{ width: '64px', height: '64px', background: 'var(--primary-soft)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: 'var(--primary)' }}><FileText size={32} /></div>
                        <h2>点击载入报告文书</h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>启动 AI 审计核心进行语义一致性核查</p>
                        <div className="btn-primary" style={{ margin: '0 auto', width: 'fit-content' }}><Zap size={18} /> 开始质控审计</div>
                    </motion.div>
                )}

                {status === 'analyzing' && (
                    <motion.div key="stage-analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ textAlign: 'center', width: '100%', maxWidth: '400px' }}>
                            <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 32px' }}>
                                <div style={{ position: 'absolute', inset: 0, border: '6px solid #f1f5f9', borderRadius: '50%' }} />
                                <svg style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }} viewBox="0 0 100 100">
                                    <motion.circle cx="50" cy="50" r="44" stroke="var(--primary)" strokeWidth="6" fill="none" strokeDasharray="276" initial={{ strokeDashoffset: 276 }} animate={{ strokeDashoffset: 276 - (276 * progress) / 100 }} transition={{ duration: 0.1 }} />
                                </svg>
                                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Search size={40} color="var(--primary)" /></div>
                            </div>
                            <h2 style={{ marginBottom: '16px' }}>语义特征深度扫描中...</h2>
                            <div style={{ height: '8px', background: '#f1f5f9', borderRadius: '10px', overflow: 'hidden', marginBottom: '8px' }}>
                                <motion.div style={{ height: '100%', background: 'var(--primary)' }} initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
                            </div>
                            <p style={{ color: 'var(--text-muted)' }}>正在扫描解析报告逻辑链 ({progress}%)</p>
                        </div>
                    </motion.div>
                )}

                {status === 'thinking' && (
                    <motion.div key="stage-thinking" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="panel" style={{ padding: '40px', background: '#0a0f1d', color: '#38bdf8', border: 'none' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                            <Activity size={18} color="var(--primary)" />
                            <span style={{ color: 'white', fontWeight: 600 }}>MED-LLM V4 审计引擎推理日志</span>
                        </div>
                        <div style={{ height: '300px', overflowY: 'auto', fontFamily: 'monospace', fontSize: '0.9rem', lineHeight: '2' }}>
                            {thinkingLog.map((log, i) => (
                                <div key={i} style={{ marginBottom: '6px' }}>
                                    <span style={{ opacity: 0.3, marginRight: '12px' }}>[{i.toString().padStart(2, '0')}]</span>
                                    <span style={{ color: log && log.includes('ERR') ? '#f43f5e' : (log && log.includes('DONE') ? '#10b981' : 'inherit') }}>{log || ''}</span>
                                </div>
                            ))}
                            <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} style={{ display: 'inline-block', width: '8px', height: '1.2em', background: 'var(--primary)', verticalAlign: 'middle' }} />
                        </div>
                    </motion.div>
                )}

                {status === 'finished' && (
                    <motion.div key="stage-finished" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '32px' }}>
                            {[
                                { label: '合规评分', value: '92', Icon: CheckCircle, color: 'var(--primary)' },
                                { label: '风险点', value: appraisalData.length, Icon: AlertCircle, color: '#f43f5e' },
                                { label: '置信度', value: '高', Icon: Shield, color: 'var(--secondary)' },
                                { label: '状态', value: '已审计', Icon: Info, color: 'var(--primary)' }
                            ].map((stat, i) => (
                                <div key={i} className="panel" style={{ padding: '24px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '8px' }}>
                                        {stat.Icon && <stat.Icon size={16} />} {stat.label}
                                    </div>
                                    <div style={{ fontSize: '1.75rem', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                                </div>
                            ))}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '32px', alignItems: 'start' }}>
                            <div className="panel" style={{ padding: '32px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}><FileText size={20} color="var(--primary)" /><h3>原始文书</h3></div>
                                <div style={{ fontSize: '0.95rem', lineHeight: '1.8' }}>
                                    {reportContent ? highlightErrors(reportContent) : <div style={{ color: 'var(--text-muted)' }}>暂无报告内容</div>}
                                </div>
                            </div>
                            <div className="panel" style={{ padding: '32px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}><Shield size={20} color="var(--primary)" /><h3>智能审计报表</h3></div>
                                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                    <thead><tr style={{ textAlign: 'left', borderBottom: '2px solid var(--bg-app)' }}><th style={{ padding: '12px', width: '40px' }}>#</th><th style={{ padding: '12px', width: '140px' }}>风险项</th><th style={{ padding: '12px' }}>审计意见</th></tr></thead>
                                    <tbody>
                                        {Array.isArray(appraisalData) && appraisalData.length > 0 ? appraisalData.map((row, idx) => (
                                            <tr key={row.id} style={{ borderBottom: '1px solid var(--bg-app)' }}>
                                                <td style={{ padding: '16px', fontWeight: 700, color: 'var(--primary)' }}>{idx + 1}</td>
                                                <td style={{ padding: '16px' }}>
                                                    <span style={{ fontSize: '0.7rem', background: '#fef2f2', color: '#f43f5e', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>{row.type}</span>
                                                    <div style={{ fontWeight: 700, fontSize: '0.85rem', marginTop: '4px' }}>{row.deviation}</div>
                                                </td>
                                                <td style={{ padding: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{row.evaluation}</td>
                                            </tr>
                                        )) : <tr><td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>未发现明显逻辑风险</td></tr>}
                                    </tbody>
                                </table>
                                <div style={{ marginTop: '32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                                    <button className="toolbar-btn" onClick={resetAnalysis}><RefreshCw size={14} /> 重新分析</button>
                                    <button className="btn-primary" style={{ background: 'var(--secondary)', border: 'none' }}>确认导出报告</button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ReportQC;
