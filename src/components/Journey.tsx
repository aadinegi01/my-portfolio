import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Journey() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="scroll-mt-20 bg-[#E6DCCB]/55 border-b border-[#0F3F2B]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Editorial Intro */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#0F3F2B]/65">
            <span className="text-[#E83B2B] font-medium">05</span> · My Journey
          </p>
          <h2 className="font-editorial font-semibold text-[clamp(2.6rem,4.6vw,4.15rem)] leading-[0.98] tracking-[-0.02em] text-[#0F3F2B] text-balance">
            Every expert{' '}
            <span className="italic font-medium text-[#E83B2B]">
              starts as a beginner.
            </span>
          </h2>
          <p className="text-sm sm:text-[15px] text-[#0F3F2B]/75 leading-relaxed max-w-md">
            {portfolioData.journey.note}
          </p>

          <div className="pt-6 border-t border-[#0F3F2B]/15">
            <span className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
              Continuous Learning Timeline
            </span>
          </div>
        </div>

        {/* Right Editorial Timeline */}
        <div className="lg:col-span-7">
          <div className="relative pl-7 sm:pl-10 border-l border-[#0F3F2B]/20 space-y-10">
            {portfolioData.journey.milestones.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                className="relative pb-8 border-b border-[#0F3F2B]/12 last:border-b-0 last:pb-0"
              >
                {/* Vermillion Node Marker on Timeline */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] sm:-left-[45px] top-2 w-2.5 h-2.5 rounded-full border ${
                    item.confirmed
                      ? 'bg-[#E83B2B] border-[#E83B2B]'
                      : 'bg-[#EFE7DA] border-[#0F3F2B]'
                  }`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <span className="font-mono-tech text-xs tracking-[0.14em] uppercase font-medium text-[#E83B2B]">
                    {item.phaseLabel}
                  </span>
                  <span className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F3F2B]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#0F3F2B]/80 mt-2 leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
