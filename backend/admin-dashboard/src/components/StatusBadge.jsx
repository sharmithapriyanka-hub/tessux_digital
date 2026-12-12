export function StatusBadge({ label, variant }) {
  const styles = {
    published: 'bg-[#A8C686]/25 text-[#496432] border-[#A8C686]/50',
    active: 'bg-[#A8C686]/25 text-[#496432] border-[#A8C686]/50',
    new: 'bg-[#EEE8FA] text-[#7651D6] border-[#7651D6]/25',
    unread: 'bg-[#EEE8FA] text-[#7651D6] border-[#7651D6]/25',
    featured: 'bg-[#7651D6] text-white border-[#7651D6]',
    draft: 'bg-[#E9ECE7] text-[#242820]/70 border-[#E9ECE7]',
    inactive: 'bg-red-50 text-red-700 border-red-200',
    closed: 'bg-[#E9ECE7] text-[#242820]/65 border-[#E9ECE7]',
    contacted: 'bg-amber-50 text-amber-800 border-amber-200',
    qualified: 'bg-[#A8C686]/25 text-[#496432] border-[#A8C686]/50',
  };

  const key = (variant || label || 'draft').toLowerCase();
  const cls = styles[key] || styles.draft;

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${cls}`}>
      {label}
    </span>
  );
}
