import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Calendar,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  RefreshCw,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type HackathonMilestone } from '../data/portfolioData';
import { formatMilestoneDisplay } from '../utils/portfolioLogic';

interface GitHubPublicProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function MilestonesAndProfiles() {
  const prefersReducedMotion = useReducedMotion();
  const [githubProfile, setGithubProfile] = useState<GitHubPublicProfile | null>(null);
  const [githubStatus, setGithubStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [activeCertificate, setActiveCertificate] = useState<HackathonMilestone | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubProfile() {
      setGithubStatus('loading');
      try {
        const res = await fetch(
          `https://api.github.com/users/${portfolioData.profile.githubUsername}`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          },
        );
        if (!res.ok) {
          setGithubStatus('unavailable');
          return;
        }
        const data = (await res.json()) as GitHubPublicProfile;
        setGithubProfile(data);
        setGithubStatus('ready');
      } catch {
        if (!controller.signal.aborted) {
          setGithubStatus('unavailable');
        }
      }
    }

    loadGitHubProfile();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!activeCertificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCertificate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCertificate]);

  return (
    <section
      id="milestones"
      className="scroll-mt-20 bg-[#EFE7DA] border-b border-[#0F3F2B]/15"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-14">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#0F3F2B]/15 pb-8">
          <div className="lg:col-span-8 space-y-3">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#0F3F2B]/65">
              <span className="text-[#E83B2B] font-medium">06</span> · Milestones &amp; Hackathons
            </p>
            <h2 className="font-editorial font-semibold text-[clamp(2.6rem,4.8vw,4.4rem)] leading-[0.96] tracking-[-0.02em] text-[#0F3F2B] text-balance">
              Learning. Building.{' '}
              <span className="italic font-medium text-[#E83B2B]">Improving.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="text-xs sm:text-sm text-[#0F3F2B]/70 max-w-sm lg:ml-auto">
              Honest progress metrics — exact counts appear here only as milestones are verified.
            </p>
          </div>
        </div>

        {/* Minimalist Editorial Statistics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#0F3F2B]/15 border border-[#0F3F2B]/15">
          {portfolioData.milestones.stats.map((stat) => {
            const display = formatMilestoneDisplay(stat);
            return (
              <div
                key={stat.id}
                className="bg-[#F6F0E6] p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#0F3F2B]/60">
                  {stat.label}
                </p>
                <p
                  className={`font-editorial leading-none ${
                    display.isNumeric
                      ? 'text-6xl sm:text-7xl font-semibold text-[#0F3F2B] tabular-nums'
                      : 'text-3xl sm:text-4xl italic text-[#0F3F2B]/75'
                  }`}
                >
                  {display.primary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Verified Hackathons & Certificates Feature */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="border border-[#0F3F2B]/20 bg-[#F6F0E6]"
        >
          <div className="px-6 sm:px-10 py-4 border-b border-[#0F3F2B]/15 bg-[#0F3F2B] text-[#EFE7DA] flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#EFE7DA]">
              <Award className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />
              Hackathon Participation &amp; Certificates
            </span>
            <span className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#EFE7DA]/75">
              Verified Record · {String(portfolioData.milestones.hackathons.length).padStart(2, '0')} Event
            </span>
          </div>

          <div className="divide-y divide-[#0F3F2B]/15">
            {portfolioData.milestones.hackathons.map((hackathon) => (
              <article
                key={hackathon.id}
                className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Column: Event Metadata & Certificate ID */}
                <div className="lg:col-span-4 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-4xl font-semibold text-[#E83B2B] leading-none">
                      {hackathon.index}
                    </span>
                    <span className="h-px flex-1 bg-[#0F3F2B]/20" aria-hidden="true" />
                    <span className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/70">
                      {hackathon.format}
                    </span>
                  </div>

                  <div className="border border-[#0F3F2B]/15 bg-[#EFE7DA] divide-y divide-[#0F3F2B]/12">
                    <div className="px-4 py-3 flex items-center gap-3">
                      <Calendar className="w-4 h-4 text-[#E83B2B] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                          Date Held
                        </p>
                        <p className="text-xs font-medium text-[#0F3F2B] mt-0.5">
                          {hackathon.date}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#E83B2B] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                          Venue
                        </p>
                        <p className="text-xs font-medium text-[#0F3F2B] mt-0.5">
                          {hackathon.location}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 flex items-center gap-3">
                      <FileText className="w-4 h-4 text-[#E83B2B] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                          Certificate ID
                        </p>
                        <p className="font-mono-tech text-xs font-medium text-[#0F3F2B] mt-0.5">
                          {hackathon.certificateId}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Title, Description, Partners & Actions */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B] mb-2">
                      {hackathon.role}
                    </p>
                    <h3 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#0F3F2B] leading-[1.02]">
                      {hackathon.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#0F3F2B]/80 mt-4 leading-relaxed max-w-2xl">
                      {hackathon.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#0F3F2B]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55 mb-1">
                        Organizing Partners
                      </p>
                      <p className="text-xs text-[#0F3F2B]/75 leading-relaxed">
                        {hackathon.partners.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(hackathon)}
                        className="inline-flex items-center justify-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>VIEW CERTIFICATE</span>
                      </button>

                      <a
                        href={hackathon.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-[#0F3F2B]/25 hover:border-[#E83B2B] bg-[#EFE7DA] text-[#0F3F2B] px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase transition-colors whitespace-nowrap"
                      >
                        <span>OPEN PDF</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E83B2B]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Dedicated Profiles + Live Public GitHub Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#0F3F2B]/18 bg-[#F6F0E6]">
          {/* Left: Profile Link Rows */}
          <div className="lg:col-span-7 divide-y divide-[#0F3F2B]/15 border-b lg:border-b-0 lg:border-r border-[#0F3F2B]/15">
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-6 sm:px-9 sm:py-7 hover:bg-[#EFE7DA] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border border-[#0F3F2B]/20 group-hover:border-[#E83B2B] flex items-center justify-center shrink-0 transition-colors">
                  <Github
                    className="w-4 h-4 text-[#0F3F2B] group-hover:text-[#E83B2B] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                    GitHub
                  </p>
                  <p className="font-editorial text-2xl font-semibold text-[#0F3F2B] truncate">
                    github.com/{portfolioData.profile.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#0F3F2B]/45 group-hover:text-[#E83B2B] shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-6 sm:px-9 sm:py-7 hover:bg-[#EFE7DA] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border border-[#0F3F2B]/20 group-hover:border-[#E83B2B] flex items-center justify-center shrink-0 transition-colors">
                  <Linkedin
                    className="w-4 h-4 text-[#0F3F2B] group-hover:text-[#E83B2B] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                    LinkedIn
                  </p>
                  <p className="font-editorial text-2xl font-semibold text-[#0F3F2B] truncate">
                    Aaditya Singh Negi
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#0F3F2B]/45 group-hover:text-[#E83B2B] shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="group flex items-center justify-between gap-4 p-6 sm:px-9 sm:py-7 hover:bg-[#EFE7DA] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border border-[#0F3F2B]/20 group-hover:border-[#E83B2B] flex items-center justify-center shrink-0 transition-colors">
                  <Mail
                    className="w-4 h-4 text-[#0F3F2B] group-hover:text-[#E83B2B] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#0F3F2B]/55">
                    Direct Email
                  </p>
                  <p className="text-sm font-medium text-[#0F3F2B] truncate">
                    {portfolioData.profile.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="w-5 h-5 text-[#0F3F2B]/45 group-hover:text-[#E83B2B] shrink-0 transition-colors"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Right: Live Optional GitHub Widget */}
          <div className="lg:col-span-5 p-6 sm:p-9 bg-[#0F3F2B] text-[#EFE7DA] flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E83B2B]">
                GitHub Profile Feed
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#EFE7DA]/65">
                @{portfolioData.profile.githubUsername}
              </span>
            </div>

            {githubStatus === 'loading' && (
              <div className="py-6 flex items-center gap-3 text-xs font-mono-tech text-[#EFE7DA]/80">
                <RefreshCw className="w-4 h-4 animate-spin text-[#E83B2B]" aria-hidden="true" />
                <span>Loading public GitHub profile...</span>
              </div>
            )}

            {githubStatus === 'ready' && githubProfile && (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={githubProfile.avatar_url}
                    alt={`${githubProfile.login} GitHub avatar`}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 border border-[#EFE7DA]/25 object-cover bg-[#09291c]"
                  />
                  <div>
                    <p className="font-editorial text-2xl font-semibold text-[#EFE7DA]">
                      {githubProfile.name || githubProfile.login}
                    </p>
                    <p className="font-mono-tech text-xs text-[#EFE7DA]/70">
                      @{githubProfile.login}
                    </p>
                  </div>
                </div>

                {githubProfile.bio && (
                  <p className="text-xs sm:text-sm text-[#EFE7DA]/80 leading-relaxed">
                    {githubProfile.bio}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#EFE7DA]/15">
                  <div>
                    <p className="font-mono-tech text-[10px] text-[#EFE7DA]/60 uppercase">
                      Public Repos
                    </p>
                    <p className="font-editorial text-4xl font-semibold text-[#EFE7DA] tabular-nums mt-1">
                      {String(githubProfile.public_repos).padStart(2, '0')}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] text-[#EFE7DA]/60 uppercase">
                      Followers
                    </p>
                    <p className="font-editorial text-4xl font-semibold text-[#EFE7DA] tabular-nums mt-1">
                      {String(githubProfile.followers).padStart(2, '0')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {githubStatus === 'unavailable' && (
              <div className="border border-[#EFE7DA]/20 bg-[#09291c] p-5 space-y-2">
                <p className="font-mono-tech text-xs text-[#EFE7DA] uppercase">
                  GitHub Profile Available Directly
                </p>
                <p className="text-xs text-[#EFE7DA]/75 leading-relaxed">
                  Live GitHub API preview is temporarily unavailable. Visit Aaditya&apos;s public GitHub profile directly using the link below.
                </p>
              </div>
            )}

            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between border border-[#EFE7DA]/25 hover:border-[#E83B2B] bg-[#09291c] px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-[#EFE7DA] transition-colors"
            >
              <span>Open GitHub Profile</span>
              <ArrowUpRight className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Accessible Certificate Preview Modal */}
      {activeCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#09291c]/80 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="w-full max-w-4xl border border-[#0F3F2B]/25 bg-[#EFE7DA] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-[#0F3F2B]/15 bg-[#0F3F2B] text-[#EFE7DA] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E83B2B]">
                  Certificate · {activeCertificate.certificateId}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-semibold text-[#EFE7DA] truncate"
                >
                  {activeCertificate.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeCertificate.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#EFE7DA]/25 hover:border-[#E83B2B] px-3 py-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA] transition-colors"
                >
                  <span>New Tab</span>
                  <ExternalLink className="w-3 h-3 text-[#E83B2B]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#EFE7DA]/25 hover:border-[#E83B2B] text-[#EFE7DA] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 bg-[#EFE7DA] overflow-y-auto space-y-6">
              <div className="border border-[#0F3F2B]/20 bg-[#F6F0E6] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0F3F2B]/15 pb-4">
                  <span className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B] font-medium">
                    Certificate of Participation
                  </span>
                  <span className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#0F3F2B]/70">
                    ID · {activeCertificate.certificateId}
                  </span>
                </div>

                <div className="space-y-3 text-center py-2">
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#0F3F2B]/55">
                    This Certificate Is Awarded To
                  </p>
                  <p className="font-editorial text-4xl sm:text-6xl font-semibold text-[#0F3F2B]">
                    {portfolioData.profile.fullName}
                  </p>
                  <p className="text-sm sm:text-base text-[#0F3F2B]/80 leading-relaxed max-w-2xl mx-auto pt-2">
                    {activeCertificate.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#0F3F2B]/15 border border-[#0F3F2B]/15">
                  <div className="bg-[#EFE7DA] p-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                      Event Format
                    </p>
                    <p className="text-xs font-medium text-[#0F3F2B] mt-1">
                      {activeCertificate.format}
                    </p>
                  </div>
                  <div className="bg-[#EFE7DA] p-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                      Date
                    </p>
                    <p className="text-xs font-medium text-[#0F3F2B] mt-1">
                      {activeCertificate.date}
                    </p>
                  </div>
                  <div className="bg-[#EFE7DA] p-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                      Location
                    </p>
                    <p className="text-xs font-medium text-[#0F3F2B] mt-1">
                      {activeCertificate.location}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#0F3F2B]/15 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#0F3F2B]/55">
                      Partners
                    </p>
                    <p className="text-xs text-[#0F3F2B]/75 mt-1">
                      {activeCertificate.partners.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={activeCertificate.certificateUrl}
                      download="Aaditya_Singh_Negi_PromptWars_CERT-2026-0006.pdf"
                      className="inline-flex items-center justify-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download PDF</span>
                    </a>
                    <a
                      href={activeCertificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[#0F3F2B]/25 hover:border-[#E83B2B] bg-[#EFE7DA] text-[#0F3F2B] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
                    >
                      <span>Open PDF</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#E83B2B]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
