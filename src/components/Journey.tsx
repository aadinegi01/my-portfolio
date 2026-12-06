import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

export function Journey() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="journey"
      className="scroll-mt-16 border-b border-[#242424] bg-[#050505]"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sticky-style Editorial Intro */}
        <div className="lg:col-span-5 p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#242424] flex flex-col justify-between gap-8">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
              <span className="text-[#E50935]">05</span> / MY JOURNEY
            </p>
            <h2 className="font-display text-[clamp(3.1rem,5.5vw,5.25rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
              {portfolioData.journey.headingLines.map((line, idx) => (
                <span key={line} className="block">
                  {idx === 1 ? <span className="text-[#A0A0A0]">{line}</span> : line}
                </span>
              ))}
            </h2>
            <p className="text-sm text-[#A0A0A0] mt-6 leading-relaxed max-w-md">
              {portfolioData.journey.note}
            </p>
          </div>

          <div className="flex items-end justify-between border-t border-[#242424] pt-6">
            <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
              CONTINUOUS LEARNING TIMELINE
            </span>
            <span
              aria-hidden="true"
              className="font-display text-[5.5rem] leading-none text-[#101010] select-none [-webkit-text-stroke:1px_#242424]"
            >
              05
            </span>
          </div>
        </div>

        {/* Right Vertical Timeline */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
          <div className="relative pl-7 sm:pl-10 border-l border-[#242424] space-y-10">
            {portfolioData.journey.milestones.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="relative pb-8 border-b border-[#242424] last:border-b-0 last:pb-0"
              >
                {/* Red Square Node Marker on Vertical Line */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] sm:-left-[45px] top-1.5 w-2.5 h-2.5 border ${
                    item.confirmed
                      ? 'bg-[#E50935] border-[#E50935]'
                      : 'bg-[#050505] border-[#E50935]'
                  }`}
                />

                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <span className="font-display text-3xl sm:text-4xl tracking-wide text-[#E50935] leading-none">
                    {item.phaseLabel}
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-white uppercase">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A0A0A0] mt-2 leading-relaxed max-w-xl">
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
