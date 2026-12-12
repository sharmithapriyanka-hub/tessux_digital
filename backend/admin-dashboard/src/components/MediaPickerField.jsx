import { useState } from 'react';
import { Loader2, Upload } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import { useToast } from './Toast';

export default function MediaPickerField({ label, value, onChange, folder = 'general' }) {
  const [uploading, setUploading] = useState(false);
  const { addToast } = useToast();

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const res = await api.post('/api/admin/media/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      onChange(res.data.url);
      addToast('Image uploaded to Media Library');
    } catch (err) {
      addToast(err.response?.data?.error || 'Image upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#242820]/70">
        {label}
      </label>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/... or /assets/images/..."
          className="flex-1 px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm focus:outline-none focus:border-[#7651D6] focus:bg-white"
        />
        <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold cursor-pointer hover:bg-[#7651D6] hover:text-white transition-colors shrink-0">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
          <input type="file" accept="image/*" onChange={handleUpload} className="hidden" disabled={uploading} />
        </label>
      </div>
      {value && (
        <div className="mt-2 w-32 h-20 rounded-xl overflow-hidden border border-[#E9ECE7] bg-[#F7F8F4]">
          <img
            src={resolveMediaUrl(value)}
            alt="Preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
}
