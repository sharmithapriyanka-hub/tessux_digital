import { motion } from 'framer-motion';

const PARTICLES = [
  { left: '12%', top: '22%', size: 4, delay: 0, duration: 7 },
  { left: '28%', top: '74%', size: 3, delay: 1.2, duration: 8.5 },
  { left: '46%', top: '18%', size: 5, delay: 0.5, duration: 9 },
  { left: '64%', top: '65%', size: 3, delay: 1.8, duration: 7.5 },
  { left: '81%', top: '28%', size: 4, delay: 0.9, duration: 8 },
  { left: '89%', top: '78%', size: 3, delay: 2.1, duration: 9.5 },
];

export default function AmbientBackground({ showParticles = true }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-hero-grid opacity-65" />

      {/* Drifting Gradient Orbs */}
      <motion.div
        animate={{
          x: [0, 32, -16, 0],
          y: [0, -24, 18, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-36 right-[-8%] w-[620px] h-[620px] rounded-full bg-[#7C3AED]/24 blur-[145px]"
      />
      <motion.div
        animate={{
          x: [0, -28, 20, 0],
          y: [0, 26, -18, 0],
          scale: [1, 1.12, 0.98, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[-22%] left-[-8%] w-[480px] h-[480px] rounded-full bg-[#7C3AED]/18 blur-[145px]"
      />

      {/* Abstract Orbital Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="hidden lg:block absolute -right-40 top-1/4 w-[520px] h-[520px] rounded-full border border-white/[0.04]"
      />

      {/* Floating Subtle Particles */}
      {showParticles &&
        PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{
              y: [-12, 12, -12],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#C4B5FD]"
          />
        ))}
    </div>
  );
}
