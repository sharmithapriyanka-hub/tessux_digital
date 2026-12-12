import PageMeta from '../components/ui/PageMeta';
import PageHero from '../components/layout/PageHero';
import ProcessSection from '../components/sections/ProcessSection';
import TechStackSection from '../components/sections/TechStackSection';
import CollaborationSection from '../components/sections/CollaborationSection';
import ContactSection from '../components/sections/ContactSection';

export default function ProcessPage() {
  return (
    <>
      <PageMeta
        title="Our Process | Tessux Digital Coimbatore"
        description="Discover Tessux Digital's 6-phase software and digital delivery process—from Discovery & Research through Strategy, UI/UX Design, Engineering, QA, and Launch Support."
      />
      <PageHero
        eyebrow="How We Deliver"
        title="A Disciplined Process Built for Clarity & Speed."
        subtitle="Six transparent phases with weekly demos, milestone sign-offs, and dedicated post-launch optimization."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]}
      />
      <ProcessSection />
      <TechStackSection />
      <CollaborationSection />
      <ContactSection context="process-page" />
    </>
  );
}
