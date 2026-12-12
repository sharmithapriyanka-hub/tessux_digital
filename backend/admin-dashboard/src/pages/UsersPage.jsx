import { useEffect, useState } from 'react';
import { Edit2, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import api from '../services/api';
import Modal from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    jobTitle: '',
    role: 'Staff',
    isActive: true,
  });
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/users');
    setUsers(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ fullName: '', email: '', password: '', jobTitle: '', role: 'Staff', isActive: true });
    setModalOpen(true);
  };

  const openEdit = (u) => {
    setEditing(u);
    setForm({
      fullName: u.fullName,
      email: u.email,
      password: '',
      jobTitle: u.jobTitle || '',
      role: u.roles?.[0] || 'Staff',
      isActive: u.isActive,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/api/admin/users/${editing.id}`, {
          fullName: form.fullName,
          jobTitle: form.jobTitle,
          role: form.role,
          isActive: form.isActive,
        });
        addToast('User role & status updated');
      } else {
        await api.post('/api/admin/users', {
          fullName: form.fullName,
          email: form.email,
          password: form.password,
          jobTitle: form.jobTitle,
          role: form.role,
        });
        addToast('New team account created');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Operation failed', 'error');
    }
  };

  const handleDelete = async (id, email) => {
    if (!window.confirm(`Delete user "${email}"?`)) return;
    try {
      await api.delete(`/api/admin/users/${id}`);
      addToast('User removed');
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Cannot delete user', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Access Control
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            User &amp; Role Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#7651D6] text-white text-sm font-semibold self-start"
        >
          <Plus className="w-4 h-4" /> Add Staff / Admin
        </button>
      </div>

      <div className="rounded-3xl bg-white border border-[#E9ECE7] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7F8F4] border-b border-[#E9ECE7] text-xs font-mono uppercase text-[#242820]/55">
                <th className="py-3.5 px-5">User</th>
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE7]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#F7F8F4]/70">
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-[#242820]">{u.fullName}</div>
                    <div className="text-xs text-[#242820]/55">{u.email} {u.jobTitle ? `· ${u.jobTitle}` : ''}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" /> {u.roles?.[0] || 'Staff'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge label={u.isActive ? 'Active' : 'Inactive'} />
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex gap-2">
                      <button type="button" onClick={() => openEdit(u)} className="p-2 rounded-xl border border-[#E9ECE7] hover:text-[#7651D6]">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => handleDelete(u.id, u.email)} className="p-2 rounded-xl border border-[#E9ECE7] text-red-600">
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

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Update Account' : 'Create Admin / Staff'}>
        <form onSubmit={handleSave} className="space-y-4">
          <input required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          {!editing && (
            <>
              <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
              <input required minLength={8} type="password" placeholder="Strong Password (Aa1@...)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            </>
          )}
          <input placeholder="Job Title" value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm">
            <option value="Staff">Staff (Content &amp; Enquiries)</option>
            <option value="Admin">Admin (Full Permissions)</option>
          </select>
          {editing && (
            <label className="inline-flex items-center gap-2 text-sm font-medium">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
              Account Active
            </label>
          )}
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold">Cancel</button>
            <button type="submit" className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">Save Account</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
