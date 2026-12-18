import { useState } from 'react';
import { Code2, GraduationCap, Sparkles, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';
import { FloatingCloudPuff } from './SkyAtmosphere';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const [imgSrc, setImgSrc] = useState(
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
      id="about"
      className="scroll-mt-24 relative bg-[#EFE7DA] py-18 sm:py-24 overflow-hidden"
    >
      {/* Subtle Ambient Cloud Puffs */}
      <FloatingCloudPuff
        variant="day"
        className="absolute top-12 left-[-80px] w-[320px] opacity-75 animate-cloud-slow"
      />
      <FloatingCloudPuff
        variant="day"
        className="absolute bottom-24 right-[-70px] w-[340px] opacity-70 animate-cloud-reverse"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Centered Prototype Opening Beat */}
        <div className="relative max-w-3xl mx-auto text-center py-6">
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [-8, -4, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -left-8 lg:-left-20 bottom-6 w-12 h-12 rounded-2xl bg-[#0F3F2B] text-[#EFE7DA] items-center justify-center shadow-[0_14px_28px_rgba(15,63,43,0.18)] border border-[#EFE7DA]/15"
          >
            <Code2 className="w-5 h-5 text-[#E83B2B]" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 8, 0], rotate: [8, 4, 8] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex absolute -right-6 lg:-right-16 top-16 w-12 h-12 rounded-2xl bg-[#EFE7DA] text-[#0F3F2B] items-center justify-center shadow-[0_14px_28px_rgba(15,63,43,0.12)] border border-[#0F3F2B]/15"
          >
            <Terminal className="w-5 h-5 text-[#0F3F2B]" />
          </motion.div>

          <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#E83B2B] font-semibold mb-4">
            About Me · {portfolioData.profile.age} Years Old
          </p>

          <h2 className="font-display font-extrabold text-[clamp(2.5rem,5.5vw,4.4rem)] leading-[0.98] tracking-[-0.035em] text-[#0F3F2B] text-balance">
            Think beyond limits.
            <span className="block text-[#0F3F2B]/75">All-in-One AI Engineer.</span>
          </h2>

          <p className="mt-7 text-base sm:text-[18px] leading-[1.7] text-[#0F3F2B]/85 max-w-2xl mx-auto">
            {portfolioData.about.paragraphs[0]}
          </p>
        </div>

        {/* Editorial Biography + Real Portrait + Structured Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Real Portrait Frame & Quote */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_OUT }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-[#EFE7DA] p-3.5 rounded-3xl border border-[#0F3F2B]/15 shadow-[0_18px_45px_rgba(15,63,43,0.1)]">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#0F3F2B] relative">
                {!portraitFailed ? (
                  <img
                    src={imgSrc}
                    alt={`${portfolioData.profile.fullName} portrait`}
                    onError={handleImageError}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[51%_22%]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-[#0F3F2B] text-[#EFE7DA] font-display text-4xl font-bold">
                    ASN
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F3F2B]/95 via-[#0F3F2B]/65 to-transparent px-5 pt-12 pb-4 flex items-end justify-between text-[#EFE7DA]">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#EFE7DA]/75">
                      B.Tech CSE · AI &amp; ML
                    </p>
                    <p className="font-display text-lg font-semibold mt-0.5">
                      {portfolioData.profile.fullName}
                    </p>
                  </div>
                  <span className="font-mono-tech text-[11px] font-semibold text-[#E83B2B] bg-[#EFE7DA] px-2.5 py-0.5 rounded-full">
                    AGE {portfolioData.profile.age}
                  </span>
                </div>
              </div>
            </div>

            <blockquote className="bg-[#0F3F2B]/[0.04] rounded-2xl border border-[#0F3F2B]/15 p-6 shadow-[0_10px_28px_rgba(15,63,43,0.05)]">
              <p className="font-display text-xl font-semibold text-[#0F3F2B] leading-snug">
                “{portfolioData.about.mindset.closingStatement}”
              </p>
              <footer className="mt-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#0F3F2B]/65">
                {portfolioData.profile.fullName} · {portfolioData.profile.academicYear}
              </footer>
            </blockquote>
          </motion.div>

          {/* Right: Complete Biography, Focus & Key Facts */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-[#0F3F2B]/[0.03] rounded-3xl border border-[#0F3F2B]/15 p-7 sm:p-9 shadow-[0_14px_40px_rgba(15,63,43,0.06)] space-y-5">
              {portfolioData.about.paragraphs.slice(1).map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] sm:text-base leading-[1.78] text-[#0F3F2B]/85"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-[#0F3F2B]/12 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#0F3F2B]/75">
                <span className="font-mono-tech uppercase tracking-[0.14em] text-[#E83B2B] font-semibold">
                  Focus:
                </span>
                {portfolioData.about.interests.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true" className="text-[#E83B2B]">·</span>}
                    <span>{interest}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Structured Profile Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#0F3F2B]/[0.04] rounded-2xl border border-[#0F3F2B]/15 p-5">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/65">
                  Education
                </p>
                <div className="flex items-start gap-2.5 mt-2">
                  <GraduationCap className="w-4 h-4 text-[#E83B2B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display font-semibold text-sm text-[#0F3F2B]">
                      {portfolioData.profile.institution}
                    </p>
                    <p className="text-xs text-[#0F3F2B]/75 mt-1">{portfolioData.profile.course}</p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0F3F2B]/[0.04] rounded-2xl border border-[#0F3F2B]/15 p-5">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/65">
                  Location &amp; Contact
                </p>
                <p className="font-medium text-sm text-[#0F3F2B] mt-2">
                  {portfolioData.profile.location}
                </p>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="inline-block mt-1.5 text-xs font-medium text-[#0F3F2B] hover:text-[#E83B2B] underline underline-offset-4 transition-colors"
                >
                  {portfolioData.profile.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Beyond Engineering — CHAKRAVYUH Vision Spread + My Mindset */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-[#0F3F2B] text-[#EFE7DA] rounded-3xl p-8 sm:p-10 flex flex-col justify-between shadow-[0_20px_50px_rgba(15,63,43,0.18)]">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#E83B2B]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{portfolioData.about.beyondEngineering.title}</span>
              </div>
              <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#EFE7DA]">
                CHAKRAVYUH
              </h3>
              <div className="space-y-3 pt-2 text-sm sm:text-[15px] leading-relaxed text-[#EFE7DA]/85">
                {portfolioData.about.beyondEngineering.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
            <p className="mt-6 pt-5 border-t border-[#EFE7DA]/15 text-xs text-[#EFE7DA]/70">
              {portfolioData.about.mindset.closingSubtext}
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#0F3F2B]/[0.04] rounded-3xl border border-[#0F3F2B]/15 p-8 sm:p-10 shadow-[0_14px_40px_rgba(15,63,43,0.06)]">
            <div className="flex items-center justify-between pb-4 border-b border-[#0F3F2B]/12">
              <h3 className="font-display font-bold text-2xl text-[#0F3F2B]">
                My Mindset
              </h3>
              <span className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#0F3F2B]/65">
                05 Principles
              </span>
            </div>

            <ol className="divide-y divide-[#0F3F2B]/12 mt-2">
              {portfolioData.about.mindset.items.map((item) => (
                <li key={item.index} className="py-4 flex items-start gap-4">
                  <span className="font-mono-tech text-xs font-semibold text-[#E83B2B] pt-0.5 tabular-nums">
                    {item.index}
                  </span>
                  <div>
                    <p className="font-display font-semibold text-base text-[#0F3F2B]">
                      {item.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#0F3F2B]/75 mt-0.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
