import { useEffect, useState } from 'react';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import api from '../services/api';
import Modal from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';

const EMPTY = {
  companyName: '',
  contactPerson: '',
  email: '',
  phone: '',
  industry: '',
  website: '',
  status: 'Active',
  notes: '',
  isActive: true,
};

export default function ClientsPage() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/clients', { params: { search } });
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, [search]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/api/admin/clients/${editingId}`, form);
        addToast('Client updated');
      } else {
        await api.post('/api/admin/clients', form);
        addToast('Client added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to save client', 'error');
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove client "${name}"?`)) return;
    await api.delete(`/api/admin/clients/${id}`);
    addToast('Client removed');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Accounts
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Clients Management
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY);
            setModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#7651D6] text-white text-sm font-semibold self-start"
        >
          <Plus className="w-4 h-4" /> Add Client
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-[#E9ECE7]">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#242820]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search clients or industry..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
          />
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#E9ECE7] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7F8F4] border-b border-[#E9ECE7] text-xs font-mono uppercase text-[#242820]/55">
                <th className="py-3.5 px-5">Company</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Industry</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE7]">
              {items.map((c) => (
                <tr key={c.id} className="hover:bg-[#F7F8F4]/70">
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-[#242820]">{c.companyName}</div>
                    <div className="text-xs text-[#7651D6]">{c.website}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium">{c.contactPerson}</div>
                    <div className="text-xs text-[#242820]/55">{c.email}</div>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium">{c.industry}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge label={c.status} />
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(c.id);
                          setForm(c);
                          setModalOpen(true);
                        }}
                        className="p-2 rounded-xl border border-[#E9ECE7] hover:text-[#7651D6]"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(c.id, c.companyName)}
                        className="p-2 rounded-xl border border-[#E9ECE7] text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Client' : 'Add Client'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Company Name" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input required placeholder="Contact Person" value={form.contactPerson} onChange={(e) => setForm({ ...form, contactPerson: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input placeholder="Industry" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input placeholder="Website URL" value={form.website || ''} onChange={(e) => setForm({ ...form, website: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm">
            <option value="Active">Active</option>
            <option value="Onboarding">Onboarding</option>
            <option value="Completed">Completed</option>
          </select>
          <textarea rows={2} placeholder="Notes" value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold">Cancel</button>
            <button type="submit" className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">Save Client</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
