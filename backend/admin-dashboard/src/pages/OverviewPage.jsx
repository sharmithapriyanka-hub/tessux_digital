import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  MessageSquareQuote,
  Plus,
  Sparkles,
} from 'lucide-react';
import api from '../services/api';
import { StatusBadge } from '../components/StatusBadge';

export default function OverviewPage() {
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/api/admin/dashboard/stats'),
      api.get('/api/admin/analytics'),
    ])
      .then(([sRes, aRes]) => {
        setStats(sRes.data);
        setAnalytics(aRes.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 rounded-3xl bg-white border border-[#E9ECE7] animate-pulse" />
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Published Projects',
      value: `${stats?.publishedProjects ?? 0} / ${stats?.totalProjects ?? 0}`,
      sub: 'Live on tessuxdigital.com',
      icon: FolderKanban,
      to: '/projects',
      accent: 'purple',
    },
    {
      label: 'Published Services',
      value: `${stats?.publishedServices ?? 0} / ${stats?.totalServices ?? 0}`,
      sub: 'Active agency offerings',
      icon: Briefcase,
      to: '/services',
      accent: 'pista',
    },
    {
      label: 'New Enquiries',
      value: stats?.newEnquiries ?? 0,
      sub: `${stats?.totalEnquiries ?? 0} total enquiries`,
      icon: Sparkles,
      to: '/enquiries',
      accent: 'purple',
    },
    {
      label: 'Unread Messages',
      value: stats?.unreadMessages ?? 0,
      sub: `${stats?.totalClients ?? 0} active clients`,
      icon: Inbox,
      to: '/messages',
      accent: 'pista',
    },
  ];

  const maxSvc = Math.max(
    1,
    ...(analytics?.servicesByCategory || []).map((x) => x.count)
  );

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
            Dashboard Overview
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820] mt-1">
            Tessux Digital{' '}
            <span className="font-serif-italic font-normal text-[#7651D6] text-3xl sm:text-4xl">
              Command
            </span>{' '}
            Center
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#7651D6] text-white text-xs font-semibold hover:bg-[#6441C2] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Project
          </Link>
          <Link
            to="/content"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#E9ECE7] text-[#242820] text-xs font-semibold hover:border-[#7651D6] transition-colors"
          >
            Edit Website Copy
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          const isPurple = card.accent === 'purple';
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={card.to}
                className="block rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card hover:border-[#7651D6]/40 transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                      isPurple
                        ? 'bg-[#EEE8FA] text-[#7651D6]'
                        : 'bg-[#A8C686]/25 text-[#496432]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#242820]/30 group-hover:text-[#7651D6] transition-colors" />
                </div>
                <div className="text-3xl font-extrabold text-[#242820] tabular-nums">
                  {card.value}
                </div>
                <div className="text-sm font-semibold text-[#242820]/85 mt-1">{card.label}</div>
                <div className="text-xs text-[#242820]/50 mt-0.5">{card.sub}</div>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Middle Row: Chart + Secondary Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Service Distribution Chart */}
        <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-[#242820]">Catalog Breakdown</h2>
              <p className="text-xs text-[#242820]/55">Services grouped by operational category</p>
            </div>
            <Link to="/analytics" className="text-xs font-semibold text-[#7651D6] hover:underline">
              Full Analytics →
            </Link>
          </div>

          <div className="space-y-4">
            {(analytics?.servicesByCategory || []).map((row, idx) => {
              const pct = Math.round((row.count / maxSvc) * 100);
              return (
                <div key={row.category} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#242820]">{row.category}</span>
                    <span className="font-mono text-[#7651D6]">{row.count} services</span>
                  </div>
                  <div className="h-3 rounded-full bg-[#F7F8F4] border border-[#E9ECE7] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: idx * 0.08 }}
                      className={`h-full rounded-full ${
                        idx % 2 === 0 ? 'bg-[#7651D6]' : 'bg-[#789B5A]'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#E9ECE7] grid grid-cols-3 gap-4 text-center">
            <Link to="/clients" className="p-3 rounded-2xl bg-[#F7F8F4] hover:bg-[#EEE8FA]/50 transition-colors">
              <Building2 className="w-4 h-4 mx-auto text-[#789B5A] mb-1" />
              <div className="text-lg font-bold">{stats?.totalClients ?? 0}</div>
              <div className="text-[11px] text-[#242820]/60">Clients</div>
            </Link>
            <Link to="/testimonials" className="p-3 rounded-2xl bg-[#F7F8F4] hover:bg-[#EEE8FA]/50 transition-colors">
              <MessageSquareQuote className="w-4 h-4 mx-auto text-[#7651D6] mb-1" />
              <div className="text-lg font-bold">{stats?.publishedTestimonials ?? 0}</div>
              <div className="text-[11px] text-[#242820]/60">Testimonials</div>
            </Link>
            <Link to="/media" className="p-3 rounded-2xl bg-[#F7F8F4] hover:bg-[#EEE8FA]/50 transition-colors">
              <ImageIcon className="w-4 h-4 mx-auto text-[#789B5A] mb-1" />
              <div className="text-lg font-bold">{stats?.mediaCount ?? 0}</div>
              <div className="text-[11px] text-[#242820]/60">Media Assets</div>
            </Link>
          </div>
        </div>

        {/* Recent Enquiries */}
        <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-[#242820]">Recent Enquiries</h2>
                <p className="text-xs text-[#242820]/55">Latest leads from tessuxdigital.com</p>
              </div>
              <Link to="/enquiries" className="text-xs font-semibold text-[#7651D6] hover:underline">
                View All
              </Link>
            </div>

            {stats?.recentEnquiries?.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] text-center text-xs text-[#242820]/55">
                No enquiries submitted yet. Submissions from the public website appear here automatically.
              </div>
            ) : (
              <div className="space-y-3">
                {stats?.recentEnquiries?.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-3.5 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#242820] truncate">
                        {enq.fullName}
                      </div>
                      <div className="text-xs text-[#242820]/60 truncate">
                        {enq.serviceRequired} · {enq.projectBudget}
                      </div>
                    </div>
                    <StatusBadge label={enq.status} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
