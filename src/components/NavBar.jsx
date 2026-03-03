import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import classNames from 'classnames';

export default function NavBar({ currentPage, setPage }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={classNames('navbar', { scrolled })}>
            <div className="container nav-content">
                <div className="brand" onClick={() => setPage('home')}>
                    <div className="brand-icon">
                        <BookOpen size={24} />
                    </div>
                    <span>Leads Lyceum</span>
                </div>
                <div className="nav-links">
                    <span className={classNames('nav-link', { active: currentPage === 'home' })} onClick={() => setPage('home')}>Home</span>
                    <span className={classNames('nav-link', { active: currentPage === 'admission' })} onClick={() => setPage('admission')}>Admissions</span>
                    <span className={classNames('nav-link', { active: currentPage === 'portal' })} onClick={() => setPage('portal')}>Student Portal</span>
                    <span className={classNames('nav-link', { active: currentPage === 'accounts' })} onClick={() => setPage('accounts')}>Accounts</span>
                </div>
                <button className="btn btn-primary" onClick={() => setPage('admission')}>Enroll Now</button>
            </div>
        </nav>
    );
}
