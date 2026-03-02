import { Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ background: 'var(--bg-dark-start)', color: 'var(--text-light)', padding: '4rem 1.5rem', marginTop: 'auto' }}>
            <div className="container grid grid-cols-md-3 gap-8">
                <div>
                    <h3 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>Apex Travels</h3>
                    <p className="subtitle" style={{ color: 'var(--text-muted)' }}>
                        Connecting travelers with authentic local stays and immersive experiences worldwide.
                    </p>
                </div>
                <div>
                    <h4 style={{ color: 'white', marginBottom: '1rem' }}>Explore</h4>
                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Destinations</a></li>
                        <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Homestays</a></li>
                        <li><a href="#" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Local Guides</a></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ color: 'white', marginBottom: '1rem' }}>Follow Us</h4>
                    <div className="flex gap-4">
                        <a href="#" style={{ color: 'var(--text-muted)' }}><Facebook size={24} /></a>
                        <a href="#" style={{ color: 'var(--text-muted)' }}><Twitter size={24} /></a>
                        <a href="#" style={{ color: 'var(--text-muted)' }}><Instagram size={24} /></a>
                    </div>
                </div>
            </div>
            <div className="container mt-8" style={{ marginTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                &copy; {new Date().getFullYear()} Apex Travels Platform. All rights reserved.
            </div>
        </footer>
    );
}
