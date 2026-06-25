import { useEffect, useState } from 'react';
import api from '../api/axios';

function Mechanics() {
    const [mechanics, setMechanics] = useState([]);
    const [form, setForm] = useState({ firstName: '', lastName: '', specialization: '' });
    const [editId, setEditId] = useState(null);
    const isAdmin = localStorage.getItem('role') === 'ROLE_ADMIN';

    const load = () => api.get('/mechanics').then(r => setMechanics(r.data));
    useEffect(() => { load(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editId) { await api.put(`/mechanics/${editId}`, form); }
        else { await api.post('/mechanics', form); }
        setForm({ firstName: '', lastName: '', specialization: '' });
        setEditId(null);
        load();
    };

    const handleEdit = (m) => {
        setForm({ firstName: m.firstName, lastName: m.lastName, specialization: m.specialization });
        setEditId(m.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) { await api.delete(`/mechanics/${id}`); load(); }
    };

    return (
        <div style={{ padding: '32px' }}>
            <h2>Mechanics</h2>
            {isAdmin && (
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <input style={s.input} placeholder="First Name" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} required />
                    <input style={s.input} placeholder="Last Name" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} required />
                    <input style={s.input} placeholder="Specialization" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} />
                    <button type="submit" style={s.btn}>{editId ? 'Update' : 'Add'}</button>
                    {editId && <button type="button" style={s.btnCancel} onClick={() => { setEditId(null); setForm({ firstName: '', lastName: '', specialization: '' }); }}>Cancel</button>}
                </form>
            )}
            <table style={s.table}>
                <thead><tr style={s.th}><th>ID</th><th>First Name</th><th>Last Name</th><th>Specialization</th>{isAdmin && <th>Actions</th>}</tr></thead>
                <tbody>
                    {mechanics.map(m => (
                        <tr key={m.id} style={s.tr}>
                            <td>{m.id}</td><td>{m.firstName}</td><td>{m.lastName}</td><td>{m.specialization}</td>
                            {isAdmin && <td>
                                <button style={s.editBtn} onClick={() => handleEdit(m)}>Edit</button>
                                <button style={s.delBtn} onClick={() => handleDelete(m.id)}>Delete</button>
                            </td>}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

const s = {
    input: { padding: '8px 12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px' },
    btn: { padding: '8px 16px', background: '#1a1a1a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    btnCancel: { padding: '8px 16px', background: '#888', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    table: { width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
    th: { background: '#1a1a1a', color: 'white', textAlign: 'left', padding: '12px 16px' },
    tr: { borderBottom: '1px solid #eee' },
    editBtn: { marginRight: '8px', padding: '4px 10px', background: '#555', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    delBtn: { padding: '4px 10px', background: '#c0392b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};

export default Mechanics;