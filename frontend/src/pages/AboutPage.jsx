import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/ui/PageMeta';
import PageHero from '../components/layout/PageHero';
import AboutSection from '../components/sections/AboutSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import MagneticButton from '../components/ui/MagneticButton';

const VALUES = [
  {
    title: 'Client Ownership',
    text: 'We treat your business goals like our own success metrics—zero handoff gaps between teams.',
  },
  {
    title: 'Practical Innovation',
    text: 'Modern web, POS, AI, and marketing systems implemented with realistic priorities.',
  },
  {
    title: 'Execution Quality',
    text: 'High standards across software architecture, UI/UX craft, content clarity, and QA.',
  },
  {
    title: 'Long-Term Trust',
    text: 'Clear weekly demos, milestone-tied pricing, and honest guidance with no surprises.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Tessux Digital | Technology & Digital Growth Company in Coimbatore"
        description="Learn about Tessux Digital Private Limited in Coimbatore—combining strategy, UI/UX design, software engineering, POS billing, and digital marketing under one accountable team."
      />

      <PageHero
        eyebrow="About Tessux Digital"
        title="Built for Outcomes, Not Just Deliverables."
        subtitle="Tessux Digital began with a simple mission: help growing businesses compete with larger brands through smart execution, modern engineering, and honest collaboration."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      <AboutSection />

      {/* Values Grid */}
      <section className="py-20 bg-white border-t border-[#E9E9E9]">
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-[0.18em] bg-[#7C3AED]/8 border border-[#7C3AED]/20 text-[#7C3AED]">
                Our Values
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07102B]">
                What Guides Every Partnership.
              </h2>
              <p className="text-base text-[#07102B]/68 leading-relaxed">
                From discovery workshops to post-launch optimization, these principles shape how we
                scope, communicate, ship, and support every client engagement across India.
              </p>
              <ul className="space-y-2.5 pt-1">
                {[
                  'Single point of accountability for product & growth',
                  'Weekly staging demos and written updates',
                  'Flexible post-launch retainers and care plans',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-[#07102B]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <MagneticButton to="/contact" variant="primary" className="px-6 py-3.5 text-sm font-semibold">
                  <span>Talk to Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VALUES.map((val, idx) => (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="rounded-3xl bg-[#F7F7F5] border border-[#E9E9E9] p-7 hover:bg-white hover:border-[#7C3AED]/40 transition-all"
                >
                  <span className="text-xs font-mono text-[#7C3AED] font-semibold">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-[#07102B]">{val.title}</h3>
                  <p className="mt-2 text-sm text-[#07102B]/68 leading-relaxed">{val.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhyChooseSection />
    </>
  );
}
