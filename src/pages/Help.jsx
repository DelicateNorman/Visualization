import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, BookOpen, MessageSquare, Shield, FileText, ChevronRight } from 'lucide-react';

const Help = () => {
    const documents = [
        { title: '平台快速入门指南', desc: '了解如何快速上传影像并生成第一份 AI 报告', icon: <BookOpen size={20} /> },
        { title: '多模态 AI 模型说明', desc: '深度解析我们的 CV 与 NLP 算法核心原理', icon: <Shield size={20} /> },
        { title: '临床质控指标定义', desc: '详细说明系统支持的所有质控维度与标准值', icon: <FileCheck size={20} /> },
        { title: '报告模版自定义方案', desc: '如何根据科室需求修改报告导出的样式与格式', icon: <FileText size={20} /> },
    ];

    return (
        <div className="help-page">
            <div className="page-header">
                <h1>帮助与知识中心</h1>
                <p>获取技术支持、查看操作文档并深入了解 MedLLM 的临床工作原理</p>
            </div>

            <div className="overview-grid">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px', gridColumn: 'span 2' }}>
                    {documents.map((doc, index) => (
                        <motion.div
                            key={doc.title}
                            className="panel"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="panel-body" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div style={{ padding: '12px', background: 'var(--primary-soft)', borderRadius: '12px', color: 'var(--primary)' }}>
                                    {doc.icon}
                                </div>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '4px' }}>{doc.title}</h3>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{doc.desc}</p>
                                </div>
                                <ChevronRight size={18} color="var(--border-medium)" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="section-title">常见问题 (FAQ)</div>
            <div className="panel">
                <div className="panel-body">
                    {[
                        { q: '如何处理低质量的原始 DICOM 影像？', a: '系统会自动进行影像增强，如果信噪比过低，影像质控模块会发出“建议重新扫描”的警告通知。' },
                        { q: 'AI 报告的准确性如何保证？', a: '我们采用了基于 Reinforcement Learning from Clinical Feedback (RLCF) 的微调策略，所有报告均建议由资深医师进行二次审核。' },
                        { q: '系统支持哪些影像设备接口？', a: '支持标准 HL7/DICOM 协议，可与主流 PACS/RIS 系统无缝集成。' },
                    ].map((item, i) => (
                        <div key={i} style={{ padding: '20px 0', borderBottom: i === 2 ? 'none' : '1px solid var(--border-subtle)' }}>
                            <div style={{ display: 'flex', gap: '12px', marginBottom: '8px' }}>
                                <div style={{ fontWeight: 700, color: 'var(--primary)' }}>Q:</div>
                                <div style={{ fontWeight: 600 }}>{item.q}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <div style={{ fontWeight: 700, color: 'var(--secondary)' }}>A:</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.a}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ marginTop: '40px', padding: '40px', background: 'var(--bg-sidebar)', borderRadius: '24px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>仍有疑问？</h2>
                    <p style={{ color: 'var(--text-on-dark-muted)' }}>我们的技术专家随时准备为您提供全天候的临床支持服务</p>
                </div>
                <button className="btn-primary" style={{ padding: '16px 32px' }}>
                    <MessageSquare size={18} />
                    在线技术支持
                </button>
            </div>
        </div>
    );
};

const FileCheck = ({ size }) => <FileText size={size} />;

export default Help;
