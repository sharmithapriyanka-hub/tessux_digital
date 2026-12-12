import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import AnimatedCounter from '../ui/AnimatedCounter';
import MagneticButton from '../ui/MagneticButton';
import RevealImage from '../ui/RevealImage';
import { ABOUT_PILLARS, VERIFIED_STATS } from '../../data/siteData';
import { useWebsiteData } from '../../context/WebsiteDataContext';

export default function AboutSection() {
  const { homeContent } = useWebsiteData();
  const pillars = homeContent?.pillars || ABOUT_PILLARS;
  const [activePillar, setActivePillar] = useState('vision');

  return (
    <section id="about" className="relative py-16 sm:py-22 bg-[#F7F7F5] text-[#07102B] overflow-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              eyebrow="About Tessux Digital"
              title={homeContent.aboutHeading}
              subtitle={homeContent.aboutDescription}
            />

            {/* Vision / Mission / Approach Tabs */}
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {pillars.map((pillar) => {
                  const isActive = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                        isActive
                          ? 'bg-[#07102B] text-white border-[#07102B] shadow-sm'
                          : 'bg-white text-[#07102B]/75 border-[#E9E9E9] hover:border-[#7C3AED] hover:text-[#7C3AED]'
                      }`}
                    >
                      {pillar.title}
                    </button>
                  );
                })}
              </div>

              {pillars
                .filter((p) => p.id === activePillar)
                .map((pillar) => (
                  <motion.div
                    key={pillar.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-white border border-[#E9E9E9] p-6 shadow-card"
                  >
                    <div className="text-xs font-mono uppercase tracking-[0.18em] text-[#7C3AED] mb-1.5">
                      {pillar.eyebrow}
                    </div>
                    <p className="text-sm sm:text-base text-[#07102B]/75 leading-relaxed mb-4">
                      {pillar.description}
                    </p>
                    <div className="flex flex-wrap gap-4">
                      {pillar.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#07102B]/85">
                          <span className="w-5 h-5 rounded-full bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
            </div>

            <MagneticButton to="/about" variant="dark" className="px-6 py-3.5 text-sm font-semibold">
              <span>Discover Our Story</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          {/* Right Team Photos with Clip-Path + Parallax Reveal */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <RevealImage
              src="/assets/images/people-team-meeting.png"
              alt="Tessux Digital team in Coimbatore"
              parallax
              className="col-span-7 rounded-3xl border border-[#E9E9E9] bg-white shadow-card group min-h-[300px] max-h-[400px]"
              imgClassName="object-top"
            />
            <div className="col-span-5 flex flex-col gap-4">
              <RevealImage
                src="/assets/images/people-design-collab.png"
                alt="Tessux Digital UI/UX design session"
                delay={0.12}
                className="flex-1 rounded-3xl border border-[#E9E9E9] bg-white shadow-card group min-h-[140px]"
              />
              <RevealImage
                src="/assets/images/people-workshop.png"
                alt="Tessux Digital planning workshop"
                delay={0.22}
                className="flex-1 rounded-3xl border border-[#E9E9E9] bg-white shadow-card group min-h-[140px]"
              />
            </div>
          </div>
        </div>

        {/* Verified Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 rounded-3xl bg-[#0A1638] text-white p-7 sm:p-9 grid grid-cols-2 lg:grid-cols-4 gap-6 border border-white/10 shadow-card"
        >
          {VERIFIED_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="space-y-1"
            >
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {stat.display ? (
                  stat.display
                ) : (
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                )}
              </div>
              <div className="text-sm font-medium text-[#A78BFA]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
