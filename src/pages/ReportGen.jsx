import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, FileText, Sparkles, Activity, FileCheck, Info, Search, UserCheck } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const ReportGen = () => {
    const [step, setStep] = useState('input'); // input, ready, thinking, typing-thought, typing-report, finished
    const [patientName, setPatientName] = useState('');
    const [hospitalId, setHospitalId] = useState('');
    const [displayText, setDisplayText] = useState('');
    const [thoughtText, setThoughtText] = useState('');

    // Mock data retrieval
    const handleRetrieve = (e) => {
        e.preventDefault();
        if (patientName && hospitalId) {
            setStep('ready');
        }
    };

    const thinkingProcess = `<深度推理中>

正在提取多尺度特征...

检测到右肺透亮度异常偏低。

定位右肺野：见大片状、絮状影，边界模糊，呈典型渗出性改变。

评估胸膜状态：见右侧膈面欠光滑，局部见条索状粘影，考虑既往增厚粘连可能。

评估心脏与大血管：CT值及纵横比正常，未见积液。

结论推导：影像学特征符合急性渗出性炎症，定位于右肺，伴局部胸膜反应。

正在生成标准结构化医学影像报告（CR标准）...

</深度推理中>`;

    const fullReport = `### **影像学表现**

**右肺：** 右肺可见絮片状、索条状阴影，边界模糊，呈渗出性改变。

**肺纹理：** 两肺纹理增强，未见明显实变或结节影。

**气管纵隔：** 气管及纵隔居中，无明显增宽或移位。

**心脏：** 心影大小正常，形态规则。

**膈面：** 右膈面欠光滑，位置正常。

**骨骼：** 肋骨连续光整，未见骨折或其他骨骼异常。

**胸膜：** 双肋膈角清晰，胸膜未见明显胸腔积液或胸膜增厚征象。

---

### **诊断意见**

 **主要诊断：** 右肺感染性病变（如肺炎），需进一步检查明确病原体。

 **次要诊断：** 右侧膈面胸膜粘连（如感染性胸膜炎可能），建议结合临床症状。

 **其他：** 其他肺部病变（如肺结核）可能性较小，仍需结合病史综合判断。`;

    const startGeneration = () => {
        setStep('thinking');
        setDisplayText('');
        setThoughtText('');
        setTimeout(() => {
            setStep('typing-thought');
        }, 1200);
    };

    useEffect(() => {
        if (step === 'typing-thought') {
            let i = 0;
            const interval = setInterval(() => {
                setThoughtText(thinkingProcess.slice(0, i));
                i++;
                if (i > thinkingProcess.length) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setStep('typing-report');
                    }, 800);
                }
            }, 10);
            return () => clearInterval(interval);
        } else if (step === 'typing-report') {
            let i = 0;
            const interval = setInterval(() => {
                setDisplayText(fullReport.slice(0, i));
                i++;
                if (i > fullReport.length) {
                    clearInterval(interval);
                    setStep('finished');
                }
            }, 5);
            return () => clearInterval(interval);
        }
    }, [step]);

    return (
        <div className="gen-page">
            <header className="page-header">
                <h1>AI 智能诊断报告生成</h1>
                <p>基于跨模态大语言模型与临床医学知识图谱的辅助诊断系统</p>
            </header>

            <AnimatePresence mode="wait">
                {step === 'input' ? (
                    <motion.div
                        key="input-form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="panel"
                        style={{ maxWidth: '600px', margin: '60px auto', padding: '40px' }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ width: '64px', height: '64px', background: 'var(--primary-soft)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', margin: '0 auto 16px' }}>
                                <UserCheck size={32} />
                            </div>
                            <h2>患者病历调取</h2>
                            <p style={{ color: 'var(--text-muted)' }}>请输入患者关键信息以调取影像序列与联觉档案</p>
                        </div>
                        <form onSubmit={handleRetrieve} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600 }}>患者姓名</label>
                                <input
                                    type="text"
                                    className="toolbar-btn"
                                    style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-app)', textAlign: 'left' }}
                                    placeholder="例：盛涛涛"
                                    value={patientName}
                                    onChange={(e) => setPatientName(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', fontWeight: 600 }}>住院号</label>
                                <input
                                    type="text"
                                    className="toolbar-btn"
                                    style={{ width: '100%', padding: '12px 16px', background: 'var(--bg-app)', textAlign: 'left' }}
                                    placeholder="请输入住院号"
                                    value={hospitalId}
                                    onChange={(e) => setHospitalId(e.target.value)}
                                    required
                                />
                            </div>
                            <button className="btn-primary" style={{ height: '52px', justifyContent: 'center', marginTop: '10px' }}>
                                <Search size={18} />
                                调取影像档案
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div
                        key="diagnostic-tool"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="gen-grid"
                    >
                        <div className="input-panel">
                            <motion.div className="image-viewer" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                                    <div style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)' }}>检视影像序列</div>
                                    <div style={{ fontSize: '0.75rem', padding: '4px 8px', background: 'var(--primary-soft)', color: 'var(--primary)', borderRadius: '4px' }}>Series: CR_CHEST_AP</div>
                                </div>
                                <div className="image-container" style={{ background: '#000', minHeight: '320px' }}>
                                    <img src="/assets/report_lung.png" alt="Chest X-Ray Sequence" style={{ opacity: 0.8 }} />
                                    {['thinking', 'typing-thought', 'typing-report'].includes(step) && <div className="overlay-scan"></div>}
                                </div>
                            </motion.div>

                            <motion.div className="patient-info" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--text-primary)', fontWeight: 700 }}>
                                    <Info size={18} className="text-gradient" />
                                    <span>联觉病例档案 (住院号: {hospitalId})</span>
                                </div>
                                <div className="info-grid" style={{ gap: '16px' }}>
                                    <div className="info-item" style={{ background: 'var(--bg-app)', padding: '12px', borderRadius: '8px' }}>
                                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>受检人</label>
                                        <span style={{ fontWeight: '600' }}>{patientName} | 男 | 38岁</span>
                                    </div>
                                    <div className="info-item" style={{ background: 'var(--bg-app)', padding: '12px', borderRadius: '8px' }}>
                                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>检查类型</label>
                                        <span style={{ fontWeight: '600' }}>CR 胸部正位</span>
                                    </div>
                                    <div className="info-item" style={{ gridColumn: 'span 2', background: 'var(--bg-app)', padding: '12px', borderRadius: '8px' }}>
                                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>病史描述</label>
                                        <span style={{ fontSize: '0.85rem', lineHeight: '1.5' }}>咳嗽、咳痰3天，发热38.5℃。既往身体健康。调取 PACS/HIS 联觉存档。</span>
                                    </div>
                                </div>
                            </motion.div>

                            <button
                                className="btn-primary"
                                onClick={step === 'finished' ? () => { setStep('input'); setDisplayText(''); setThoughtText(''); setPatientName(''); setHospitalId(''); } : startGeneration}
                                disabled={['thinking', 'typing-thought', 'typing-report'].includes(step)}
                                style={{ width: '100%', height: '56px', borderRadius: 'var(--radius-md)' }}
                            >
                                <Sparkles size={18} />
                                {step === 'ready' ? '启动 AI 辅助生成' :
                                    step === 'finished' ? '重新录入患者' : '大模型推理引擎作业中...'}
                            </button>
                        </div>

                        <motion.div
                            className="output-panel"
                            style={{ display: 'flex', flexDirection: 'column' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ padding: '8px', background: 'var(--primary-soft)', borderRadius: '8px', color: 'var(--primary)' }}>
                                        <FileText size={20} />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>智能化诊断报告 (Draft)</h3>
                                </div>
                                <div className="ai-status">
                                    {step === 'thinking' && <span className="pulse-gen" style={{ color: 'var(--primary)', fontSize: '0.85rem' }}>推理引擎预热中...</span>}
                                    {step === 'typing-thought' && <span style={{ color: 'var(--accent)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}><Brain size={16} className="pulse-gen" /> 正在输出思考链 (CoT)</span>}
                                    {step === 'typing-report' && <span style={{ color: 'var(--secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}><Activity size={16} className="pulse-gen" /> 结构化文本生成中</span>}
                                    {step === 'finished' && <span style={{ color: 'var(--secondary)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700 }}><FileCheck size={18} /> 生成校验通过</span>}
                                </div>
                            </div>

                            <AnimatePresence mode="wait">
                                {step === 'typing-thought' && (
                                    <motion.div
                                        key="thought-box"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                        style={{
                                            background: '#1e293b',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '12px',
                                            padding: '24px',
                                            marginBottom: '24px',
                                            fontSize: '0.85rem',
                                            color: '#e2e8f0',
                                            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                                            position: 'relative',
                                            overflow: 'hidden'
                                        }}
                                    >
                                        <div style={{ color: '#94a3b8', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Brain size={14} /> 医疗逻辑链推理过程 (Chain of Thought)
                                        </div>
                                        <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
                                            {thoughtText}
                                            <span className="cursor-blink" style={{ background: 'var(--primary)' }}></span>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <AnimatePresence mode="wait">
                                {(['typing-report', 'finished', 'ready'].includes(step)) && (
                                    <motion.div
                                        key="report-box"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
                                    >
                                        <div className="report-pane" style={{
                                            flex: 1,
                                            background: 'var(--bg-app)',
                                            borderRadius: '16px',
                                            padding: '40px',
                                            border: '1px solid var(--border-medium)',
                                            position: 'relative',
                                            minHeight: '400px',
                                            overflowY: 'auto'
                                        }}>
                                            {step === 'ready' && (
                                                <div style={{ textAlign: 'center', marginTop: '120px' }}>
                                                    <Sparkles size={48} style={{ color: 'var(--border-medium)', marginBottom: '24px' }} />
                                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>患者影像与档案已就绪，点击左侧按钮启动 AI 处理引擎</div>
                                                </div>
                                            )}

                                            {displayText && (
                                                <div style={{ whiteSpace: 'pre-wrap' }}>
                                                    <ReactMarkdown
                                                        components={{
                                                            h3: ({ node, ...props }) => <h3 style={{ marginTop: '24px', marginBottom: '16px', color: 'var(--text-primary)', borderLeft: '4px solid var(--primary)', paddingLeft: '12px' }} {...props} />,
                                                            p: ({ node, ...props }) => <p style={{ marginBottom: '12px', lineHeight: '1.8', color: 'var(--text-secondary)' }} {...props} />,
                                                            strong: ({ node, ...props }) => <strong style={{ color: 'var(--primary)', fontWeight: 600 }} {...props} />,
                                                            ul: ({ node, ...props }) => <ul style={{ marginLeft: '24px', marginBottom: '16px' }} {...props} />,
                                                            li: ({ node, ...props }) => <li style={{ marginBottom: '10px', lineHeight: '1.6', color: 'var(--text-secondary)' }} {...props} />,
                                                            hr: ({ node, ...props }) => <hr style={{ border: 'none', borderTop: '1px solid var(--border-medium)', margin: '32px 0' }} {...props} />
                                                        }}
                                                    >
                                                        {displayText}
                                                    </ReactMarkdown>
                                                </div>
                                            )}
                                            {step === 'typing-report' && <span className="cursor-blink"></span>}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ReportGen;
