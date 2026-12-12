import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import MagneticButton from '../ui/MagneticButton';
import { HOME_FAQS } from '../../data/siteData';
import { useWebsiteData } from '../../context/WebsiteDataContext';

export default function FaqSection({ faqs: propFaqs }) {
  const { faqs: ctxFaqs } = useWebsiteData();
  const faqs = propFaqs || ctxFaqs || HOME_FAQS;
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative py-16 sm:py-22 bg-[#F7F7F5] text-[#07102B]">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Common Questions."
              subtitle="Clear answers on services, pricing, timelines, and post-launch support."
            />
            <MagneticButton to="/contact" variant="dark" className="px-6 py-3.5 text-sm font-semibold">
              <span>Ask Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-white border-[#7C3AED]/45 shadow-card'
                      : 'bg-white border-[#E9E9E9] hover:border-[#07102B]/25'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="text-base font-bold text-[#07102B]">{faq.question}</span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#7C3AED] text-white'
                          : 'bg-[#F7F7F5] text-[#07102B] border border-[#E9E9E9]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-3 text-sm text-[#07102B]/70 leading-relaxed border-t border-[#E9E9E9]/60">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
