import { useEffect, useState } from 'react';
import api from '../api/axios';

function Dashboard() {
    const [stats, setStats] = useState({ owners: 0, motorcycles: 0, mechanics: 0, serviceRecords: 0, parts: 0 });
    const username = localStorage.getItem('username');
    const role = localStorage.getItem('role');

    useEffect(() => {
        Promise.all([
            api.get('/owners'),
            api.get('/motorcycles'),
            api.get('/mechanics'),
            api.get('/service-records'),
            api.get('/parts')
        ]).then(([owners, motorcycles, mechanics, serviceRecords, parts]) => {
            setStats({
                owners: owners.data.length,
                motorcycles: motorcycles.data.length,
                mechanics: mechanics.data.length,
                serviceRecords: serviceRecords.data.length,
                parts: parts.data.length
            });
        });
    }, []);

    return (
        <div style={styles.container}>
            <h2>Welcome, {username} <span style={styles.role}>({role})</span></h2>
            <div style={styles.grid}>
                {[
                    { label: 'Owners', value: stats.owners, emoji: '👤' },
                    { label: 'Motorcycles', value: stats.motorcycles, emoji: '🏍️' },
                    { label: 'Mechanics', value: stats.mechanics, emoji: '🔧' },
                    { label: 'Service Records', value: stats.serviceRecords, emoji: '📋' },
                    { label: 'Parts', value: stats.parts, emoji: '⚙️' },
                ].map(s => (
                    <div key={s.label} style={styles.card}>
                        <div style={styles.emoji}>{s.emoji}</div>
                        <div style={styles.value}>{s.value}</div>
                        <div style={styles.label}>{s.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: { padding: '32px' },
    role: { color: '#888', fontSize: '0.9rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '20px', marginTop: '24px' },
    card: { background: 'white', borderRadius: '12px', padding: '24px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    emoji: { fontSize: '2rem', marginBottom: '8px' },
    value: { fontSize: '2rem', fontWeight: 'bold', color: '#1a1a1a' },
    label: { color: '#888', fontSize: '0.9rem', marginTop: '4px' }
};

export default Dashboard;