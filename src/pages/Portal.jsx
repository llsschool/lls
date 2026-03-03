import { User, FileText, Calendar, Award } from 'lucide-react';
import { useState } from 'react';
import classNames from 'classnames';

export default function Portal() {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="dashboard animate-up">
            <div className="container">
                <div className="dashboard-header">
                    <h1 className="dashboard-title">Student Portal</h1>
                    <p className="dashboard-subtitle">Manage your academic records and progress.</p>
                </div>

                <div className="portal-grid">
                    {/* Sidebar */}
                    <aside className="card">
                        <div className="user-profile">
                            <div className="avatar">A</div>
                            <h3>Ali Khan</h3>
                            <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>Class: 8th Grade</p>
                        </div>
                        <ul className="portal-menu">
                            <li>
                                <button
                                    className={classNames({ active: activeTab === 'overview' })}
                                    onClick={() => setActiveTab('overview')}
                                >
                                    <User size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Overview
                                </button>
                            </li>
                            <li>
                                <button
                                    className={classNames({ active: activeTab === 'results' })}
                                    onClick={() => setActiveTab('results')}
                                >
                                    <Award size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Results
                                </button>
                            </li>
                            <li>
                                <button
                                    className={classNames({ active: activeTab === 'attendance' })}
                                    onClick={() => setActiveTab('attendance')}
                                >
                                    <Calendar size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} /> Attendance
                                </button>
                            </li>
                        </ul>
                    </aside>

                    {/* Main Content */}
                    <section className="card">
                        {activeTab === 'overview' && (
                            <div>
                                <h2>Welcome back, Ali!</h2>
                                <p style={{ marginTop: '1rem', color: 'hsl(var(--text-muted))' }}>Here is a quick summary of your current term progress.</p>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
                                    <div style={{ padding: '1.5rem', background: 'hsla(var(--primary), 0.05)', borderRadius: 'var(--radius-sm)' }}>
                                        <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '0.5rem' }}>Overall Attendance</p>
                                        <h3 style={{ fontSize: '2rem', color: 'hsl(var(--primary))' }}>92%</h3>
                                    </div>
                                    <div style={{ padding: '1.5rem', background: 'hsla(340, 85%, 60%, 0.05)', borderRadius: 'var(--radius-sm)' }}>
                                        <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '0.5rem' }}>Current Average</p>
                                        <h3 style={{ fontSize: '2rem', color: 'hsl(var(--accent))' }}>A-</h3>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'results' && (
                            <div>
                                <h2>Term 1 Results</h2>
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Subject</th>
                                            <th>Marks</th>
                                            <th>Grade</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Mathematics</td>
                                            <td>85/100</td>
                                            <td>A</td>
                                            <td><span className="badge badge-success">Pass</span></td>
                                        </tr>
                                        <tr>
                                            <td>English</td>
                                            <td>78/100</td>
                                            <td>B+</td>
                                            <td><span className="badge badge-success">Pass</span></td>
                                        </tr>
                                        <tr>
                                            <td>Science</td>
                                            <td>92/100</td>
                                            <td>A+</td>
                                            <td><span className="badge badge-success">Pass</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {activeTab === 'attendance' && (
                            <div>
                                <h2>Recent Attendance</h2>
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Day</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>28 Feb 2026</td>
                                            <td>Friday</td>
                                            <td><span className="badge badge-success">Present</span></td>
                                        </tr>
                                        <tr>
                                            <td>27 Feb 2026</td>
                                            <td>Thursday</td>
                                            <td><span className="badge badge-danger">Absent</span></td>
                                        </tr>
                                        <tr>
                                            <td>26 Feb 2026</td>
                                            <td>Wednesday</td>
                                            <td><span className="badge badge-success">Present</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
}
