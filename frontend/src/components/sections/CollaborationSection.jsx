import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import MagneticButton from '../ui/MagneticButton';
import RevealImage from '../ui/RevealImage';
import { COLLABORATION_PILLARS } from '../../data/siteData';
import { useWebsiteData } from '../../context/WebsiteDataContext';

export default function CollaborationSection() {
  const { testimonials } = useWebsiteData();
  const hasVerifiedTestimonials = Array.isArray(testimonials) && testimonials.length > 0;

  if (hasVerifiedTestimonials) {
    return (
      <section className="relative py-16 sm:py-22 bg-white text-[#07102B] border-y border-[#E9E9E9]">
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="mb-10">
            <SectionHeading
              eyebrow="Client Testimonials"
              title="Trusted by Growing Businesses."
              subtitle="Verified feedback from partners we support across software, web, and growth."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-3xl bg-[#F7F7F5] border border-[#E9E9E9] p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#7C3AED] text-[#7C3AED]" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#07102B]/80 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E9E9E9] flex items-center gap-3">
                  {t.photoUrl && (
                    <img
                      src={t.photoUrl}
                      alt={t.clientName}
                      className="w-11 h-11 rounded-full object-cover border border-[#E9E9E9]"
                    />
                  )}
                  <div>
                    <div className="text-sm font-bold text-[#07102B]">{t.clientName}</div>
                    <div className="text-xs text-[#07102B]/60">{t.roleOrCompany}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-16 sm:py-22 bg-white text-[#07102B] border-y border-[#E9E9E9]">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <RevealImage
              src="/assets/images/people-strategy.png"
              alt="Tessux Digital client strategy session"
              parallax
              className="rounded-[28px] border border-[#E9E9E9] shadow-card group h-[340px] sm:h-[400px]"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Client Collaboration"
              title="One Partner. Clear Ownership."
              subtitle="Engineering, UI/UX, and growth aligned under a single accountable team."
            />

            <div className="space-y-3.5">
              {COLLABORATION_PILLARS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl bg-[#F7F7F5] border border-[#E9E9E9] p-5 hover:bg-white hover:border-[#7C3AED]/40 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-9 h-9 rounded-xl bg-[#07102B] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      {item.num}
                    </span>
                    <div className="space-y-1.5 flex-1">
                      <h3 className="text-base font-bold text-[#07102B]">{item.title}</h3>
                      <p className="text-sm text-[#07102B]/68">{item.description}</p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                        {item.points.map((pt) => (
                          <span key={pt} className="inline-flex items-center gap-1.5 text-xs font-medium text-[#07102B]/80">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED]" />
                            {pt}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <MagneticButton to="/contact" variant="primary" className="px-6 py-3.5 text-sm font-semibold">
              <span>Schedule a Discovery Call</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
