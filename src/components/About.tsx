import { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [imgSrc, setImgSrc] = useState<string>(
    portfolioData.profile.portraitUrl || portfolioData.profile.portraitFallbackUrl,
  );
  const [imgFailed, setImgFailed] = useState(false);

  const handleImgError = () => {
    if (
      portfolioData.profile.portraitFallbackUrl &&
      imgSrc !== portfolioData.profile.portraitFallbackUrl
    ) {
      setImgSrc(portfolioData.profile.portraitFallbackUrl);
      return;
    }
    setImgFailed(true);
  };

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#EFE7DA] border-b border-[#0F3F2B]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-16 sm:space-y-24">
        {/* Chapter Header + Asymmetric Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Editorial Intro + Secondary Portrait Frame */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 space-y-8 lg:sticky lg:top-24"
          >
            <div className="space-y-4">
              <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#0F3F2B]/65">
                <span className="text-[#E83B2B] font-medium">01</span> · About Me
              </p>
              <h2 className="font-editorial font-semibold text-[clamp(2.6rem,4.5vw,4.15rem)] leading-[0.98] tracking-[-0.02em] text-[#0F3F2B] text-balance">
                Think Beyond Limits.{' '}
                <span className="italic font-medium text-[#0F3F2B]/85">
                  All-in-One AI Engineer.
                </span>{' '}
                <span className="text-[#E83B2B] block mt-1">Vision: CHAKRAVYUH.</span>
              </h2>
            </div>

            {/* Editorial Pull-Quote */}
            <blockquote className="pt-5 border-t border-[#0F3F2B]/15 space-y-2">
              <p className="font-editorial italic text-2xl sm:text-[26px] leading-[1.3] text-[#0F3F2B]">
                &ldquo;{portfolioData.about.mindset.closingStatement}&rdquo;
              </p>
              <footer className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/60">
                {portfolioData.profile.fullName} · {portfolioData.profile.age} Years Old
              </footer>
            </blockquote>

            {/* Secondary Editorial Portrait Composition */}
            <div className="relative max-w-[300px] pt-2">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 w-full h-full border border-[#E83B2B]/55 pointer-events-none"
              />
              <div className="relative aspect-[5/4] overflow-hidden bg-[#0F3F2B] border border-[#0F3F2B]/15">
                {!imgFailed ? (
                  <img
                    src={imgSrc}
                    alt={`${portfolioData.profile.fullName} editorial portrait`}
                    onError={handleImgError}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[51%_22%] transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#EFE7DA] font-editorial italic text-3xl">
                    Aaditya Singh Negi
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Narrative Biography & Structured Personal Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-10"
          >
            <div className="space-y-5">
              {portfolioData.about.paragraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={
                    idx === 0
                      ? 'font-editorial text-2xl sm:text-[27px] leading-[1.38] text-[#0F3F2B] font-medium'
                      : 'text-[15px] sm:text-base leading-[1.78] text-[#0F3F2B]/80 max-w-2xl'
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Clean Unboxed Focus Areas */}
            <div className="pt-6 border-t border-[#0F3F2B]/15 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium tracking-[0.06em] uppercase text-[#0F3F2B]/75">
              <span className="font-mono-tech text-[#E83B2B] font-semibold">Focus</span>
              {portfolioData.about.interests.map((interest) => (
                <span key={interest} className="inline-flex items-center gap-3">
                  <span aria-hidden="true" className="text-[#0F3F2B]/35">
                    ·
                  </span>
                  <span>{interest}</span>
                </span>
              ))}
            </div>

            {/* Structured Profile Details (Hairline Editorial Grid) */}
            <div className="border-t border-[#0F3F2B]/15 pt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Full Name
                </p>
                <p className="text-sm font-semibold text-[#0F3F2B] mt-1">
                  {portfolioData.profile.fullName}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Identity
                </p>
                <p className="text-sm text-[#0F3F2B]/80 mt-1">
                  Aspiring AI Engineer · Future Entrepreneur ({portfolioData.profile.age} yrs)
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Location
                </p>
                <p className="text-sm text-[#0F3F2B]/80 mt-1">
                  {portfolioData.profile.location}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Future Company Vision
                </p>
                <p className="text-sm font-semibold text-[#0F3F2B] mt-1">
                  CHAKRAVYUH · Next-Gen AI Solutions
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Email
                </p>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="text-sm text-[#0F3F2B] hover:text-[#E83B2B] transition-colors mt-1 inline-block break-all underline underline-offset-4 decoration-[#0F3F2B]/25 hover:decoration-[#E83B2B]"
                >
                  {portfolioData.profile.email}
                </a>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Profiles &amp; Projects
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-sm">
                  <a
                    href={portfolioData.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0F3F2B] hover:text-[#E83B2B] transition-colors underline underline-offset-4 decoration-[#0F3F2B]/25 hover:decoration-[#E83B2B]"
                  >
                    GitHub (@{portfolioData.profile.githubUsername})
                  </a>
                  <span className="text-[#0F3F2B]/40" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={portfolioData.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0F3F2B] hover:text-[#E83B2B] transition-colors underline underline-offset-4 decoration-[#0F3F2B]/25 hover:decoration-[#E83B2B]"
                  >
                    LinkedIn
                  </a>
                  <span className="text-[#0F3F2B]/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#0F3F2B]/70">Projects: Coming Soon</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottle-Green Editorial Feature Band: BEYOND ENGINEERING — CHAKRAVYUH */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="bg-[#0F3F2B] text-[#EFE7DA] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#E83B2B]">
              {portfolioData.about.beyondEngineering.title}
            </p>
            <h3 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[0.95] font-semibold tracking-[-0.02em] text-[#EFE7DA]">
              CHAKRAVYUH
            </h3>
            <p className="font-editorial italic text-xl text-[#EFE7DA]/80 pt-2">
              {portfolioData.about.mindset.closingSubtext}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 border-t lg:border-t-0 lg:border-l border-[#EFE7DA]/15 pt-6 lg:pt-0 lg:pl-10">
            {portfolioData.about.beyondEngineering.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph}
                className={
                  idx === 0
                    ? 'text-base sm:text-lg leading-[1.7] text-[#EFE7DA] font-medium'
                    : 'text-sm sm:text-[15px] leading-[1.75] text-[#EFE7DA]/80'
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Bottom Asymmetric Split: MY MINDSET + EDUCATION */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* MY MINDSET */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-baseline justify-between border-b border-[#0F3F2B]/15 pb-4">
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#0F3F2B]">
                My Mindset
              </h3>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#E83B2B]">
                05 Principles
              </span>
            </div>

            <ul className="divide-y divide-[#0F3F2B]/12">
              {portfolioData.about.mindset.items.map((item) => (
                <li
                  key={item.index}
                  className="py-4 sm:py-5 grid grid-cols-12 gap-4 items-baseline group"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono-tech text-xs text-[#E83B2B] font-medium tabular-nums">
                    {item.index}
                  </span>
                  <div className="col-span-10 sm:col-span-11 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <p className="sm:col-span-5 text-sm font-semibold text-[#0F3F2B] group-hover:text-[#E83B2B] transition-colors">
                      {item.title}
                    </p>
                    <p className="sm:col-span-7 text-sm text-[#0F3F2B]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* EDUCATION */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 bg-[#F6F0E6] border border-[#0F3F2B]/15 p-7 sm:p-9 space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#E83B2B] mb-2">
                  Education
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold leading-[1.15] text-[#0F3F2B]">
                  {portfolioData.profile.institution}
                </h3>
                <p className="text-xs sm:text-sm text-[#0F3F2B]/70 mt-2">
                  {portfolioData.profile.location}
                </p>
              </div>
              <div className="w-10 h-10 border border-[#0F3F2B]/20 flex items-center justify-center shrink-0 text-[#0F3F2B]">
                <GraduationCap className="w-5 h-5 text-[#E83B2B]" aria-hidden="true" />
              </div>
            </div>

            <div className="border-t border-[#0F3F2B]/15 pt-5 space-y-4">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Degree &amp; Specialization
                </p>
                <p className="text-sm font-medium text-[#0F3F2B] mt-1 leading-relaxed">
                  {portfolioData.profile.course}
                </p>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                  Identity &amp; Mission
                </p>
                <p className="text-sm text-[#0F3F2B]/80 mt-1">
                  {portfolioData.profile.academicYear}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
