import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  Bell,
  Briefcase,
  Building2,
  CheckCheck,
  ChevronDown,
  FileEdit,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { to: '/', label: 'Dashboard Overview', icon: LayoutDashboard, end: true },
      { to: '/analytics', label: 'Analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Portfolio & Offerings',
    items: [
      { to: '/projects', label: 'Projects Management', icon: FolderKanban },
      { to: '/services', label: 'Services Management', icon: Briefcase },
      { to: '/clients', label: 'Clients Management', icon: Building2 },
    ],
  },
  {
    label: 'Leads & Proof',
    items: [
      { to: '/enquiries', label: 'Enquiries Management', icon: Sparkles },
      { to: '/messages', label: 'Contact Messages', icon: Inbox },
      { to: '/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    ],
  },
  {
    label: 'CMS & Media',
    items: [
      { to: '/content', label: 'Website Content', icon: FileEdit },
      { to: '/media', label: 'Media Library', icon: ImageIcon },
      { to: '/seo', label: 'SEO Management', icon: Globe },
      { to: '/team', label: 'Team Management', icon: Users },
    ],
  },
  {
    label: 'Administration',
    items: [
      { to: '/settings', label: 'Website Settings', icon: Settings },
      { to: '/profile', label: 'Admin Profile', icon: UserCircle },
      { to: '/users', label: 'Users & Roles', icon: ShieldCheck, adminOnly: true },
    ],
  },
];

export default function DashboardLayout() {
  const { user, logout, isAdmin } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get('/api/admin/notifications?limit=10');
        setNotifications(res.data.items || []);
        setUnreadCount(res.data.unreadCount || 0);
      } catch {
        // Ignore transient poll errors
      }
    };
    fetchNotifications();
    const timer = setInterval(fetchNotifications, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const markNotificationRead = async (id) => {
    try {
      await api.put(`/api/admin/notifications/${id}/read`);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
      setUnreadCount((c) => Math.max(0, c - 1));
    } catch {
      // ignore
    }
  };

  const markAllRead = async () => {
    try {
      await api.put('/api/admin/notifications/read-all');
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch {
      // ignore
    }
  };

  const quickNavSearch = NAV_GROUPS.flatMap((g) => g.items).filter(
    (item) =>
      (!item.adminOnly || isAdmin) &&
      globalSearch.trim() &&
      item.label.toLowerCase().includes(globalSearch.trim().toLowerCase())
  );

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white border-r border-[#E9ECE7]">
      {/* Brand Header */}
      <div className="px-5 py-5 border-b border-[#E9ECE7] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#242820] p-1.5 flex items-center justify-center shadow-sm">
            <img src="/assets/images/logo.png" alt="Tessux Digital" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="font-display font-extrabold text-base text-[#242820] leading-none">
              TESSUX <span className="text-[#7651D6]">ADMIN</span>
            </div>
            <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#789B5A] mt-1">
              Control Studio
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-xl text-[#242820]/60 hover:bg-[#F7F8F4]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
        {NAV_GROUPS.map((group) => {
          const visibleItems = group.items.filter((it) => !it.adminOnly || isAdmin);
          if (visibleItems.length === 0) return null;
          return (
            <div key={group.label}>
              <div className="px-3 mb-2 text-[10px] font-mono uppercase tracking-[0.2em] text-[#242820]/45">
                {group.label}
              </div>
              <div className="space-y-1">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#EEE8FA] text-[#7651D6] font-semibold shadow-sm border border-[#7651D6]/15'
                            : 'text-[#242820]/75 hover:bg-[#F7F8F4] hover:text-[#242820]'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#7651D6]' : 'text-[#789B5A]'
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Live Sync Pill */}
      <div className="p-4 border-t border-[#E9ECE7]">
        <div className="rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] p-3.5 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#242820]">
            <span className="w-2 h-2 rounded-full bg-[#789B5A] animate-pulse" />
            <span>Connected to .NET API</span>
          </div>
          <p className="text-[11px] text-[#242820]/55 leading-snug">
            Published changes sync dynamically to tessuxdigital.com
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#242820] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 xl:w-72 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-[#242820]/45 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 h-full"
            >
              <SidebarContent />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E9ECE7] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E9ECE7] text-[#242820] hover:bg-[#F7F8F4]"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Module Search */}
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-[#242820]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Jump to module (Projects, Services, SEO, Enquiries...)"
                className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] text-sm text-[#242820] placeholder:text-[#242820]/45 focus:outline-none focus:border-[#7651D6] focus:bg-white transition-all"
              />
              {quickNavSearch.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white border border-[#E9ECE7] shadow-soft p-2 z-50">
                  {quickNavSearch.map((m) => (
                    <button
                      key={m.to}
                      type="button"
                      onClick={() => {
                        setGlobalSearch('');
                        navigate(m.to);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-[#242820] hover:bg-[#EEE8FA] hover:text-[#7651D6] flex items-center gap-2.5"
                    >
                      <m.icon className="w-4 h-4 text-[#789B5A]" />
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Notifications Bell */}
            <div ref={notifRef} className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                aria-label="Notifications"
                className="relative w-10 h-10 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] flex items-center justify-center text-[#242820] hover:border-[#7651D6] transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#7651D6] text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 rounded-3xl bg-white border border-[#E9ECE7] shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-4 py-3.5 border-b border-[#E9ECE7] bg-[#F7F8F4] flex items-center justify-between">
                      <span className="text-sm font-bold text-[#242820]">Notifications</span>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#7651D6] hover:underline"
                        >
                          <CheckCheck className="w-3.5 h-3.5" /> Mark all read
                        </button>
                      )}
                    </div>
                    <div className="max-h-80 overflow-y-auto divide-y divide-[#E9ECE7]">
                      {notifications.length === 0 ? (
                        <p className="p-6 text-center text-xs text-[#242820]/55">
                          No recent notifications.
                        </p>
                      ) : (
                        notifications.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => markNotificationRead(n.id)}
                            className={`w-full text-left px-4 py-3 hover:bg-[#F7F8F4] transition-colors ${
                              n.isRead ? 'opacity-65' : 'bg-[#EEE8FA]/35'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#242820]">{n.title}</span>
                              {!n.isRead && (
                                <span className="w-2 h-2 rounded-full bg-[#7651D6] shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-[#242820]/65 mt-0.5">{n.message}</p>
                          </button>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] hover:border-[#7651D6] transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#7651D6] text-white text-xs font-bold flex items-center justify-center">
                  {user?.fullName?.[0]?.toUpperCase() || 'A'}
                </div>
                <div className="hidden sm:block text-left leading-tight">
                  <div className="text-xs font-bold text-[#242820]">{user?.fullName}</div>
                  <div className="text-[10px] font-mono text-[#789B5A]">
                    {user?.roles?.[0] || 'Staff'}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#242820]/50" />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-[#E9ECE7] shadow-soft p-2 z-50"
                  >
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#242820] hover:bg-[#F7F8F4]"
                    >
                      <UserCircle className="w-4 h-4 text-[#789B5A]" />
                      <span>Admin Profile</span>
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-[#242820] hover:bg-[#F7F8F4]"
                    >
                      <Settings className="w-4 h-4 text-[#789B5A]" />
                      <span>Website Settings</span>
                    </Link>
                    <hr className="my-1.5 border-[#E9ECE7]" />
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1520px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
