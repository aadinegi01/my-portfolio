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

export function MilestonesAndProfiles() {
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
      className="scroll-mt-16 border-b border-[#242424] bg-[#0A0A0A]"
    >
      <div className="max-w-[1380px] mx-auto border-x border-[#242424]">
        {/* Section Header */}
        <div className="p-6 sm:p-10 lg:p-12 border-b border-[#242424] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[11px] tracking-[0.18em] uppercase text-[#A0A0A0] mb-4">
              <span className="text-[#E50935]">06</span> / MILESTONES &amp; HACKATHONS
            </p>
            <h2 className="font-display text-[clamp(3.1rem,5.5vw,5.25rem)] leading-[0.9] tracking-[0.02em] text-white uppercase">
              {portfolioData.milestones.headingLines[0]}
            </h2>
          </div>

          <p className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#656565] max-w-sm">
            Honest progress metrics — exact counts appear here only as milestones are verified.
          </p>
        </div>

        {/* Minimalist Statistics Strip (No Fake Numbers) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#242424] border-b border-[#242424]">
          {portfolioData.milestones.stats.map((stat) => {
            const display = formatMilestoneDisplay(stat);
            return (
              <div key={stat.id} className="bg-[#050505] p-6 sm:p-8 flex flex-col justify-between gap-6">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                  {stat.label}
                </p>
                <p
                  className={`font-display leading-none tracking-wide ${
                    display.isNumeric
                      ? 'text-6xl sm:text-7xl text-white tabular-nums'
                      : 'text-3xl sm:text-4xl text-[#A0A0A0]'
                  }`}
                >
                  {display.primary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Verified Hackathons & Certificates */}
        <div className="border-b border-[#242424] bg-[#050505]">
          <div className="px-6 sm:px-10 lg:px-12 py-4 border-b border-[#242424] bg-[#0A0A0A] flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935]">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              HACKATHON PARTICIPATION &amp; CERTIFICATES
            </span>
            <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#656565]">
              VERIFIED RECORD · {String(portfolioData.milestones.hackathons.length).padStart(2, '0')} EVENT
            </span>
          </div>

          <div className="divide-y divide-[#242424]">
            {portfolioData.milestones.hackathons.map((hackathon) => (
              <article
                key={hackathon.id}
                className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                {/* Left Column: Event Meta & Certificate ID */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-3xl text-[#E50935] leading-none">
                      {hackathon.index}
                    </span>
                    <span className="h-px flex-1 bg-[#242424]" aria-hidden="true" />
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A0A0A0]">
                      {hackathon.format}
                    </span>
                  </div>

                  <div className="border border-[#242424] bg-[#0A0A0A] divide-y divide-[#242424]">
                    <div className="px-4 py-3 flex items-center gap-3">
                      <Calendar className="w-3.5 h-3.5 text-[#E50935] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                          DATE HELD
                        </p>
                        <p className="font-mono-tech text-xs text-white mt-0.5">
                          {hackathon.date}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 flex items-center gap-3">
                      <MapPin className="w-3.5 h-3.5 text-[#E50935] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                          VENUE
                        </p>
                        <p className="font-mono-tech text-xs text-white mt-0.5">
                          {hackathon.location}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 py-3 flex items-center gap-3">
                      <FileText className="w-3.5 h-3.5 text-[#E50935] shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                          CERTIFICATE ID
                        </p>
                        <p className="font-mono-tech text-xs text-white mt-0.5">
                          {hackathon.certificateId}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Title, Summary, Partners & Actions */}
                <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935] mb-2">
                      {hackathon.role}
                    </p>
                    <h3 className="font-display text-3xl sm:text-5xl tracking-[0.02em] text-white uppercase leading-[0.95]">
                      {hackathon.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A0A0A0] mt-4 leading-relaxed max-w-2xl">
                      {hackathon.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565] mb-1">
                        ORGANIZING PARTNERS
                      </p>
                      <p className="font-mono-tech text-[11px] text-[#A0A0A0] leading-relaxed">
                        {hackathon.partners.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(hackathon)}
                        className="inline-flex items-center justify-center gap-2 bg-[#E50935] hover:bg-[#c8072d] text-white px-5 py-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase transition-colors cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>VIEW CERTIFICATE</span>
                      </button>

                      <a
                        href={hackathon.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 border border-[#242424] hover:border-[#E50935] bg-[#0A0A0A] text-white px-5 py-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase transition-colors"
                      >
                        <span>OPEN PDF</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#E50935]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dedicated Profiles + Live Public GitHub Widget */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Profile Link Rows */}
          <div className="lg:col-span-7 divide-y divide-[#242424] border-b lg:border-b-0 lg:border-r border-[#242424]">
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-6 sm:px-10 sm:py-7 bg-[#050505] hover:bg-[#101010] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border border-[#242424] group-hover:border-[#E50935] flex items-center justify-center shrink-0 transition-colors">
                  <Github className="w-4 h-4 text-white group-hover:text-[#E50935] transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                    GITHUB
                  </p>
                  <p className="font-display text-2xl tracking-wide text-white truncate">
                    github.com/{portfolioData.profile.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#656565] group-hover:text-[#E50935] shrink-0 transition-colors" aria-hidden="true" />
            </a>

            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-6 sm:px-10 sm:py-7 bg-[#050505] hover:bg-[#101010] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border border-[#242424] group-hover:border-[#E50935] flex items-center justify-center shrink-0 transition-colors">
                  <Linkedin className="w-4 h-4 text-white group-hover:text-[#E50935] transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                    LINKEDIN
                  </p>
                  <p className="font-display text-2xl tracking-wide text-white truncate">
                    AADITYA SINGH NEGI
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#656565] group-hover:text-[#E50935] shrink-0 transition-colors" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="group flex items-center justify-between gap-4 p-6 sm:px-10 sm:py-7 bg-[#050505] hover:bg-[#101010] transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 border border-[#242424] group-hover:border-[#E50935] flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-white group-hover:text-[#E50935] transition-colors" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#656565]">
                    DIRECT EMAIL
                  </p>
                  <p className="font-mono-tech text-xs sm:text-sm text-white truncate">
                    {portfolioData.profile.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#656565] group-hover:text-[#E50935] shrink-0 transition-colors" aria-hidden="true" />
            </a>
          </div>

          {/* Right: Live Optional GitHub Widget */}
          <div className="lg:col-span-5 p-6 sm:p-10 bg-[#0A0A0A] flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935]">
                GITHUB PROFILE FEED
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#656565]">
                @{portfolioData.profile.githubUsername}
              </span>
            </div>

            {githubStatus === 'loading' && (
              <div className="py-6 flex items-center gap-3 text-xs font-mono-tech text-[#A0A0A0]">
                <RefreshCw className="w-4 h-4 animate-spin text-[#E50935]" aria-hidden="true" />
                <span>LOADING PUBLIC GITHUB PROFILE...</span>
              </div>
            )}

            {githubStatus === 'ready' && githubProfile && (
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <img
                    src={githubProfile.avatar_url}
                    alt={`${githubProfile.login} GitHub avatar`}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 border border-[#242424] object-cover bg-[#050505]"
                  />
                  <div>
                    <p className="font-display text-2xl tracking-wide text-white uppercase">
                      {githubProfile.name || githubProfile.login}
                    </p>
                    <p className="font-mono-tech text-xs text-[#A0A0A0]">
                      @{githubProfile.login}
                    </p>
                  </div>
                </div>

                {githubProfile.bio && (
                  <p className="text-xs sm:text-sm text-[#A0A0A0] leading-relaxed">
                    {githubProfile.bio}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#242424]">
                  <div>
                    <p className="font-mono-tech text-[10px] text-[#656565] uppercase">
                      PUBLIC REPOS
                    </p>
                    <p className="font-display text-3xl text-white tabular-nums mt-1">
                      {String(githubProfile.public_repos).padStart(2, '0')}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] text-[#656565] uppercase">
                      FOLLOWERS
                    </p>
                    <p className="font-display text-3xl text-white tabular-nums mt-1">
                      {String(githubProfile.followers).padStart(2, '0')}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {githubStatus === 'unavailable' && (
              <div className="border border-[#242424] bg-[#050505] p-5 space-y-2">
                <p className="font-mono-tech text-xs text-white uppercase">
                  GITHUB PROFILE AVAILABLE DIRECTLY
                </p>
                <p className="text-xs text-[#A0A0A0] leading-relaxed">
                  Live GitHub API preview is temporarily unavailable. Visit Aaditya&apos;s public GitHub profile directly using the link below.
                </p>
              </div>
            )}

            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between border border-[#242424] hover:border-[#E50935] bg-[#050505] px-4 py-3 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-white transition-colors"
            >
              <span>OPEN GITHUB PROFILE</span>
              <ArrowUpRight className="w-4 h-4 text-[#E50935]" aria-hidden="true" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="w-full max-w-4xl border border-[#242424] bg-[#050505] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#242424] bg-[#0A0A0A] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935]">
                  CERTIFICATE · {activeCertificate.certificateId}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="font-display text-2xl sm:text-3xl tracking-wide text-white uppercase truncate"
                >
                  {activeCertificate.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeCertificate.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#242424] hover:border-[#E50935] px-3 py-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase text-white transition-colors"
                >
                  <span>NEW TAB</span>
                  <ExternalLink className="w-3 h-3 text-[#E50935]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate preview"
                  className="inline-flex items-center justify-center w-9 h-9 border border-[#242424] hover:border-[#E50935] text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-10 bg-[#050505] overflow-y-auto space-y-6">
              <div className="border border-[#242424] bg-[#0A0A0A] p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#E50935]">
                    CERTIFICATE OF PARTICIPATION
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A0A0A0]">
                    ID · {activeCertificate.certificateId}
                  </span>
                </div>

                <div className="space-y-3 text-center py-2">
                  <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#656565]">
                    THIS CERTIFICATE IS AWARDED TO
                  </p>
                  <p className="font-display text-4xl sm:text-6xl tracking-[0.03em] text-white uppercase">
                    {portfolioData.profile.fullName}
                  </p>
                  <p className="text-sm sm:text-base text-[#A0A0A0] leading-relaxed max-w-2xl mx-auto pt-2">
                    {activeCertificate.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[#242424] border border-[#242424]">
                  <div className="bg-[#050505] p-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                      EVENT FORMAT
                    </p>
                    <p className="font-mono-tech text-xs text-white mt-1">
                      {activeCertificate.format}
                    </p>
                  </div>
                  <div className="bg-[#050505] p-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                      DATE
                    </p>
                    <p className="font-mono-tech text-xs text-white mt-1">
                      {activeCertificate.date}
                    </p>
                  </div>
                  <div className="bg-[#050505] p-4">
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                      LOCATION
                    </p>
                    <p className="font-mono-tech text-xs text-white mt-1">
                      {activeCertificate.location}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#242424] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-[#656565]">
                      PARTNERS
                    </p>
                    <p className="font-mono-tech text-[11px] text-[#A0A0A0] mt-1">
                      {activeCertificate.partners.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={activeCertificate.certificateUrl}
                      download="Aaditya_Singh_Negi_PromptWars_CERT-2026-0006.pdf"
                      className="inline-flex items-center justify-center gap-2 bg-[#E50935] hover:bg-[#c8072d] text-white px-4 py-2.5 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>DOWNLOAD PDF</span>
                    </a>
                    <a
                      href={activeCertificate.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-[#242424] hover:border-[#E50935] bg-[#050505] text-white px-4 py-2.5 font-mono-tech text-[10.5px] tracking-[0.14em] uppercase transition-colors"
                    >
                      <span>OPEN PDF</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#E50935]" aria-hidden="true" />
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
