import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Calendar,
  Download,
  ExternalLink,
  FileBadge2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData, type HackathonMilestone } from '../data/portfolioData';
import { formatMilestoneDisplay } from '../utils/portfolioLogic';

interface GitHubProfileState {
  status: 'loading' | 'loaded' | 'unavailable';
  name?: string;
  avatarUrl?: string;
  bio?: string;
  publicRepos?: number;
  followers?: number;
  htmlUrl?: string;
}

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function MilestonesAndProfiles() {
  const prefersReducedMotion = useReducedMotion();
  const [github, setGithub] = useState<GitHubProfileState>({ status: 'loading' });
  const [activeCertificate, setActiveCertificate] = useState<HackathonMilestone | null>(
    null,
  );

  useEffect(() => {
    const controller = new AbortController();

    fetch(`https://api.github.com/users/${portfolioData.profile.githubUsername}`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('GitHub unavailable');
        const data = (await res.json()) as {
          name?: string;
          login?: string;
          avatar_url?: string;
          bio?: string | null;
          public_repos?: number;
          followers?: number;
          html_url?: string;
        };
        setGithub({
          status: 'loaded',
          name: data.name || data.login || portfolioData.profile.fullName,
          avatarUrl: data.avatar_url,
          bio: data.bio || 'AI/ML & Software Engineering Explorer',
          publicRepos: typeof data.public_repos === 'number' ? data.public_repos : 0,
          followers: typeof data.followers === 'number' ? data.followers : 0,
          htmlUrl: data.html_url || portfolioData.profile.githubUrl,
        });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setGithub({ status: 'unavailable' });
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCertificate(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="milestones"
      className="scroll-mt-24 bg-[#EFE7DA] py-16 sm:py-24 border-t border-[#0F3F2B]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="font-mono-tech text-[11px] tracking-[0.2em] uppercase text-[#E83B2B] font-semibold">
              06 · Milestones &amp; Hackathons
            </p>
            <h2 className="font-display font-extrabold text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.98] tracking-[-0.03em] text-[#0F3F2B]">
              Learning. Building. Improving.
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#0F3F2B]/75 max-w-sm">
            Verified milestones &amp; build progress.
          </p>
        </div>

        {/* 4-Column Honest Stat Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioData.milestones.stats.map((stat) => {
            const display = formatMilestoneDisplay(stat);
            return (
              <div
                key={stat.id}
                className="bg-[#0F3F2B]/[0.04] rounded-2xl border border-[#0F3F2B]/15 p-6 sm:p-7 flex flex-col justify-between min-h-[130px] shadow-[0_8px_24px_rgba(15,63,43,0.06)]"
              >
                <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#0F3F2B]/65">
                  {stat.label}
                </p>
                <p
                  className={`font-display mt-3 tabular-nums ${
                    display.isNumeric
                      ? 'text-4xl sm:text-5xl font-extrabold text-[#E83B2B]'
                      : 'text-xl sm:text-2xl font-bold text-[#0F3F2B]'
                  }`}
                >
                  {display.primary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Verified Hackathon Participation Showcase */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech tracking-[0.14em] uppercase text-[#0F3F2B]/75">
            <span className="inline-flex items-center gap-2 font-semibold text-[#0F3F2B]">
              <Award className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />
              <span>Hackathon Participation &amp; Certificates</span>
            </span>
            <span>Verified Record · 01 Event</span>
          </div>

          {portfolioData.milestones.hackathons.map((event) => (
            <motion.article
              key={event.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="bg-[#EFE7DA] rounded-3xl border border-[#0F3F2B]/20 shadow-[0_18px_50px_rgba(15,63,43,0.1)] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Metadata Summary Column */}
                <div className="lg:col-span-4 bg-[#0F3F2B] text-[#EFE7DA] p-7 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs font-semibold text-[#E83B2B]">
                      {event.index}
                    </span>
                    <span className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#EFE7DA]/70">
                      {event.format}
                    </span>
                  </div>

                  <div className="space-y-4 text-xs">
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-[#E83B2B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA]/65">
                          Date Held
                        </p>
                        <p className="font-medium text-[#EFE7DA] mt-0.5">{event.date}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-[#E83B2B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA]/65">
                          Venue
                        </p>
                        <p className="font-medium text-[#EFE7DA] mt-0.5">{event.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <FileBadge2 className="w-4 h-4 text-[#E83B2B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA]/65">
                          Certificate ID
                        </p>
                        <p className="font-mono-tech font-medium text-[#EFE7DA] mt-0.5">
                          {event.certificateId}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Editorial Event Details & Actions */}
                <div className="lg:col-span-8 p-7 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B] font-semibold">
                      {event.role}
                    </p>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#0F3F2B]">
                      {event.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#0F3F2B]/80 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#0F3F2B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#0F3F2B]/60">
                        Organizing Partners
                      </p>
                      <p className="text-xs text-[#0F3F2B]/80 mt-1">
                        {event.partners.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(event)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-5 py-2.5 text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <FileBadge2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>VIEW CERTIFICATE</span>
                      </button>
                      <a
                        href={event.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0F3F2B]/25 hover:border-[#E83B2B] hover:text-[#E83B2B] px-4 py-2.5 text-xs font-semibold text-[#0F3F2B] transition-colors whitespace-nowrap"
                      >
                        <span>OPEN PDF</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Verified Profiles & Live GitHub Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 bg-[#0F3F2B]/[0.04] rounded-3xl border border-[#0F3F2B]/15 divide-y divide-[#0F3F2B]/12 overflow-hidden shadow-[0_12px_32px_rgba(15,63,43,0.06)]">
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-6 hover:bg-[#0F3F2B]/[0.05] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0F3F2B]/[0.08] group-hover:bg-[#E83B2B] text-[#0F3F2B] group-hover:text-[#EFE7DA] flex items-center justify-center transition-colors">
                  <Github className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#0F3F2B]/60">
                    GitHub
                  </p>
                  <p className="font-display font-bold text-lg text-[#0F3F2B]">
                    github.com/{portfolioData.profile.githubUsername}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#0F3F2B]/55 group-hover:text-[#E83B2B] transition-colors" aria-hidden="true" />
            </a>

            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-6 hover:bg-[#0F3F2B]/[0.05] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0F3F2B]/[0.08] group-hover:bg-[#E83B2B] text-[#0F3F2B] group-hover:text-[#EFE7DA] flex items-center justify-center transition-colors">
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#0F3F2B]/60">
                    LinkedIn
                  </p>
                  <p className="font-display font-bold text-lg text-[#0F3F2B]">
                    {portfolioData.profile.fullName}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#0F3F2B]/55 group-hover:text-[#E83B2B] transition-colors" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="group flex items-center justify-between p-6 hover:bg-[#0F3F2B]/[0.05] transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0F3F2B]/[0.08] group-hover:bg-[#E83B2B] text-[#0F3F2B] group-hover:text-[#EFE7DA] flex items-center justify-center transition-colors">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.15em] uppercase text-[#0F3F2B]/60">
                    Direct Email
                  </p>
                  <p className="font-display font-semibold text-base sm:text-lg text-[#0F3F2B] break-all">
                    {portfolioData.profile.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#0F3F2B]/55 group-hover:text-[#E83B2B] transition-colors" aria-hidden="true" />
            </a>
          </div>

          {/* Live GitHub Widget Card */}
          <div className="lg:col-span-6 bg-[#0F3F2B] text-[#EFE7DA] rounded-3xl p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_18px_45px_rgba(15,63,43,0.18)]">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#E83B2B]">
                GitHub Profile Feed
              </span>
              <span className="font-mono-tech text-[11px] text-[#EFE7DA]/70">
                @{portfolioData.profile.githubUsername}
              </span>
            </div>

            {github.status === 'loading' && (
              <div className="text-xs text-[#EFE7DA]/70">Loading public GitHub profile...</div>
            )}

            {github.status === 'loaded' && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-center gap-4">
                  {github.avatarUrl && (
                    <img
                      src={github.avatarUrl}
                      alt={`${github.name} GitHub avatar`}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-2xl object-cover border border-[#EFE7DA]/25"
                    />
                  )}
                  <div>
                    <p className="font-display font-bold text-xl text-[#EFE7DA]">{github.name}</p>
                    <p className="text-xs text-[#EFE7DA]/80 mt-1 line-clamp-2">{github.bio}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 shrink-0 font-mono-tech">
                  <div>
                    <p className="text-2xl font-bold text-[#EFE7DA] tabular-nums">
                      {github.publicRepos}
                    </p>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA]/65">
                      Public Repos
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[#EFE7DA] tabular-nums">
                      {github.followers}
                    </p>
                    <p className="text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA]/65">
                      Followers
                    </p>
                  </div>
                </div>
              </div>
            )}

            {github.status === 'unavailable' && (
              <p className="text-sm text-[#EFE7DA]/80 leading-relaxed">
                Public GitHub activity can be viewed directly at{' '}
                <a
                  href={portfolioData.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 text-[#E83B2B]"
                >
                  github.com/{portfolioData.profile.githubUsername}
                </a>
                .
              </p>
            )}

            <div className="pt-4 border-t border-[#EFE7DA]/12 flex items-center justify-between">
              <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#EFE7DA]/65">
                Real-Time Public API
              </span>
              <a
                href={portfolioData.profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E83B2B] hover:text-[#EFE7DA] transition-colors"
              >
                <span>Open GitHub Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Verification Modal */}
      {activeCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          className="fixed inset-0 z-50 bg-[#0F3F2B]/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="bg-[#EFE7DA] rounded-3xl border border-[#0F3F2B]/20 shadow-[0_30px_80px_rgba(15,63,43,0.32)] max-w-2xl w-full p-7 sm:p-9 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0F3F2B]/12 pb-4">
              <div>
                <p className="font-mono-tech text-[10.5px] tracking-[0.16em] uppercase text-[#E83B2B] font-semibold">
                  Verified Certificate · {activeCertificate.certificateId}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="font-display font-bold text-2xl sm:text-3xl text-[#0F3F2B] mt-1"
                >
                  {activeCertificate.title} — Certificate of Participation
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-full bg-[#0F3F2B]/10 hover:bg-[#E83B2B] text-[#0F3F2B] hover:text-[#EFE7DA] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#0F3F2B]/15 bg-[#0F3F2B]/[0.04] p-6 sm:p-8 text-center space-y-5">
              <div className="space-y-1.5">
                <p className="font-mono-tech text-[10px] tracking-[0.18em] uppercase text-[#E83B2B] font-semibold">
                  {activeCertificate.partners.join(' · ')}
                </p>
                <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#0F3F2B]/65">
                  Certificate of Participation
                </p>
              </div>

              <div className="border-y border-[#0F3F2B]/12 py-5 space-y-2">
                <p className="text-xs uppercase tracking-[0.15em] text-[#0F3F2B]/65">Awarded To</p>
                <p className="font-display font-bold text-3xl sm:text-4xl text-[#0F3F2B]">
                  {portfolioData.profile.fullName}
                </p>
              </div>

              <p className="text-sm text-[#0F3F2B]/80 leading-relaxed max-w-xl mx-auto">
                {activeCertificate.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-left text-xs border-t border-[#0F3F2B]/12">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase text-[#0F3F2B]/60">Date</p>
                  <p className="font-semibold text-[#0F3F2B] mt-0.5">{activeCertificate.date}</p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase text-[#0F3F2B]/60">Certificate ID</p>
                  <p className="font-mono-tech font-semibold text-[#0F3F2B] mt-0.5">
                    {activeCertificate.certificateId}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase text-[#0F3F2B]/60">Location</p>
                  <p className="font-semibold text-[#0F3F2B] mt-0.5">BIST, Bhopal</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
              <a
                href={activeCertificate.certificateUrl}
                download="Aaditya_Singh_Negi_PromptWars_CERT-2026-0006.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#0F3F2B]/25 hover:border-[#E83B2B] hover:text-[#E83B2B] px-5 py-2.5 text-xs font-semibold text-[#0F3F2B] transition-colors"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
              <a
                href={activeCertificate.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-5 py-2.5 text-xs font-semibold transition-colors"
              >
                <span>Open Original PDF</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
