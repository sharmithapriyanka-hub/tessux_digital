import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallax = false,
  delay = 0,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], parallax ? [-18, 18] : [0, 0]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ clipPath: 'inset(12% 0% 12% 0% round 24px)', opacity: 0.25 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 24px)', opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ y }}
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imgClassName}`}
      />
    </motion.div>
  );
}
