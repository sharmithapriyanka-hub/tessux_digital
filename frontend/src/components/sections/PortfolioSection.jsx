import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import MagneticButton from '../ui/MagneticButton';
import { useWebsiteData } from '../../context/WebsiteDataContext';

function StackingProjectCard({ project, index, total, progress, onSelect }) {
  const targetScale = 1 - (total - index) * 0.035;
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);

  const topOffset = 92 + index * 20;

  return (
    <div
      className="sticky pb-8 sm:pb-12"
      style={{ top: `${topOffset}px`, zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale }}
        className="group relative w-full rounded-[28px] sm:rounded-[36px] overflow-hidden border border-white/15 bg-[#0F204D] flex flex-col origin-top"
      >
        {/* Top Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-9 sm:py-5 bg-[#0A1638] border-b border-white/10">
          <div className="font-mono text-sm sm:text-base tracking-wider text-white/60 tabular-nums">
            <span className="text-white font-bold">
              {String(index + 1).padStart(2, '0')}
            </span>{' '}
            / {String(total).padStart(2, '0')}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {project.deliverables.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-full bg-[#0F204D] border border-white/15 text-xs font-medium text-white/90"
              >
                {tag}
              </span>
            ))}
            <span className="px-4 py-1.5 rounded-full bg-[#7C3AED] text-white text-xs font-semibold">
              {project.category}
            </span>
          </div>
        </div>

        {/* 100% Clear Un-tinted Project Preview Image */}
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] lg:h-[400px] overflow-hidden bg-white">
          <img
            src={project.image}
            alt={`${project.title} website preview`}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>

        {/* Bottom Info & Action Bar */}
        <div className="px-6 py-5 sm:px-9 sm:py-6 bg-[#0A1638] border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl space-y-1.5">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-[#C4B5FD]">
              <span className="w-6 h-[1px] bg-[#A78BFA]" />
              <span>{project.clientFocus}</span>
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {project.shortDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#07102B] text-sm font-semibold hover:bg-[#7C3AED] hover:text-white transition-colors"
            >
              <span>View Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0F204D] border border-white/20 text-white text-sm font-medium hover:border-[#7C3AED] hover:bg-[#7C3AED]/20 transition-colors"
            >
              <span>Live Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function PortfolioSection() {
  const { projects, homeContent } = useWebsiteData();
  const [selectedProject, setSelectedProject] = useState(null);
  const stackContainerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="portfolio"
      className="relative py-20 sm:py-28 bg-[#0A1638] text-white border-t border-white/10 overflow-x-clip"
    >
      {/* Subtle Grid & Purple Glow */}
      <div className="absolute inset-0 bg-hero-grid opacity-40 pointer-events-none" />
      <div className="absolute top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#7C3AED]/15 blur-[160px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <SectionHeading
              dark
              eyebrow="Our Work"
              title={homeContent.portfolioHeading}
              subtitle="Live websites designed and built for brands across retail, B2B export, and consulting."
            />
          </div>
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
            {String(projects.length).padStart(2, '0')} Featured Deployments · Scroll to Stack
          </span>
        </div>

        {/* Sticky Stacking Card Deck */}
        <div ref={stackContainerRef} className="relative pb-6">
          {projects.map((project, idx) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={idx}
              total={projects.length}
              progress={scrollYProgress}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#060E24]/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#0F204D] text-white overflow-hidden border border-white/15"
            >
              <div className="relative bg-white">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                  className="w-full max-h-[360px] object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project preview"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A1638]/90 text-white border border-white/20 flex items-center justify-center hover:bg-[#7C3AED]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-[#7C3AED] text-white font-semibold">
                    {selectedProject.category}
                  </span>
                  <span className="text-xs font-mono text-white/50">
                    {selectedProject.clientFocus}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white">{selectedProject.title}</h3>
                <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  {selectedProject.deliverables.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA]" />
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                  <MagneticButton
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="px-6 py-3 text-sm font-semibold"
                  >
                    <span>Open Live Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
