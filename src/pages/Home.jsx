import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, TrendingUp, FileCheck, AlertCircle, CheckCircle, Activity, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const stats = [
        { label: '今日处理', value: '127', unit: '例', trend: '+12%', icon: <Activity size={20} />, color: 'var(--primary)' },
        { label: '质控通过率', value: '94.2', unit: '%', trend: '+2.3%', icon: <CheckCircle size={20} />, color: 'var(--secondary)' },
        { label: '报告生成', value: '89', unit: '份', trend: '+8%', icon: <FileCheck size={20} />, color: '#6366f1' },
        { label: '异常检出', value: '15', unit: '例', trend: '-5%', icon: <AlertCircle size={20} />, color: 'var(--accent)' },
    ];

    const quickActions = [
        { title: '影像智能质控', desc: '基于计算机视觉的影像质量多维智能评估', path: '/image-qc', icon: <Shield size={28} />, color: 'var(--primary)' },
        { title: 'AI 报告生成', desc: '利用大语言模型辅助自动撰写标准化诊断报告', path: '/report-gen', icon: <FileCheck size={28} />, color: 'var(--secondary)' },
        { title: '报告质控纠错', desc: '多维度报告完整性校验与事实性错误智能纠错', path: '/report-qc', icon: <Zap size={28} />, color: '#6366f1' },
    ];

    return (
        <div className="dashboard-home">
            <div className="page-header">
                <h1>首页看板</h1>
                <p>实时监控系统状态与处理进度</p>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        className="stat-card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className="stat-header">
                            <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                                {stat.icon}
                            </div>
                            <div className="stat-trend" style={{ color: stat.trend.startsWith('+') ? '#10b981' : '#ef4444' }}>
                                <TrendingUp size={12} />
                                {stat.trend}
                            </div>
                        </div>
                        <div className="stat-label">{stat.label}</div>
                        <div className="stat-value">
                            {stat.value}
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginLeft: '4px' }}>{stat.unit}</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="section-title">核心业务单元</div>
            <section className="dashboard-section" style={{ marginTop: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                    <div className="section-dot" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>快捷诊疗入口</h2>
                </div>
                <div className="quick-actions-grid">
                    {quickActions.map((action, idx) => (
                        <Link key={idx} to={action.path} className="action-card">
                            <div className="action-icon" style={{ background: `${action.color}15`, color: action.color }}>
                                {action.icon}
                            </div>
                            <div className="action-info">
                                <h3>{action.title}</h3>
                                <p>{action.desc}</p>
                            </div>
                            <ChevronRight className="action-arrow" size={18} />
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
