import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0F3F2B] text-[#EFE7DA]/80 border-t border-[#EFE7DA]/12">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs font-mono-tech pb-6 border-b border-[#EFE7DA]/12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#EFE7DA]/55">Email</p>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="mt-1 inline-block text-[#EFE7DA] hover:text-[#E83B2B] transition-colors break-all"
            >
              {portfolioData.profile.email}
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#EFE7DA]/55">GitHub</p>
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[#EFE7DA] hover:text-[#E83B2B] transition-colors"
            >
              @{portfolioData.profile.githubUsername} ↗
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#EFE7DA]/55">LinkedIn</p>
            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[#EFE7DA] hover:text-[#E83B2B] transition-colors"
            >
              {portfolioData.profile.fullName} ↗
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#EFE7DA]/55">Location</p>
            <p className="mt-1 text-[#EFE7DA]/85">Bhopal, India</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-tech text-[#EFE7DA]/65">
          <p>© 2026 {portfolioData.profile.fullName.toUpperCase()} · VISION: CHAKRAVYUH</p>

          <div className="flex items-center gap-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-[#E83B2B] transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="hover:text-[#E83B2B] transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="hover:text-[#E83B2B] transition-colors"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[#EFE7DA] hover:text-[#E83B2B] transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
