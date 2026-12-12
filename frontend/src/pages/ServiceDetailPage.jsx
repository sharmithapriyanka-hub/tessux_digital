import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/ui/PageMeta';
import PageHero from '../components/layout/PageHero';
import DynamicIcon from '../components/ui/DynamicIcon';
import MagneticButton from '../components/ui/MagneticButton';
import { ALL_SERVICES } from '../data/servicesData';

export default function ServiceDetailPage({ service }) {
  const related = ALL_SERVICES.filter(
    (s) => s.category === service.category && s.path !== service.path
  ).slice(0, 3);

  return (
    <>
      <PageMeta
        title={`${service.title} | Tessux Digital Coimbatore`}
        description={service.description}
      />

      <PageHero
        eyebrow={service.eyebrow}
        title={service.headline}
        subtitle={service.description}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
      />

      {/* Split Intro & Key Highlights */}
      <section className="py-16 sm:py-24 bg-[#F7F7F5] text-[#07102B]">
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-[#7C3AED]">
                <DynamicIcon name={service.lucideIcon} className="w-4 h-4" />
                <span>{service.title}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#07102B]">
                What You Get With {service.title}
              </h2>
              <ul className="space-y-3">
                {(service.points || []).map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-base text-[#07102B]/80">
                    <CheckCircle2 className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {(service.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white border border-[#E9E9E9] text-xs font-mono text-[#07102B]/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <MagneticButton to="/contact" variant="primary" className="px-6 py-3.5 text-sm font-semibold">
                  <span>Request Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton to="/services" variant="outlineLight" className="px-6 py-3.5 text-sm font-semibold">
                  <span>All Services</span>
                </MagneticButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[28px] overflow-hidden border border-[#E9E9E9] bg-white shadow-card">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-[360px] sm:h-[420px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Service Highlights Banner */}
          {service.stats && service.stats.length > 0 && (
            <div className="mt-14 rounded-3xl bg-[#0A1638] text-white p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 border border-white/10">
              {service.stats.map(([val, label]) => (
                <div key={label} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">{val}</div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Scope Cards */}
          <div className="mt-16">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#07102B] mb-8">
              Practical Deliverables
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(service.cards || []).map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                  className="rounded-3xl bg-white border border-[#E9E9E9] p-6 shadow-sm hover:border-[#7C3AED]/45 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#F7F7F5] border border-[#E9E9E9] text-[#7C3AED] flex items-center justify-center mb-4">
                    <DynamicIcon name={card.lucideIcon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[#07102B]">{card.title}</h3>
                  <p className="mt-2 text-sm text-[#07102B]/68 leading-relaxed">{card.text}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Audience & Delivery Process */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#E9E9E9] p-7 sm:p-8 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-[#7C3AED]">
                Who It Helps
              </span>
              <h3 className="text-2xl font-extrabold text-[#07102B]">
                Built for Teams That Need Clarity
              </h3>
              <ul className="space-y-3 pt-2">
                {(service.audience || []).map((aud) => (
                  <li key={aud} className="flex items-start gap-2.5 text-sm text-[#07102B]/78">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <span>{aud}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E9E9E9] p-7 sm:p-8 space-y-5">
              <span className="text-xs font-mono uppercase tracking-wider text-[#7C3AED]">
                Execution Workflow
              </span>
              <h3 className="text-2xl font-extrabold text-[#07102B]">How We Deliver</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(service.process || []).map(([stepTitle, stepDesc], i) => (
                  <div key={stepTitle} className="rounded-2xl bg-[#F7F7F5] border border-[#E9E9E9] p-5">
                    <span className="text-xs font-mono font-bold text-[#7C3AED]">
                      0{i + 1}
                    </span>
                    <h4 className="mt-1.5 text-base font-bold text-[#07102B]">{stepTitle}</h4>
                    <p className="mt-1 text-xs text-[#07102B]/68 leading-relaxed">{stepDesc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Related Services */}
          {related.length > 0 && (
            <div className="mt-16">
              <h3 className="text-2xl font-extrabold text-[#07102B] mb-6">
                Related Capabilities
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.path}
                    to={rel.path}
                    className="group rounded-3xl bg-white border border-[#E9E9E9] p-6 hover:border-[#7C3AED] transition-all flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="text-lg font-bold text-[#07102B] group-hover:text-[#7C3AED] transition-colors">
                        {rel.title}
                      </h4>
                      <p className="mt-2 text-sm text-[#07102B]/65 line-clamp-2">
                        {rel.description}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C3AED]">
                      View Service <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
