import { useEffect, useState } from 'react';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import Modal from '../components/Modal';
import MediaPickerField from '../components/MediaPickerField';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';

const EMPTY = {
  fullName: '',
  roleTitle: '',
  department: 'Engineering',
  email: '',
  photoUrl: '/assets/images/people-team-meeting.png',
  bio: '',
  isActive: true,
  displayOrder: 0,
};

export default function TeamPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/team');
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/api/admin/team/${editingId}`, form);
        addToast('Team member updated');
      } else {
        await api.post('/api/admin/team', form);
        addToast('Team member added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Save failed', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Remove team member?')) return;
    await api.delete(`/api/admin/team/${id}`);
    addToast('Team member removed');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Organization
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Team Management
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
          <Plus className="w-4 h-4" /> Add Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((m) => (
          <div key={m.id} className="rounded-3xl bg-white border border-[#E9ECE7] overflow-hidden shadow-card flex flex-col justify-between">
            <div>
              {m.photoUrl && (
                <img src={resolveMediaUrl(m.photoUrl)} alt={m.fullName} className="w-full h-44 object-cover object-top" />
              )}
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#7651D6] uppercase">{m.department}</span>
                  <StatusBadge label={m.isActive ? 'Active' : 'Inactive'} />
                </div>
                <h3 className="text-lg font-bold text-[#242820]">{m.fullName}</h3>
                <p className="text-xs font-semibold text-[#789B5A]">{m.roleTitle}</p>
                <p className="text-xs text-[#242820]/65 leading-relaxed">{m.bio}</p>
              </div>
            </div>

            <div className="px-5 pb-5 flex justify-end gap-2">
              <button type="button" onClick={() => { setEditingId(m.id); setForm(m); setModalOpen(true); }} className="p-2 rounded-xl border border-[#E9ECE7] hover:text-[#7651D6]">
                <Edit2 className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => handleDelete(m.id)} className="p-2 rounded-xl border border-[#E9ECE7] text-red-600">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Team Member' : 'Add Team Member'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input required placeholder="Role Title" value={form.roleTitle} onChange={(e) => setForm({ ...form, roleTitle: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input required placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input type="email" placeholder="Email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <MediaPickerField label="Profile Photo" value={form.photoUrl} onChange={(url) => setForm({ ...form, photoUrl: url })} folder="team" />
          <textarea rows={2} placeholder="Short Bio" value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            Active Member
          </label>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold">Cancel</button>
            <button type="submit" className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
