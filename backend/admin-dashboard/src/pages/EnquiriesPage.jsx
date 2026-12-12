import { useEffect, useState } from 'react';
import { Mail, MessageSquare, Search, Trash2 } from 'lucide-react';
import api from '../services/api';
import Modal from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';
import { useAuth } from '../context/AuthContext';

export default function EnquiriesPage() {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [nextStatus, setNextStatus] = useState('New');
  const [notes, setNotes] = useState('');
  const { addToast } = useToast();
  const { isAdmin } = useAuth();

  const load = async () => {
    const res = await api.get('/api/admin/enquiries', {
      params: { search, status: statusFilter, page, pageSize: 12 },
    });
    setItems(res.data.items || []);
    setTotal(res.data.total || 0);
  };

  useEffect(() => {
    load();
  }, [search, statusFilter, page]);

  const openDetail = (item) => {
    setSelected(item);
    setNextStatus(item.status);
    setNotes(item.notes || '');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/admin/enquiries/${selected.id}`, {
        status: nextStatus,
        notes,
        assignedToUserId: selected.assignedToUserId,
      });
      addToast('Enquiry updated');
      setSelected(null);
      load();
    } catch {
      addToast('Failed to update enquiry', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    await api.delete(`/api/admin/enquiries/${id}`);
    addToast('Enquiry deleted');
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
          Lead Pipeline
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
          Enquiries Management
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 bg-white p-4 rounded-3xl border border-[#E9ECE7]">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#242820]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search by name, email, or service..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setPage(1);
            setStatusFilter(e.target.value);
          }}
          className="px-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
        >
          <option value="">All Statuses</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="rounded-3xl bg-white border border-[#E9ECE7] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7F8F4] border-b border-[#E9ECE7] text-xs font-mono uppercase text-[#242820]/55">
                <th className="py-3.5 px-5">Lead</th>
                <th className="py-3.5 px-4">Service &amp; Budget</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE7]">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-[#242820]/55">
                    No enquiries found.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F7F8F4]/70">
                    <td className="py-3.5 px-5">
                      <div className="font-bold text-[#242820]">{item.fullName}</div>
                      <div className="text-xs text-[#242820]/60">
                        {item.email} · {item.phone}
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-[#7651D6]">{item.serviceRequired}</div>
                      <div className="text-xs text-[#242820]/60">{item.projectBudget}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusBadge label={item.status} />
                    </td>
                    <td className="py-3.5 px-4 text-xs font-mono text-[#242820]/55">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          type="button"
                          onClick={() => openDetail(item)}
                          className="px-3.5 py-1.5 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold hover:bg-[#7651D6] hover:text-white transition-colors"
                        >
                          Manage
                        </button>
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="p-2 rounded-xl border border-[#E9ECE7] text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-[#E9ECE7] flex items-center justify-between text-xs text-[#242820]/55">
          <span>Total: {total} enquiries</span>
          <div className="flex gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 rounded-full border border-[#E9ECE7] disabled:opacity-40">Prev</button>
            <button type="button" disabled={page * 12 >= total} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 rounded-full border border-[#E9ECE7] disabled:opacity-40">Next</button>
          </div>
        </div>
      </div>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.fullName || 'Enquiry'}>
        {selected && (
          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] space-y-2 text-sm">
              <div><strong>Service:</strong> {selected.serviceRequired}</div>
              <div><strong>Budget:</strong> {selected.projectBudget}</div>
              <div><strong>Type:</strong> {selected.inquiryType}</div>
              <p className="text-[#242820]/80 pt-1 whitespace-pre-wrap">{selected.description}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.serviceRequired} - Tessux Digital`)}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#242820] text-white text-xs font-semibold"
              >
                <Mail className="w-3.5 h-3.5" /> Email Customer
              </a>
              <a
                href={`https://wa.me/${selected.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#A8C686]/30 text-[#496432] text-xs font-semibold"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp Customer
              </a>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Status</label>
              <select
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Internal Notes</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>

            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setSelected(null)} className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold">Cancel</button>
              <button type="submit" className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">Save Update</button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
