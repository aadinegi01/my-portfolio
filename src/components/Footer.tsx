import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#081A2C] text-[#EAF7FF]/85 border-t border-[#87CEEB]/20">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs font-mono-tech pb-6 border-b border-[#87CEEB]/20">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#87CEEB]/80">Email</p>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="mt-1 inline-block text-[#FFFFFF] hover:text-[#87CEEB] transition-colors break-all"
            >
              {portfolioData.profile.email}
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#87CEEB]/80">GitHub</p>
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[#FFFFFF] hover:text-[#87CEEB] transition-colors"
            >
              @{portfolioData.profile.githubUsername} ↗
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#87CEEB]/80">LinkedIn</p>
            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[#FFFFFF] hover:text-[#87CEEB] transition-colors"
            >
              {portfolioData.profile.fullName} ↗
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-[#87CEEB]/80">Location</p>
            <p className="mt-1 text-[#EAF7FF]/90">Bhopal, India</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono-tech text-[#EAF7FF]/70">
          <p>© 2026 {portfolioData.profile.fullName.toUpperCase()} · VISION: CHAKRAVYUH</p>

          <div className="flex items-center gap-6">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="hover:text-[#87CEEB] transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="hover:text-[#87CEEB] transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              className="hover:text-[#87CEEB] transition-colors"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-[#FFFFFF] hover:text-[#87CEEB] transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
