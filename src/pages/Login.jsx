import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { username, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.role);
            localStorage.setItem('username', res.data.username);
            navigate('/');
        } catch {
            setError('Invalid username or password');
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>🏍️ Moto Servis</h2>
                <p style={styles.subtitle}>Sign in to your account</p>
                {error && <p style={styles.error}>{error}</p>}
                <form onSubmit={handleLogin}>
                    <input style={styles.input} type="text" placeholder="Username"
                        value={username} onChange={e => setUsername(e.target.value)} required />
                    <input style={styles.input} type="password" placeholder="Password"
                        value={password} onChange={e => setPassword(e.target.value)} required />
                    <button type="submit" style={styles.btn}>Login</button>
                </form>
            </div>
        </div>
    );
}

const styles = {
    container: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', background: '#f5f5f5' },
    card: { background: 'white', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', width: '360px' },
    title: { textAlign: 'center', marginBottom: '4px' },
    subtitle: { textAlign: 'center', color: '#888', marginBottom: '24px' },
    error: { color: 'red', textAlign: 'center', marginBottom: '12px' },
    input: { width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box', fontSize: '14px' },
    btn: { width: '100%', padding: '12px', background: '#1a1a1a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px' }
};

export default Login;