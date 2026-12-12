import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../components/Toast';
import { useAuth } from '../context/AuthContext';

export default function SettingsPage() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToast();
  const { isAdmin } = useAuth();

  useEffect(() => {
    api.get('/api/admin/website/settings').then((res) => setSettings(res.data));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/api/admin/website/settings', settings);
      addToast('Website settings updated & synced');
    } catch (err) {
      addToast(err.response?.data?.error || 'Admin role required to save global settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (!settings) {
    return <div className="h-64 rounded-3xl bg-white border border-[#E9ECE7] animate-pulse" />;
  }

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
          Global Config
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
          Website Settings
        </h1>
      </div>

      <form onSubmit={handleSave} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 sm:p-8 shadow-card space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Brand Name</label>
            <input value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Legal Name</label>
            <input value={settings.legalName} onChange={(e) => setSettings({ ...settings, legalName: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Contact Email</label>
            <input value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Phone Number</label>
            <input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Location</label>
            <input value={settings.location} onChange={(e) => setSettings({ ...settings, location: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Logo URL</label>
            <input value={settings.logoUrl} onChange={(e) => setSettings({ ...settings, logoUrl: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">LinkedIn URL</label>
            <input value={settings.linkedinUrl || settings.linkedInUrl || ''} onChange={(e) => setSettings({ ...settings, linkedInUrl: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Instagram URL</label>
            <input value={settings.instagramUrl} onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Footer Description</label>
          <textarea rows={2} value={settings.footerDescription} onChange={(e) => setSettings({ ...settings, footerDescription: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Footer Copyright</label>
          <input value={settings.footerCopyright} onChange={(e) => setSettings({ ...settings, footerCopyright: e.target.value })} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
        </div>

        {isAdmin ? (
          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7651D6] text-white text-sm font-semibold">
              <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        ) : (
          <p className="text-xs text-[#242820]/55">Read-only preview. Only Admin role can update global settings.</p>
        )}
      </form>
    </div>
  );
}
