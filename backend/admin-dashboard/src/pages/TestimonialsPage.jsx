import { useEffect, useState } from 'react';
import { Edit2, Plus, Star, Trash2 } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import Modal from '../components/Modal';
import MediaPickerField from '../components/MediaPickerField';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';

const EMPTY = {
  clientName: '',
  roleOrCompany: '',
  quote: '',
  rating: 5,
  photoUrl: '',
  isPublished: true,
  displayOrder: 0,
};

export default function TestimonialsPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/testimonials');
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/api/admin/testimonials/${editingId}`, form);
        addToast('Testimonial updated & synced');
      } else {
        await api.post('/api/admin/testimonials', form);
        addToast('Testimonial added');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Failed to save', 'error');
    }
  };

  const togglePublish = async (item) => {
    await api.put(`/api/admin/testimonials/${item.id}`, {
      ...item,
      isPublished: !item.isPublished,
    });
    addToast(`Testimonial ${!item.isPublished ? 'published' : 'unpublished'}`);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete testimonial?')) return;
    await api.delete(`/api/admin/testimonials/${id}`);
    addToast('Testimonial deleted');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Social Proof
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Testimonials Management
          </h1>
          <p className="text-xs text-[#242820]/60 mt-1">
            Publish verified client reviews to automatically display them on tessuxdigital.com.
          </p>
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
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-12 text-center space-y-2">
          <p className="font-bold text-[#242820]">No verified testimonials added yet.</p>
          <p className="text-xs text-[#242820]/55">
            While unpublished/empty, tessuxdigital.com displays the Client Collaboration Approach section.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item.id} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex gap-1">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#7651D6] text-[#7651D6]" />
                    ))}
                  </div>
                  <button type="button" onClick={() => togglePublish(item)}>
                    <StatusBadge label={item.isPublished ? 'Published' : 'Draft'} />
                  </button>
                </div>
                <p className="text-sm text-[#242820]/80 leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
              </div>

              <div className="pt-4 border-t border-[#E9ECE7] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {item.photoUrl && (
                    <img src={resolveMediaUrl(item.photoUrl)} alt={item.clientName} className="w-10 h-10 rounded-full object-cover border border-[#E9ECE7]" />
                  )}
                  <div>
                    <div className="text-sm font-bold">{item.clientName}</div>
                    <div className="text-xs text-[#242820]/55">{item.roleOrCompany}</div>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => { setEditingId(item.id); setForm(item); setModalOpen(true); }} className="p-2 rounded-xl border border-[#E9ECE7] hover:text-[#7651D6]">
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => handleDelete(item.id)} className="p-2 rounded-xl border border-[#E9ECE7] text-red-600">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Testimonial' : 'Add Testimonial'}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Client Name" value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            <input required placeholder="Role / Company" value={form.roleOrCompany} onChange={(e) => setForm({ ...form, roleOrCompany: e.target.value })} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <textarea required rows={3} placeholder="Verified customer feedback quote..." value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Rating (1-5)</label>
              <input type="number" min={1} max={5} value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Display Order</label>
              <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
            </div>
          </div>
          <MediaPickerField label="Customer Photo (Optional)" value={form.photoUrl} onChange={(url) => setForm({ ...form, photoUrl: url })} folder="testimonials" />
          <label className="inline-flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} />
            Publish on Main Website
          </label>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-[#E9ECE7] text-sm font-semibold">Cancel</button>
            <button type="submit" className="px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">Save Testimonial</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
