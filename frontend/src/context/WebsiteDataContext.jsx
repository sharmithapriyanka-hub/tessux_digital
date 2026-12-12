import { createContext, useContext, useEffect, useState } from 'react';
import {
  ABOUT_PILLARS,
  COMPANY_INFO,
  FEATURED_SERVICES,
  HOME_FAQS,
  PORTFOLIO_PROJECTS,
} from '../data/siteData';
import { fetchPublicJson, resolvePublicAssetUrl } from '../services/publicApi';

const WebsiteDataContext = createContext(null);

export function WebsiteDataProvider({ children }) {
  const [projects, setProjects] = useState(PORTFOLIO_PROJECTS);
  const [services, setServices] = useState(FEATURED_SERVICES);
  const [testimonials, setTestimonials] = useState([]);
  const [settings, setSettings] = useState(COMPANY_INFO);
  const [homeContent, setHomeContent] = useState({
    heroEyebrow: 'YOUR DIGITAL GROWTH PARTNER',
    heroHeadline: 'Transforming Ideas Into Powerful Digital Experiences.',
    heroSubheadline:
      'We design, develop, and deliver innovative digital solutions that help businesses grow, connect, and succeed in a digital-first world.',
    aboutHeading: 'Technology That Moves Your Business Forward.',
    aboutDescription:
      'Tessux Digital is a technology and digital growth company based in Coimbatore, helping startups and businesses transform their ideas into powerful digital solutions.',
    pillars: ABOUT_PILLARS,
    servicesHeading: 'Everything You Need to Grow Digitally.',
    portfolioHeading: 'Selected Work. Real Digital Experiences.',
    contactHeading: "Let's Build Something Exceptional Together.",
  });
  const [faqs, setFaqs] = useState(HOME_FAQS);
  const [apiConnected, setApiConnected] = useState(false);

  useEffect(() => {
    let active = true;

    const loadDynamicContent = async () => {
      try {
        const [projRes, svcRes, testRes, contentRes] = await Promise.allSettled([
          fetchPublicJson('/api/public/projects'),
          fetchPublicJson('/api/public/services'),
          fetchPublicJson('/api/public/testimonials'),
          fetchPublicJson('/api/public/website-content'),
        ]);

        if (!active) return;

        let anySuccess = false;

        if (projRes.status === 'fulfilled' && Array.isArray(projRes.value)) {
          anySuccess = true;
          setProjects(
            projRes.value.map((p) => ({
              ...p,
              image: resolvePublicAssetUrl(p.image),
            }))
          );
        }

        if (svcRes.status === 'fulfilled' && Array.isArray(svcRes.value)) {
          anySuccess = true;
          setServices(
            svcRes.value.map((s) => ({
              ...s,
              image: resolvePublicAssetUrl(s.image),
            }))
          );
        }

        if (testRes.status === 'fulfilled' && Array.isArray(testRes.value)) {
          anySuccess = true;
          setTestimonials(
            testRes.value.map((t) => ({
              ...t,
              photoUrl: resolvePublicAssetUrl(t.photoUrl),
            }))
          );
        }

        if (contentRes.status === 'fulfilled' && contentRes.value) {
          anySuccess = true;
          const { settings: s, pages } = contentRes.value;
          if (s) {
            setSettings((prev) => ({
              ...prev,
              brandName: s.brandName || prev.brandName,
              legalName: s.legalName || prev.legalName,
              email: s.email || prev.email,
              phone: s.phone || prev.phone,
              phoneHref: s.phone ? `tel:${s.phone.replace(/\s+/g, '')}` : prev.phoneHref,
              location: s.location || prev.location,
              socials: {
                linkedin: s.linkedInUrl || prev.socials.linkedin,
                instagram: s.instagramUrl || prev.socials.instagram,
              },
              footerDescription: s.footerDescription || prev.footerDescription,
              footerCopyright: s.footerCopyright || prev.footerCopyright,
            }));
          }

          if (pages?.home) {
            const h = pages.home;
            const b = h.body || {};
            setHomeContent((prev) => ({
              ...prev,
              heroEyebrow: h.heroEyebrow || prev.heroEyebrow,
              heroHeadline: h.heroHeadline || prev.heroHeadline,
              heroSubheadline: h.heroSubheadline || prev.heroSubheadline,
              aboutHeading: b.aboutHeading || prev.aboutHeading,
              aboutDescription: b.aboutDescription || prev.aboutDescription,
              pillars: [
                { ...ABOUT_PILLARS[0], description: b.vision || ABOUT_PILLARS[0].description },
                { ...ABOUT_PILLARS[1], description: b.mission || ABOUT_PILLARS[1].description },
                { ...ABOUT_PILLARS[2], description: b.approach || ABOUT_PILLARS[2].description },
              ],
              servicesHeading: b.servicesHeading || prev.servicesHeading,
              portfolioHeading: b.portfolioHeading || prev.portfolioHeading,
              contactHeading: b.contactHeading || prev.contactHeading,
            }));
          }

          if (pages?.faqs && Array.isArray(pages.faqs.body)) {
            setFaqs(pages.faqs.body);
          }
        }

        setApiConnected(anySuccess);
      } catch {
        // Keep static verified fallback seamlessly
      }
    };

    loadDynamicContent();
    return () => {
      active = false;
    };
  }, []);

  return (
    <WebsiteDataContext.Provider
      value={{
        projects,
        services,
        testimonials,
        settings,
        homeContent,
        faqs,
        apiConnected,
      }}
    >
      {children}
    </WebsiteDataContext.Provider>
  );
}

export const useWebsiteData = () => useContext(WebsiteDataContext);
