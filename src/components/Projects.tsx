import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import {
  portfolioData,
  type RealProject,
  type UpcomingProjectSlot,
} from '../data/portfolioData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

function SlotVisual({ motif }: { motif: UpcomingProjectSlot['visualMotif'] }) {
  if (motif === 'neural') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#0F3F2B" />
        <path
          d="M-20 190 C 90 120, 210 210, 420 90"
          fill="none"
          stroke="rgba(239,231,218,0.12)"
          strokeWidth="28"
        />
        <g stroke="rgba(239,231,218,0.18)" strokeWidth="1">
          <line x1="0" y1="60" x2="400" y2="60" />
          <line x1="0" y1="120" x2="400" y2="120" />
          <line x1="0" y1="180" x2="400" y2="180" />
          <line x1="100" y1="0" x2="100" y2="240" />
          <line x1="200" y1="0" x2="200" y2="240" />
          <line x1="300" y1="0" x2="300" y2="240" />
        </g>
        <g stroke="#E83B2B" strokeOpacity="0.85" strokeWidth="1.8">
          <line x1="85" y1="74" x2="200" y2="120" />
          <line x1="85" y1="166" x2="200" y2="120" />
          <line x1="200" y1="120" x2="315" y2="82" />
          <line x1="200" y1="120" x2="315" y2="158" />
        </g>
        <circle cx="85" cy="74" r="6" fill="#EFE7DA" />
        <circle cx="85" cy="166" r="6" fill="#EFE7DA" fillOpacity="0.65" />
        <circle cx="200" cy="120" r="28" fill="rgba(232,59,43,0.16)" stroke="#E83B2B" strokeWidth="1.2" />
        <circle cx="200" cy="120" r="8" fill="#E83B2B" />
        <circle cx="315" cy="82" r="6" fill="#EFE7DA" />
        <circle cx="315" cy="158" r="6" fill="#EFE7DA" fillOpacity="0.65" />
      </svg>
    );
  }

  if (motif === 'interface') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        aria-hidden="true"
      >
        <rect width="400" height="240" fill="#0F3F2B" />
        <rect x="46" y="38" width="308" height="164" fill="#09291c" stroke="rgba(239,231,218,0.22)" strokeWidth="1" />
        <line x1="46" y1="70" x2="354" y2="70" stroke="rgba(239,231,218,0.18)" strokeWidth="1" />
        <rect x="64" y="51" width="7" height="7" fill="#E83B2B" />
        <rect x="78" y="51" width="7" height="7" fill="rgba(239,231,218,0.5)" />
        <rect x="92" y="51" width="7" height="7" fill="rgba(239,231,218,0.2)" />
        <rect x="68" y="92" width="128" height="86" fill="#EFE7DA" fillOpacity="0.08" stroke="rgba(239,231,218,0.2)" />
        <rect x="212" y="92" width="120" height="36" fill="none" stroke="#E83B2B" strokeWidth="1.5" />
        <rect x="212" y="142" width="120" height="36" fill="none" stroke="rgba(239,231,218,0.25)" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 240"
      className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      aria-hidden="true"
    >
      <rect width="400" height="240" fill="#0F3F2B" />
      <circle cx="200" cy="120" r="76" fill="none" stroke="rgba(239,231,218,0.18)" strokeDasharray="5 5" />
      <circle cx="200" cy="120" r="48" fill="none" stroke="#E83B2B" strokeOpacity="0.78" strokeWidth="1.5" />
      <polygon points="200,56 256,154 144,154" fill="none" stroke="rgba(239,231,218,0.5)" strokeWidth="1.2" />
      <rect x="195" y="115" width="10" height="10" fill="#E83B2B" />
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
  const upcomingSlots = portfolioData.projects.upcomingSlots;

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-[#EFE7DA] border-b border-[#0F3F2B]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#0F3F2B]/15 pb-8">
          <div className="lg:col-span-8 space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#0F3F2B]/65">
              <span className="text-[#E83B2B] font-medium">04</span> · Selected Work
            </p>
            <h2 className="font-editorial font-semibold text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[0.96] tracking-[-0.02em] text-[#0F3F2B] text-balance">
              Ideas in Progress.{' '}
              <span className="italic font-medium text-[#E83B2B]">
                Projects Coming Soon.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-1 lg:text-right">
            <p className="text-sm font-semibold text-[#0F3F2B]">
              {portfolioData.projects.bannerTitle}
            </p>
            <p className="text-xs sm:text-sm text-[#0F3F2B]/75">
              {portfolioData.projects.bannerDescription}
            </p>
          </div>
        </div>

        {/* Real Projects (When populated in portfolioData.ts) */}
        {hasRealProjects ? (
          <div className="space-y-10">
            {portfolioData.projects.realProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#0F3F2B]/15 bg-[#F6F0E6] p-6 sm:p-8 transition-colors hover:border-[#0F3F2B]/35"
              >
                {project.image && (
                  <div
                    className={`lg:col-span-6 aspect-[16/10] overflow-hidden bg-[#0F3F2B] ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}

                <div className={`${project.image ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5`}>
                  <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#0F3F2B]/65">
                    <span className="text-[#E83B2B] font-semibold">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F3F2B]">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#0F3F2B]/80 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="pt-4 border-t border-[#0F3F2B]/15 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono-tech text-[11px] text-[#0F3F2B]/65">
                      {project.techStack.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#0F3F2B] hover:text-[#E83B2B] transition-colors cursor-pointer"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Asymmetric Editorial Case-Study Layout for Coming Soon Slots */
          <div className="space-y-8">
            {/* Lead Featured Slot (01) — Full-width Editorial Spread */}
            {upcomingSlots[0] && (
              <motion.article
                key={upcomingSlots[0].id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                className="group grid grid-cols-1 lg:grid-cols-12 border border-[#0F3F2B]/18 bg-[#F6F0E6] overflow-hidden"
              >
                <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#0F3F2B]">
                  <SlotVisual motif={upcomingSlots[0].visualMotif} />
                </div>

                <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#0F3F2B]/70">
                      <span className="text-[#E83B2B] font-semibold">
                        {upcomingSlots[0].index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{upcomingSlots[0].category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#E83B2B]">{upcomingSlots[0].status}</span>
                    </div>

                    <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.08] text-[#0F3F2B]">
                      {upcomingSlots[0].headline}
                    </h3>

                    <p className="text-sm sm:text-base text-[#0F3F2B]/80 leading-relaxed">
                      {upcomingSlots[0].plannedFocus}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#0F3F2B]/15 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono-tech text-[11px] text-[#0F3F2B]/65">
                      {upcomingSlots[0].intendedStack.join(' · ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedSlot(upcomingSlots[0])}
                      className="inline-flex items-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>VIEW BRIEF</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Secondary Asymmetric Pair (02 & 03) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {upcomingSlots.slice(1).map((slot, idx) => (
                <motion.article
                  key={slot.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_EDITORIAL }}
                  className={`group border border-[#0F3F2B]/18 bg-[#F6F0E6] flex flex-col justify-between overflow-hidden ${
                    idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  }`}
                >
                  <div>
                    <div className="aspect-[16/9] overflow-hidden bg-[#0F3F2B]">
                      <SlotVisual motif={slot.visualMotif} />
                    </div>

                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#0F3F2B]/70">
                        <span className="text-[#E83B2B] font-semibold">{slot.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{slot.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#E83B2B]">{slot.status}</span>
                      </div>

                      <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-tight text-[#0F3F2B]">
                        {slot.headline}
                      </h3>

                      <p className="text-sm text-[#0F3F2B]/80 leading-relaxed">
                        {slot.plannedFocus}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t border-[#0F3F2B]/15 flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-[11px] text-[#0F3F2B]/65 truncate">
                      {slot.intendedStack.join(' · ')}
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] uppercase text-[#0F3F2B] hover:text-[#E83B2B] transition-colors shrink-0 cursor-pointer"
                    >
                      <span>VIEW BRIEF</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#E83B2B]" aria-hidden="true" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Coming Soon Slot Brief Modal */}
      {selectedSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="slot-modal-title"
          className="fixed inset-0 z-[70] bg-[#09291c]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedSlot(null)}
        >
          <div
            className="w-full max-w-xl bg-[#EFE7DA] border border-[#0F3F2B]/25 p-6 sm:p-8 space-y-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F3F2B]/15 pb-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E83B2B]">
                  {selectedSlot.index} · {selectedSlot.category} · {selectedSlot.status}
                </p>
                <h3
                  id="slot-modal-title"
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F3F2B] mt-2"
                >
                  {selectedSlot.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                aria-label="Close project brief"
                className="w-9 h-9 border border-[#0F3F2B]/25 hover:border-[#E83B2B] text-[#0F3F2B] hover:text-[#E83B2B] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#0F3F2B]/85 leading-relaxed">
              {selectedSlot.plannedFocus}
            </p>

            <div className="border border-[#0F3F2B]/15 bg-[#F6F0E6] p-4 space-y-1.5">
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                Planned Focus Stack
              </p>
              <p className="font-mono-tech text-xs text-[#0F3F2B]">
                {selectedSlot.intendedStack.join(' · ')}
              </p>
            </div>

            <p className="text-xs text-[#0F3F2B]/65 leading-relaxed">
              No placeholder repositories or fabricated demos are shown here. Real project documentation, problem statements, and links will be published once development is complete.
            </p>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedSlot(null)}
                className="bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] text-xs font-semibold tracking-[0.12em] uppercase px-6 py-2.5 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Real Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[70] bg-[#09291c]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#EFE7DA] border border-[#0F3F2B]/25 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F3F2B]/15 pb-4">
              <div>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E83B2B]">
                  {selectedProject.index} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F3F2B] mt-2"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 border border-[#0F3F2B]/25 hover:border-[#E83B2B] text-[#0F3F2B] hover:text-[#E83B2B] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {selectedProject.image && (
              <div className="aspect-video border border-[#0F3F2B]/15 overflow-hidden bg-[#0F3F2B]">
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
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Problem Statement
                </p>
                <p className="text-sm text-[#0F3F2B]/85 mt-1 leading-relaxed">
                  {selectedProject.problemStatement}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Solution &amp; Architecture
                </p>
                <p className="text-sm text-[#0F3F2B]/85 mt-1 leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Technology Stack
                </p>
                <p className="font-mono-tech text-xs text-[#0F3F2B] mt-1">
                  {selectedProject.techStack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#0F3F2B]/15">
              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#0F3F2B]/25 hover:border-[#E83B2B] px-4 py-2 text-xs font-semibold uppercase text-[#0F3F2B]"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    GitHub
                  </a>
                )}
                {selectedProject.liveDemoUrl && (
                  <a
                    href={selectedProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] px-4 py-2 text-xs font-semibold uppercase text-[#EFE7DA]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="text-xs font-semibold tracking-[0.12em] uppercase text-[#0F3F2B]/70 hover:text-[#E83B2B] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
