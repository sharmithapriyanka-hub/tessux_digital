import PageMeta from '../components/ui/PageMeta';
import PageHero from '../components/layout/PageHero';
import ContactSection from '../components/sections/ContactSection';
import FaqSection from '../components/sections/FaqSection';

export default function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact Tessux Digital | Coimbatore Web & Software Agency"
        description="Contact Tessux Digital Private Limited in Coimbatore at +91 6383258945 or tessuxdigital@gmail.com for websites, POS billing software, mobile apps, SEO, and paid ads."
      />
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Build Something Exceptional Together."
        subtitle="Share your challenge—whether you need a website, POS and GST billing software, custom software, mobile app, SEO, or paid media—and we will propose a clear roadmap."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />
      <ContactSection context="contact-page" />
      <FaqSection />
    </>
  );
}
