import { motion } from 'framer-motion';
import { WordReveal } from './AnimatedText';

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  dark = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${alignment} ${className}`}
    >
      {eyebrow && (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4 }}
          className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.18em] mb-5 border ${
            dark
              ? 'bg-white/5 border-white/10 text-[#A78BFA]'
              : 'bg-[#7C3AED]/8 border-[#7C3AED]/20 text-[#7C3AED]'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-pulse" />
          {eyebrow}
        </motion.div>
      )}
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.1] ${
          dark ? 'text-white' : 'text-[#07102B]'
        }`}
      >
        <WordReveal text={title} inView stagger={0.04} />
      </h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-white/65' : 'text-[#07102B]/68'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
