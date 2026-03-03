import { GraduationCap, Users, BookOpen, Trophy } from 'lucide-react';

export default function Home({ setPage }) {
    return (
        <div className="animate-up">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg"></div>
                <div className="container hero-content">
                    <div className="hero-text">
                        <h1 className="animate-up delay-1">Empowering the Leaders of Tomorrow</h1>
                        <p className="animate-up delay-2">
                            Leads Lyceum School offers a world-class education from Pre-Nursery to Matric.
                            We nurture intellectual curiosity and inspire students to achieve greatness.
                        </p>
                        <div className="hero-actions animate-up delay-3">
                            <button className="btn btn-primary" onClick={() => setPage('admission')}>Apply for Admission</button>
                            <button className="btn btn-outline" onClick={() => setPage('portal')}>Explore Portal</button>
                        </div>
                    </div>
                    <div className="hero-image animate-up delay-2">
                        <div className="hero-image-placeholder">
                            <img src="/hero_image.png" alt="Students learning" />
                        </div>
                        <div className="floating-card">
                            <div className="floating-icon">
                                <Trophy size={24} />
                            </div>
                            <div>
                                <strong>A+ Grade</strong>
                                <p style={{ margin: 0, color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>Excellence Award</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features">
                <div className="container">
                    <h2 className="section-title">Why Choose Us?</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon"><GraduationCap size={40} /></div>
                            <h3>Expert Faculty</h3>
                            <p>Highly qualified teachers dedicated to nurturing student potential.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><BookOpen size={40} /></div>
                            <h3>Modern Curriculum</h3>
                            <p>Comprehensive education that blends theory with practical skills.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"><Users size={40} /></div>
                            <h3>Holistic Development</h3>
                            <p>Focus on sports, arts, and character building alongside academics.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Admissions CTA */}
            <section className="section admissions">
                <div className="container">
                    <h2 className="section-title">Admissions Open 2026-2027</h2>
                    <p>Join the Leads Lyceum family. Seats are filling fast for Pre-Nursery to Matric.</p>
                    <button className="btn btn-white" onClick={() => setPage('admission')}>Start Enrollment Process</button>
                </div>
            </section>
        </div>
    );
}
