import React from 'react';
import './styles.css';

export default function EditProfile() {
    return (
        <div className="app-container">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-icon"><i className="fa-solid fa-house"></i></div>
                <div className="sidebar-icon"><i className="fa-regular fa-calendar"></i></div>
                <div className="sidebar-icon"><i className="fa-regular fa-clock"></i></div>
                <div className="sidebar-icon active"><i className="fa-solid fa-users"></i></div>
                <div className="sidebar-icon"><i className="fa-solid fa-list-check"></i></div>
                <div className="sidebar-icon"><i className="fa-regular fa-file-lines"></i></div>

                <div className="sidebar-bottom">
                    <div className="sidebar-icon"><i className="fa-regular fa-user"></i></div>
                    <div className="sidebar-icon"><i className="fa-solid fa-gear"></i></div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-layout">
                {/* Top Navbar */}
                <header className="top-nav">
                    <div className="logo-section" style={{ color: '#3B82F6', fontSize: '24px' }}>
                        <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <div className="search-bar">
                        <span className="search-icon"><i className="fa-solid fa-magnifying-glass"></i></span>
                        <input type="text" placeholder="Search" />
                    </div>
                    <div className="top-right-actions">
                        <i className="fa-regular fa-bell" style={{ fontSize: '20px', color: '#64748B' }}></i>
                        <div className="avatar-stack">
                            <div className="avatar" style={{ zIndex: 7, background: '#D1D5DB' }}></div>
                            <div className="avatar" style={{ zIndex: 6, background: '#9CA3AF' }}></div>
                            <div className="avatar" style={{ zIndex: 5, background: '#6B7280' }}></div>
                            <div className="avatar" style={{ zIndex: 4, background: '#4B5563' }}></div>
                            <div className="avatar" style={{ zIndex: 3, background: '#374151' }}></div>
                            <div className="avatar" style={{ zIndex: 2, background: '#1F2937' }}></div>
                            <div className="avatar" style={{ zIndex: 1, background: '#111827' }}></div>
                        </div>
                    </div>
                </header>

                {/* Page Header */}
                <div className="header-section">
                    <div className="header-text">
                        <h1>Edit Your Profile</h1>
                        <p>Update your Professional Brand and personal details.</p>
                    </div>
                    <button className="edit-cover-btn">
                        <i className="fa-solid fa-pen" style={{ fontSize: '12px' }}></i>
                        Edit Cover
                    </button>
                </div>

                {/* Content Grid */}
                <div className="content-grid">
                    {/* Left Column */}
                    <div className="left-panel">
                        {/* Primary Profile Card */}
                        <div className="card">
                            <div className="profile-card-inner">
                                <div className="profile-img-container">
                                    <img src="/profile_sunset.png" alt="Profile" />
                                </div>
                                <div className="profile-fields">
                                    <div className="field-group">
                                        <label>User Name</label>
                                        <div className="input-wrapper">
                                            <input type="text" defaultValue="sarah jenkins" />
                                            <span className="edit-icon"><i className="fa-solid fa-pen"></i></span>
                                        </div>
                                    </div>
                                    <div className="field-group">
                                        <label>Email Id</label>
                                        <div className="input-wrapper">
                                            <input type="text" defaultValue="sarahjenkins2211@gmail.com" />
                                            <span className="edit-icon"><i className="fa-solid fa-pen"></i></span>
                                        </div>
                                    </div>
                                    <div className="field-group">
                                        <label>Role</label>
                                        <div className="input-wrapper">
                                            <input type="text" defaultValue="EMP-101234" />
                                            <span className="edit-icon"><i className="fa-solid fa-pen"></i></span>
                                        </div>
                                    </div>
                                    <div className="field-group">
                                        <label>Position</label>
                                        <div className="input-wrapper">
                                            <input type="text" defaultValue="EMP-101234" />
                                            <span className="edit-icon"><i className="fa-solid fa-pen"></i></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* About Me Card */}
                        <div className="card">
                            <div className="about-me-header">
                                <i className="fa-solid fa-wand-magic-sparkles" style={{ color: '#3B82F6' }}></i>
                                <h3>About Me</h3>
                            </div>
                            <div className="about-me-content">
                                I am a passionate Product Designer with over 8 years of experience in building digital products. At Nexus, I lead the Design Systems initiative, ensuring a cohesive user experience across our global suite of tools. I am a passionate Product Designer with over 8 years of experience in building digital products. At Nexus, I lead the Design Systems initiative, ensuring a cohesive user experience across our global suite of tools.
                                <div className="decor-lines"></div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="right-panel">
                        <div className="stat-card">
                            <div className="stat-group">
                                <label>Employee ID</label>
                                <div className="value-box">
                                    EMP-101234
                                    <i className="fa-solid fa-pen" style={{ fontSize: '12px', color: '#3B82F6' }}></i>
                                </div>
                            </div>
                            <div className="stat-group">
                                <label>Location</label>
                                <div className="value-box">
                                    work from home
                                    <i className="fa-solid fa-chevron-down" style={{ fontSize: '12px', color: '#3B82F6' }}></i>
                                </div>
                            </div>
                            <div className="stat-group">
                                <label>Date Of the Birth</label>
                                <div className="value-box">
                                    01/01/2010
                                    <i className="fa-solid fa-pen" style={{ fontSize: '12px', color: '#3B82F6' }}></i>
                                </div>
                            </div>
                            <div className="stat-group">
                                <label>Join Date</label>
                                <div className="value-box">
                                    Jan 10 2024
                                    <i className="fa-solid fa-pen" style={{ fontSize: '12px', color: '#3B82F6' }}></i>
                                </div>
                            </div>
                        </div>

                        <div className="social-links-card">
                            <h3>Social links</h3>
                            <div className="social-item">
                                <i className="fa-solid fa-globe"></i>
                                http://wersifmscofnsghjjut/.com
                            </div>
                            <div className="social-item">
                                <i className="fa-brands fa-linkedin-in"></i>
                                http://wersifmscofnsghjjut/.com
                            </div>
                            <div className="social-item">
                                <i className="fa-brands fa-twitter"></i>
                                http://wersifmscofnsghjjut/.com
                            </div>
                            <div className="social-item">
                                <i className="fa-brands fa-instagram"></i>
                                http://wersifmscofnsghjjut/.com
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
