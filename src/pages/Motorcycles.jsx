import { useEffect, useState } from 'react';
import api from '../api/axios';

function Motorcycles() {
    const [motorcycles, setMotorcycles] = useState([]);
    const [owners, setOwners] = useState([]);
    const [form, setForm] = useState({ brand: '', model: '', yearOfManufacture: '', licensePlate: '', ownerId: '' });
    const [editId, setEditId] = useState(null);
    const isAdmin = localStorage.getItem('role') === 'ROLE_ADMIN';

    const load = () => {
        api.get('/motorcycles').then(r => setMotorcycles(r.data));
        api.get('/owners').then(r => setOwners(r.data));
    };
    useEffect(() => { load(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { ownerId, ...data } = form;
        if (editId) { await api.put(`/motorcycles/${editId}?ownerId=${ownerId}`, data); }
        else { await api.post(`/motorcycles?ownerId=${ownerId}`, data); }
        setForm({ brand: '', model: '', yearOfManufacture: '', licensePlate: '', ownerId: '' });
        setEditId(null);
        load();
    };

    const handleEdit = (m) => {
        setForm({ brand: m.brand, model: m.model, yearOfManufacture: m.yearOfManufacture, licensePlate: m.licensePlate, ownerId: m.owner?.id || '' });
        setEditId(m.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) { await api.delete(`/motorcycles/${id}`); load(); }
    };

    return (
        <div style={{ padding: '32px' }}>
            <h2>Motorcycles</h2>
            {isAdmin && (
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <input style={s.input} placeholder="Brand" value={form.brand} onChange={e => setForm({ ...form, brand: e.target.value })} required />
                    <input style={s.input} placeholder="Model" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} required />
                    <input style={s.input} placeholder="Year" type="number" value={form.yearOfManufacture} onChange={e => setForm({ ...form, yearOfManufacture: e.target.value })} />
                    <input style={s.input} placeholder="License Plate" value={form.licensePlate} onChange={e => setForm({ ...form, licensePlate: e.target.value })} />
                    <select style={s.input} value={form.ownerId} onChange={e => setForm({ ...form, ownerId: e.target.value })} required>
                        <option value="">-- Select Owner --</option>
                        {owners.map(o => <option key={o.id} value={o.id}>{o.firstName} {o.lastName}</option>)}
                    </select>
                    <button type="submit" style={s.btn}>{editId ? 'Update' : 'Add'}</button>
                    {editId && <button type="button" style={s.btnCancel} onClick={() => { setEditId(null); setForm({ brand: '', model: '', yearOfManufacture: '', licensePlate: '', ownerId: '' }); }}>Cancel</button>}
                </form>
            )}
            <table style={s.table}>
                <thead><tr style={s.th}><th>ID</th><th>Brand</th><th>Model</th><th>Year</th><th>Plate</th><th>Owner</th>{isAdmin && <th>Actions</th>}</tr></thead>
                <tbody>
                    {motorcycles.map(m => (
                        <tr key={m.id} style={s.tr}>
                            <td>{m.id}</td><td>{m.brand}</td><td>{m.model}</td><td>{m.yearOfManufacture}</td><td>{m.licensePlate}</td>
                            <td>{m.owner?.firstName} {m.owner?.lastName}</td>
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

export default Motorcycles;