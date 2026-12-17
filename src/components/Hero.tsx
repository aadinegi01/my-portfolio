import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Hero({ onNavigate }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgSrc, setImgSrc] = useState<string>(
    portfolioData.profile.portraitUrl || portfolioData.profile.portraitFallbackUrl,
  );
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleImageError = () => {
    if (
      portfolioData.profile.portraitFallbackUrl &&
      imgSrc !== portfolioData.profile.portraitFallbackUrl
    ) {
      setImgSrc(portfolioData.profile.portraitFallbackUrl);
      return;
    }
    setPortraitFailed(true);
  };

  return (
    <section
      id="home"
      className="relative bg-[#EFE7DA] bg-paper-subtle border-b border-[#0F3F2B]/15 pt-20 sm:pt-24 overflow-hidden"
    >
      {/* Subtle Organic Cloud-like Botanical Accent Shapes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        className="pointer-events-none absolute -top-16 -right-24 w-[420px] sm:w-[560px] text-[#0F3F2B]/[0.045] animate-float-slow"
      >
        <path
          fill="currentColor"
          d="M420,40 C510,55 570,130 555,215 C540,300 455,355 360,350 C265,345 215,310 155,280 C95,250 40,210 65,140 C90,70 190,85 265,65 C330,48 355,28 420,40 Z"
        />
      </svg>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center py-6 sm:py-10 lg:py-16">
          {/* LEFT SIDE: Typography, Intro, CTAs & Social Links */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.55, ease: EASE_EDITORIAL }
              }
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] uppercase text-[#0F3F2B]/75"
            >
              <span className="text-[#E83B2B] font-semibold">Digital Thinker</span>
              <span aria-hidden="true">/</span>
              <span>Future Builder</span>
              <span aria-hidden="true">·</span>
              <span>{portfolioData.profile.roleLines[0]}</span>
            </motion.div>

            {/* Extremely Large Editorial Serif Name + Artistic Vermillion Accent */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.75, delay: 0.08, ease: EASE_EDITORIAL }
              }
              className="space-y-2"
            >
              <p className="font-editorial italic text-2xl sm:text-3xl text-[#0F3F2B]/80">
                Hello, I&apos;m
              </p>

              <div className="relative inline-block">
                <h1 className="font-editorial font-semibold text-[clamp(3.35rem,7.2vw,6.15rem)] leading-[0.94] tracking-[-0.025em] text-[#0F3F2B] text-balance">
                  Aaditya{' '}
                  <span className="relative inline-block italic font-medium">
                    Singh Negi
                    {/* Animated Vermillion Brush Underline */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 360 28"
                      fill="none"
                      className="absolute -bottom-3 sm:-bottom-3.5 left-0 w-full h-4 sm:h-5 pointer-events-none"
                    >
                      <motion.path
                        d="M4 18 C 78 6, 195 24, 354 11"
                        stroke="#E83B2B"
                        strokeWidth="5"
                        strokeLinecap="round"
                        initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.92 }}
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { duration: 0.9, delay: 0.35, ease: EASE_EDITORIAL }
                        }
                      />
                    </svg>
                  </span>
                </h1>
              </div>

              <p className="pt-3 text-sm sm:text-[15px] font-medium tracking-[0.08em] uppercase text-[#0F3F2B]/70">
                {portfolioData.profile.roleLines[0]}{' '}
                <span className="text-[#E83B2B] mx-1.5" aria-hidden="true">
                  /
                </span>{' '}
                {portfolioData.profile.roleLines[1]}
              </p>
            </motion.div>

            {/* Personal Introduction */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }
              }
              className="text-base sm:text-[17px] leading-[1.7] text-[#0F3F2B]/85 max-w-xl"
            >
              {portfolioData.profile.intro}
            </motion.p>

            {/* Primary & Secondary Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.6, delay: 0.26, ease: EASE_EDITORIAL }
              }
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-2.5 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-7 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center justify-center gap-2 border border-[#0F3F2B]/35 hover:border-[#E83B2B] hover:text-[#E83B2B] text-[#0F3F2B] px-7 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>About Me</span>
              </button>
            </motion.div>

            {/* Social Media Links */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.34 }
              }
              className="flex items-center gap-4 pt-2"
            >
              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 border border-[#0F3F2B]/20 hover:border-[#E83B2B] hover:bg-[#E83B2B] text-[#0F3F2B] hover:text-[#EFE7DA] flex items-center justify-center transition-colors duration-200"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={portfolioData.profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 border border-[#0F3F2B]/20 hover:border-[#E83B2B] hover:bg-[#E83B2B] text-[#0F3F2B] hover:text-[#EFE7DA] flex items-center justify-center transition-colors duration-200"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${portfolioData.profile.email}`}
                aria-label="Send email"
                className="w-10 h-10 border border-[#0F3F2B]/20 hover:border-[#E83B2B] hover:bg-[#E83B2B] text-[#0F3F2B] hover:text-[#EFE7DA] flex items-center justify-center transition-colors duration-200"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-[#0F3F2B]/65 tracking-wide">
                @{portfolioData.profile.githubUsername} · Bhopal, India
              </span>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Layered Portrait Composition with Bottle Green Panel & Vermillion Brush Strokes */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-6 lg:py-4">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5]">
              {/* Bottle-Green Rectangular Background Panel */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { opacity: 0, scaleY: 0.85, y: 18 }}
                animate={{ opacity: 1, scaleY: 1, y: 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.8, delay: 0.1, ease: EASE_EDITORIAL }
                }
                className="absolute top-6 right-0 bottom-0 left-8 sm:left-10 bg-[#0F3F2B] origin-bottom"
              />

              {/* Subtle Cloud-like Organic Cream Echo Behind Right Edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 220 220"
                className="pointer-events-none absolute -top-6 -left-6 w-36 h-36 text-[#E83B2B]/15 animate-float-slow"
              >
                <path
                  fill="currentColor"
                  d="M112,24 C156,18 196,52 198,98 C200,148 164,192 114,194 C64,196 24,158 26,108 C28,62 66,30 112,24 Z"
                />
              </svg>

              {/* Artistic Vermillion Brush Strokes Behind Portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 500"
                fill="none"
                className="pointer-events-none absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] z-10"
              >
                <motion.path
                  d="M28 118 C 110 54, 240 42, 368 92"
                  stroke="#E83B2B"
                  strokeWidth="12"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.9 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 1.0, delay: 0.25, ease: EASE_EDITORIAL }
                  }
                />
                <motion.path
                  d="M348 345 C 388 378, 392 435, 315 462 C 258 482, 175 468, 128 456"
                  stroke="#E83B2B"
                  strokeWidth="8"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.85 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.95, delay: 0.45, ease: EASE_EDITORIAL }
                  }
                />
              </svg>

              {/* Secondary Faded Portrait Visual Echo */}
              {!portraitFailed && (
                <motion.div
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 0.14, x: 0 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.9, delay: 0.28, ease: EASE_EDITORIAL }
                  }
                  className="hidden sm:block absolute top-9 -left-4 w-[76%] h-[82%] overflow-hidden pointer-events-none border border-[#0F3F2B]/15 mix-blend-multiply"
                >
                  <img
                    src={imgSrc}
                    alt=""
                    onError={handleImageError}
                    className="w-full h-full object-cover object-[51%_20%] grayscale contrast-125"
                  />
                </motion.div>
              )}

              {/* Primary Real Photograph Portrait Container */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.85, delay: 0.2, ease: EASE_EDITORIAL }
                }
                className="relative z-20 w-[88%] h-[88%] overflow-hidden border border-[#0F3F2B]/20 bg-[#0F3F2B] shadow-[0_28px_60px_rgba(15,63,43,0.22)]"
              >
                {!portraitFailed ? (
                  <img
                    src={imgSrc}
                    alt={`${portfolioData.profile.fullName} portrait`}
                    onError={handleImageError}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[51%_22%] transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F3F2B] text-[#EFE7DA] p-6 text-center">
                    <span className="font-editorial text-5xl italic">ASN</span>
                    <span className="text-xs tracking-[0.14em] uppercase mt-2 text-[#EFE7DA]/75">
                      {portfolioData.profile.fullName}
                    </span>
                  </div>
                )}

                {/* Crisp Editorial Caption Strip at Bottom Edge of Portrait */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082217]/95 via-[#082217]/75 to-transparent px-5 pt-14 pb-4 flex items-end justify-between text-[#EFE7DA]">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EFE7DA]/80">
                      B.TECH CSE · AI &amp; ML
                    </p>
                    <p className="font-editorial text-xl leading-tight mt-0.5">
                      {portfolioData.profile.fullName}
                    </p>
                  </div>
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[#E83B2B] font-medium">
                    AGE {portfolioData.profile.age}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Information Strip + Scroll Indicator */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            prefersReducedMotion ? { duration: 0 } : { duration: 0.6, delay: 0.42 }
          }
          className="border-t border-[#0F3F2B]/15 py-5 flex flex-wrap items-center justify-between gap-4 text-xs"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[#0F3F2B]/75">
            <span>
              <strong className="font-semibold text-[#0F3F2B]">Institution:</strong>{' '}
              {portfolioData.profile.institution}
            </span>
            <span aria-hidden="true" className="text-[#E83B2B]">
              ·
            </span>
            <span>
              <strong className="font-semibold text-[#0F3F2B]">Hackathons:</strong>{' '}
              01 Verified (PromptWars × DevLinkHub)
            </span>
            <span aria-hidden="true" className="text-[#E83B2B]">
              ·
            </span>
            <span>
              <strong className="font-semibold text-[#0F3F2B]">Vision:</strong> CHAKRAVYUH
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="Scroll to About section"
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#0F3F2B] hover:text-[#E83B2B] transition-colors cursor-pointer ml-auto"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E83B2B]" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
