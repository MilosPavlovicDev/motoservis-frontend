import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();
    const role = localStorage.getItem('role');

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('username');
        navigate('/login');
    };

    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.brand}>🏍️ Moto Servis</Link>
            <div style={styles.links}>
                <Link to="/owners" style={styles.link}>Owners</Link>
                <Link to="/motorcycles" style={styles.link}>Motorcycles</Link>
                <Link to="/mechanics" style={styles.link}>Mechanics</Link>
                <Link to="/service-records" style={styles.link}>Service Records</Link>
                <Link to="/parts" style={styles.link}>Parts</Link>
            </div>
            <div style={styles.right}>
                <span style={styles.role}>{role}</span>
                <button onClick={logout} style={styles.btn}>Logout</button>
            </div>
        </nav>
    );
}

const styles = {
    nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#1a1a1a', padding: '12px 24px' },
    brand: { color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.2rem' },
    links: { display: 'flex', gap: '20px' },
    link: { color: '#ccc', textDecoration: 'none', fontSize: '0.9rem' },
    right: { display: 'flex', alignItems: 'center', gap: '12px' },
    role: { color: '#aaa', fontSize: '0.85rem' },
    btn: { background: '#444', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer' }
};

export default Navbar;