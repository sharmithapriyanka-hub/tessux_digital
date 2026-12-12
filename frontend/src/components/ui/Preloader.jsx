import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('tessux_preloaded');
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem('tessux_preloaded', '1');
          setVisible(false);
          onComplete?.();
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#07102B] text-white flex flex-col items-center justify-center px-6 select-none overflow-hidden"
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <motion.div
            animate={{ scale: [0.9, 1.15, 1], opacity: [0.25, 0.5, 0.35] }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="absolute w-[480px] h-[480px] rounded-full bg-[#7C3AED]/30 blur-[130px] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col items-center gap-6">
            {/* Animated Orbital Logo Ring */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0.6, opacity: 0, rotate: -90 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 rounded-3xl border border-[#7C3AED]/50 bg-[#0F204D]/80 shadow-[0_0_50px_-10px_rgba(124,58,237,0.65)]"
              />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-2 rounded-[28px] border border-dashed border-[#A78BFA]/35"
              />
              <motion.img
                src="/assets/images/logo.png"
                alt="Tessux Digital"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-12 h-12 object-contain"
              />
            </div>

            {/* Wordmark Reveal */}
            <div className="overflow-hidden text-center">
              <motion.div
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight"
              >
                TESSUX <span className="text-[#A78BFA]">DIGITAL</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ duration: 0.45, delay: 0.35 }}
                className="text-[11px] font-mono uppercase tracking-[0.28em] mt-1.5"
              >
                Digital Growth Partner
              </motion.div>
            </div>

            {/* Smooth Progress Hairline */}
            <div className="w-48 space-y-2">
              <div className="h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  style={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-[#7C3AED] to-[#C4B5FD]"
                />
              </div>
              <div className="text-center font-mono text-[10px] text-white/45 tabular-nums">
                {progress}%
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
