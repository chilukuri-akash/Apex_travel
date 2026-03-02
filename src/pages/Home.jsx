import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

export default function Home() {
    return (
        <div className="animate-fade-in">
            {/* Hero Section */}
            <section style={{
                position: 'relative',
                height: '80vh',
                minHeight: '600px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
            }}>
                <div style={{
                    position: 'absolute', inset: 0, zIndex: -1,
                    backgroundImage: 'url(/hero.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }} />
                <div style={{
                    position: 'absolute', inset: 0, zIndex: -1,
                    background: 'linear-gradient(to top, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.2) 50%, rgba(15,23,42,0.6) 100%)'
                }} />

                <div className="container" style={{ textAlign: 'center', color: 'white' }}>
                    <h1 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1, color: 'white' }}>
                        Find Your <span className="text-gradient">Perfect</span> Gateaway
                    </h1>
                    <p className="subtitle" style={{ color: '#e2e8f0', maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.25rem' }}>
                        Discover unique homestays and connect with local guides for an unforgettable travel experience.
                    </p>

                    {/* Quick Search Glass Card */}
                    <div className="glass glass-card delay-200" style={{
                        maxWidth: '900px', margin: '0 auto',
                        padding: '1rem', display: 'flex', flexWrap: 'wrap', gap: '1rem',
                        alignItems: 'center', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                        <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)' }}>
                            <MapPin size={20} color="var(--text-muted)" />
                            <input type="text" placeholder="Where to go?" style={{ border: 'none', width: '100%', outline: 'none', color: 'var(--text-main)', fontSize: '1rem' }} />
                        </div>
                        <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)' }}>
                            <Calendar size={20} color="var(--text-muted)" />
                            <input type="text" placeholder="Dates" style={{ border: 'none', width: '100%', outline: 'none', color: 'var(--text-main)', fontSize: '1rem' }} />
                        </div>
                        <div style={{ flex: '1 1 150px', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'white', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)' }}>
                            <Users size={20} color="var(--text-muted)" />
                            <input type="number" placeholder="Guests" min="1" style={{ border: 'none', width: '100%', outline: 'none', color: 'var(--text-main)', fontSize: '1rem' }} />
                        </div>
                        <Link to="/search" className="btn btn-primary" style={{ flex: '0 0 auto', padding: '0.85rem 2rem' }}>
                            <Search size={20} /> Search
                        </Link>
                    </div>
                </div>
            </section>

            {/* Recommended Section */}
            <section className="container" style={{ padding: '5rem 1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Featured Homestays</h2>
                        <p className="subtitle">Handpicked stays for your next adventure</p>
                    </div>
                    <Link to="/search" className="btn btn-outline">View All</Link>
                </div>

                <div className="grid grid-cols-1 grid-cols-md-2 grid-cols-lg-3 gap-8">
                    {[1, 2, 3].map((card) => (
                        <div key={card} className="glass-card" style={{ padding: 0, overflow: 'hidden', background: 'white' }}>
                            <div style={{ height: '200px', background: 'var(--bg-gradient-end)', position: 'relative' }}>
                                <img src="/hero.png" alt="Homestay Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                                    <span className="badge badge-rose">Top Rated</span>
                                </div>
                            </div>
                            <div style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span className="badge badge-green">Entire Cabin</span>
                                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>★ 4.9</span>
                                </div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Mountain View Retreat</h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                    <MapPin size={16} /> Swiss Alps
                                </p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                                    <div>
                                        <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>$150</span>
                                        <span style={{ color: 'var(--text-muted)' }}>/night</span>
                                    </div>
                                    <Link to="/search" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Book Now</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Guide / Insights banner */}
            <section style={{ background: 'var(--bg-gradient-end)', padding: '5rem 0' }}>
                <div className="container grid grid-cols-1 grid-cols-md-2 items-center gap-8">
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Connect with Local Guides</h2>
                        <p className="subtitle" style={{ marginBottom: '2rem' }}>
                            Get authentic insights and discover hidden gems only the locals know. Enhance your travel experience with personalized recommendations based on your destination.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/search" className="btn btn-primary">Find a Guide</Link>
                            <Link to="/dashboard" className="btn btn-outline">Become a Guide</Link>
                        </div>
                    </div>
                    <div style={{ position: 'relative', height: '400px', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
                        <img src="/hero.png" alt="Local Guide" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, transparent, rgba(0,0,0,0.5))' }}></div>
                    </div>
                </div>
            </section>
        </div>
    );
}
