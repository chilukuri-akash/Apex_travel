import { useState } from 'react';
import { ShieldAlert, BookOpen, Key, Map } from 'lucide-react';

export default function Dashboard() {
    const [role, setRole] = useState('tourist'); // tourist, host, guide, admin

    const renderDashboard = () => {
        switch (role) {
            case 'host': return <HostDashboard />;
            case 'guide': return <GuideDashboard />;
            case 'admin': return <AdminDashboard />;
            case 'tourist':
            default: return <TouristDashboard />;
        }
    };

    return (
        <div className="container animate-fade-in" style={{ padding: '6rem 1.5rem', minHeight: '80vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Portal Access</h1>
                <p className="subtitle">Select your role to view your personalized dashboard</p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem', flexWrap: 'wrap' }}>
                    <button
                        onClick={() => setRole('tourist')}
                        className={`btn ${role === 'tourist' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ borderRadius: 'var(--radius-xl)' }}>
                        <BookOpen size={18} /> Tourist
                    </button>
                    <button
                        onClick={() => setRole('host')}
                        className={`btn ${role === 'host' ? 'btn-secondary' : 'btn-outline'}`}
                        style={{ borderRadius: 'var(--radius-xl)' }}>
                        <Key size={18} /> Homestay Host
                    </button>
                    <button
                        onClick={() => setRole('guide')}
                        className={`btn ${role === 'guide' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ borderRadius: 'var(--radius-xl)', background: role === 'guide' ? 'var(--text-main)' : 'transparent', color: role === 'guide' ? 'white' : 'var(--text-main)', borderColor: 'var(--text-main)' }}>
                        <Map size={18} /> Local Guide
                    </button>
                    <button
                        onClick={() => setRole('admin')}
                        className={`btn ${role === 'admin' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ borderRadius: 'var(--radius-xl)', background: role === 'admin' ? 'var(--accent)' : 'transparent', color: role === 'admin' ? 'white' : 'var(--accent)', borderColor: 'var(--accent)' }}>
                        <ShieldAlert size={18} /> Admin
                    </button>
                </div>
            </div>

            <div style={{ background: 'white', borderRadius: 'var(--radius-xl)', padding: '2rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                {renderDashboard()}
            </div>
        </div>
    );
}

// Sub-components for dashboards

function TouristDashboard() {
    return (
        <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>My Journeys</h2>
            <div className="grid grid-cols-md-2 gap-6">
                <div className="glass-card" style={{ border: '1px solid #e2e8f0', background: 'var(--bg-gradient-start)' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Upcoming Stays</h3>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', background: 'var(--bg-gradient-end)', overflow: 'hidden' }}>
                            <img src="/hero.png" alt="Cabin" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.1rem' }}>Lakeside Serenity</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Oct 12 - Oct 15, 2026</p>
                            <span className="badge badge-green">Confirmed</span>
                        </div>
                    </div>
                </div>

                <div className="glass-card" style={{ border: '1px solid #e2e8f0', background: 'var(--bg-gradient-start)' }}>
                    <h3 style={{ marginBottom: '1rem' }}>Booked Tours</h3>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                        <div style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-md)', background: 'var(--bg-gradient-end)', overflow: 'hidden' }}>
                            <img src="/hero.png" alt="Tour" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.1rem' }}>Emerald Valley Trek</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Oct 13, 2026 • 8:00 AM</p>
                            <span className="badge badge-blue">With Guide</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function HostDashboard() {
    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--secondary)' }}>Hosting Overview</h2>
                <button className="btn btn-secondary">+ Add Listing</button>
            </div>

            <div className="grid grid-cols-md-3 gap-6" style={{ marginBottom: '2rem' }}>
                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                    <p style={{ color: 'var(--text-muted)' }}>Total Earnings</p>
                    <h3 style={{ fontSize: '2rem', color: 'var(--secondary)' }}>$2,450</h3>
                </div>
                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                    <p style={{ color: 'var(--text-muted)' }}>Upcoming Guests</p>
                    <h3 style={{ fontSize: '2rem', color: 'var(--primary)' }}>4</h3>
                </div>
                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                    <p style={{ color: 'var(--text-muted)' }}>Overall Rating</p>
                    <h3 style={{ fontSize: '2rem', color: 'var(--accent)' }}>4.9/5</h3>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>Active Listings</h3>
            <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: 'var(--bg-gradient-start)' }}>
                        <tr>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Property</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Status</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Price</th>
                            <th style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <img src="/hero.png" alt="Cabin" style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
                                <span>Mountain View Retreat</span>
                            </td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}><span className="badge badge-green">Active</span></td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>$150/night</td>
                            <td style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0' }}>
                                <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Edit</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function GuideDashboard() {
    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--text-main)' }}>Guide Hub</h2>
                <button className="btn" style={{ background: 'var(--text-main)', color: 'white' }}>+ Add Insight</button>
            </div>

            <div className="grid grid-cols-md-2 gap-6">
                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>My Tours</h3>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        <li style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.5rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                            <span>Emerald Valley Trek</span>
                            <span className="badge badge-green">Active</span>
                        </li>
                        <li style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-sm)', marginBottom: '0.5rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between' }}>
                            <span>Historical City Walk</span>
                            <span className="badge badge-green">Active</span>
                        </li>
                    </ul>
                </div>

                <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Recent Insights</h3>
                    <div style={{ background: 'white', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid #e2e8f0', marginBottom: '0.5rem' }}>
                        <p style={{ fontWeight: 600 }}>Best coffee in town</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Added note about 'The Roastery' being perfect for early mornings.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AdminDashboard() {
    return (
        <div className="animate-fade-in">
            <h2 style={{ fontSize: '1.75rem', color: 'var(--accent)', marginBottom: '2rem' }}>Platform Administration</h2>

            <div className="grid grid-cols-md-4 gap-4" style={{ marginBottom: '2rem' }}>
                <div style={{ background: 'var(--bg-gradient-start)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <h4 style={{ color: 'var(--text-muted)' }}>Users</h4>
                    <h2 style={{ fontSize: '1.8rem' }}>1,245</h2>
                </div>
                <div style={{ background: 'var(--bg-gradient-start)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <h4 style={{ color: 'var(--text-muted)' }}>Hosts</h4>
                    <h2 style={{ fontSize: '1.8rem' }}>312</h2>
                </div>
                <div style={{ background: 'var(--bg-gradient-start)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <h4 style={{ color: 'var(--text-muted)' }}>Homestays</h4>
                    <h2 style={{ fontSize: '1.8rem' }}>458</h2>
                </div>
                <div style={{ background: 'var(--bg-gradient-start)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <h4 style={{ color: 'var(--text-muted)' }}>Pending</h4>
                    <h2 style={{ fontSize: '1.8rem', color: 'var(--accent)' }}>12</h2>
                </div>
            </div>

            <h3 style={{ marginBottom: '1rem' }}>Recent Reports / Moderation Queue</h3>
            <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
                <p style={{ color: 'var(--text-muted)' }}>No new items require moderation. Platform is running smoothly.</p>
            </div>
        </div>
    );
}
