import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import AmbientBackground from '../ui/AmbientBackground';
import { WordReveal } from '../ui/AnimatedText';

export default function PageHero({ eyebrow, title, subtitle, breadcrumbs = [] }) {
  const scrollToContent = () => {
    window.scrollBy({ top: window.innerHeight * 0.88, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100svh] bg-[#0A1638] text-white pt-28 sm:pt-32 pb-16 flex flex-col justify-between overflow-hidden border-b border-white/10">
      <AmbientBackground showParticles />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 flex-1 flex flex-col justify-center">
        {breadcrumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-white/50 mb-8"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-white transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#A78BFA]">{crumb.label}</span>
                )}
                {idx < breadcrumbs.length - 1 && (
                  <ChevronRight className="w-3.5 h-3.5 text-white/30" />
                )}
              </span>
            ))}
          </motion.nav>
        )}

        <div className="max-w-5xl">
          {eyebrow && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-xs font-mono uppercase tracking-[0.2em] text-[#C4B5FD] mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
              {eyebrow}
            </motion.div>
          )}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold tracking-tight leading-[1.06]">
            <WordReveal text={title} delay={0.08} stagger={0.045} />
          </h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-6 text-base sm:text-xl text-white/70 leading-relaxed max-w-3xl"
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 pt-8 flex items-center justify-between border-t border-white/10">
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-white/45">
          Tessux Digital Private Limited · Coimbatore
        </span>
        <button
          type="button"
          onClick={scrollToContent}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors group"
        >
          <span>Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#7C3AED] group-hover:bg-[#7C3AED] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
