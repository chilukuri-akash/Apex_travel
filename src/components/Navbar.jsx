import { Link, useLocation } from 'react-router-dom';
import { Compass, UserCircle, Search, Home as HomeIcon } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const bgClass = scrolled ? 'glass shadow-md' : 'bg-transparent';

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${bgClass}`} style={{ padding: scrolled ? '0.75rem 0' : '1.5rem 0' }}>
            <div className="container flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
                    <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
                        <Compass color="white" size={24} />
                    </div>
                    <span className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                        Apex Travels
                    </span>
                </Link>

                <div className="flex gap-6 items-center" style={{ display: 'flex', gap: '2rem' }}>
                    <Link to="/" style={{ textDecoration: 'none', color: location.pathname === '/' ? 'var(--primary)' : 'var(--text-main)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <HomeIcon size={18} /> Home
                    </Link>
                    <Link to="/search" style={{ textDecoration: 'none', color: location.pathname === '/search' ? 'var(--primary)' : 'var(--text-main)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Search size={18} /> Discover
                    </Link>
                    <Link to="/dashboard" className="btn btn-primary" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <UserCircle size={20} /> Portal Access
                    </Link>
                </div>
            </div>
        </nav>
    );
}
