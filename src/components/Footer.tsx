import { ArrowUp } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F3F2B] text-[#EFE7DA]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="py-14 border-b border-[#EFE7DA]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[-0.02em] text-[#EFE7DA] hover:text-[#E83B2B] transition-colors"
            >
              {portfolioData.brand.wordmark.replace('.DEV', '')}
              <span className="text-[#E83B2B]">.</span>dev
            </a>
            <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#EFE7DA]/70 mt-2">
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
                className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE7DA]/75 hover:text-[#EFE7DA] transition-colors"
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
              className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE7DA]/75 hover:text-[#E83B2B] transition-colors"
            >
              GitHub
            </a>
            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE7DA]/75 hover:text-[#E83B2B] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${portfolioData.profile.email}`}
              className="text-xs font-medium tracking-[0.12em] uppercase text-[#EFE7DA]/75 hover:text-[#E83B2B] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

        <div className="py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono-tech text-[11px] tracking-[0.12em] uppercase text-[#EFE7DA]/60">
            © {currentYear} {portfolioData.profile.fullName.toUpperCase()} · ALL RIGHTS RESERVED
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#EFE7DA]/75 hover:text-[#EFE7DA] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#E83B2B]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
