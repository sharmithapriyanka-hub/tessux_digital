import { useState } from 'react';
import { KeyRound, Save } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function ProfilePage() {
  const { user, updateUserState } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [jobTitle, setJobTitle] = useState(user?.jobTitle || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const { addToast } = useToast();

  const saveProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/api/admin/users/profile', { fullName, jobTitle, avatarUrl });
      updateUserState(res.data);
      addToast('Profile updated');
    } catch (err) {
      addToast(err.response?.data?.error || 'Update failed', 'error');
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await api.put('/api/admin/users/change-password', { currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      addToast('Password changed successfully');
    } catch (err) {
      addToast(err.response?.data?.error || 'Password change failed', 'error');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
          Account
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
          Admin Profile
        </h1>
      </div>

      <form onSubmit={saveProfile} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 sm:p-8 shadow-card space-y-4">
        <h2 className="text-lg font-bold">Profile Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Full Name</label>
            <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Job Title</label>
            <input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-[#242820]/70 mb-1">Email (Read Only)</label>
          <input disabled value={user?.email || ''} className="w-full px-4 py-2.5 rounded-2xl bg-[#E9ECE7]/60 border border-[#E9ECE7] text-sm text-[#242820]/60" />
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#7651D6] text-white text-sm font-semibold">
          <Save className="w-4 h-4" /> Save Profile
        </button>
      </form>

      <form onSubmit={changePassword} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 sm:p-8 shadow-card space-y-4">
        <h2 className="text-lg font-bold">Change Password</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input required type="password" placeholder="Current password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
          <input required minLength={8} type="password" placeholder="New strong password (min 8 chars)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="px-4 py-2.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-sm" />
        </div>
        <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#242820] text-white text-sm font-semibold">
          <KeyRound className="w-4 h-4" /> Update Password
        </button>
      </form>
    </div>
  );
}
