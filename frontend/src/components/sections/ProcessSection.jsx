import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PROCESS_STEPS } from '../../data/siteData';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Search, Compass, PenTool, Code2, ShieldCheck, Rocket];

const PHASE_TIMELINES = [
  'Week 1',
  'Week 1–2',
  'Week 2–3',
  'Week 3–5',
  'Week 5–6',
  'Go-Live & Care',
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(min-width: 1024px)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });

  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const activeIndexRef = useRef(0);
  const scrollDistRef = useRef(0);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMode = () => {
      setIsDesktop(mqDesktop.matches && !mqMotion.matches);
    };
    syncMode();

    mqDesktop.addEventListener('change', syncMode);
    mqMotion.addEventListener('change', syncMode);
    return () => {
      mqDesktop.removeEventListener('change', syncMode);
      mqMotion.removeEventListener('change', syncMode);
    };
  }, []);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;

    if (!isDesktop) {
      scrollDistRef.current = 0;
      if (sectionEl) sectionEl.style.height = '';
      if (trackEl) gsap.set(trackEl, { clearProps: 'transform' });
      return;
    }

    if (!sectionEl || !viewportEl || !trackEl) return;

    let ctx;
    let lastDistance = -1;
    let lastVh = -1;

    const setupScroll = (force = false) => {
      const styles = window.getComputedStyle(viewportEl);
      const paddingRight = parseFloat(styles.paddingRight) || 0;
      const usableWidth = Math.max(1, viewportEl.clientWidth - paddingRight);
      const distance = Math.max(0, trackEl.scrollWidth - usableWidth);
      const vh = window.innerHeight;

      if (!force && distance === lastDistance && vh === lastVh) return;
      lastDistance = distance;
      lastVh = vh;

      if (ctx) ctx.revert();

      scrollDistRef.current = distance;
      sectionEl.style.height = `${vh + distance}px`;

      if (distance <= 0) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          trackEl,
          { x: 0 },
          {
            x: -distance,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.65,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                if (progressBarRef.current) {
                  const pct =
                    ((1 + p * (PROCESS_STEPS.length - 1)) / PROCESS_STEPS.length) * 100;
                  progressBarRef.current.style.width = `${pct}%`;
                }
                const idx = Math.min(
                  PROCESS_STEPS.length - 1,
                  Math.round(p * (PROCESS_STEPS.length - 1))
                );
                if (idx !== activeIndexRef.current) {
                  activeIndexRef.current = idx;
                  setActiveIndex(idx);
                }
              },
            },
          }
        );
      }, sectionRef);

      ScrollTrigger.refresh();
    };

    setupScroll(true);

    // Refresh after route PageTransition settles so trigger coordinates are exact
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);

    const handleResize = () => setupScroll(false);
    window.addEventListener('resize', handleResize, { passive: true });

    const ro = new ResizeObserver(() => setupScroll(false));
    ro.observe(viewportEl);
    ro.observe(trackEl);

    return () => {
      clearTimeout(refreshTimer);
      window.removeEventListener('resize', handleResize);
      ro.disconnect();
      if (ctx) ctx.revert();
      if (sectionEl) sectionEl.style.height = '';
    };
  }, [isDesktop]);

  const selectStep = (idx) => {
    const bounded = Math.max(0, Math.min(PROCESS_STEPS.length - 1, idx));
    if (isDesktop && sectionRef.current && scrollDistRef.current > 0) {
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const targetProgress = bounded / (PROCESS_STEPS.length - 1);
      const targetY = sectionTop + targetProgress * scrollDistRef.current;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    setActiveIndex(bounded);
    activeIndexRef.current = bounded;
    if (trackRef.current) {
      const card = trackRef.current.children[bounded];
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  };

  const handleTrackScroll = () => {
    if (isDesktop || !trackRef.current) return;
    const container = trackRef.current;
    const scrollLeft = container.scrollLeft;
    const cardWidth = container.firstElementChild?.offsetWidth || 340;
    const approxIdx = Math.round(scrollLeft / (cardWidth + 20));
    if (approxIdx >= 0 && approxIdx < PROCESS_STEPS.length) {
      activeIndexRef.current = approxIdx;
      setActiveIndex(approxIdx);
    }
  };

  const progressPercent = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative bg-[#0A1638] text-white border-y border-white/10"
    >
      {/* Sticky Viewport Container (pins on desktop while horizontal cards scrub, then unpins down) */}
      <div className="relative lg:sticky lg:top-0 lg:h-screen lg:min-h-[640px] lg:flex lg:items-center py-20 sm:py-28 lg:py-0 lg:pt-20 lg:pb-8 overflow-hidden">
        {/* Ambient Radial Glow matching Aurem aesthetic */}
        <div className="absolute inset-0 bg-hero-grid opacity-45 pointer-events-none" />
        <div className="absolute -bottom-32 left-1/4 w-[560px] h-[360px] rounded-full bg-[#7C3AED]/18 blur-[150px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Pinned Intro Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4 space-y-5"
            >
              <span className="inline-block text-[11px] font-mono uppercase tracking-[0.26em] text-[#A78BFA]">
                OUR DEVELOPMENT PROCESS
              </span>

              <h2 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.04] text-white">
                How we{' '}
                <span className="font-serif-italic text-[#C4B5FD] text-5xl sm:text-6xl lg:text-[3.9rem]">
                  work
                </span>
              </h2>

              <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-sm">
                A clear, disciplined path from first discovery call to launch—with weekly demos and
                zero surprises.
              </p>

              {/* Controls & Explore Label */}
              <div className="pt-2 flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => selectStep(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous process phase"
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:border-[#7C3AED] hover:bg-[#7C3AED] disabled:opacity-35 disabled:hover:bg-white/[0.04] disabled:hover:border-white/15 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectStep(activeIndex + 1)}
                    disabled={activeIndex === PROCESS_STEPS.length - 1}
                    aria-label="Next process phase"
                    className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:border-[#7C3AED] hover:bg-[#7C3AED] disabled:opacity-35 disabled:hover:bg-white/[0.04] disabled:hover:border-white/15 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/45">
                  Scroll or Click to Explore
                </span>
              </div>
            </motion.div>

            {/* Right Horizontal Aurem Card Track */}
            <div
              ref={viewportRef}
              className="lg:col-span-8 lg:overflow-hidden lg:pr-14 xl:pr-20 lg:-mr-14 xl:-mr-20"
            >
              <div
                ref={trackRef}
                onScroll={handleTrackScroll}
                className="flex gap-5 overflow-x-auto lg:overflow-visible no-scrollbar pb-4 lg:pb-2 snap-x lg:snap-none snap-mandatory scroll-smooth lg:scroll-auto lg:will-change-transform"
              >
                {PROCESS_STEPS.map((item, idx) => {
                  const Icon = STEP_ICONS[idx % STEP_ICONS.length];
                  const isActive = activeIndex === idx;
                  return (
                    <div
                      key={item.step}
                      onClick={() => selectStep(idx)}
                      className={`snap-start shrink-0 w-[290px] sm:w-[330px] lg:w-[340px] rounded-[26px] p-7 border transition-[background-color,border-color,box-shadow] duration-300 cursor-pointer flex flex-col justify-between min-h-[340px] ${
                        isActive
                          ? 'bg-[#142963] border-[#7C3AED]/65 shadow-[0_20px_50px_-15px_rgba(124,58,237,0.28)]'
                          : 'bg-[#0F204D] border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div>
                        {/* Top Row: Circular Icon Badge + Hollow Outlined Number */}
                        <div className="flex items-start justify-between mb-8">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors ${
                              isActive
                                ? 'bg-[#7C3AED]/20 border-[#7C3AED]/50 text-[#C4B5FD]'
                                : 'bg-white/[0.04] border-white/12 text-white/75'
                            }`}
                          >
                            <Icon className="w-5 h-5" strokeWidth={1.75} />
                          </div>

                          <span className="font-editorial text-6xl font-extrabold leading-none text-stroke-num select-none">
                            {item.step}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-sm text-white/62 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Bottom Divider & Pill Badge */}
                      <div className="mt-7 pt-5 border-t border-white/10 flex items-center gap-3 flex-wrap">
                        <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#7C3AED] text-white text-xs font-semibold shadow-sm">
                          {PHASE_TIMELINES[idx]}
                        </span>
                        <span className="text-xs text-white/55 font-medium">
                          {item.deliverables.join(' · ')}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom 01 / 06 Progress Bar */}
          <div className="mt-10 lg:mt-8 pt-2 flex items-center gap-5">
            <div className="text-xs font-mono tracking-wider text-white/60 shrink-0 tabular-nums">
              <span className="text-white font-bold">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(PROCESS_STEPS.length).padStart(2, '0')}
            </div>

            <div className="flex-1 h-[2px] bg-white/12 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                style={{ width: `${progressPercent}%` }}
                className={`h-full bg-gradient-to-r from-[#7C3AED] to-[#A78BFA] ${
                  isDesktop ? '' : 'transition-[width] duration-300 ease-out'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
