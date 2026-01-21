import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Layout, FileText, ClipboardCheck, Home as HomeIcon } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const navItems = [
        { path: '/', label: '首页', icon: <HomeIcon size={20} /> },
        { path: '/image-qc', label: '图像质控', icon: <Layout size={20} /> },
        { path: '/report-gen', label: '报告生成', icon: <FileText size={20} /> },
        { path: '/report-qc', label: '报告质控', icon: <ClipboardCheck size={20} /> },
    ];

    return (
        <nav className="glass sticky-nav">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <span className="logo-icon">妙</span>
                    <span className="logo-text">妙笔 AI</span>
                </Link>
                <div className="nav-links">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
