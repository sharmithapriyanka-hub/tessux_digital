import { useEffect, useState } from 'react';
import { Edit2, ExternalLink, Plus, Search, Star, Trash2 } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import Modal from '../components/Modal';
import MediaPickerField from '../components/MediaPickerField';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: 'E-commerce',
  clientFocus: '',
  shortDescription: '',
  summary: '',
  imageUrl: '',
  liveUrl: '',
  deliverablesText: 'UI/UX Design, Web Build',
  isFeatured: true,
  isPublished: true,
  displayOrder: 0,
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/projects', {
      params: { search, category: categoryFilter, page, pageSize: 10 },
    });
    setProjects(res.data.items || []);
    setTotal(res.data.total || 0);
  };

  useEffect(() => {
    load();
  }, [search, categoryFilter, page]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      slug: p.slug,
      category: p.category,
      clientFocus: p.clientFocus,
      shortDescription: p.shortDescription,
      summary: p.summary,
      imageUrl: p.imageUrl,
      liveUrl: p.liveUrl,
      deliverablesText: (p.deliverables || []).join(', '),
      isFeatured: p.isFeatured,
      isPublished: p.isPublished,
      displayOrder: p.displayOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      deliverables: form.deliverablesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/api/admin/projects/${editingId}`, payload);
        addToast('Project updated & synced to public website');
      } else {
        await api.post('/api/admin/projects', payload);
        addToast('Project created & synced to public website');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to save project', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;
    try {
      await api.delete(`/api/admin/projects/${id}`);
      addToast('Project deleted');
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Delete failed', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Portfolio CMS
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Projects Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#7651D6] text-white text-sm font-semibold hover:bg-[#6441C2] transition-colors self-start"
        >
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {/* Filters */}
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
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6]"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => {
            setPage(1);
            setCategoryFilter(e.target.value);
          }}
          className="px-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6]"
        >
          <option value="">All Categories</option>
          <option value="E-commerce">E-commerce</option>
          <option value="B2B Export">B2B Export</option>
          <option value="Multi-brand Site">Multi-brand Site</option>
          <option value="POS & Software">POS &amp; Software</option>
        </select>
      </div>

      {/* Projects Table */}
      <div className="rounded-3xl bg-white border border-[#E9ECE7] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F7F8F4] border-b border-[#E9ECE7] text-xs font-mono uppercase text-[#242820]/55">
                <th className="py-3.5 px-5">Project</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE7]">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-[#F7F8F4]/70">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={resolveMediaUrl(p.imageUrl)}
                        alt={p.title}
                        className="w-16 h-11 rounded-xl object-cover border border-[#E9ECE7] bg-[#F7F8F4]"
                      />
                      <div>
                        <div className="font-bold text-[#242820]">{p.title}</div>
                        <div className="text-xs text-[#242820]/55 truncate max-w-xs">
                          {p.shortDescription}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold">
                      {p.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusBadge label={p.isPublished ? 'Published' : 'Draft'} />
                  </td>
                  <td className="py-3.5 px-4">
                    {p.isFeatured ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#789B5A]">
                        <Star className="w-3.5 h-3.5 fill-[#A8C686] text-[#789B5A]" /> Featured
                      </span>
                    ) : (
                      <span className="text-xs text-[#242820]/40">Standard</span>
                    )}
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <div className="inline-flex items-center gap-2">
                      {p.liveUrl && (
                        <a
                          href={p.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl border border-[#E9ECE7] text-[#242820]/70 hover:text-[#7651D6]"
                          title="Open Live URL"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-2 rounded-xl border border-[#E9ECE7] text-[#242820]/70 hover:text-[#7651D6] hover:border-[#7651D6]"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(p.id, p.title)}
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

        <div className="px-5 py-3.5 border-t border-[#E9ECE7] flex items-center justify-between text-xs text-[#242820]/60">
          <span>Total: {total} projects</span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-3 py-1 rounded-full border border-[#E9ECE7] disabled:opacity-40"
            >
              Prev
            </button>
            <button
              type="button"
              disabled={page * 10 >= total}
              onClick={() => setPage((p) => p + 1)}
              className="px-3 py-1 rounded-full border border-[#E9ECE7] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Project' : 'Add New Project'}
        subtitle="Changes automatically invalidate cache and publish to tessuxdigital.com"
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
              <input
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Client Focus</label>
              <input
                value={form.clientFocus}
                onChange={(e) => setForm({ ...form, clientFocus: e.target.value })}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Live Website URL</label>
              <input
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
              />
            </div>
          </div>

          <MediaPickerField
            label="Project Preview Image"
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            folder="portfolio"
          />

          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Short Description *</label>
            <input
              required
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Full Summary</label>
            <textarea
              rows={3}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">
                Deliverables (comma-separated)
              </label>
              <input
                value={form.deliverablesText}
                onChange={(e) => setForm({ ...form, deliverablesText: e.target.value })}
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

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="inline-flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                className="rounded text-[#7651D6]"
              />
              Published (Visible on Main Website)
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                className="rounded text-[#7651D6]"
              />
              Featured Project
            </label>
          </div>

          <div className="pt-3 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold hover:bg-[#6441C2]"
            >
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
