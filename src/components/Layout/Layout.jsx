import React from 'react';
import './Layout.css';

const Layout = ({ children }) => {
    return (
        <div className="app-layout">
            {/* Background Ambience */}
            <div className="ambient-light primary"></div>
            <div className="ambient-light accent"></div>

            <nav className="sidebar glass-panel">
                <div className="logo text-gradient">NOVA</div>
                <ul className="nav-links">
                    <li className="active"><a href="#">Dashboard</a></li>
                    <li><a href="#">Analytics</a></li>
                    <li><a href="#">Settings</a></li>
                </ul>
            </nav>

            <main className="main-content">
                <header className="top-bar glass-panel">
                    <h2 className="page-title">Dashboard</h2>
                    <div className="user-profile">
                        <div className="avatar">AD</div>
                    </div>
                </header>
                <div className="content-scroll">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
