export default function Admission() {
    return (
        <div className="dashboard animate-up">
            <div className="container">
                <div className="dashboard-header">
                    <h1 className="dashboard-title">Online Admission Form</h1>
                    <p className="dashboard-subtitle">Apply for academic year 2026-2027.</p>
                </div>

                <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <form onSubmit={(e) => { e.preventDefault(); alert('Application submitted successfully!'); }}>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Student Name</label>
                            <input type="text" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border))' }} placeholder="Enter full name" />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Date of Birth</label>
                                <input type="date" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border))' }} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Applying For Class</label>
                                <select required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border))' }}>
                                    <option value="">Select Class</option>
                                    <option value="PN">Pre-Nursery</option>
                                    <option value="N">Nursery</option>
                                    <option value="KG">Kindergarten</option>
                                    <option value="1">Class 1</option>
                                    <option value="2">Class 2</option>
                                    <option value="8">Class 8</option>
                                    <option value="9">Matric 9th</option>
                                    <option value="10">Matric 10th</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ marginBottom: '1.5rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Parent/Guardian Name</label>
                            <input type="text" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border))' }} placeholder="Enter parent's name" />
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Contact Number</label>
                            <input type="tel" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid hsl(var(--border))' }} placeholder="e.g. 03xx-xxxxxxx" />
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Application</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
