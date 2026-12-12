const ITEMS = [
  'Website Development',
  'POS & GST Billing',
  'E-Commerce Platforms',
  'Mobile Applications',
  'UI/UX Systems',
  'AI Automation',
  'SEO & Paid Growth',
  'Custom Software',
];

export default function MarqueeBand() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      className="marquee-wrapper relative bg-[#0A1638] text-white border-y border-white/10 py-5 sm:py-6 overflow-hidden select-none"
      aria-label="Tessux Digital Core Capabilities"
    >
      <div className="animate-marquee items-center gap-8 sm:gap-12">
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex items-center gap-8 sm:gap-12 shrink-0">
            <span
              className={`font-editorial text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight uppercase ${
                idx % 2 === 1 ? 'text-stroke-white' : 'text-white'
              }`}
            >
              {label}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED] shrink-0" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
