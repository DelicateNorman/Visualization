import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, FileText, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const History = () => {
    const historicalData = [
        { id: 'REC-2026-001', name: '王利民', type: 'CT 腹部', date: '2026-01-20 10:30', status: '已完成', accuracy: '98.5%' },
        { id: 'REC-2026-002', name: '李梅', type: 'MRI 头部', date: '2026-01-20 11:15', status: '待审核', accuracy: '-' },
        { id: 'REC-2026-003', name: '赵强', type: 'CT 胸部', date: '2026-01-20 09:45', status: '已完成', accuracy: '99.2%' },
        { id: 'REC-2026-004', name: '孙伟', type: 'X-Ray 正位', date: '2026-01-19 16:20', status: '已完成', accuracy: '97.8%' },
        { id: 'REC-2026-005', name: '周芳', type: 'CT 盆腔', date: '2026-01-19 15:10', status: '已驳回', accuracy: '45.0%' },
        { id: 'REC-2026-006', name: '吴建国', type: 'MRI 腰椎', date: '2026-01-19 14:00', status: '已完成', accuracy: '99.5%' },
    ];

    return (
        <div className="history-page">
            <div className="page-header">
                <h1>历史记录查询</h1>
                <p>检索并回顾过往的所有影像质控与报告生成记录</p>
            </div>

            <div className="panel" style={{ marginBottom: '24px' }}>
                <div className="panel-body" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ flex: 1, position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            type="text"
                            placeholder="搜索姓名、检查ID或设备类型..."
                            style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '8px', border: '1px solid var(--border-medium)', background: 'var(--bg-app)', fontSize: '0.9rem' }}
                        />
                    </div>
                    <button className="toolbar-btn">
                        <Calendar size={18} />
                        选择日期范围
                    </button>
                    <button className="btn-primary" style={{ padding: '12px 24px' }}>
                        立即检索
                    </button>
                </div>
            </div>

            <div className="panel">
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'var(--bg-app)', borderBottom: '1px solid var(--border-medium)' }}>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>检查流水号</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>受检者姓名</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>检查类型</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>处理时间</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>状态</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>AI 精度</th>
                            <th style={{ padding: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>操作</th>
                        </tr>
                    </thead>
                    <tbody>
                        {historicalData.map((row, index) => (
                            <motion.tr
                                key={row.id}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                style={{ borderBottom: '1px solid var(--border-subtle)' }}
                            >
                                <td style={{ padding: '16px', fontSize: '0.9rem', fontWeight: 600 }}>{row.id}</td>
                                <td style={{ padding: '16px', fontSize: '0.9rem' }}>{row.name}</td>
                                <td style={{ padding: '16px', fontSize: '0.9rem' }}>{row.type}</td>
                                <td style={{ padding: '16px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{row.date}</td>
                                <td style={{ padding: '16px' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '20px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                        background: row.status === '已完成' ? '#f0fdf4' : row.status === '待审核' ? '#fffbeb' : '#fef2f2',
                                        color: row.status === '已完成' ? '#16a34a' : row.status === '待审核' ? '#d97706' : '#dc2626'
                                    }}>
                                        {row.status}
                                    </span>
                                </td>
                                <td style={{ padding: '16px', fontSize: '0.9rem' }}>{row.accuracy}</td>
                                <td style={{ padding: '16px' }}>
                                    <button style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                                        查看详情
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default History;
