import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Code2, Layers, Receipt, TrendingUp } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import AmbientBackground from '../ui/AmbientBackground';
import { TypewriterCycle, WordReveal } from '../ui/AnimatedText';
import { useWebsiteData } from '../../context/WebsiteDataContext';

const HERO_SLIDES = [
  {
    id: '01',
    tag: 'WEB & E-COMMERCE',
    title: 'High-Converting Digital Flagships',
    subtitle: 'Custom React, PHP & WordPress storefronts engineered for speed.',
    image: '/assets/images/portfolio/swarvinnfoods.png',
    icon: Code2,
  },
  {
    id: '02',
    tag: 'POS & GST BILLING',
    title: 'Retail & Multi-Outlet Systems',
    subtitle: 'Fast counter billing, GST invoices, and live inventory control.',
    image: '/assets/images/home-hero-banner.png',
    icon: Receipt,
  },
  {
    id: '03',
    tag: 'STRATEGY & GROWTH',
    title: 'SEO, Paid Media & Automation',
    subtitle: 'One Coimbatore team connecting product engineering with growth.',
    image: '/assets/images/people-team-meeting.png',
    icon: TrendingUp,
  },
];

const TYPING_CAPABILITIES = [
  'Websites & Web Apps',
  'POS & GST Billing Software',
  'E-Commerce Storefronts',
  'AI Integration & Growth',
];

export default function HeroSection() {
  const { homeContent } = useWebsiteData();
  const [activeSlide, setActiveSlide] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-hero-float',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.15 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * -8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const slide = HERO_SLIDES[activeSlide];
  const SlideIcon = slide.icon;

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className="relative min-h-screen bg-[#0A1638] text-white pt-28 sm:pt-32 pb-12 flex flex-col justify-between overflow-hidden"
    >
      <AmbientBackground showParticles />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 flex-1 flex items-center py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full">
          {/* Left Editorial Typography */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-xs font-mono uppercase tracking-[0.22em] text-[#C4B5FD] mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#7C3AED] animate-pulse" />
              {homeContent.heroEyebrow}
            </motion.div>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl xl:text-[4.6rem] font-bold tracking-tight leading-[1.03] text-white">
              <WordReveal
                text={homeContent.heroHeadline}
                highlightWord="Powerful"
                highlightClassName="font-serif-italic font-normal text-[#C4B5FD] text-5xl sm:text-6xl lg:text-[4.4rem] xl:text-[5.2rem] pr-1"
                delay={0.1}
                stagger={0.055}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed max-w-2xl"
            >
              {homeContent.heroSubheadline}
            </motion.p>

            {/* Typing Capability Indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-4 flex items-center gap-2.5 text-xs sm:text-sm font-mono text-[#C4B5FD]"
            >
              <span className="text-white/45 uppercase tracking-wider">Specializing in:</span>
              <TypewriterCycle phrases={TYPING_CAPABILITIES} className="font-semibold text-white" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollToSection('portfolio')}
                variant="primary"
                className="px-7 py-4 text-sm sm:text-base font-semibold"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => scrollToSection('contact')}
                variant="outlineDark"
                className="px-7 py-4 text-sm sm:text-base font-semibold"
              >
                <span>Start a Project</span>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Interactive 3D Showcase Deck */}
          <div className="lg:col-span-5 relative gsap-hero-float">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transform: `perspective(1200px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                transition: 'transform 0.25s ease-out',
              }}
              className="relative mx-auto max-w-[520px]"
            >
              {/* Rotating Circular Stamp */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                className="hidden sm:flex absolute -top-9 -right-6 z-20 w-24 h-24 rounded-full bg-[#7C3AED] text-white items-center justify-center shadow-glow border border-white/20 pointer-events-none"
              >
                <svg viewBox="0 0 100 100" className="w-20 h-20" aria-hidden="true">
                  <defs>
                    <path
                      id="stampCircle"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text fill="white" fontSize="9.5" fontWeight="700" letterSpacing="2.4">
                    <textPath href="#stampCircle">
                      TESSUX DIGITAL · COIMBATORE ·
                    </textPath>
                  </text>
                </svg>
                <Layers className="w-5 h-5 absolute text-white" />
              </motion.div>

              <div className="relative rounded-[30px] bg-[#0F204D] border border-white/15 p-4 sm:p-5 shadow-[0_32px_80px_-20px_rgba(7, 16, 43,0.85)]">
                {/* Media Showcase */}
                <div className="rounded-2xl overflow-hidden bg-[#0A1638] border border-white/10">
                  <div className="relative aspect-[16/10] bg-white overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={slide.id}
                        src={slide.image}
                        alt={slide.title}
                        initial={{ opacity: 0, scale: 1.06 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0 w-full h-full object-cover object-top"
                      />
                    </AnimatePresence>
                  </div>
                  <div className="p-4 sm:p-5 bg-[#0A1638] border-t border-white/10">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7C3AED] text-white text-[10px] font-mono uppercase tracking-wider mb-2">
                          <SlideIcon className="w-3 h-3" />
                          {slide.tag}
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-white leading-snug">
                          {slide.title}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-white/70">{slide.subtitle}</p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Slide Switcher Strip */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {HERO_SLIDES.map((item, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border transition-all ${
                          active
                            ? 'bg-white text-[#07102B] border-white shadow-sm'
                            : 'bg-white/[0.04] text-white/65 border-white/10 hover:bg-white/[0.08]'
                        }`}
                      >
                        <div
                          className={`text-[10px] font-mono font-bold ${
                            active ? 'text-[#7C3AED]' : 'text-white/40'
                          }`}
                        >
                          {item.id}
                        </div>
                        <div className="text-[11px] font-semibold truncate mt-0.5">{item.tag}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Bar */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/45">
        <span>TESSUX DIGITAL PRIVATE LIMITED · COIMBATORE</span>
        <motion.button
          type="button"
          onClick={() => scrollToSection('about')}
          whileHover={{ y: 2 }}
          className="inline-flex items-center gap-2 text-white/75 hover:text-white transition-colors group"
        >
          <span className="uppercase tracking-[0.18em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#7C3AED] group-hover:border-[#7C3AED] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
