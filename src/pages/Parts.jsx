import { useEffect, useState } from 'react';
import api from '../api/axios';

function Parts() {
    const [parts, setParts] = useState([]);
    const [serviceRecords, setServiceRecords] = useState([]);
    const [form, setForm] = useState({ name: '', price: '', serviceRecordId: '' });
    const [editId, setEditId] = useState(null);
    const isAdmin = localStorage.getItem('role') === 'ROLE_ADMIN';

    const load = () => {
        api.get('/parts').then(r => setParts(Array.isArray(r.data) ? r.data : []));
        api.get('/service-records').then(r => setServiceRecords(Array.isArray(r.data) ? r.data : []));
    };
    useEffect(() => { load(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { serviceRecordId, ...data } = form;
        if (editId) { await api.put(`/parts/${editId}?serviceRecordId=${serviceRecordId}`, data); }
        else { await api.post(`/parts?serviceRecordId=${serviceRecordId}`, data); }
        setForm({ name: '', price: '', serviceRecordId: '' });
        setEditId(null);
        load();
    };

    const handleEdit = (p) => {
        setForm({ name: p.name, price: p.price, serviceRecordId: p.serviceRecordId || '' });
        setEditId(p.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) { await api.delete(`/parts/${id}`); load(); }
    };

    return (
        <div style={{ padding: '32px' }}>
            <h2>Parts</h2>
            {isAdmin && (
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <input style={s.input} placeholder="Part Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
                    <input style={s.input} placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                    <select style={s.input} value={form.serviceRecordId} onChange={e => setForm({ ...form, serviceRecordId: e.target.value })} required>
                        <option value="">-- Service Record --</option>
                        {serviceRecords.map(sr => (
                            <option key={sr.id} value={sr.id}>
                                {sr.motorcycle?.brand} {sr.motorcycle?.model} - {sr.date}
                            </option>
                        ))}
                    </select>
                    <button type="submit" style={s.btn}>{editId ? 'Update' : 'Add'}</button>
                    {editId && <button type="button" style={s.btnCancel} onClick={() => { setEditId(null); setForm({ name: '', price: '', serviceRecordId: '' }); }}>Cancel</button>}
                </form>
            )}
            <table style={s.table}>
                <thead>
                    <tr style={s.th}>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Service Record</th>
                        {isAdmin && <th>Actions</th>}
                    </tr>
                </thead>
                <tbody>
                    {parts.map(p => (
                        <tr key={p.id} style={s.tr}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price} RSD</td>
                            <td>{p.serviceRecordInfo || '-'}</td>
                            {isAdmin && (
                                <td>
                                    <button style={s.editBtn} onClick={() => handleEdit(p)}>Edit</button>
                                    <button style={s.delBtn} onClick={() => handleDelete(p.id)}>Delete</button>
                                </td>
                            )}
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

export default Parts;