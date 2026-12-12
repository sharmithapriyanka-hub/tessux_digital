import { useEffect, useState } from 'react';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import api from '../services/api';
import Modal from '../components/Modal';
import MediaPickerField from '../components/MediaPickerField';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';

const EMPTY_SERVICE = {
  title: '',
  slug: '',
  eyebrow: 'Development',
  category: 'Engineering',
  headline: '',
  description: '',
  iconName: 'Globe',
  imageUrl: '/assets/images/service-webdev.png',
  pointsText: '',
  tagsText: 'React, .NET, SQL Server',
  displayOrder: 0,
  isFeatured: true,
  isPublished: true,
};

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/services', { params: { search } });
    setServices(res.data || []);
  };

  useEffect(() => {
    load();
  }, [search]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setModalOpen(true);
  };

  const openEdit = (s) => {
    setEditingId(s.id);
    setForm({
      title: s.title,
      slug: s.slug,
      eyebrow: s.eyebrow,
      category: s.category,
      headline: s.headline,
      description: s.description,
      iconName: s.iconName,
      imageUrl: s.imageUrl,
      pointsText: (s.points || []).join('\n'),
      tagsText: (s.tags || []).join(', '),
      displayOrder: s.displayOrder,
      isFeatured: s.isFeatured,
      isPublished: s.isPublished,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      points: form.pointsText.split('\n').map((s) => s.trim()).filter(Boolean),
      tags: form.tagsText.split(',').map((s) => s.trim()).filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/api/admin/services/${editingId}`, payload);
        addToast('Service updated & published');
      } else {
        await api.post('/api/admin/services', payload);
        addToast('Service added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to save service', 'error');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (s) => {
    try {
      await api.put(`/api/admin/services/${s.id}`, {
        ...s,
        points: s.points || [],
        tags: s.tags || [],
        isPublished: !s.isPublished,
      });
      addToast(`Service ${!s.isPublished ? 'published' : 'unpublished'}`);
      load();
    } catch {
      addToast('Failed to update status', 'error');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete service "${title}"?`)) return;
    await api.delete(`/api/admin/services/${id}`);
    addToast('Service deleted');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Offerings CMS
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Services Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#7651D6] text-white text-sm font-semibold hover:bg-[#6441C2] self-start"
        >
          <Plus className="w-4 h-4" /> Add Service
        </button>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-[#E9ECE7]">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#242820]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search services..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6]"
          />
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#E9ECE7] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7F8F4] border-b border-[#E9ECE7] text-xs font-mono uppercase text-[#242820]/55">
                <th className="py-3.5 px-5">Order</th>
                <th className="py-3.5 px-4">Service</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE7]">
              {services.map((s) => (
                <tr key={s.id} className="hover:bg-[#F7F8F4]/70">
                  <td className="py-3.5 px-5 font-mono text-xs text-[#242820]/60">#{s.displayOrder}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-[#242820]">{s.title}</div>
                    <div className="text-xs text-[#242820]/55 truncate max-w-md">{s.description}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold">
                      {s.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <button type="button" onClick={() => togglePublish(s)}>
                      <StatusBadge label={s.isPublished ? 'Published' : 'Draft'} />
                    </button>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        className="p-2 rounded-xl border border-[#E9ECE7] text-[#242820]/70 hover:text-[#7651D6]"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s.id, s.title)}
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

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Service' : 'Add Service'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Category *</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              >
                <option value="Engineering">Engineering</option>
                <option value="Software">Software</option>
                <option value="Design & AI">Design &amp; AI</option>
                <option value="Growth">Growth</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Lucide Icon</label>
              <input
                value={form.iconName}
                onChange={(e) => setForm({ ...form, iconName: e.target.value })}
                placeholder="Globe, Receipt, Code2..."
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Eyebrow</label>
              <input
                value={form.eyebrow}
                onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Display Order</label>
              <input
                type="number"
                value={form.displayOrder}
                onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Detail Headline</label>
            <input
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Short Description *</label>
            <textarea
              required
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>

          <MediaPickerField
            label="Service Feature Image"
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            folder="services"
          />

          <div className="flex flex-wrap gap-6">
            <label className="inline-flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              />
              Published
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              />
              Show on Homepage
            </label>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">
              {saving ? 'Saving...' : 'Save Service'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
