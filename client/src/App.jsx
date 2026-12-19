import React from "react";
import { useEffect, useMemo, useState } from 'react';
import { BellRing, FileText, Plus, Search, Trash2, Pencil, ShieldCheck, Clock3, AlertTriangle, X, CalendarDays } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const emptyForm = { title: '', category: 'Identity', documentNumber: '', issueDate: '', expiryDate: '', notes: '' };
const dateText = value => new Date(value).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
function getStatus(expiryDate) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const expiry = new Date(expiryDate); expiry.setHours(0, 0, 0, 0);
  const days = Math.ceil((expiry - today) / 86400000);
  if (days < 0) return { label: 'Expired', className: 'expired', days };
  if (days <= 30) return { label: days === 0 ? 'Expires today' : `Due in ${days} days`, className: 'upcoming', days };
  return { label: 'Valid', className: 'valid', days };
}

export default function App() {
  const [documents, setDocuments] = useState([]);
  const [summary, setSummary] = useState({ total: 0, expired: 0, upcoming: 0, valid: 0 });
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true); setError('');
    try {
      const [docsRes, summaryRes] = await Promise.all([fetch(`${API}/documents`), fetch(`${API}/documents/summary`)]);
      if (!docsRes.ok || !summaryRes.ok) throw new Error('Could not load documents. Check the server connection.');
      setDocuments(await docsRes.json()); setSummary(await summaryRes.json());
    } catch (e) { setError(e.message); } finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  const visible = useMemo(() => documents.filter(d => {
    const matchSearch = `${d.title} ${d.documentNumber} ${d.category}`.toLowerCase().includes(search.toLowerCase());
    const status = getStatus(d.expiryDate).className;
    return matchSearch && (filter === 'All' || status === filter.toLowerCase());
  }), [documents, search, filter]);

  function openAdd() { setEditing(null); setForm(emptyForm); setError(''); setModal(true); }
  function openEdit(doc) {
    setEditing(doc._id); setForm({ title: doc.title, category: doc.category, documentNumber: doc.documentNumber || '', issueDate: doc.issueDate.slice(0, 10), expiryDate: doc.expiryDate.slice(0, 10), notes: doc.notes || '' }); setError(''); setModal(true);
  }
  async function save(e) {
    e.preventDefault(); setError('');
    if (new Date(form.expiryDate) < new Date(form.issueDate)) { setError('Expiry date cannot be earlier than issue date.'); return; }
    try {
      const res = await fetch(`${API}/documents${editing ? `/${editing}` : ''}`, { method: editing ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json(); if (!res.ok) throw new Error(data.message || 'Unable to save document.');
      setModal(false); await load();
    } catch (e) { setError(e.message); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this document?')) return;
    try { const res = await fetch(`${API}/documents/${id}`, { method: 'DELETE' }); const data = await res.json(); if (!res.ok) throw new Error(data.message); await load(); }
    catch (e) { setError(e.message); }
  }

  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brand-icon"><FileText size={22}/></div><div><strong>DocuAlert</strong><small>DOCUMENT ORGANIZER</small></div></div><div className="top-right"><span className="secure"><ShieldCheck size={15}/> Your documents, organized</span><div className="avatar">DA</div></div></header>
    <main className="main">
      <section className="welcome"><div><div className="eyebrow">YOUR PERSONAL DOCUMENT HUB</div><h1>Stay ahead of <span>expiry dates.</span></h1><p>Keep your important documents organized and never miss a renewal.</p></div><button className="primary" onClick={openAdd}><Plus size={18}/> Add document</button></section>
      <section className="stats">
        <Stat icon={<FileText/>} label="Total documents" value={summary.total} tone="blue"/>
        <Stat icon={<AlertTriangle/>} label="Expired" value={summary.expired} tone="red"/>
        <Stat icon={<BellRing/>} label="Due in 30 days" value={summary.upcoming} tone="amber"/>
        <Stat icon={<ShieldCheck/>} label="Valid" value={summary.valid} tone="green"/>
      </section>
      <section className="list-panel"><div className="panel-head"><div><h2>My documents</h2><p>Manage and track your important documents.</p></div><div className="search"><Search size={17}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search documents..."/></div></div>
        <div className="filters">{['All', 'Upcoming', 'Expired', 'Valid'].map(item => <button key={item} onClick={() => setFilter(item)} className={filter === item ? 'filter active' : 'filter'}>{item}</button>)}</div>
        {error && !modal && <div className="alert">{error}</div>}
        {loading ? <div className="empty">Loading documents...</div> : visible.length === 0 ? <div className="empty"><div className="empty-icon"><CalendarDays/></div><b>No documents found</b><p>Add a document or change your search/filter.</p><button className="secondary" onClick={openAdd}><Plus size={16}/> Add your first document</button></div> : <div className="table-wrap"><table><thead><tr><th>DOCUMENT</th><th>CATEGORY</th><th>DOCUMENT NUMBER</th><th>EXPIRY DATE</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{visible.map(doc => { const status = getStatus(doc.expiryDate); return <tr key={doc._id}><td><div className="doc-cell"><div className="doc-icon"><FileText size={18}/></div><div><b>{doc.title}</b><small>Issued {dateText(doc.issueDate)}</small></div></div></td><td>{doc.category}</td><td className="muted">{doc.documentNumber || '—'}</td><td>{dateText(doc.expiryDate)}</td><td><span className={`status ${status.className}`}><i/>{status.label}</span></td><td><div className="actions"><button title="Edit" onClick={() => openEdit(doc)}><Pencil size={16}/></button><button title="Delete" onClick={() => remove(doc._id)}><Trash2 size={16}/></button></div></td></tr>; })}</tbody></table></div>}
      </section>
      <footer>DocuAlert · Keep your important dates in one place.</footer>
    </main>
    {modal && <div className="overlay" onMouseDown={e => e.target === e.currentTarget && setModal(false)}><form className="modal" onSubmit={save}><div className="modal-head"><div><h2>{editing ? 'Edit document' : 'Add a document'}</h2><p>Enter the details to track its expiry.</p></div><button type="button" className="close" onClick={() => setModal(false)}><X/></button></div>
      <label>Document name *<input required minLength="2" maxLength="100" placeholder="e.g. Driving Licence" value={form.title} onChange={e => setForm({...form, title: e.target.value})}/></label>
      <div className="form-grid"><label>Category *<select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>{['Identity','Education','Vehicle','Insurance','Other'].map(x => <option key={x}>{x}</option>)}</select></label><label>Document number<input maxLength="80" placeholder="Optional" value={form.documentNumber} onChange={e => setForm({...form, documentNumber: e.target.value})}/></label></div>
      <div className="form-grid"><label>Issue date *<input required type="date" value={form.issueDate} onChange={e => setForm({...form, issueDate: e.target.value})}/></label><label>Expiry date *<input required type="date" value={form.expiryDate} onChange={e => setForm({...form, expiryDate: e.target.value})}/></label></div>
      <label>Notes<textarea rows="3" maxLength="500" placeholder="Add any useful details..." value={form.notes} onChange={e => setForm({...form, notes: e.target.value})}/></label>
      {error && <div className="alert">{error}</div>}<div className="modal-actions"><button type="button" className="secondary" onClick={() => setModal(false)}>Cancel</button><button className="primary" type="submit">{editing ? 'Save changes' : 'Save document'}</button></div>
    </form></div>}
  </div>;
}
function Stat({ icon, label, value, tone }) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><small>{label}</small><strong>{value}</strong></div></div>; }
