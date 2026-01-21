import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Layout,
    FileText,
    ClipboardCheck,
    Home as HomeIcon,
    Settings,
    History,
    BarChart3,
    HelpCircle,
    Activity,
    Database,
    User,
    ChevronRight,
    Search,
    Bell,
    X
} from 'lucide-react';

const AppLayout = ({ children }) => {
    const location = useLocation();
    const [showToast, setShowToast] = useState(null);
    const [latency, setLatency] = useState(42);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setLatency(Math.floor(Math.random() * (60 - 20 + 1)) + 20);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const navItems = [
        { path: '/', label: '首页概览', icon: <HomeIcon size={18} /> },
        { path: '/image-qc', label: '影像智能质控', icon: <Layout size={18} /> },
        { path: '/report-gen', label: 'AI 报告生成', icon: <FileText size={18} /> },
        { path: '/report-qc', label: '报告质控纠错', icon: <ClipboardCheck size={18} /> },
    ];

    const bottomNavItems = [
        { path: '/history', label: '历史分析', icon: <History size={18} /> },
        { path: '/statistics', label: '统计看板', icon: <BarChart3 size={18} /> },
        { path: '/settings', label: '系统配置', icon: <Settings size={18} /> },
        { path: '/help', label: '开发文档', icon: <HelpCircle size={18} /> },
    ];

    const getPageTitle = () => {
        const currentItem = [...navItems, ...bottomNavItems].find(item => item.path === location.pathname);
        return currentItem ? currentItem.label : '医双慧眼';
    };

    const handleToolbarAction = (action) => {
        setShowToast(`正在建立连接: ${action}...`);
        setTimeout(() => setShowToast(null), 3000);
    };

    return (
        <div className="app-layout">
            {/* Sidebar */}
            <div className="sidebar">
                <div className="sidebar-header">
                    <div className="logo">
                        <img src="/assets/logo.png" alt="慧眼 Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
                        <span style={{ fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.02em', color: 'white' }}>慧眼</span>
                    </div>
                </div>

                <nav className="nav-links">
                    <div style={{ padding: '0 12px 12px 12px' }}>
                        <div className="sidebar-search" style={{
                            background: 'rgba(255,255,255,0.05)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '8px 12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}>
                            <Search size={14} color="var(--text-on-dark-muted)" />
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-on-dark-muted)' }}>快捷搜索...</span>
                        </div>
                    </div>

                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                            {location.pathname === item.path && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
                        </Link>
                    ))}

                    <div style={{ flex: 1 }}></div>

                    <div style={{ borderTop: '1px solid var(--border-sidebar)', margin: '12px 0', paddingTop: '12px' }}>
                        {bottomNavItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                                {location.pathname === item.path && <ChevronRight size={14} style={{ marginLeft: 'auto' }} />}
                            </Link>
                        ))}
                    </div>

                    {/* User Profile */}
                    <div style={{
                        padding: '16px',
                        background: 'rgba(255,255,255,0.03)',
                        borderTop: '1px solid var(--border-sidebar)',
                        marginTop: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                    }}>
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'var(--primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white'
                        }}>
                            <User size={20} />
                        </div>
                        <div style={{ overflow: 'hidden' }}>
                            <div style={{ color: 'var(--text-on-dark)', fontSize: '0.85rem', fontWeight: 600 }}>张医生</div>
                            <div style={{ color: 'var(--text-on-dark-muted)', fontSize: '0.7rem' }}>主任医师 / 影像科</div>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Toolbar */}
                <div className="toolbar">
                    <div className="toolbar-left">
                        <h1 className="toolbar-title">{getPageTitle()}</h1>
                    </div>
                    <div className="toolbar-right">
                        <button className="toolbar-btn" onClick={() => handleToolbarAction('临床知识库 (HL7/PACS)')}>
                            <Database size={16} />
                            临床知识库
                        </button>
                        <button
                            className="toolbar-btn"
                            style={{ background: 'var(--primary-soft)', border: 'none', color: 'var(--primary)' }}
                            onClick={() => handleToolbarAction('智能诊断核心模型')}
                        >
                            <Activity size={16} />
                            智能诊断核心
                        </button>
                        <div style={{ width: '1px', height: '20px', background: 'var(--border-medium)', margin: '0 12px' }}></div>
                        <button className="toolbar-btn" style={{ padding: '8px' }}>
                            <Bell size={18} />
                        </button>
                    </div>
                </div>

                {/* Content Wrapper */}
                <div className="content-wrapper">
                    {children}
                </div>

                {/* Toast Notification */}
                <AnimatePresence>
                    {showToast && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            style={{
                                position: 'fixed',
                                bottom: '60px',
                                right: '30px',
                                background: 'var(--bg-sidebar)',
                                color: 'white',
                                padding: '14px 24px',
                                borderRadius: 'var(--radius-md)',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                zIndex: 1000,
                                border: '1px solid rgba(255,255,255,0.1)',
                                backdropFilter: 'blur(10px)'
                            }}
                        >
                            <Activity size={18} className="pulse-gen" style={{ color: 'var(--primary)' }} />
                            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{showToast}</span>
                            <X size={14} style={{ cursor: 'pointer', marginLeft: '10px', opacity: 0.5 }} onClick={() => setShowToast(null)} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Status Bar */}
                <div className="statusbar">
                    <div className="statusbar-left">
                        <div className="status-item">
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div>
                            <span>核心模型已连接 (Lat: {latency}ms)</span>
                        </div>
                        <div className="status-item" style={{ marginLeft: '12px' }}>
                            <span>计算引擎: Transformer-v4</span>
                        </div>
                    </div>
                    <div className="statusbar-right">
                        <div className="status-item">
                            <span>系统安全级别: 极高</span>
                        </div>
                        <div className="status-item" style={{ marginLeft: '12px' }}>
                            <span>© 2026 MedLLM Precision Health</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppLayout;
