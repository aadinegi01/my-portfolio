import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { id: 'home', label: 'HOME', href: '#home' },
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'projects', label: 'PROJECTS', href: '#projects' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505]">
      <div className="max-w-[1380px] mx-auto border-x border-[#242424]">
        <div className="p-6 sm:p-10 lg:p-12 border-b border-[#242424] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-4xl sm:text-5xl tracking-[0.06em] text-white hover:text-[#E50935] transition-colors"
            >
              {portfolioData.brand.wordmark}
            </a>
            <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#A0A0A0] mt-2">
              {portfolioData.brand.tagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-[#E50935] transition-colors"
            >
              GITHUB
            </a>
            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-[#E50935] transition-colors"
            >
              LINKEDIN
            </a>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-[#E50935] transition-colors"
            >
              EMAIL
            </a>
          </div>
        </div>

        <div className="px-6 sm:px-10 lg:px-12 py-5 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#656565]">
            © {currentYear} {portfolioData.profile.fullName.toUpperCase()} · ALL RIGHTS RESERVED
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A0A0A0] hover:text-white transition-colors"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#E50935]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
