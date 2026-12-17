import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const HEADER_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'tech-stack', label: 'Skills', href: '#tech-stack' },
  { id: 'ai-ml', label: 'AI & ML', href: '#ai-ml' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'journey', label: 'Journey', href: '#journey' },
] as const;

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#EFE7DA]/92 backdrop-blur-md border-b border-[#0F3F2B]/14 shadow-[0_6px_28px_rgba(15,63,43,0.06)]'
          : 'bg-[#EFE7DA]/70 backdrop-blur-sm border-b border-[#0F3F2B]/8'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-editorial text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-[#0F3F2B] hover:text-[#E83B2B] transition-colors whitespace-nowrap shrink-0"
        >
          {portfolioData.brand.wordmark.replace('.DEV', '')}
          <span className="text-[#E83B2B]">.</span>dev
        </a>

        {/* Zone 2: Clean Single-Line Editorial Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {HEADER_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative py-1.5 text-[13px] font-medium tracking-[0.04em] transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#0F3F2B]'
                    : 'text-[#0F3F2B]/65 hover:text-[#0F3F2B]'
                }`}
              >
                <span>{item.label}</span>
                {isActive ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'editorialNavUnderline'}
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E83B2B]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E83B2B] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#0F3F2B]/25 text-[#0F3F2B] hover:border-[#E83B2B] hover:text-[#E83B2B] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-[#0F3F2B]/15 bg-[#EFE7DA] px-5 py-6 space-y-2 shadow-lg"
          >
            {[
              { id: 'home', label: 'Home' },
              ...HEADER_LINKS,
              { id: 'milestones', label: 'Hackathons & Milestones' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex items-center justify-between py-2.5 border-b border-[#0F3F2B]/10 text-sm font-medium transition-colors ${
                    isActive ? 'text-[#E83B2B]' : 'text-[#0F3F2B]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E83B2B]" aria-hidden="true" />
                </a>
              );
            })}
            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0F3F2B] hover:bg-[#E83B2B] text-[#EFE7DA] px-5 py-3 text-xs font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
