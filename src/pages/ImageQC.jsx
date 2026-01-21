import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
} from 'chart.js';
import { AlertTriangle, ShieldCheck, Activity, Brain, UserCheck, Image as ImageIcon, Search, CheckCircle, Info } from 'lucide-react';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

const ImageQC = () => {
    const [step, setStep] = useState('select'); // select, loaded, scanning, finished
    const [patientName, setPatientName] = useState('');
    const [hospitalId, setHospitalId] = useState('');
    const [displayText, setDisplayText] = useState('');

    const metrics = [
        { label: '中线偏移', score: 10, status: '完全符合标准' },
        { label: '心脏反位', score: 10, status: '完全符合标准' },
        { label: '肩胛骨未打开', score: 10, status: '表现优异，完全避开肺野' },
        { label: '异物检测', score: 10, status: '无干扰异物' },
        { label: '锁骨倾斜', score: 10, status: '对称性极佳' },
        { label: '锁骨上方预留空间不足', score: 10, status: '顶部视野充足' },
        { label: '拍摄范围不全', score: 10, status: '肺野及肋膈角覆盖完整' },
        { label: '剂量过低', score: 8, status: '基本达标，但仍有优化空间' },
        { label: '吸气不足', score: 6, status: '存在扣分，肺部充盈度略显不够' },
        { label: '剂量过高', score: 4, status: '主要扣分项，曝光量明显超出理想范围' },
    ];

    const startAnalysis = () => {
        setStep('scanning');
        setTimeout(() => {
            setStep('finished');
        }, 3000);
    };

    const radarData = {
        labels: metrics.map(m => m.label),
        datasets: [
            {
                label: '质量评分',
                data: metrics.map(m => m.score * 10),
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderColor: '#2563eb',
                borderWidth: 2,
                pointBackgroundColor: '#fff',
                pointBorderColor: '#2563eb',
            },
        ],
    };

    const radarOptions = {
        scales: {
            r: {
                angleLines: { color: '#e2e8f0' },
                grid: { color: '#f1f5f9' },
                pointLabels: { color: '#64748b', font: { size: 10, weight: '600' } },
                ticks: { display: false, stepSize: 20 },
                suggestedMin: 0,
                suggestedMax: 100,
            },
        },
        plugins: {
            legend: { display: false },
        },
        maintainAspectRatio: false,
    };

    const handleSelectPatient = (e) => {
        e.preventDefault();
        if (patientName && hospitalId) {
            setStep('loaded');
        }
    };

    return (
        <div className="qc-page container" style={{ paddingBottom: '100px' }}>
            <header className="page-header">
                <h1>AI 影像采集质量评估</h1>
                <p>三步自动化质控流程：全量化解剖参数自动扫描与评分</p>
            </header>

            <AnimatePresence mode="wait">
                {step === 'select' ? (
                    <motion.div
                        key="select"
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
                            <h2>选择质控病患</h2>
                            <p style={{ color: 'var(--text-muted)' }}>调取 DICOM 影像序列并锁定质控对象</p>
                        </div>
                        <form onSubmit={handleSelectPatient} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
                                锁定影像序列
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <div className="qc-grid-top">
                        <motion.div
                            className="image-viewer glass"
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div className="label-top" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <ImageIcon size={18} color="var(--primary)" />
                                    <span style={{ fontWeight: '700' }}>图像预览：{step === 'finished' ? '质控结果叠加' : '原始影像'}</span>
                                </div>
                                <span style={{ color: '#64748b', fontSize: '0.85rem' }}>ID: {hospitalId}</span>
                            </div>
                            <div className="image-container" style={{ background: '#000', borderRadius: '12px', overflow: 'hidden' }}>
                                <img
                                    src={step === 'finished' ? "/assets/正位胸片-已质控.png" : "/assets/正位胸片-未质控.png"}
                                    alt="Chest X-Ray"
                                    style={{ opacity: step === 'scanning' ? 0.6 : 1 }}
                                />
                                {step === 'scanning' && <div className="overlay-scan"></div>}
                            </div>
                        </motion.div>

                        <motion.div
                            className="radar-section glass"
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                <h3 style={{ fontSize: '1.25rem' }}>多维度量化评分</h3>
                                {step === 'finished' && <div className="badge" style={{ background: 'var(--secondary)', color: 'white' }}>综合评分: 88</div>}
                            </div>

                            <div className="radar-wrapper" style={{ height: '300px' }}>
                                {step === 'scanning' ? (
                                    <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '80px' }}>
                                        <Activity size={48} className="pulse-gen" style={{ marginBottom: '20px', color: 'var(--primary)' }} />
                                        <p>正在扫描解剖学关键特征...</p>
                                    </div>
                                ) : step === 'loaded' ? (
                                    <div style={{ textAlign: 'center', color: '#94a3b8', marginTop: '60px' }}>
                                        <Brain size={48} style={{ marginBottom: '20px', opacity: 0.3 }} />
                                        <p>影像已载入，准备执行 AI 分析</p>
                                        <button className="btn-primary" onClick={startAnalysis} style={{ marginTop: '24px' }}>
                                            开始图像分析
                                        </button>
                                    </div>
                                ) : (
                                    <Radar data={radarData} options={radarOptions} />
                                )}
                            </div>
                        </motion.div>

                        {step === 'finished' && (
                            <motion.div
                                className="full-width-panel glass"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                style={{ gridColumn: 'span 2', marginTop: '24px', padding: '32px' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
                                    <CheckCircle size={24} color="var(--secondary)" />
                                    <h3 style={{ fontSize: '1.25rem' }}>质控详细指标报告</h3>
                                </div>
                                <div className="metrics-table-wrapper" style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid var(--border-medium)' }}>
                                        <thead>
                                            <tr style={{ background: 'var(--bg-app)', textAlign: 'left' }}>
                                                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-medium)' }}>质控指标</th>
                                                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-medium)', textAlign: 'center' }}>估算分数</th>
                                                <th style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-medium)' }}>状态说明</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {metrics.map((m, i) => (
                                                <tr key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                                                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>{m.label}</td>
                                                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                                                        <span style={{
                                                            padding: '4px 8px',
                                                            borderRadius: '4px',
                                                            fontSize: '0.85rem',
                                                            background: m.score >= 10 ? 'var(--secondary-soft)' : (m.score >= 8 ? 'var(--primary-soft)' : '#fee2e2'),
                                                            color: m.score >= 10 ? 'var(--secondary)' : (m.score >= 8 ? 'var(--primary)' : '#ef4444')
                                                        }}>{m.score}</span>
                                                    </td>
                                                    <td style={{ padding: '12px 16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{m.status}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-app)', borderRadius: '8px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                                    <Info size={18} color="var(--primary)" style={{ marginTop: '2px' }} />
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                                        <strong>质控专家建议：</strong> 系统检测到曝光量较高且吸气深度略有不足，但受检解剖结构显示完整，关键诊断视野未受干扰。
                                        <strong>结论：通过（质量优等）。</strong>
                                    </p>
                                </div>
                                <div style={{ display: 'flex', gap: '12px', marginTop: '24px', justifyContent: 'flex-end' }}>
                                    <button className="toolbar-btn" onClick={() => setStep('select')}>重新质控</button>
                                    <button className="btn-primary" style={{ background: 'var(--secondary)' }}>审核通过并归档</button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ImageQC;

