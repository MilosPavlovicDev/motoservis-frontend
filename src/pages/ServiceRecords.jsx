import { useEffect, useState } from 'react';
import api from '../api/axios';

function ServiceRecords() {
    const [records, setRecords] = useState([]);
    const [motorcycles, setMotorcycles] = useState([]);
    const [mechanics, setMechanics] = useState([]);
    const [form, setForm] = useState({ date: '', problemDescription: '', laborCost: '', status: 'IN_PROGRESS', motorcycleId: '', mechanicId: '' });
    const [editId, setEditId] = useState(null);
    const isAdmin = localStorage.getItem('role') === 'ROLE_ADMIN';

    const load = () => {
    api.get('/service-records').then(r => setRecords(Array.isArray(r.data) ? r.data : []));
    api.get('/motorcycles').then(r => setMotorcycles(Array.isArray(r.data) ? r.data : []));
    api.get('/mechanics').then(r => setMechanics(Array.isArray(r.data) ? r.data : []));
};
    useEffect(() => { load(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { motorcycleId, mechanicId, ...data } = form;
        const params = `?motorcycleId=${motorcycleId}&mechanicId=${mechanicId}`;
        if (editId) { await api.put(`/service-records/${editId}${params}`, data); }
        else { await api.post(`/service-records${params}`, data); }
        setForm({ date: '', problemDescription: '', laborCost: '', status: 'IN_PROGRESS', motorcycleId: '', mechanicId: '' });
        setEditId(null);
        load();
    };

    const handleEdit = (r) => {
        setForm({ date: r.date, problemDescription: r.problemDescription, laborCost: r.laborCost, status: r.status, motorcycleId: r.motorcycle?.id || '', mechanicId: r.mechanic?.id || '' });
        setEditId(r.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) { await api.delete(`/service-records/${id}`); load(); }
    };

    const statusColor = (status) => ({ IN_PROGRESS: '#f39c12', COMPLETED: '#27ae60', WAITING_FOR_PARTS: '#888' }[status] || '#888');

    return (
        <div style={{ padding: '32px' }}>
            <h2>Service Records</h2>
            {isAdmin && (
                <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
                    <input style={s.input} type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required />
                    <input style={s.input} placeholder="Problem Description" value={form.problemDescription} onChange={e => setForm({ ...form, problemDescription: e.target.value })} />
                    <input style={s.input} placeholder="Labor Cost" type="number" value={form.laborCost} onChange={e => setForm({ ...form, laborCost: e.target.value })} />
                    <select style={s.input} value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="WAITING_FOR_PARTS">Waiting for Parts</option>
                    </select>
                    <select style={s.input} value={form.motorcycleId} onChange={e => setForm({ ...form, motorcycleId: e.target.value })} required>
                        <option value="">-- Motorcycle --</option>
                        {motorcycles.map(m => <option key={m.id} value={m.id}>{m.brand} {m.model}</option>)}
                    </select>
                    <select style={s.input} value={form.mechanicId} onChange={e => setForm({ ...form, mechanicId: e.target.value })} required>
                        <option value="">-- Mechanic --</option>
                        {mechanics.map(m => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
                    </select>
                    <button type="submit" style={s.btn}>{editId ? 'Update' : 'Add'}</button>
                    {editId && <button type="button" style={s.btnCancel} onClick={() => setEditId(null)}>Cancel</button>}
                </form>
            )}
            <table style={s.table}>
                <thead><tr style={s.th}><th>ID</th><th>Motorcycle</th><th>Mechanic</th><th>Date</th><th>Problem</th><th>Labor Cost</th><th>Status</th>{isAdmin && <th>Actions</th>}</tr></thead>
                <tbody>
                    {records.map(r => (
                        <tr key={r.id} style={s.tr}>
                            <td>{r.id}</td>
                            <td>{r.motorcycle?.brand} {r.motorcycle?.model}</td>
                            <td>{r.mechanic?.firstName} {r.mechanic?.lastName}</td>
                            <td>{r.date}</td>
                            <td>{r.problemDescription}</td>
                            <td>{r.laborCost} RSD</td>
                            <td><span style={{ ...s.badge, background: statusColor(r.status) }}>{r.status}</span></td>
                            {isAdmin && <td>
                                <button style={s.editBtn} onClick={() => handleEdit(r)}>Edit</button>
                                <button style={s.delBtn} onClick={() => handleDelete(r.id)}>Delete</button>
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
    badge: { padding: '3px 8px', borderRadius: '12px', color: 'white', fontSize: '0.8rem' },
    editBtn: { marginRight: '8px', padding: '4px 10px', background: '#555', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    delBtn: { padding: '4px 10px', background: '#c0392b', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};

export default ServiceRecords;