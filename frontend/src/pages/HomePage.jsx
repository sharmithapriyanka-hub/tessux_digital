import PageMeta from '../components/ui/PageMeta';
import HeroSection from '../components/sections/HeroSection';
import MarqueeBand from '../components/sections/MarqueeBand';
import AboutSection from '../components/sections/AboutSection';
import ServicesSection from '../components/sections/ServicesSection';
import PortfolioSection from '../components/sections/PortfolioSection';
import WhyChooseSection from '../components/sections/WhyChooseSection';
import ProcessSection from '../components/sections/ProcessSection';
import TechStackSection from '../components/sections/TechStackSection';
import CollaborationSection from '../components/sections/CollaborationSection';
import FaqSection from '../components/sections/FaqSection';
import ContactSection from '../components/sections/ContactSection';

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="Tessux Digital | Web Development, POS Billing & Digital Growth Agency in Coimbatore"
        description="Tessux Digital Private Limited is a technology and digital growth company based in Coimbatore, delivering websites, e-commerce, POS and GST billing software, custom software, mobile apps, AI automation, SEO, and performance marketing."
      />
      <HeroSection />
      <MarqueeBand />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <WhyChooseSection />
      <ProcessSection />
      <TechStackSection />
      <CollaborationSection />
      <FaqSection />
      <ContactSection context="home-contact" />
    </>
  );
}
