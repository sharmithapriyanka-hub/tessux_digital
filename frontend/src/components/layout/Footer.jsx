import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../../data/siteData';
import { useWebsiteData } from '../../context/WebsiteDataContext';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/process', label: 'Our Process' },
  { to: '/contact', label: 'Contact' },
];

const DEV_LINKS = [
  { to: '/website-development', label: 'Website Development' },
  { to: '/ecommerce-development', label: 'E-commerce' },
  { to: '/pos-billing-software', label: 'POS & Billing' },
  { to: '/custom-software-development', label: 'Custom Software' },
  { to: '/mobile-app-development', label: 'Mobile Apps' },
  { to: '/ai-integration', label: 'AI Automation' },
];

const MARKETING_LINKS = [
  { to: '/seo', label: 'SEO' },
  { to: '/google-ads', label: 'Google Ads' },
  { to: '/meta-ads', label: 'Meta Ads' },
  { to: '/lead-generation', label: 'Lead Generation' },
  { to: '/digital-marketing-strategy', label: 'Growth Strategy' },
];

export default function Footer() {
  const { settings } = useWebsiteData();
  const info = settings || COMPANY_INFO;

  return (
    <footer className="bg-[#0A1638] text-white border-t border-white/10 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 pt-14 pb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 6, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/15 p-1.5 flex items-center justify-center group-hover:border-[#7C3AED]"
              >
                <img src="/assets/images/logo.png" alt="Tessux Digital" className="w-full h-full object-contain" />
              </motion.div>
              <div>
                <div className="font-display font-extrabold text-base tracking-tight">
                  TESSUX <span className="text-[#7C3AED]">DIGITAL</span>
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-white/45">
                  Private Limited
                </div>
              </div>
            </Link>

            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              {info.footerDescription ||
                'Coimbatore technology and digital growth agency building websites, POS billing systems, and growth campaigns.'}
            </p>

            <div className="flex items-center gap-2.5">
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href={info.socials?.linkedin || COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#7C3AED] hover:border-[#7C3AED] hover:shadow-[0_0_20px_rgba(124,58,237,0.55)] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                href={info.socials?.instagram || COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#7C3AED] hover:border-[#7C3AED] hover:shadow-[0_0_20px_rgba(124,58,237,0.55)] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </motion.a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-white/45 mb-3">Navigation</h3>
            <ul className="space-y-2">
              {QUICK_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-white/45 mb-3">Development</h3>
            <ul className="space-y-2">
              {DEV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-white/45 mb-3">Marketing</h3>
            <ul className="space-y-2">
              {MARKETING_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-white/70 hover:text-white hover:translate-x-1 inline-block transition-all">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-white/45 mb-3">Contact</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>
                <a href={info.phoneHref || COMPANY_INFO.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                  <Phone className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span>{info.phone || COMPANY_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${info.email || COMPANY_INFO.email}`} className="inline-flex items-center gap-2 hover:text-white break-all">
                  <Mail className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span>{info.email || COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-1" />
                <span>{info.location || COMPANY_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <p>{info.footerCopyright || `© ${COMPANY_INFO.copyrightYear} ${COMPANY_INFO.legalName}. All Rights Reserved.`}</p>
          <p>{info.location || COMPANY_INFO.shortLocation}</p>
        </div>
      </motion.div>
    </footer>
  );
}
