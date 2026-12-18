import { Award, Code, Cpu, Globe, GraduationCap, Rocket } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { FloatingCloudPuff } from './SkyAtmosphere';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function MilestoneBadgeIcon({ category }: { category: string }) {
  switch (category) {
    case 'EDUCATION':
      return <GraduationCap className="w-4 h-4 text-[#0F3F2B]" aria-hidden="true" />;
    case 'PROGRAMMING':
      return <Code className="w-4 h-4 text-[#0F3F2B]" aria-hidden="true" />;
    case 'AI & ML':
      return <Cpu className="w-4 h-4 text-[#0F3F2B]" aria-hidden="true" />;
    case 'WEB DEVELOPMENT':
      return <Globe className="w-4 h-4 text-[#0F3F2B]" aria-hidden="true" />;
    case 'HACKATHON':
      return <Award className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />;
    default:
      return <Rocket className="w-4 h-4 text-[#0F3F2B]" aria-hidden="true" />;
  }
}

export function Journey() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="scroll-mt-24 relative bg-[#EFE7DA] py-24 sm:py-32 overflow-hidden border-t border-[#0F3F2B]/10"
    >
      {/* Subtle Top Atmospheric Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#0F3F2B]/[0.04]"
      />

      {/* Floating Bone Clouds */}
      <FloatingCloudPuff
        variant="day"
        className="absolute top-28 left-[-60px] w-[360px] opacity-85 animate-cloud-slow"
      />
      <FloatingCloudPuff
        variant="day"
        className="absolute bottom-24 right-[-80px] w-[420px] opacity-80 animate-cloud-reverse"
      />

      {/* Signature Winding Dashed SVG Flight Path + Loop-de-Loop Behind Journey */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 1100"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none hidden lg:block absolute inset-0 w-full h-full opacity-55"
      >
        <motion.path
          d="M 860 90 C 960 220, 620 260, 480 410 C 370 530, 560 660, 640 540 C 710 430, 490 430, 450 560 C 400 720, 740 820, 880 1040"
          stroke="#0F3F2B"
          strokeOpacity="0.45"
          strokeWidth="2"
          strokeDasharray="7 8"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        />
        <circle cx="860" cy="90" r="5" fill="#0F3F2B" />
        <circle cx="480" cy="410" r="5" fill="#E83B2B" />
        <circle cx="450" cy="560" r="5" fill="#0F3F2B" />
        <circle cx="880" cy="1040" r="5" fill="#E83B2B" />
      </svg>

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Header */}
        <div className="max-w-2xl space-y-3">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#E83B2B] font-semibold">
            05 · My Journey &amp; Experience
          </p>
          <h2 className="font-display font-extrabold text-[clamp(2.5rem,5.4vw,4.3rem)] leading-[0.95] tracking-[-0.035em] text-[#0F3F2B]">
            Every expert starts as a beginner.
          </h2>
          <p className="text-sm sm:text-base text-[#0F3F2B]/75 leading-relaxed pt-1">
            {portfolioData.journey.note}
          </p>
        </div>

        {/* Staggered Trajectory Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {portfolioData.journey.milestones.map((item, idx) => {
            const isHackathon = item.category === 'HACKATHON';
            const isStaggeredRight = idx % 2 === 1;

            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_OUT }}
                className={`bg-[#EFE7DA] rounded-2xl border p-6 sm:p-7 shadow-[0_12px_32px_rgba(15,63,43,0.08)] transition-all ${
                  isHackathon
                    ? 'border-[#E83B2B] shadow-[0_16px_42px_rgba(232,59,43,0.14)]'
                    : 'border-[#0F3F2B]/15 hover:border-[#0F3F2B]/40'
                } ${isStaggeredRight ? 'md:translate-y-6' : ''}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase">
                      <span
                        className={
                          isHackathon ? 'text-[#E83B2B] font-semibold' : 'text-[#0F3F2B] font-semibold'
                        }
                      >
                        {item.phaseLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#0F3F2B]/40">
                        ·
                      </span>
                      <span className="text-[#0F3F2B]/65">{item.category}</span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0F3F2B] leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                      isHackathon
                        ? 'bg-[#E83B2B]/12 border-[#E83B2B]/35'
                        : 'bg-[#0F3F2B]/[0.06] border-[#0F3F2B]/15'
                    }`}
                  >
                    <MilestoneBadgeIcon category={item.category} />
                  </div>
                </div>

                <p className="text-sm text-[#0F3F2B]/75 leading-relaxed mt-3">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
