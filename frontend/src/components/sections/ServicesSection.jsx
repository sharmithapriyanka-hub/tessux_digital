import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import DynamicIcon from '../ui/DynamicIcon';
import MagneticButton from '../ui/MagneticButton';
import TiltCard from '../ui/TiltCard';
import { useWebsiteData } from '../../context/WebsiteDataContext';

const CATEGORIES = ['All', 'Engineering', 'Software', 'Design & AI', 'Growth'];

export default function ServicesSection() {
  const { services, homeContent } = useWebsiteData();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="relative py-16 sm:py-22 bg-[#0A1638] text-white overflow-hidden">
      <div className="absolute inset-0 bg-hero-grid opacity-45 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            dark
            eyebrow="Our Services"
            title={homeContent.servicesHeading}
            subtitle="Software engineering, UI/UX design, AI automation, and digital marketing under one team."
          />

          <MagneticButton
            to="/services"
            variant="outlineDark"
            className="px-6 py-3 text-sm font-semibold shrink-0 self-start lg:self-auto"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                  active
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED] shadow-[0_6px_20px_-4px_rgba(124,58,237,0.5)]'
                    : 'bg-white/[0.04] text-white/70 border-white/10 hover:border-white/30 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Interactive Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleServices.map((service, index) => (
            <TiltCard
              key={service.slug}
              delay={(index % 3) * 0.06}
              spotlightColor="rgba(167, 139, 250, 0.18)"
              className="group rounded-3xl bg-white/[0.03] border border-white/10 p-6 hover:bg-white hover:text-[#07102B] hover:border-white hover:shadow-[0_24px_48px_-14px_rgba(124,58,237,0.35)] transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#7C3AED]/15 border border-[#7C3AED]/30 flex items-center justify-center text-[#A78BFA] group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] group-hover:scale-110 transition-all duration-300">
                    <DynamicIcon name={service.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-white/35 group-hover:text-[#07102B]/40 transition-colors">
                    {String(index + 1).padStart(2, '0')} / {service.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#07102B] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-white/60 group-hover:text-[#07102B]/70 leading-relaxed transition-colors">
                  {service.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 group-hover:border-[#E9E9E9] transition-colors">
                <Link
                  to={service.slug}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A78BFA] group-hover:text-[#7C3AED] transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
