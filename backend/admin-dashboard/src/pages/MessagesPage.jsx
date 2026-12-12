import { useEffect, useState } from 'react';
import { Mail, Trash2 } from 'lucide-react';
import api from '../services/api';
import { StatusBadge } from '../components/StatusBadge';
import { useToast } from '../components/Toast';
import { useAuth } from '../context/AuthContext';

export default function MessagesPage() {
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const { addToast } = useToast();
  const { isAdmin } = useAuth();

  const load = async () => {
    const res = await api.get('/api/admin/contact-messages', { params: { status: statusFilter } });
    setItems(res.data || []);
  };

  useEffect(() => {
    load();
  }, [statusFilter]);

  const updateStatus = async (id, status) => {
    await api.put(`/api/admin/contact-messages/${id}`, { status });
    addToast(`Message marked as ${status}`);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete message?')) return;
    await api.delete(`/api/admin/contact-messages/${id}`);
    addToast('Message deleted');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Inbox
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820]">
            Contact Messages
          </h1>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 rounded-full bg-white border border-[#E9ECE7] text-sm self-start"
        >
          <option value="">All Messages</option>
          <option value="Unread">Unread</option>
          <option value="Read">Read</option>
          <option value="Replied">Replied</option>
        </select>
      </div>

      {items.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-10 text-center text-sm text-[#242820]/55">
          No contact messages found.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((msg) => (
            <div key={msg.id} className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#242820]">{msg.subject}</h3>
                  <p className="text-xs text-[#242820]/60">
                    From <strong>{msg.name}</strong> ({msg.email}) {msg.phone ? `· ${msg.phone}` : ''} · {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
                <StatusBadge label={msg.status} />
              </div>

              <p className="text-sm text-[#242820]/80 leading-relaxed whitespace-pre-wrap">{msg.message}</p>

              <div className="pt-3 border-t border-[#E9ECE7] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                    onClick={() => updateStatus(msg.id, 'Replied')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7651D6] text-white text-xs font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5" /> Reply via Email
                  </a>
                  {msg.status === 'Unread' && (
                    <button
                      type="button"
                      onClick={() => updateStatus(msg.id, 'Read')}
                      className="px-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-xs font-semibold"
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="p-2 rounded-xl border border-[#E9ECE7] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
