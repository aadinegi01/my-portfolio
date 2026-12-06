import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import {
  portfolioData,
  type RealProject,
  type UpcomingProjectSlot,
} from '../data/portfolioData';

function SlotVisual({ motif }: { motif: UpcomingProjectSlot['visualMotif'] }) {
  if (motif === 'neural') {
    return (
      <svg
        viewBox="0 0 360 200"
        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        <rect width="360" height="200" fill="#080808" />
        <g stroke="#242424" strokeWidth="1">
          <line x1="0" y1="50" x2="360" y2="50" />
          <line x1="0" y1="100" x2="360" y2="100" />
          <line x1="0" y1="150" x2="360" y2="150" />
          <line x1="90" y1="0" x2="90" y2="200" />
          <line x1="180" y1="0" x2="180" y2="200" />
          <line x1="270" y1="0" x2="270" y2="200" />
        </g>
        <g stroke="#E50935" strokeOpacity="0.55" strokeWidth="1.2">
          <line x1="70" y1="60" x2="180" y2="100" />
          <line x1="70" y1="140" x2="180" y2="100" />
          <line x1="180" y1="100" x2="290" y2="65" />
          <line x1="180" y1="100" x2="290" y2="135" />
        </g>
        <circle cx="70" cy="60" r="5" fill="#FFFFFF" />
        <circle cx="70" cy="140" r="5" fill="#A0A0A0" />
        <circle cx="180" cy="100" r="22" fill="rgba(229,9,53,0.14)" stroke="#E50935" />
        <circle cx="180" cy="100" r="6" fill="#E50935" />
        <circle cx="290" cy="65" r="5" fill="#FFFFFF" />
        <circle cx="290" cy="135" r="5" fill="#A0A0A0" />
      </svg>
    );
  }

  if (motif === 'interface') {
    return (
      <svg
        viewBox="0 0 360 200"
        className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        <rect width="360" height="200" fill="#080808" />
        <rect x="44" y="34" width="272" height="132" fill="none" stroke="#242424" strokeWidth="1" />
        <line x1="44" y1="60" x2="316" y2="60" stroke="#242424" strokeWidth="1" />
        <rect x="58" y="44" width="6" height="6" fill="#E50935" />
        <rect x="70" y="44" width="6" height="6" fill="#656565" />
        <rect x="82" y="44" width="6" height="6" fill="#242424" />
        <rect x="64" y="78" width="110" height="68" fill="#101010" stroke="#242424" />
        <rect x="188" y="78" width="108" height="28" fill="none" stroke="#E50935" strokeOpacity="0.65" />
        <rect x="188" y="118" width="108" height="28" fill="none" stroke="#242424" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 200"
      className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      aria-hidden="true"
    >
      <rect width="360" height="200" fill="#080808" />
      <circle cx="180" cy="100" r="64" fill="none" stroke="#242424" strokeDasharray="4 4" />
      <circle cx="180" cy="100" r="42" fill="none" stroke="#E50935" strokeOpacity="0.6" />
      <polygon points="180,46 226,126 134,126" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" />
      <rect x="176" y="96" width="8" height="8" fill="#E50935" />
    </svg>
  );
}

export function Projects() {
  const [selectedSlot, setSelectedSlot] = useState<UpcomingProjectSlot | null>(null);
  const [selectedProject, setSelectedProject] = useState<RealProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedSlot(null);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hasRealProjects = portfolioData.projects.realProjects.length > 0;

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-[#242424] bg-[#0A0A0A]"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424]">
        {/* Section Header with Oversized 04 */}
        <div className="p-6 sm:p-10 lg:p-12 border-b border-[#242424] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
              <span className="text-[#E50935]">04</span> / SELECTED WORK
            </p>
            <h2 className="font-display text-[clamp(3.1rem,5.5vw,5.25rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
              {portfolioData.projects.headingLines.map((line, idx) => (
                <span key={line} className="block">
                  {idx === 1 ? <span className="text-[#E50935]">{line}</span> : line}
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4 flex items-end justify-between lg:justify-end gap-6">
            <span
              aria-hidden="true"
              className="font-display text-[6rem] sm:text-[7.5rem] leading-none text-[#101010] select-none [-webkit-text-stroke:1px_#242424]"
            >
              04
            </span>
          </div>
        </div>

        {/* Under Development Editorial Strip */}
        <div className="px-6 sm:px-10 lg:px-12 py-8 border-b border-[#242424] bg-[#050505] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-display text-2xl sm:text-3xl tracking-wide text-white uppercase">
              {portfolioData.projects.bannerTitle}
            </p>
            <p className="text-sm text-[#A0A0A0] mt-1">
              {portfolioData.projects.bannerDescription}
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E50935] shrink-0">
            <span className="w-2 h-2 bg-[#E50935]" aria-hidden="true" />
            <span>COMING SOON</span>
          </div>
        </div>

        {/* Real Projects (if populated in portfolioData.ts) */}
        {hasRealProjects ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#242424]">
            {portfolioData.projects.realProjects.map((project) => (
              <article
                key={project.id}
                className="group bg-[#050505] hover:bg-[#101010] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A0A0A0] mb-4">
                    <span>
                      {project.index} · {project.category}
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#E50935]" aria-hidden="true" />
                  </div>

                  {project.image && (
                    <div className="aspect-[16/10] border border-[#242424] overflow-hidden mb-5 bg-[#0A0A0A]">
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <h3 className="font-display text-3xl tracking-wide text-white uppercase">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#A0A0A0] mt-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#242424] flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.12em] text-[#656565] uppercase truncate">
                    {project.techStack.join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white hover:text-[#E50935] transition-colors shrink-0"
                  >
                    DETAILS
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Three Coming Soon Architectural Slots */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-[#242424]">
            {portfolioData.projects.upcomingSlots.map((slot, idx) => (
              <motion.article
                key={slot.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group bg-[#050505] hover:bg-[#101010] p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white">
                      <span className="text-[#E50935]">{slot.index}</span> — {slot.category}
                    </span>

                    <div aria-hidden="true" className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-[#E50935]" />
                      <span className="w-1.5 h-1.5 bg-[#242424]" />
                      <span className="w-1.5 h-1.5 bg-[#242424]" />
                    </div>
                  </div>

                  {/* Abstract Technical Stage with Hover Zoom */}
                  <div className="aspect-[16/9] border border-[#242424] overflow-hidden mb-6 bg-[#080808] relative">
                    <SlotVisual motif={slot.visualMotif} />
                    <div className="absolute bottom-3 left-3 bg-[#050505]/90 border border-[#242424] px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935]">
                      STATUS: {slot.status}
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-white uppercase">
                    {slot.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A0A0A0] mt-2 leading-relaxed">
                    {slot.plannedFocus}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#242424] flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#656565] truncate">
                    {slot.intendedStack.join(' · ')}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white hover:text-[#FF244F] transition-colors shrink-0"
                  >
                    VIEW BRIEF
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E50935]" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Coming Soon Slot Brief Modal */}
      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="slot-modal-title"
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedSlot(null)}
        >
          <div
            className="w-full max-w-xl bg-[#050505] border border-[#242424] p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#242424] pb-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E50935]">
                  {selectedSlot.index} — {selectedSlot.category} · {selectedSlot.status}
                </p>
                <h3
                  id="slot-modal-title"
                  className="font-display text-3xl sm:text-4xl tracking-wide text-white uppercase mt-2"
                >
                  {selectedSlot.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="Close project brief"
                className="w-9 h-9 border border-[#242424] hover:border-[#E50935] text-white flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm text-[#A0A0A0] leading-relaxed">
              {selectedSlot.plannedFocus}
            </p>

            <div className="border border-[#242424] bg-[#0A0A0A] p-4 space-y-2">
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                PLANNED FOCUS STACK
              </p>
              <p className="font-mono-tech text-xs text-white">
                {selectedSlot.intendedStack.join(' · ')}
              </p>
            </div>

            <p className="font-mono-tech text-[11px] text-[#656565] leading-relaxed">
              No placeholder repositories or fabricated demos are shown here. Real project documentation, problem statements, and links will be published once development is complete.
            </p>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                className="bg-[#E50935] hover:bg-[#FF244F] text-white font-mono-tech text-[11px] tracking-[0.14em] uppercase px-5 py-2.5 transition-colors"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Real Project Detail Modal (Ready for future projects in portfolioData.ts) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#050505] border border-[#242424] p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#242424] pb-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E50935]">
                  {selectedProject.index} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl tracking-wide text-white uppercase mt-2"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 border border-[#242424] hover:border-[#E50935] text-white flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {selectedProject.image && (
              <div className="aspect-video border border-[#242424] overflow-hidden bg-[#0A0A0A]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-4">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  PROBLEM STATEMENT
                </p>
                <p className="text-sm text-[#A0A0A0] mt-1 leading-relaxed">
                  {selectedProject.problemStatement}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  SOLUTION &amp; ARCHITECTURE
                </p>
                <p className="text-sm text-[#A0A0A0] mt-1 leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  TECHNOLOGY STACK
                </p>
                <p className="font-mono-tech text-xs text-white mt-1">
                  {selectedProject.techStack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#242424]">
              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#242424] hover:border-[#E50935] px-4 py-2 font-mono-tech text-[11px] uppercase text-white"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    GITHUB
                  </a>
                )}
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#E50935] hover:bg-[#FF244F] px-4 py-2 font-mono-tech text-[11px] uppercase text-white"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    LIVE DEMO
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-white"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
