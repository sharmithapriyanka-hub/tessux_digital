import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';

export default function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/api/admin/analytics')
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-64 rounded-3xl bg-white border border-[#E9ECE7] animate-pulse" />;
  }

  return (
    <div className="space-y-7">
      <div>
        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#789B5A]">
          Analytics &amp; Telemetry
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#242820] mt-1">
          Platform Insights
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enquiries by Status */}
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card">
          <h2 className="text-lg font-bold mb-4">Enquiries by Pipeline Status</h2>
          {(data?.enquiriesByStatus || []).length === 0 ? (
            <p className="text-sm text-[#242820]/55 py-6">No enquiry records yet.</p>
          ) : (
            <div className="space-y-3">
              {data.enquiriesByStatus.map((item) => (
                <div key={item.status} className="flex items-center justify-between p-3 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE7]">
                  <span className="text-sm font-semibold">{item.status}</span>
                  <span className="px-3 py-1 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-bold">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Projects by Category */}
        <div className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card">
          <h2 className="text-lg font-bold mb-4">Portfolio Projects by Category</h2>
          <div className="space-y-3">
            {(data?.projectsByCategory || []).map((item, idx) => (
              <div key={item.category} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span>{item.category}</span>
                  <span className="font-mono text-[#789B5A]">{item.count}</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#F7F8F4] overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, item.count * 25)}%` }}
                    className={`h-full rounded-full ${idx % 2 === 0 ? 'bg-[#789B5A]' : 'bg-[#7651D6]'}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Audit Activity */}
      <div className="rounded-3xl bg-white border border-[#E9ECE7] p-6 shadow-card">
        <h2 className="text-lg font-bold mb-4">Recent Security &amp; CMS Activity</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E9ECE7] text-xs font-mono uppercase text-[#242820]/50">
                <th className="py-3 pr-4">User</th>
                <th className="py-3 pr-4">Action</th>
                <th className="py-3 pr-4">Entity</th>
                <th className="py-3 pr-4">Details</th>
                <th className="py-3">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9ECE7]">
              {(data?.recentAudit || []).map((log) => (
                <tr key={log.id} className="hover:bg-[#F7F8F4]">
                  <td className="py-3 pr-4 font-medium">{log.userEmail}</td>
                  <td className="py-3 pr-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEE8FA] text-[#7651D6] text-xs font-semibold">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-xs font-mono">{log.entityName}</td>
                  <td className="py-3 pr-4 text-xs text-[#242820]/70">{log.details}</td>
                  <td className="py-3 text-xs font-mono text-[#242820]/55">
                    {new Date(log.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
