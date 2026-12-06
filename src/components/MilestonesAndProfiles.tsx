import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, RefreshCw } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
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
              <span className="text-[#E50935]">06</span> / MILESTONES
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
                  Live GitHub API preview is temporarily unavailable. Visit Aditya&apos;s public GitHub profile directly using the link below.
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
    </section>
  );
}
