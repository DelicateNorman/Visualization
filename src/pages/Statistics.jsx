import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, FileText, CheckCircle, BarChart, PieChart, Activity } from 'lucide-react';

const Statistics = () => {
    const mainStats = [
        { label: '累计质控量', value: '42,891', sub: '+1,204 vs. 上月', icon: <FileText size={24} />, color: 'var(--primary)' },
        { label: '平均处理时间', value: '0.8s', sub: '-0.2s 性能提升', icon: <Activity size={24} />, color: 'var(--secondary)' },
        { label: '诊断准确率', value: '99.1%', sub: '保持高位水平', icon: <CheckCircle size={24} />, color: '#6366f1' },
        { label: '覆盖科室', value: '12', sub: '全院影像通达', icon: <Users size={24} />, color: 'var(--accent)' },
    ];

    return (
        <div className="statistics-page">
            <div className="page-header">
                <h1>统计分析看板</h1>
                <p>实时分析系统各项关键指标，助力精细化临床运营</p>
            </div>

            <div className="stats-grid">
                {mainStats.map((stat, index) => (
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
                        </div>
                        <div className="stat-label">{stat.label}</div>
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-trend" style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '4px' }}>
                            {stat.sub}
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="overview-grid" style={{ marginTop: '24px' }}>
                <motion.div className="panel" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                    <div className="panel-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <BarChart size={18} color="var(--primary)" />
                            <h3>质控量趋势分析 (过去 12 个月)</h3>
                        </div>
                    </div>
                    <div className="panel-body" style={{ padding: '32px', height: '300px', display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
                        {[40, 60, 45, 80, 55, 90, 70, 85, 95, 100, 80, 110].map((h, i) => (
                            <div key={i} style={{ flex: 1, height: `${h}%`, background: 'linear-gradient(to top, var(--primary), #6366f1)', borderRadius: '4px 4px 0 0', position: 'relative' }}>
                                <div style={{ position: 'absolute', bottom: '-24px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>M{i + 1}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div className="panel" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
                    <div className="panel-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <PieChart size={18} color="var(--secondary)" />
                            <h3>各类影像处理分布</h3>
                        </div>
                    </div>
                    <div className="panel-body" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { name: 'CT 扫描', p: 45, c: 'var(--primary)' },
                            { name: 'MRI 磁共振', p: 30, c: 'var(--secondary)' },
                            { name: 'DR/X-Ray', p: 15, c: '#6366f1' },
                            { name: '其他', p: 10, c: 'var(--accent)' },
                        ].map(type => (
                            <div key={type.name}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                                    <span>{type.name}</span>
                                    <span style={{ fontWeight: 700 }}>{type.p}%</span>
                                </div>
                                <div style={{ height: '8px', background: 'var(--bg-app)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ height: '100%', width: `${type.p}%`, background: type.c }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Statistics;
