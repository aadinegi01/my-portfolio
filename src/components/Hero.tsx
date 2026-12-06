import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { NeuralCanvas } from './NeuralCanvas';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export function Hero({ onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative bg-[#050505] border-b border-[#242424] scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424] bg-[#050505]">
        {/* Main Editorial Stage */}
        <div className="relative bg-editorial-grid min-h-[620px] sm:min-h-[670px] lg:min-h-[calc(100vh-7.5rem)] flex flex-col justify-between overflow-hidden">
          {/* Interactive Neural Network Backdrop */}
          <NeuralCanvas />

          {/* Subtle Vertical Architectural Guide Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[26%] hidden md:block border-l border-dashed border-[#242424]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 hidden md:block border-l border-dashed border-[#242424]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[74%] hidden md:block border-l border-dashed border-[#242424]/55"
          />

          {/* Subtle Radial Crimson Aura Behind Centerpiece */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[520px] sm:h-[520px] lg:w-[620px] lg:h-[620px] rounded-full blur-2xl"
            style={{
              background:
                'radial-gradient(circle, rgba(229,9,53,0.20) 0%, rgba(229,9,53,0.07) 42%, rgba(5,5,5,0) 74%)',
            }}
          />

          {/* Top Metadata Strip (Clears floating translucent header) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, ease: EASE_EDITORIAL }
            }
            className="relative z-10 px-5 sm:px-8 pt-20 sm:pt-24 pb-2 flex items-center justify-between gap-4 pointer-events-none"
          >
            <div className="flex items-center gap-2.5 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.2em] uppercase">
              <span className="w-2 h-2 bg-[#E50935] shrink-0" aria-hidden="true" />
              <span className="text-[#8E8E8E]">DIGITAL THINKER</span>
              <span className="text-[#E50935]">/</span>
              <span className="text-white">FUTURE BUILDER</span>
            </div>

            <span className="hidden sm:block font-mono-tech text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#656565]">
              NODE 00 · AI/ML RESEARCH PORTFOLIO
            </span>
          </motion.div>

          {/* Center Framed Portrait + Overlapping Typography */}
          <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-8 pt-4 pb-10 sm:pb-12 pointer-events-none">
            {/* Portrait Card */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }
              }
              className="relative w-[245px] sm:w-[290px] lg:w-[308px] aspect-[1/1.06] border border-[#242424] border-t-[#E50935]/70 bg-[#070707] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
            >
              {portfolioData.profile.portraitUrl && !portraitFailed ? (
                <img
                  src={portfolioData.profile.portraitUrl}
                  alt={`${portfolioData.profile.fullName} portrait`}
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-[51%_20%] scale-[1.42] origin-[51%_24%]"
                  style={{
                    filter: 'contrast(1.05) brightness(0.95) saturate(0.92)',
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#090909]">
                  <div className="w-28 h-28 rounded-full border border-[#E50935]/50 bg-[#E50935]/10" />
                </div>
              )}

              {/* Bottom Fade Integrating Portrait Into Name Typography */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050505] via-[#050505]/75 to-transparent"
              />
            </motion.div>

            {/* Overlapping Display Typography */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.2, ease: EASE_EDITORIAL }
              }
              className="relative z-20 -mt-12 sm:-mt-14 flex flex-col items-center text-center select-none"
            >
              <p className="font-display text-2xl sm:text-[32px] leading-none tracking-[0.06em] text-white uppercase mb-1">
                {portfolioData.profile.greeting}
              </p>
              <h1 className="font-display text-[clamp(5.2rem,14vw,9.4rem)] leading-[0.84] tracking-[0.025em] text-white uppercase">
                {portfolioData.profile.name}
              </h1>
              <p className="font-mono-tech text-[10.5px] sm:text-xs tracking-[0.24em] uppercase mt-4 flex flex-wrap items-center justify-center gap-x-2.5">
                <span className="text-white">{portfolioData.profile.roleLines[0]}</span>
                <span className="text-[#E50935]">/</span>
                <span className="text-[#8E8E8E]">{portfolioData.profile.roleLines[1]}</span>
              </p>
            </motion.div>
          </div>
        </div>

        {/* Bottom Split Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.5, delay: 0.3, ease: EASE_EDITORIAL }
          }
          className="border-t border-[#242424] bg-[#050505] grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 px-5 sm:px-8 py-5 sm:py-6 border-b lg:border-b-0 lg:border-r border-[#242424] flex items-center">
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#A0A0A0] max-w-xl">
              {portfolioData.profile.intro}
            </p>
          </div>

          <div className="lg:col-span-5 px-5 sm:px-8 py-5 sm:py-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-2 bg-[#E50935] hover:bg-[#FF244F] text-white font-mono-tech text-[10.5px] font-medium tracking-[0.14em] uppercase px-5 py-3 transition-colors whitespace-nowrap"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center border border-[#242424] hover:border-white/60 bg-transparent text-white font-mono-tech text-[10.5px] tracking-[0.14em] uppercase px-5 py-3 transition-colors whitespace-nowrap"
              >
                LET&apos;S CONNECT
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              aria-label="Scroll to About section"
              className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#656565] hover:text-white transition-colors ml-auto"
            >
              <span>SCROLL</span>
              <ArrowDown
                className="w-3.5 h-3.5 text-[#E50935] animate-scroll-cue"
                aria-hidden="true"
              />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
