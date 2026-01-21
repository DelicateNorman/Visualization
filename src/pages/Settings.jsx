import React from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Bell, Lock, Database, Globe, Sliders } from 'lucide-react';

const Settings = () => {
    const settingSections = [
        { label: '系统通用设置', icon: <Globe size={20} />, active: true },
        { label: 'AI 模型参数', icon: <Sliders size={20} />, active: false },
        { label: '数据存储管理', icon: <Database size={20} />, active: false },
        { label: '通知与告警', icon: <Bell size={20} />, active: false },
        { label: '账号与安全', icon: <Lock size={20} />, active: false },
    ];

    return (
        <div className="settings-page">
            <div className="page-header">
                <h1>系统配置中心</h1>
                <p>调整 AI 核心引擎权重与全局系统参数</p>
            </div>

            <div className="qc-grid-top" style={{ gridTemplateColumns: '280px 1fr' }}>
                <div className="panel" style={{ height: 'fit-content' }}>
                    <div className="panel-body" style={{ padding: '12px' }}>
                        {settingSections.map((s, i) => (
                            <div key={i} style={{
                                padding: '12px 16px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                cursor: 'pointer',
                                background: s.active ? 'var(--primary-soft)' : 'transparent',
                                color: s.active ? 'var(--primary)' : 'var(--text-secondary)',
                                fontWeight: s.active ? 700 : 500
                            }}>
                                {s.icon}
                                <span>{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="panel">
                    <div className="panel-header">
                        <h3>通用系统配置</h3>
                    </div>
                    <div className="panel-body" style={{ padding: '32px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            <div>
                                <h4 style={{ marginBottom: '16px', fontSize: '1rem' }}>推理引擎优先级</h4>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    {['效能优先', '平衡模式', '精度优先'].map(mode => (
                                        <div key={mode} style={{
                                            flex: 1,
                                            padding: '24px',
                                            borderRadius: '12px',
                                            border: mode === '精度优先' ? '2px solid var(--primary)' : '1px solid var(--border-medium)',
                                            background: mode === '精度优先' ? 'var(--primary-soft)' : 'white',
                                            textAlign: 'center',
                                            cursor: 'pointer'
                                        }}>
                                            <div style={{ fontWeight: 700, color: mode === '精度优先' ? 'var(--primary)' : 'var(--text-primary)' }}>{mode}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                                                {mode === '精度优先' ? '启用 DeepSeek-R1 完整推理流' : '加速生成速度'}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '32px' }}>
                                <h4 style={{ marginBottom: '16px', fontSize: '1rem' }}>自动化报告设置</h4>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                                    <span>自动保存诊断草稿</span>
                                    <div style={{ width: '48px', height: '24px', background: 'var(--primary)', borderRadius: '12px', position: 'relative' }}>
                                        <div style={{ position: 'absolute', right: '4px', top: '4px', width: '16px', height: '16px', background: 'white', borderRadius: '50%' }}></div>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span>异常指标显著性标记 (P &lt; 0.05)</span>
                                    <div style={{ width: '48px', height: '24px', background: 'var(--primary)', borderRadius: '12px', position: 'relative' }}>
                                        <div style={{ position: 'absolute', right: '4px', top: '4px', width: '16px', height: '16px', background: 'white', borderRadius: '50%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '48px', display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                            <button className="toolbar-btn" style={{ padding: '12px 32px' }}>取消</button>
                            <button className="btn-primary" style={{ padding: '12px 32px' }}>保存配置更新</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
