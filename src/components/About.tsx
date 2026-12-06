import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#242424] bg-[#050505]"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424] grid grid-cols-1 lg:grid-cols-12">
        {/* Left Asymmetric Editorial Column */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5 p-6 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#242424] flex flex-col justify-between gap-10"
        >
          <div className="space-y-8">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
                <span className="text-[#E50935]">01</span> / ABOUT ME
              </p>
              <h2 className="font-display text-[clamp(3rem,5vw,4.75rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
                {portfolioData.about.headingLines.map((line, i) => (
                  <span key={line} className="block">
                    {i === 1 ? (
                      <span className="text-[#A0A0A0]">{line}</span>
                    ) : i === 2 ? (
                      <span className="text-[#E50935]">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h2>
            </div>

            {/* MY MINDSET Pillars */}
            <div className="border-t border-[#242424] pt-6 space-y-4">
              <p className="font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#E50935]">
                {portfolioData.about.mindset.title}
              </p>
              <ul className="space-y-3.5">
                {portfolioData.about.mindset.items.map((item) => (
                  <li
                    key={item.index}
                    className="flex items-start gap-3 border-b border-[#242424]/70 pb-3 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#E50935] mt-1 shrink-0">
                      {item.index}
                    </span>
                    <div>
                      <p className="text-xs sm:text-[13px] font-semibold text-white uppercase tracking-wide">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#A0A0A0] mt-0.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="font-mono-tech text-[11px] tracking-[0.08em] text-white pt-2 border-t border-[#242424]">
                &ldquo;{portfolioData.about.mindset.closingStatement}&rdquo;
              </p>
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-[#242424] pt-6">
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                PROFILE IDENTITY
              </p>
              <p className="font-display text-2xl tracking-wide text-white mt-1">
                {portfolioData.profile.fullName.toUpperCase()}
              </p>
              <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#A0A0A0] mt-1">
                18 YRS · B.TECH CSE (AI &amp; ML) · BHOPAL, INDIA
              </p>
            </div>
            <span
              aria-hidden="true"
              className="font-display text-[5.5rem] leading-none text-[#101010] select-none [-webkit-text-stroke:1px_#242424]"
            >
              01
            </span>
          </div>
        </motion.div>

        {/* Right Biography, Vision (CHAKRAVYUH), Education & Abstract Tech Visual */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="lg:col-span-7 flex flex-col justify-between"
        >
          {/* Biography & Complete Personal Identity */}
          <div className="p-6 sm:p-10 lg:p-12 space-y-5 border-b border-[#242424]">
            <div className="space-y-4">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-sm sm:text-[15px] leading-relaxed max-w-2xl ${
                    index === 0 ? 'text-white font-medium' : 'text-[#A0A0A0]'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Structured Profile Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#242424]">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  FULL NAME
                </p>
                <p className="text-xs sm:text-sm text-white font-medium mt-1">
                  {portfolioData.profile.fullName}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  IDENTITY
                </p>
                <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1">
                  Aspiring AI Engineer · Future Entrepreneur ({portfolioData.profile.age} yrs)
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  LOCATION
                </p>
                <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1">
                  {portfolioData.profile.location}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  FUTURE COMPANY VISION
                </p>
                <p className="text-xs sm:text-sm text-white font-medium mt-1">
                  CHAKRAVYUH · Next-Gen AI Solutions
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  EMAIL
                </p>
                <a
                  href={`mailto:${portfolioData.profile.email}`}
                  className="text-xs sm:text-sm text-[#A0A0A0] hover:text-[#E50935] transition-colors mt-1 inline-block break-all"
                >
                  {portfolioData.profile.email}
                </a>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  PROFILES &amp; PROJECTS
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm">
                  <a
                    href={portfolioData.profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#E50935] transition-colors"
                  >
                    GitHub (@{portfolioData.profile.githubUsername})
                  </a>
                  <span className="text-[#656565]" aria-hidden="true">·</span>
                  <a
                    href={portfolioData.profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#E50935] transition-colors"
                  >
                    LinkedIn
                  </a>
                  <span className="text-[#656565]" aria-hidden="true">·</span>
                  <span className="text-[#A0A0A0]">Projects: Coming Soon</span>
                </div>
              </div>
            </div>

            {/* Interests Metadata Line (Zero-pill discipline) */}
            <div className="pt-4 border-t border-[#242424] flex flex-wrap items-center gap-x-3 gap-y-2 font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#A0A0A0]">
              <span className="text-[#E50935]">FOCUS</span>
              {portfolioData.about.interests.map((interest) => (
                <span key={interest} className="inline-flex items-center gap-3">
                  <span className="text-[#656565]" aria-hidden="true">
                    ·
                  </span>
                  <span>{interest}</span>
                </span>
              ))}
            </div>
          </div>

          {/* BEYOND ENGINEERING — CHAKRAVYUH Vision */}
          <div className="p-6 sm:p-10 lg:p-12 space-y-4 border-b border-[#242424] bg-[#070707]">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#E50935]">
                {portfolioData.about.beyondEngineering.title}
              </p>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-white border border-[#242424] px-2.5 py-1">
                CHAKRAVYUH
              </span>
            </div>

            <div className="space-y-3">
              {portfolioData.about.beyondEngineering.paragraphs.map((paragraph, idx) => (
                <p
                  key={paragraph}
                  className={`text-sm leading-relaxed max-w-2xl ${
                    idx === 0 ? 'text-white font-medium' : 'text-[#A0A0A0]'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="text-xs sm:text-[13px] font-mono-tech text-[#A0A0A0] pt-3 border-t border-[#242424]">
              {portfolioData.about.mindset.closingSubtext}
            </p>
          </div>

          {/* Education Card + Minimal Abstract Tech Illustration */}
          <div className="grid grid-cols-1 md:grid-cols-12 bg-[#0A0A0A]">
            <div className="md:col-span-8 p-6 sm:p-8 border-b md:border-b-0 md:border-r border-[#242424] flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E50935] mb-2">
                    EDUCATION
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-white leading-tight uppercase">
                    {portfolioData.profile.institution}
                  </h3>
                  <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#A0A0A0] mt-2">
                    {portfolioData.profile.location}
                  </p>
                </div>
                <div className="w-10 h-10 border border-[#242424] bg-[#101010] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-[#E50935]" aria-hidden="true" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#242424]">
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                    DEGREE &amp; SPECIALIZATION
                  </p>
                  <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1">
                    {portfolioData.profile.course}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                    IDENTITY &amp; MISSION
                  </p>
                  <p className="text-xs sm:text-sm text-[#A0A0A0] mt-1">
                    {portfolioData.profile.academicYear}
                  </p>
                </div>
              </div>
            </div>

            {/* Minimal Abstract Technology Vector Panel */}
            <div className="md:col-span-4 p-6 flex items-center justify-center bg-[#050505]">
              <svg
                viewBox="0 0 180 140"
                className="w-full max-w-[170px] h-auto"
                aria-hidden="true"
              >
                <rect
                  x="15"
                  y="15"
                  width="150"
                  height="110"
                  fill="none"
                  stroke="#242424"
                  strokeWidth="1"
                />
                <circle
                  cx="90"
                  cy="70"
                  r="38"
                  fill="none"
                  stroke="#242424"
                  strokeDasharray="3 4"
                  strokeWidth="1"
                />
                <circle
                  cx="90"
                  cy="70"
                  r="22"
                  fill="none"
                  stroke="#E50935"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                />
                <path
                  d="M35 70 H68 M112 70 H145 M90 25 V48 M90 92 V115"
                  stroke="#656565"
                  strokeWidth="1"
                />
                <rect x="86" y="66" width="8" height="8" fill="#E50935" />
                <circle cx="35" cy="70" r="2.5" fill="#FFFFFF" />
                <circle cx="145" cy="70" r="2.5" fill="#FFFFFF" />
                <circle cx="90" cy="25" r="2.5" fill="#A0A0A0" />
                <circle cx="90" cy="115" r="2.5" fill="#A0A0A0" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
