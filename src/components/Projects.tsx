import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  portfolioData,
  type RealProject,
  type UpcomingProjectSlot,
} from '../data/portfolioData';
import { FloatingCloudPuff } from './SkyAtmosphere';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function SlotArtwork({ motif }: { motif: UpcomingProjectSlot['visualMotif'] }) {
  if (motif === 'neural') {
    return (
      <svg viewBox="0 0 400 240" className="w-full h-full bg-[#EFE7DA]" aria-hidden="true">
        <rect width="400" height="240" fill="#EFE7DA" />
        <path d="M0 192 L400 176 L400 240 L0 240 Z" fill="#0F3F2B" opacity="0.14" />
        <g stroke="#0F3F2B" strokeOpacity="0.22" strokeWidth="1.2">
          <line x1="60" y1="60" x2="200" y2="120" />
          <line x1="200" y1="120" x2="340" y2="70" />
          <line x1="200" y1="120" x2="310" y2="175" />
          <line x1="90" y1="170" x2="200" y2="120" />
        </g>
        <circle cx="60" cy="60" r="8" fill="#0F3F2B" />
        <circle cx="340" cy="70" r="8" fill="#0F3F2B" />
        <circle cx="90" cy="170" r="8" fill="#0F3F2B" opacity="0.65" />
        <circle cx="310" cy="175" r="8" fill="#0F3F2B" opacity="0.65" />
        <circle cx="200" cy="120" r="32" fill="#E83B2B" opacity="0.2" />
        <circle cx="200" cy="120" r="14" fill="#E83B2B" />
        <text x="200" y="216" textAnchor="middle" fill="#0F3F2B" opacity="0.65" fontSize="11" fontFamily="JetBrains Mono, monospace">
          AI / MACHINE LEARNING PIPELINE
        </text>
      </svg>
    );
  }

  if (motif === 'interface') {
    return (
      <svg viewBox="0 0 400 240" className="w-full h-full bg-[#0F3F2B]" aria-hidden="true">
        <rect width="400" height="240" fill="#0F3F2B" />
        <rect x="34" y="26" width="332" height="188" rx="14" fill="#0F3F2B" stroke="rgba(239,231,218,0.22)" />
        <circle cx="54" cy="44" r="4" fill="#E83B2B" />
        <circle cx="68" cy="44" r="4" fill="#EFE7DA" opacity="0.6" />
        <circle cx="82" cy="44" r="4" fill="#EFE7DA" opacity="0.3" />
        <rect x="54" y="68" width="130" height="16" rx="4" fill="#EFE7DA" opacity="0.92" />
        <rect x="54" y="96" width="240" height="9" rx="4" fill="#EFE7DA" opacity="0.4" />
        <rect x="54" y="114" width="190" height="9" rx="4" fill="#EFE7DA" opacity="0.3" />
        <rect x="54" y="148" width="96" height="36" rx="8" fill="#E83B2B" />
        <rect x="164" y="148" width="96" height="36" rx="8" fill="#0F3F2B" stroke="rgba(239,231,218,0.28)" />
        <text x="200" y="204" textAnchor="middle" fill="#EFE7DA" opacity="0.7" fontSize="10" fontFamily="JetBrains Mono, monospace">
          INTERACTIVE WEB INTERFACE
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 240" className="w-full h-full bg-[#EFE7DA]" aria-hidden="true">
      <rect width="400" height="240" fill="#EFE7DA" />
      <rect width="400" height="240" fill="#0F3F2B" opacity="0.08" />
      <rect x="55" y="105" width="70" height="115" fill="#0F3F2B" opacity="0.6" />
      <rect x="140" y="68" width="84" height="152" fill="#0F3F2B" opacity="0.82" />
      <rect x="240" y="92" width="100" height="128" fill="#0F3F2B" />
      <circle cx="182" cy="46" r="10" fill="#E83B2B" />
      <path d="M55 150 H340" stroke="#E83B2B" strokeWidth="2.5" strokeDasharray="6 6" />
      <text x="200" y="206" textAnchor="middle" fill="#EFE7DA" opacity="0.92" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        AUTOMATION &amp; SYSTEMS PROTOTYPE
      </text>
    </svg>
  );
}

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlot, setActiveSlot] = useState<UpcomingProjectSlot | null>(null);
  const [activeRealProject, setActiveRealProject] = useState<RealProject | null>(null);

  const realProjects = portfolioData.projects.realProjects;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveSlot(null);
        setActiveRealProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const rotationClasses = [
    'lg:-rotate-2 lg:translate-y-2',
    'lg:rotate-0 lg:-translate-y-3',
    'lg:rotate-2 lg:translate-y-2',
  ];

  return (
    <section
      id="projects"
      className="scroll-mt-24 relative bg-[#EFE7DA] py-24 sm:py-32 overflow-hidden border-t border-[#0F3F2B]/10"
    >
      <FloatingCloudPuff
        variant="day"
        className="absolute bottom-8 right-[-60px] w-[360px] opacity-85 animate-cloud-slow"
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#E83B2B] font-semibold">
              04 · Selected Work
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.5rem,5.4vw,4.3rem)] leading-[0.95] tracking-[-0.035em] text-[#0F3F2B]">
              Selected work.
            </h2>
          </div>

          <div className="max-w-sm space-y-1">
            <p className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#E83B2B] font-semibold">
              {portfolioData.projects.bannerTitle}
            </p>
            <p className="text-sm text-[#0F3F2B]/75 leading-relaxed">
              {portfolioData.projects.bannerDescription}
            </p>
          </div>
        </div>

        {/* Completed Real Projects if Present */}
        {realProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {realProjects.map((project, idx) => (
              <article
                key={project.id}
                className={`bg-[#EFE7DA] rounded-2xl p-4 shadow-[0_22px_50px_rgba(15,63,43,0.12)] border border-[#0F3F2B]/15 flex flex-col justify-between transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 ${
                  rotationClasses[idx % 3]
                }`}
              >
                <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#0F3F2B]">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <SlotArtwork motif="neural" />
                  )}
                </div>
                <div className="pt-4 px-1 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#0F3F2B]/65">
                      {project.index} · {project.category}
                    </p>
                    <h3 className="font-display font-bold text-xl text-[#0F3F2B] mt-1">
                      {project.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveRealProject(project)}
                    aria-label={`View ${project.title} details`}
                    className="w-10 h-10 rounded-full bg-[#E83B2B] hover:bg-[#0F3F2B] text-[#EFE7DA] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Signature 3-Card Tilted Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 pt-2">
          {portfolioData.projects.upcomingSlots.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_OUT }}
              className={`group bg-[#EFE7DA] rounded-2xl p-4 shadow-[0_22px_50px_rgba(15,63,43,0.12)] border border-[#0F3F2B]/15 hover:border-[#E83B2B] flex flex-col justify-between transition-all duration-300 hover:rotate-0 hover:-translate-y-2 ${
                rotationClasses[idx % 3]
              }`}
            >
              <div>
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#0F3F2B]/12">
                  <SlotArtwork motif={slot.visualMotif} />
                </div>

                <div className="pt-5 px-1 space-y-2">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#0F3F2B]/65">
                    <span className="text-[#E83B2B] font-semibold">{slot.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{slot.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{slot.status}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[#0F3F2B] leading-snug">
                    {slot.headline}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#0F3F2B]/75 leading-relaxed">
                    {slot.plannedFocus}
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-5 border-t border-[#0F3F2B]/12 px-1 flex items-center justify-between gap-3">
                <span className="text-[11px] font-mono-tech text-[#0F3F2B]/65 truncate">
                  {slot.intendedStack.join(' · ')}
                </span>

                <button
                  type="button"
                  onClick={() => setActiveSlot(slot)}
                  aria-label={`View Brief — ${slot.headline}`}
                  className="inline-flex items-center gap-2 shrink-0 cursor-pointer group/btn"
                >
                  <span className="font-mono-tech text-[10.5px] font-semibold tracking-[0.1em] uppercase text-[#0F3F2B] group-hover/btn:text-[#E83B2B] transition-colors">
                    VIEW BRIEF
                  </span>
                  <span className="w-9 h-9 rounded-full bg-[#E83B2B] group-hover/btn:bg-[#0F3F2B] text-[#EFE7DA] flex items-center justify-center transition-colors">
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Upcoming Slot Brief Modal */}
      {activeSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="slot-modal-title"
          className="fixed inset-0 z-50 bg-[#0F3F2B]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveSlot(null)}
        >
          <div
            className="bg-[#EFE7DA] rounded-3xl border border-[#0F3F2B]/20 shadow-[0_30px_80px_rgba(15,63,43,0.3)] max-w-lg w-full p-7 sm:p-9 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F3F2B]/12 pb-4">
              <div>
                <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B] font-semibold">
                  {activeSlot.index} · {activeSlot.category} · {activeSlot.status}
                </p>
                <h3
                  id="slot-modal-title"
                  className="font-display font-bold text-2xl text-[#0F3F2B] mt-1.5"
                >
                  {activeSlot.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSlot(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-[#0F3F2B]/10 hover:bg-[#E83B2B] text-[#0F3F2B] hover:text-[#EFE7DA] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#0F3F2B]/85 leading-relaxed">
              {activeSlot.plannedFocus}
            </p>

            <div>
              <p className="font-mono-tech text-[10.5px] tracking-[0.15em] uppercase text-[#0F3F2B]/65 mb-2">
                Intended Technology Focus
              </p>
              <p className="text-xs font-mono-tech text-[#0F3F2B] bg-[#0F3F2B]/[0.07] rounded-xl px-4 py-3">
                {activeSlot.intendedStack.join(' · ')}
              </p>
            </div>

            <p className="text-xs text-[#0F3F2B]/70 pt-3 border-t border-[#0F3F2B]/12">
              This showcase slot is intentionally reserved while active projects are being built — no fabricated repositories or metrics are displayed here.
            </p>
          </div>
        </div>
      )}

      {/* Real Project Case Study Modal */}
      {activeRealProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="real-project-title"
          className="fixed inset-0 z-50 bg-[#0F3F2B]/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveRealProject(null)}
        >
          <div
            className="bg-[#EFE7DA] rounded-3xl border border-[#0F3F2B]/20 max-w-2xl w-full p-7 sm:p-9 space-y-5 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F3F2B]/12 pb-4">
              <div>
                <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B]">
                  {activeRealProject.index} · {activeRealProject.category}
                </p>
                <h3
                  id="real-project-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#0F3F2B] mt-1"
                >
                  {activeRealProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveRealProject(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-[#0F3F2B]/10 hover:bg-[#E83B2B] text-[#0F3F2B] hover:text-[#EFE7DA] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 text-sm text-[#0F3F2B]/85 leading-relaxed">
              <div>
                <h4 className="font-mono-tech text-[10.5px] tracking-[0.15em] uppercase text-[#0F3F2B] mb-1">
                  Problem Statement
                </h4>
                <p>{activeRealProject.problemStatement}</p>
              </div>
              <div>
                <h4 className="font-mono-tech text-[10.5px] tracking-[0.15em] uppercase text-[#0F3F2B] mb-1">
                  Solution
                </h4>
                <p>{activeRealProject.solution}</p>
              </div>
              <div>
                <h4 className="font-mono-tech text-[10.5px] tracking-[0.15em] uppercase text-[#0F3F2B] mb-1">
                  Tech Stack
                </h4>
                <p className="font-mono-tech text-xs text-[#0F3F2B]">
                  {activeRealProject.techStack.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-[#0F3F2B]/12">
              {activeRealProject.githubUrl && (
                <a
                  href={activeRealProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0F3F2B] text-[#EFE7DA] px-5 py-2.5 text-xs font-semibold"
                >
                  <Github className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
              {activeRealProject.liveDemoUrl && (
                <a
                  href={activeRealProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E83B2B] text-[#EFE7DA] px-5 py-2.5 text-xs font-semibold"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
