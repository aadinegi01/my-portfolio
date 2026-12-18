import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { HeroChairCharacter } from './CharacterChoreography';
import { CloudLayer, FloatingCloudPuff } from './SkyAtmosphere';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function Hero({ onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen bg-gradient-to-b from-[#87CEEB]/55 via-[#EAF7FF] to-[#FFFFFF] flex flex-col justify-between overflow-hidden pt-24 pb-8"
    >
      {/* Subtle Futuristic Sky Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[420px] rounded-full bg-[#87CEEB]/25 blur-3xl"
      />

      {/* Drifting Pure-White & Ice-Blue Cloud Layers */}
      <FloatingCloudPuff
        variant="day"
        className="absolute top-16 -left-16 w-[340px] sm:w-[480px] opacity-85 animate-cloud-slow"
      />
      <FloatingCloudPuff
        variant="day"
        className="absolute top-24 -right-20 w-[360px] sm:w-[520px] opacity-80 animate-cloud-reverse"
      />
      <CloudLayer
        variant="day"
        className="absolute bottom-0 inset-x-0 h-[170px] sm:h-[240px]"
      />

      {/* Top Subtle Tag */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-4 flex items-center justify-between text-[11px] font-mono-tech tracking-[0.14em] uppercase text-[#247BA0] font-medium">
        <span>{portfolioData.profile.topLabel}</span>
        <span className="hidden sm:inline">@{portfolioData.profile.githubUsername} · BHOPAL, INDIA</span>
      </div>

      {/* Center Stage: Giant Display Wordmark + Seated Character in Chair */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-8 flex-1 flex flex-col items-center justify-center py-6">
        <div className="relative w-full flex flex-col sm:flex-row items-center justify-center">
          {/* Giant Full-Width Wordmark Behind Character */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.75, ease: EASE_OUT }}
            aria-label={portfolioData.profile.fullName}
            className="font-display font-black uppercase tracking-[-0.045em] leading-[0.85] text-center select-none text-[clamp(3.5rem,17.2vw,15.5rem)] w-full drop-shadow-[0_12px_32px_rgba(36,123,160,0.14)]"
          >
            <span className="bg-gradient-to-r from-[#0B2239] via-[#247BA0] via-65% to-[#87CEEB] bg-clip-text text-transparent">
              AADITYA
            </span>
          </motion.h1>

          {/* Character Sitting on Ergonomic Chair Centered Over Wordmark */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.7, delay: 0.12, ease: EASE_OUT }
            }
            className="relative sm:absolute sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-[42%] z-20 -mt-3 sm:mt-0"
          >
            <HeroChairCharacter />
          </motion.div>
        </div>

        {/* Concise Nameplate & Role Beneath Center Stage */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, delay: 0.25, ease: EASE_OUT }
          }
          className="mt-8 sm:mt-20 text-center max-w-xl px-4 space-y-3 relative z-20"
        >
          <p className="text-xs sm:text-sm font-medium text-[#0B2239]/80 leading-relaxed">
            {portfolioData.profile.intro}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-[#247BA0] hover:bg-[#0B2239] text-[#FFFFFF] px-5 py-2.5 text-xs font-semibold tracking-wide shadow-[0_8px_24px_rgba(36,123,160,0.28)] hover:shadow-[0_10px_28px_rgba(135,206,235,0.45)] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/90 backdrop-blur-sm border border-[#87CEEB]/70 hover:bg-[#EAF7FF] hover:border-[#247BA0] text-[#247BA0] px-5 py-2.5 text-xs font-semibold tracking-wide shadow-[0_6px_18px_rgba(36,123,160,0.1)] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>About Me</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Corner Strip */}
      <div className="relative z-20 max-w-[1360px] w-full mx-auto px-5 sm:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono-tech text-[#0B2239]/75">
        <div className="flex items-center gap-3">
          <span>01 / {portfolioData.profile.roleLines[0]}</span>
          <span aria-hidden="true" className="text-[#247BA0]">·</span>
          <span>VISION: CHAKRAVYUH</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="p-2 rounded-full bg-[#FFFFFF]/90 hover:bg-[#247BA0] border border-[#87CEEB]/60 hover:border-[#247BA0] text-[#247BA0] hover:text-[#FFFFFF] shadow-[0_4px_12px_rgba(36,123,160,0.12)] transition-all"
          >
            <Github className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={portfolioData.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="p-2 rounded-full bg-[#FFFFFF]/90 hover:bg-[#247BA0] border border-[#87CEEB]/60 hover:border-[#247BA0] text-[#247BA0] hover:text-[#FFFFFF] shadow-[0_4px_12px_rgba(36,123,160,0.12)] transition-all"
          >
            <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={`mailto:${portfolioData.profile.email}`}
            aria-label="Send email"
            className="p-2 rounded-full bg-[#FFFFFF]/90 hover:bg-[#247BA0] border border-[#87CEEB]/60 hover:border-[#247BA0] text-[#247BA0] hover:text-[#FFFFFF] shadow-[0_4px_12px_rgba(36,123,160,0.12)] transition-all"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-1.5 pl-2 text-[#247BA0] hover:text-[#0B2239] font-medium cursor-pointer transition-colors"
          >
            <span>Scroll to leap</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#247BA0] animate-bounce" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
