import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import PageMeta from '../components/ui/PageMeta';
import PageHero from '../components/layout/PageHero';
import DynamicIcon from '../components/ui/DynamicIcon';
import MagneticButton from '../components/ui/MagneticButton';
import { DEVELOPMENT_SERVICES, MARKETING_SERVICES } from '../data/servicesData';

export default function ServicesPage() {
  const [tab, setTab] = useState('all'); // 'all' | 'development' | 'marketing'
  const [query, setQuery] = useState('');

  const filterList = (items) => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        (s.tags || []).some((t) => t.toLowerCase().includes(q))
    );
  };

  const devFiltered = tab === 'marketing' ? [] : filterList(DEVELOPMENT_SERVICES);
  const mktFiltered = tab === 'development' ? [] : filterList(MARKETING_SERVICES);

  return (
    <>
      <PageMeta
        title="Services | Tessux Digital Coimbatore"
        description="Explore all 31 development and digital marketing services from Tessux Digital Private Limited in Coimbatore—websites, e-commerce, POS billing, custom software, AI, SEO, and paid ads."
      />

      <PageHero
        eyebrow="Full Service Catalog"
        title="Development & Digital Marketing Under One Team."
        subtitle="Tessux Digital Private Limited delivers end-to-end digital services—from custom software, GST billing systems, and mobile apps to SEO, paid media, and analytics—so strategy and execution stay connected."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="py-16 sm:py-20 bg-[#F7F7F5] text-[#07102B]">
        <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
          {/* Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12 bg-white p-4 rounded-3xl border border-[#E9E9E9] shadow-sm">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: `All Services (${DEVELOPMENT_SERVICES.length + MARKETING_SERVICES.length})` },
                { id: 'development', label: `Development (${DEVELOPMENT_SERVICES.length})` },
                { id: 'marketing', label: `Digital Marketing (${MARKETING_SERVICES.length})` },
              ].map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setTab(btn.id)}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    tab === btn.id
                      ? 'bg-[#0A1638] text-white'
                      : 'bg-[#F7F7F5] text-[#07102B]/75 hover:bg-[#E9E9E9]'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#07102B]/40 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services or tech..."
                aria-label="Search services"
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F7F7F5] border border-[#E9E9E9] text-sm focus:outline-none focus:border-[#7C3AED] focus:bg-white"
              />
            </div>
          </div>

          {/* Development Group */}
          {devFiltered.length > 0 && (
            <div id="development" className="mb-16">
              <div className="mb-8">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#7C3AED]">
                  01 / Engineering &amp; Product
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#07102B]">
                  Development Services
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#07102B]/65">
                  Websites, web apps, e-commerce, GST-ready POS billing software, custom ERP/CRM, mobile apps, APIs, AI, and cloud hosting.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {devFiltered.map((service, idx) => (
                  <ServiceCatalogCard key={service.path} service={service} idx={idx} />
                ))}
              </div>
            </div>
          )}

          {/* Marketing Group */}
          {mktFiltered.length > 0 && (
            <div id="marketing">
              <div className="mb-8">
                <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#7C3AED]">
                  02 / Acquisition &amp; Revenue
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#07102B]">
                  Digital Marketing Services
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#07102B]/65">
                  SEO, Google Ads, Meta Ads, Local SEO, CRO, email, marketing automation, and analytics programs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mktFiltered.map((service, idx) => (
                  <ServiceCatalogCard key={service.path} service={service} idx={idx} />
                ))}
              </div>
            </div>
          )}

          {devFiltered.length === 0 && mktFiltered.length === 0 && (
            <div className="rounded-3xl bg-white border border-[#E9E9E9] p-12 text-center">
              <p className="text-base font-semibold text-[#07102B]">
                No services matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setTab('all');
                }}
                className="mt-4 px-5 py-2.5 rounded-full bg-[#7C3AED] text-white text-sm font-semibold"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="mt-20 rounded-[32px] bg-[#0A1638] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
            <div className="max-w-2xl">
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Not Sure Which Service Fits Your Next Stage?
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-white/65">
                Share your goals and we will recommend a practical mix of engineering and growth work tailored to your timeline and budget.
              </p>
            </div>
            <MagneticButton to="/contact" variant="primary" className="px-7 py-4 text-sm font-semibold shrink-0">
              <span>Talk to an Expert</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceCatalogCard({ service, idx }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
      className="group rounded-3xl bg-white border border-[#E9E9E9] overflow-hidden shadow-card hover:shadow-card-hover hover:border-[#7C3AED]/45 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="p-7 pb-0">
          <div className="flex items-center justify-between mb-5">
            <div className="w-12 h-12 rounded-2xl bg-[#F7F7F5] border border-[#E9E9E9] text-[#07102B] flex items-center justify-center group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] transition-colors">
              <DynamicIcon name={service.lucideIcon} className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#7C3AED] bg-[#7C3AED]/8 px-3 py-1 rounded-full">
              {service.eyebrow}
            </span>
          </div>

          <h3 className="text-xl font-bold text-[#07102B] group-hover:text-[#7C3AED] transition-colors">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm text-[#07102B]/68 leading-relaxed">{service.description}</p>
        </div>

        <div className="px-7 pt-5 flex flex-wrap gap-1.5">
          {(service.tags || []).slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full bg-[#F7F7F5] border border-[#E9E9E9] text-[11px] font-mono text-[#07102B]/65"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="p-7 pt-5 mt-5 border-t border-[#E9E9E9]/80 flex items-center justify-between">
        <Link
          to={service.path}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#07102B] group-hover:text-[#7C3AED] transition-colors"
        >
          <span>Explore Service</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}
