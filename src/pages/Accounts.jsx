import { FileText, CreditCard, Download } from 'lucide-react';

export default function Accounts() {
    return (
        <div className="dashboard animate-up">
            <div className="container">
                <div className="dashboard-header">
                    <h1 className="dashboard-title">Accounts & Fee Challans</h1>
                    <p className="dashboard-subtitle">View and manage your fee payments.</p>
                </div>

                <div className="card" style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <p style={{ color: 'hsl(var(--text-muted))', marginBottom: '0.5rem' }}>Current Outstanding Balance</p>
                            <h2 style={{ fontSize: '2.5rem', color: 'hsl(var(--text-main))' }}>Rs. 15,500</h2>
                        </div>
                        <button className="btn btn-primary"><CreditCard size={18} /> Pay Online</button>
                    </div>
                </div>

                <div className="card">
                    <h2>Challan History</h2>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Challan No.</th>
                                <th>Month</th>
                                <th>Amount</th>
                                <th>Due Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>CH-2026-003</td>
                                <td>March 2026</td>
                                <td>Rs. 15,500</td>
                                <td>10 Mar 2026</td>
                                <td><span className="badge badge-warning">Pending</span></td>
                                <td><button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}><Download size={14} /> PDF</button></td>
                            </tr>
                            <tr>
                                <td>CH-2026-002</td>
                                <td>February 2026</td>
                                <td>Rs. 15,500</td>
                                <td>10 Feb 2026</td>
                                <td><span className="badge badge-success">Paid</span></td>
                                <td><button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}><Download size={14} /> PDF</button></td>
                            </tr>
                            <tr>
                                <td>CH-2026-001</td>
                                <td>January 2026</td>
                                <td>Rs. 15,500</td>
                                <td>10 Jan 2026</td>
                                <td><span className="badge badge-success">Paid</span></td>
                                <td><button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}><Download size={14} /> PDF</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
