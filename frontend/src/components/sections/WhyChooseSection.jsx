import SectionHeading from '../ui/SectionHeading';
import DynamicIcon from '../ui/DynamicIcon';
import TiltCard from '../ui/TiltCard';
import AmbientBackground from '../ui/AmbientBackground';
import { WHY_CHOOSE_FEATURES } from '../../data/siteData';

export default function WhyChooseSection() {
  return (
    <section className="relative py-16 sm:py-22 bg-[#0A1638] text-white overflow-hidden">
      <AmbientBackground showParticles={false} />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-12">
          <SectionHeading
            dark
            eyebrow="Why Tessux"
            title="Why Businesses Choose Tessux."
            subtitle="Clarity in planning, precision in engineering, and reliable support after launch."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_FEATURES.map((feature, index) => (
            <TiltCard
              key={feature.title}
              delay={index * 0.05}
              spotlightColor="rgba(167, 139, 250, 0.16)"
              className="group rounded-[26px] bg-[#0F204D] border border-white/10 p-7 hover:bg-[#142963] hover:border-[#7C3AED]/60 hover:shadow-[0_20px_48px_-14px_rgba(124,58,237,0.3)] transition-colors duration-300"
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#7C3AED]/15 border border-[#7C3AED]/30 text-[#C4B5FD] flex items-center justify-center group-hover:bg-[#7C3AED] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <DynamicIcon name={feature.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-editorial text-4xl font-extrabold leading-none text-stroke-num select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/62 leading-relaxed">{feature.description}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
