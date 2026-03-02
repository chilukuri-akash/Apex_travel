import { useState } from 'react';
import { Filter, Star, MapPin, Map } from 'lucide-react';

export default function Search() {
    const [activeTab, setActiveTab] = useState('homestays'); // homestays, attractions

    return (
        <div className="container animate-fade-in" style={{ padding: '6rem 1.5rem', minHeight: '80vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ fontSize: '2.5rem' }}>Discover Your Destination</h1>

                {/* Toggle between Homestays and Attractions */}
                <div style={{ display: 'flex', background: 'white', padding: '0.25rem', borderRadius: 'var(--radius-xl)', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <button
                        onClick={() => setActiveTab('homestays')}
                        style={{
                            padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-xl)',
                            background: activeTab === 'homestays' ? 'var(--primary)' : 'transparent',
                            color: activeTab === 'homestays' ? 'white' : 'var(--text-muted)',
                            border: 'none', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s'
                        }}>
                        Homestays
                    </button>
                    <button
                        onClick={() => setActiveTab('attractions')}
                        style={{
                            padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-xl)',
                            background: activeTab === 'attractions' ? 'var(--secondary)' : 'transparent',
                            color: activeTab === 'attractions' ? 'white' : 'var(--text-muted)',
                            border: 'none', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s'
                        }}>
                        Tourism Spots
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-md-3 gap-8">
                {/* Sidebar Filters */}
                <aside className="glass-card" style={{ background: 'white', alignSelf: 'start', position: 'sticky', top: '6rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                        <Filter size={20} /> <h3 style={{ fontSize: '1.25rem' }}>Filters</h3>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ marginBottom: '0.75rem' }}>Location</h4>
                        <div className="flex items-center gap-2" style={{ background: 'var(--bg-gradient-start)', padding: '0.5rem 1rem', borderRadius: 'var(--radius-sm)' }}>
                            <MapPin size={16} color="var(--primary)" />
                            <input type="text" placeholder="Search City..." style={{ border: 'none', background: 'transparent', width: '100%', outline: 'none' }} />
                        </div>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ marginBottom: '0.75rem' }}>Price Range</h4>
                        <input type="range" min="0" max="1000" style={{ width: '100%', accentColor: 'var(--primary)' }} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                            <span>$50</span>
                            <span>$1000+</span>
                        </div>
                    </div>

                    <button className="btn btn-primary" style={{ width: '100%' }}>Apply Filters</button>
                </aside>

                {/* Results */}
                <main className="col-span-2" style={{ gridColumn: 'span 2' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
                        <span>Showing 12 {activeTab}</span>
                        <span style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', cursor: 'pointer' }}><Map size={16} /> Map View</span>
                    </div>

                    <div className="flex flex-col gap-6">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="glass-card" style={{ display: 'flex', padding: '1rem', background: 'white', gap: '1.5rem' }}>
                                <div style={{ width: '250px', height: '180px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                    <img src="/hero.png" alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{activeTab === 'homestays' ? 'Entire Villa' : 'Nature Reserve'}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 600 }}>
                                                <Star size={16} fill="var(--accent)" color="var(--accent)" /> 4.9
                                            </span>
                                        </div>
                                        <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0' }}>{activeTab === 'homestays' ? 'Lakeside Serenity Villa' : 'Emerald Valley Trek'}</h3>
                                        <p style={{ color: 'var(--text-muted)' }}>
                                            {activeTab === 'homestays' ? '3 Guests • 2 Bedrooms • Free Wifi • Lake View' : 'Guided tour focusing on native flora and fauna. Perfect for nature lovers.'}
                                        </p>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '1rem' }}>
                                        {activeTab === 'homestays' ? (
                                            <div>
                                                <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>$120</span>
                                                <span style={{ color: 'var(--text-muted)' }}>/night</span>
                                            </div>
                                        ) : (
                                            <span className="badge badge-blue">Local Guide Available</span>
                                        )}
                                        <button className={activeTab === 'homestays' ? "btn btn-primary" : "btn btn-secondary"}>
                                            {activeTab === 'homestays' ? 'Book Stay' : 'View Details'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
