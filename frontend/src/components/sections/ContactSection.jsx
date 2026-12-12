import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import MagneticButton from '../ui/MagneticButton';
import RevealImage from '../ui/RevealImage';
import {
  COMPANY_INFO,
  CONTACT_BUDGET_OPTIONS,
  CONTACT_SERVICE_OPTIONS,
} from '../../data/siteData';
import { useWebsiteData } from '../../context/WebsiteDataContext';
import { submitPublicEnquiry } from '../../services/publicApi';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  service: CONTACT_SERVICE_OPTIONS[0],
  budget: CONTACT_BUDGET_OPTIONS[0],
  description: '',
};

export default function ContactSection({ context = 'home-contact' }) {
  const { settings, homeContent } = useWebsiteData();
  const activeContact = settings || COMPANY_INFO;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [intent, setIntent] = useState('enquiry');
  const [status, setStatus] = useState({ type: 'idle', message: '', fallbackData: null });

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description = 'Please enter at least 15 characters describing your project.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoHref = (data) => {
    const subject = encodeURIComponent(
      `[${data.intent === 'consultation' ? 'Consultation' : 'Project Enquiry'}] ${data.service} – ${data.fullName}`
    );
    const body = encodeURIComponent(
      `Name: ${data.fullName}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\nBudget: ${data.budget}\n\n${data.description}`
    );
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappHref = (data) => {
    const text = encodeURIComponent(
      `Hi Tessux Digital,\nName: ${data.fullName}\nService: ${data.service}\nBudget: ${data.budget}\nDetails: ${data.description}`
    );
    return `${COMPANY_INFO.whatsappHref}?text=${text}`;
  };

  const submitForm = async (chosenIntent) => {
    setIntent(chosenIntent);
    if (!validate()) {
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields above.',
        fallbackData: null,
      });
      return;
    }

    const snapshot = { ...form, intent: chosenIntent };
    setStatus({ type: 'pending', message: 'Submitting enquiry...', fallbackData: null });

    const payload = {
      fullName: snapshot.fullName.trim(),
      email: snapshot.email.trim(),
      phone: snapshot.phone.trim(),
      serviceRequired: snapshot.service,
      projectBudget: snapshot.budget,
      description: snapshot.description.trim(),
      inquiryType: chosenIntent,
      sourcePage: window.location.pathname || '/',
    };

    try {
      await submitPublicEnquiry(payload);
      setForm(INITIAL_FORM);
      setStatus({
        type: 'success',
        message: 'Enquiry sent. Our Coimbatore team will reply within one business day.',
        fallbackData: null,
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: `${err?.message || 'Submission endpoint unavailable.'} Send directly via Email or WhatsApp below.`,
        fallbackData: snapshot,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitForm('enquiry');
  };

  const inputBase =
    'w-full rounded-2xl bg-[#F7F7F5] border px-4 py-3 text-sm text-[#07102B] placeholder:text-[#07102B]/40 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#7C3AED]/20 transition-all';

  return (
    <section id="contact" className="relative py-16 sm:py-22 bg-white text-[#07102B] border-t border-[#E9E9E9]">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-10">
          <SectionHeading
            eyebrow="Contact"
            title={homeContent.contactHeading}
            subtitle="Tell us about your project—we respond within one business day."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-[28px] bg-white border border-[#E9E9E9] p-6 sm:p-8 shadow-card"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#07102B]/75 mb-1.5">
                    Full Name <span className="text-[#7C3AED]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`${inputBase} ${errors.fullName ? 'border-red-500' : 'border-[#E9E9E9] focus:border-[#7C3AED]'}`}
                  />
                  {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[#07102B]/75 mb-1.5">
                    Email Address <span className="text-[#7C3AED]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className={`${inputBase} ${errors.email ? 'border-red-500' : 'border-[#E9E9E9] focus:border-[#7C3AED]'}`}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#07102B]/75 mb-1.5">
                    Phone Number <span className="text-[#7C3AED]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={`${inputBase} ${errors.phone ? 'border-red-500' : 'border-[#E9E9E9] focus:border-[#7C3AED]'}`}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="service" className="block text-xs font-semibold uppercase tracking-wider text-[#07102B]/75 mb-1.5">
                    Service Required <span className="text-[#7C3AED]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputBase} border-[#E9E9E9] focus:border-[#7C3AED]`}
                  >
                    {CONTACT_SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs font-semibold uppercase tracking-wider text-[#07102B]/75 mb-1.5">
                    Project Budget <span className="text-[#7C3AED]">*</span>
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={`${inputBase} border-[#E9E9E9] focus:border-[#7C3AED]`}
                  >
                    {CONTACT_BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-[#07102B]/75 mb-1.5">
                  Project Description <span className="text-[#7C3AED]">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Share your goals, key features, and target timeline..."
                  className={`${inputBase} resize-y min-h-[110px] ${errors.description ? 'border-red-500' : 'border-[#E9E9E9] focus:border-[#7C3AED]'}`}
                />
                {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-2xl p-4 text-sm border ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : status.type === 'pending'
                      ? 'bg-[#7C3AED]/8 border-[#7C3AED]/25 text-[#07102B]'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                    {status.type === 'pending' && <Loader2 className="w-5 h-5 text-[#7C3AED] animate-spin shrink-0 mt-0.5" />}
                    {status.type === 'error' && <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />}
                    <div className="space-y-2.5 flex-1">
                      <p>{status.message}</p>
                      {status.fallbackData && (
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={buildMailtoHref(status.fallbackData)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A1638] text-white text-xs font-semibold hover:bg-[#7C3AED]"
                          >
                            <Mail className="w-3.5 h-3.5" /> Email App
                          </a>
                          <a
                            href={buildWhatsappHref(status.fallbackData)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#07102B]/20 text-[#07102B] text-xs font-semibold hover:border-[#7C3AED]"
                          >
                            <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <MagneticButton
                  type="submit"
                  disabled={status.type === 'pending'}
                  variant="primary"
                  className="px-6 py-3.5 text-sm font-semibold flex-1"
                >
                  <Send className="w-4 h-4" />
                  <span>{status.type === 'pending' && intent === 'enquiry' ? 'Sending...' : 'Send Project Enquiry'}</span>
                </MagneticButton>

                <MagneticButton
                  type="button"
                  disabled={status.type === 'pending'}
                  onClick={() => submitForm('consultation')}
                  variant="outlineLight"
                  className="px-6 py-3.5 text-sm font-semibold flex-1"
                >
                  <Calendar className="w-4 h-4 text-[#7C3AED]" />
                  <span>{status.type === 'pending' && intent === 'consultation' ? 'Booking...' : 'Book a Consultation'}</span>
                </MagneticButton>
              </div>
            </form>
          </motion.div>

          {/* Direct Contact Card */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 space-y-5"
          >
            <RevealImage
              src="/assets/images/people-office-team.png"
              alt="Tessux Digital team"
              className="rounded-[28px] border border-[#E9E9E9] shadow-card group h-56"
              imgClassName="object-top"
            />

            <div className="rounded-[28px] bg-[#0A1638] text-white p-7 border border-white/10 space-y-4">
              <h3 className="text-xl font-bold">Direct Contact</h3>

              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#7C3AED] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span className="text-sm font-semibold">{COMPANY_INFO.phone}</span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#7C3AED] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span className="text-sm font-semibold break-all">{COMPANY_INFO.email}</span>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                <MapPin className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span className="text-sm font-semibold">{COMPANY_INFO.location}</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
