import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Instagram,
  Linkedin,
  Menu,
  Phone,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import { COMPANY_INFO } from '../../data/siteData';

const DEV_DROPDOWN_LINKS = [
  { to: '/website-development', label: 'Website Development', desc: 'High-speed corporate & brand sites' },
  { to: '/ecommerce-development', label: 'E-commerce Development', desc: 'Stores built to sell & scale' },
  { to: '/pos-billing-software', label: 'POS & Billing Software', desc: 'GST-ready retail & multi-outlet POS' },
  { to: '/custom-software-development', label: 'Custom Software', desc: 'Bespoke portals, CRM & ERP' },
  { to: '/mobile-app-development', label: 'Mobile App Development', desc: 'Android & cross-platform apps' },
  { to: '/ai-integration', label: 'AI Integration & Automation', desc: 'Assistants & workflow pipelines' },
];

const MARKETING_DROPDOWN_LINKS = [
  { to: '/seo', label: 'SEO & Local Growth', desc: 'Technical SEO & Google Business' },
  { to: '/google-ads', label: 'Google Ads Management', desc: 'Intent-rich search & PMax' },
  { to: '/meta-ads', label: 'Meta Ads Management', desc: 'Facebook & Instagram conversion' },
  { to: '/lead-generation', label: 'Lead Generation Campaigns', desc: 'Multi-channel enquiry funnels' },
  { to: '/cro', label: 'Conversion Optimization', desc: 'UX audits & funnel velocity' },
  { to: '/digital-marketing-strategy', label: 'Business Growth Solutions', desc: '90-day strategic roadmaps' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSectionLink = (e, sectionId, fallbackRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate(fallbackRoute || `/#${sectionId}`);
  };

  const pillLinkClass = (active) =>
    `relative text-xs xl:text-sm font-medium transition-colors duration-200 px-3.5 py-2 rounded-full ${
      active ? 'text-white' : 'text-white/75 hover:text-white'
    }`;

  const NavPill = ({ active }) =>
    active ? (
      <motion.span
        layoutId="nav-active-pill"
        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
        className="absolute inset-0 rounded-full bg-[#7C3AED]/30 border border-[#7C3AED]/50 shadow-sm -z-10"
      />
    ) : null;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A1638]/88 backdrop-blur-xl border-b border-white/10 py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded-xl"
          aria-label="Tessux Digital Home"
        >
          <div className="w-10 h-10 rounded-xl bg-[#0F204D] border border-white/15 flex items-center justify-center p-1.5 shadow-sm group-hover:border-[#7C3AED] transition-colors">
            <img
              src="/assets/images/logo.png"
              alt="Tessux Digital Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-extrabold tracking-tight text-base sm:text-lg text-white">
              TESSUX <span className="text-[#7C3AED]">DIGITAL</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] mt-0.5 text-white/50">
              Private Limited
            </span>
          </div>
        </Link>

        {/* Aurem-Style Floating Pill Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#0F204D]/90 backdrop-blur-xl border border-white/12 p-1.5 shadow-[0_12px_36px_-10px_rgba(7, 16, 43,0.65)]"
          aria-label="Primary Navigation"
        >
          <Link to="/" className={pillLinkClass(location.pathname === '/')}>
            <NavPill active={location.pathname === '/'} />
            Home
          </Link>
          <Link to="/about" className={pillLinkClass(location.pathname === '/about')}>
            <NavPill active={location.pathname === '/about'} />
            About
          </Link>

          {/* Services Mega Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              to="/services"
              className={`${pillLinkClass(location.pathname === '/services')} inline-flex items-center gap-1.5`}
            >
              <NavPill active={location.pathname === '/services'} />
              Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </Link>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[680px]"
                >
                  <div className="bg-[#0F204D] rounded-3xl border border-white/15 shadow-[0_28px_70px_-15px_rgba(7, 16, 43,0.85)] p-6 text-white">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-3 px-2">
                          <Code2 className="w-3.5 h-3.5" />
                          Engineering &amp; Software
                        </div>
                        <div className="space-y-1">
                          {DEV_DROPDOWN_LINKS.map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              className="block px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-colors group"
                            >
                              <div className="text-sm font-semibold text-white group-hover:text-[#A78BFA] transition-colors">
                                {item.label}
                              </div>
                              <div className="text-xs text-white/55">{item.desc}</div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-3 px-2">
                          <TrendingUp className="w-3.5 h-3.5" />
                          Digital Growth &amp; Marketing
                        </div>
                        <div className="space-y-1">
                          {MARKETING_DROPDOWN_LINKS.map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              className="block px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-colors group"
                            >
                              <div className="text-sm font-semibold text-white group-hover:text-[#A78BFA] transition-colors">
                                {item.label}
                              </div>
                              <div className="text-xs text-white/55">{item.desc}</div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between px-2">
                      <div className="flex items-center gap-2 text-xs text-white/55">
                        <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
                        <span>31 specialized capabilities under one Coimbatore team</span>
                      </div>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A78BFA] hover:text-white"
                      >
                        Explore All Services <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/#portfolio"
            onClick={(e) => handleSectionLink(e, 'portfolio', '/portfolio')}
            className={pillLinkClass(location.pathname === '/portfolio')}
          >
            <NavPill active={location.pathname === '/portfolio'} />
            Portfolio
          </a>
          <a
            href="/#process"
            onClick={(e) => handleSectionLink(e, 'process', '/process')}
            className={pillLinkClass(location.pathname === '/process')}
          >
            <NavPill active={location.pathname === '/process'} />
            Our Process
          </a>
          <Link to="/contact" className={pillLinkClass(location.pathname === '/contact')}>
            <NavPill active={location.pathname === '/contact'} />
            Contact
          </Link>
        </nav>

        {/* Right Circular Social Pills + Electric Blue CTA */}
        <div className="flex items-center gap-2.5">
          <div className="hidden xl:flex items-center gap-2">
            <a
              href={COMPANY_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-[#0F204D]/90 border border-white/12 text-white/75 hover:text-white hover:border-[#7C3AED] flex items-center justify-center transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full bg-[#0F204D]/90 border border-white/12 text-white/75 hover:text-white hover:border-[#7C3AED] flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label="Call Tessux Digital"
              className="w-9 h-9 rounded-full bg-[#0F204D]/90 border border-white/12 text-white/75 hover:text-white hover:border-[#7C3AED] flex items-center justify-center transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          </div>

          <MagneticButton
            to="/contact"
            variant="primary"
            className="hidden sm:inline-flex px-5 py-2.5 text-sm font-semibold"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-full border border-white/15 text-white bg-[#0F204D]/90 hover:border-[#7C3AED] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100dvh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden fixed inset-x-0 top-[70px] bg-[#0A1638] text-white overflow-y-auto border-t border-white/10"
          >
            <div className="px-5 py-6 space-y-2 pb-28">
              <Link to="/" className="block px-4 py-3.5 rounded-2xl text-base font-semibold hover:bg-white/5">
                Home
              </Link>
              <Link to="/about" className="block px-4 py-3.5 rounded-2xl text-base font-semibold hover:bg-white/5">
                About
              </Link>

              <div className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-4 py-3.5 text-base font-semibold"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180 text-[#7C3AED]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-4 pb-4 space-y-1.5 border-t border-white/10 pt-3"
                    >
                      <Link to="/services" className="block py-1.5 text-sm font-semibold text-[#A78BFA]">
                        View All 31 Services →
                      </Link>
                      {[...DEV_DROPDOWN_LINKS.slice(0, 4), ...MARKETING_DROPDOWN_LINKS.slice(0, 3)].map(
                        (item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="block py-1.5 text-sm text-white/75 hover:text-white"
                          >
                            {item.label}
                          </Link>
                        )
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="/#portfolio"
                onClick={(e) => handleSectionLink(e, 'portfolio', '/portfolio')}
                className="block px-4 py-3.5 rounded-2xl text-base font-semibold hover:bg-white/5"
              >
                Portfolio
              </a>
              <a
                href="/#process"
                onClick={(e) => handleSectionLink(e, 'process', '/process')}
                className="block px-4 py-3.5 rounded-2xl text-base font-semibold hover:bg-white/5"
              >
                Our Process
              </a>
              <Link to="/contact" className="block px-4 py-3.5 rounded-2xl text-base font-semibold hover:bg-white/5">
                Contact
              </Link>

              <div className="pt-4 space-y-3">
                <MagneticButton to="/contact" variant="primary" className="w-full py-3.5 text-base font-semibold">
                  <span>Let&apos;s Talk</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 py-3 rounded-full border border-white/15 text-sm text-white/80"
                >
                  <Phone className="w-4 h-4 text-[#7C3AED]" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
