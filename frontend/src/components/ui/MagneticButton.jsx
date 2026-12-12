import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  ...rest
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.2;
    const y = (e.clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseEnter = () => setHovered(true);
  const handleMouseLeave = () => {
    setHovered(false);
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles =
    'group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  const variantStyles = {
    primary:
      'bg-[#7C3AED] text-white hover:bg-[#6D28D9] shadow-[0_10px_28px_-6px_rgba(124,58,237,0.48)] hover:shadow-[0_14px_34px_-4px_rgba(124,58,237,0.65)]',
    dark: 'bg-[#07102B] text-white hover:bg-[#142963] border border-white/10 hover:border-[#7C3AED]/50',
    light: 'bg-white text-[#07102B] hover:bg-[#E9E9E9]',
    outlineDark:
      'border border-white/25 text-white hover:border-[#A78BFA] hover:bg-[#7C3AED]/15 hover:shadow-[0_0_24px_-4px_rgba(124,58,237,0.45)]',
    outlineLight:
      'border border-[#07102B]/15 text-[#07102B] bg-white hover:border-[#7C3AED] hover:text-[#7C3AED] hover:shadow-[0_8px_22px_-8px_rgba(124,58,237,0.28)]',
  };

  const combined = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`;

  const content = (
    <>
      {/* Animated shimmer sweep on hover */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ x: hovered ? '140%' : '-140%' }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <motion.span
        animate={{ x: position.x, y: position.y }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22, mass: 0.4 }}
        className="relative z-10 inline-flex items-center justify-center gap-2.5 w-full h-full"
      >
        {children}
      </motion.span>
    </>
  );

  if (to) {
    return (
      <Link
        ref={ref}
        to={to}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combined}
        {...rest}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={combined}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={combined}
      {...rest}
    >
      {content}
    </button>
  );
}
