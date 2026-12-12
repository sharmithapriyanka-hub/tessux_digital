import PageMeta from '../components/ui/PageMeta';
import PageHero from '../components/layout/PageHero';
import PortfolioSection from '../components/sections/PortfolioSection';
import ContactSection from '../components/sections/ContactSection';

export default function PortfolioPage() {
  return (
    <>
      <PageMeta
        title="Portfolio | Tessux Digital Coimbatore"
        description="Explore real client websites designed and built by Tessux Digital Private Limited including Gayathri Collections, Swarvinn Foods, AmmaChekku, and WayForward Group."
      />
      <PageHero
        eyebrow="Selected Work"
        title="Real Digital Experiences Built for Growth."
        subtitle="Explore live websites and e-commerce platforms engineered for retail, B2B exports, consumer brands, and multi-division advisory groups."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Portfolio' }]}
      />
      <PortfolioSection />
      <ContactSection context="portfolio-page" />
    </>
  );
}
