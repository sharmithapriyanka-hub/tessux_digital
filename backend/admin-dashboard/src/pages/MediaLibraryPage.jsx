import { useEffect, useState } from 'react';
import { Copy, Loader2, Trash2, Upload } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import { useToast } from '../components/Toast';

export default function MediaLibraryPage() {
  const [items, setItems] = useState([]);
  const [folderFilter, setFolderFilter] = useState('');
  const [uploadFolder, setUploadFolder] = useState('portfolio');
  const [uploading, setUploading] = useState(false);
  const { addToast } = useToast();

  const load = async () => {
    const res = await api.get('/api/admin/media', { params: { folder: folderFilter } });
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, [folderFilter]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', uploadFolder);
      await api.post('/api/admin/media/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      addToast('Image uploaded & stored securely');
      load();
    } catch (err) {
      addToast(err.response?.data?.error || 'Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    addToast('Copied URL to clipboard');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete image file permanently?')) return;
    await api.delete(`/api/admin/media/${id}`);
    addToast('Media file deleted');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Asset Manager
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Media Library
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            className="px-4 py-2.5 rounded-full bg-white border border-[#E9ECE7] text-xs font-semibold"
          >
            <option value="portfolio">portfolio/</option>
            <option value="services">services/</option>
            <option value="team">team/</option>
            <option value="testimonials">testimonials/</option>
            <option value="general">general/</option>
          </select>

          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold cursor-pointer hover:bg-[#6441C2]">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['', 'portfolio', 'services', 'team', 'testimonials', 'general'].map((f) => (
          <button
            key={f || 'all'}
            type="button"
            onClick={() => setFolderFilter(f)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border ${
              folderFilter === f
                ? 'bg-[#242820] text-white border-[#242820]'
                : 'bg-white border-[#E9ECE7] text-[#242820]/70'
            }`}
          >
            {f ? f : 'All Folders'}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-12 text-center text-sm text-[#242820]/55">
          No uploaded media files in this folder yet. Max 5 MB (.jpg, .png, .webp, .svg).
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((m) => (
            <div key={m.id} className="rounded-3xl bg-white border border-[#E9ECE7] overflow-hidden shadow-card flex flex-col justify-between">
              <div className="aspect-[16/10] bg-[#F7F8F4] overflow-hidden">
                <img src={resolveMediaUrl(m.url)} alt={m.fileName} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 space-y-2">
                <div className="text-xs font-bold text-[#242820] truncate">{m.fileName}</div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#242820]/50">
                  <span>{m.folder}</span>
                  <span>{Math.round(m.sizeBytes / 1024)} KB</span>
                </div>
                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyUrl(m.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold"
                  >
                    <Copy className="w-3.5 h-3.5" /> Copy URL
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m.id)}
                    className="p-2 rounded-xl border border-[#E9ECE7] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
