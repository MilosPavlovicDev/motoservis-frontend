import { useEffect, useState } from 'react';
import api from '../api/axios';

function Owners() {
    const [owners, setOwners] = useState([]);
    const [form, setForm] = useState({ firstName: '', lastName: '', phone: '', email: '' });
    const [editId, setEditId] = useState(null);
    const role = localStorage.getItem('role');
    const isAdmin = role === 'ROLE_ADMIN';

    const load = () => api.get('/owners').then(r => setOwners(r.data));
    useEffect(() => { load(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editId) {
            await api.put(`/owners/${editId}`, form);
        } else {
            await api.post('/owners', form);
        }
        setForm({ firstName: '', lastName: '', phone: '', email: '' });
        setEditId(null);
        load();
    };

    const handleEdit = (owner) => {
        setForm({ firstName: owner.firstName, lastName: owner.lastName, phone: owner.phone, email: owner.email });
        setEditId(owner.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/owners/${id}`);
            load();
        }
    };

    return (
        <div style={styles.container}>
            <h2>Owners</h2>
            {isAdmin && (
                <form onSubmit={handleSubmit} style={styles.form}>
                    <input style={styles.input} placeholder="First Name" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} required />
                    <input style={styles.input} placeholder="Last Name" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} required />
                    <input style={styles.input} placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    <input style={styles.input} placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    <button type="submit" style={styles.btn}>{editId ? 'Update' : 'Add'}</button>
                    {editId && <button type="button" style={styles.btnCancel} onClick={() => { setEditId(null); setForm({ firstName: '', lastName: '', phone: '', email: '' }); }}>Cancel</button>}
                </form>
            )}
            <table style={styles.table}>
                <thead><tr style={styles.th}>
                    <th>ID</th><th>First Name</th><th>Last Name</th><th>Phone</th><th>Email</th>{isAdmin && <th>Actions</th>}
                </tr></thead>
                <tbody>
                    {owners.map(o => (
                        <tr key={o.id} style={styles.tr}>
                            <td>{o.id}</td><td>{o.firstName}</td><td>{o.lastName}</td><td>{o.phone}</td><td>{o.email}</td>
                            {isAdmin && <td>
                                <button style={styles.editBtn} onClick={() => handleEdit(o)}>Edit</button>
                                <button style={styles.delBtn} onClick={() => handleDelete(o.id)}>Delete</button>
                            </td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const styles = {
    container: { padding: '32px' },
    form: { display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' },
    input: { padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' },
    btn: { padding: '8px 16px', background: '#1a1a1a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    btnCancel: { padding: '8px 16px', background: '#888', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    table: { width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    th: { background: '#1a1a1a', color: 'white', textAlign: 'left', padding: '12px 16px' },
    tr: { borderBottom: '1px solid #eee', padding: '12px 16px' },
    editBtn: { marginRight: '8px', padding: '4px 10px', background: '#555', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    delBtn: { padding: '4px 10px', background: '#c0392b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};

export default Owners;