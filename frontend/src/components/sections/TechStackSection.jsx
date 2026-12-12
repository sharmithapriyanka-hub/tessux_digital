import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import { TECH_STACK } from '../../data/siteData';

function TechLogo({ name }) {
  switch (name) {
    case 'React.js':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.6" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.6" transform="rotate(120 16 16)" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M14 15v6.5c0 1.4-.8 2.2-2.1 2.2-.8 0-1.5-.3-2-.8M18.5 21.8c.6.8 1.6 1.2 2.8 1.2 1.5 0 2.6-.7 2.6-2 0-1.1-.8-1.6-2.3-2.1l-.9-.3c-1.3-.4-2-.9-2-1.9 0-1.2 1-2 2.4-2 1.1 0 1.9.4 2.4 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'HTML5':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M6 5h20l-1.8 19.5L16 27l-8.2-2.5L6 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M21 10.5H11l.4 4.5h9.2l-.6 6-4 1.2-4-1.2-.2-2.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M6 5h20l-1.8 19.5L16 27l-8.2-2.5L6 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M11 10.5h10l-.8 9.8-4.2 1.3-4.2-1.3-.2-2.3M11.5 15h9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M16 4 26.5 10v12L16 28 5.5 22V10L16 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M12.5 20v-8l7 8v-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'PHP':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="12.5" ry="7.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 18.5v-5h2.3c1 0 1.6.5 1.6 1.4s-.6 1.4-1.6 1.4H8.5M14.5 13.5v5M14.5 16h3M17.5 13.5v5M20.2 18.5v-5h2.3c1 0 1.6.5 1.6 1.4s-.6 1.4-1.6 1.4h-2.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9" ry="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 8.5v15c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-15" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7 16c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M16 4.5c4.5 5.2 6.5 9.6 6.5 13.6 0 4.3-2.6 7.5-6.5 9.4-3.9-1.9-6.5-5.1-6.5-9.4 0-4 2-8.4 6.5-13.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M16 11v17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'WordPress':
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 12.5 12.2 23l3.2-9 3.4 9 3.7-10.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M9.5 18.5a4.5 4.5 0 0 1-.8-8.9A6 6 0 0 1 20.4 8a5 5 0 0 1 2.1 9.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7 22.5c5.2 3.2 12.8 3.2 18 0m-2.5-.5 2.7.4-.6 2.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function TechStackSection() {
  return (
    <section className="relative py-16 sm:py-22 bg-[#F7F7F5] text-[#07102B]">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="mb-10">
          <SectionHeading
            eyebrow="Technology Stack"
            title="Modern Engineering Foundations."
            subtitle="Proven technologies across frontend, backend, databases, CMS, and cloud."
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {TECH_STACK.map((tech, index) => (
            <TiltCard
              key={tech.name}
              delay={index * 0.03}
              spotlightColor="rgba(124, 58, 237, 0.1)"
              className="group rounded-2xl bg-white border border-[#E9E9E9] p-5 hover:border-[#7C3AED] hover:shadow-card-hover transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F7F7F5] border border-[#E9E9E9] text-[#07102B] flex items-center justify-center group-hover:bg-[#7C3AED] group-hover:text-white group-hover:border-[#7C3AED] group-hover:scale-110 transition-all duration-300">
                    <TechLogo name={tech.name} />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#07102B]/45">
                    {tech.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#07102B] group-hover:text-[#7C3AED] transition-colors">
                  {tech.name}
                </h3>
                <p className="mt-1 text-xs text-[#07102B]/60">{tech.usage}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
