import { useState } from 'react';
import { Home, Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'tech-stack', label: 'Skills' },
  { id: 'projects', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 flex justify-center pointer-events-none">
      {/* Centered Floating Glass Dock */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-2xl bg-[#EFE7DA]/90 backdrop-blur-md border border-[#0F3F2B]/15 shadow-[0_10px_32px_rgba(15,63,43,0.1)]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="Go to top — ADITYA.dev"
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'home'
              ? 'bg-[#0F3F2B] text-[#EFE7DA]'
              : 'text-[#0F3F2B] hover:bg-[#0F3F2B]/8 hover:text-[#E83B2B]'
          }`}
        >
          <Home className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-display tracking-tight hidden sm:inline">ADITYA</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'tech-stack' && activeSection === 'ai-ml') ||
              (item.id === 'journey' && activeSection === 'milestones');

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#0F3F2B] text-[#EFE7DA] font-semibold'
                    : 'text-[#0F3F2B]/75 hover:text-[#E83B2B] hover:bg-[#0F3F2B]/6'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#0F3F2B] hover:bg-[#0F3F2B]/8 cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Menu className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto md:hidden fixed top-20 inset-x-4 rounded-2xl bg-[#EFE7DA]/96 backdrop-blur-lg border border-[#0F3F2B]/15 shadow-[0_20px_50px_rgba(15,63,43,0.16)] p-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="px-4 py-3 rounded-xl text-sm font-medium text-[#0F3F2B] hover:bg-[#0F3F2B]/8 hover:text-[#E83B2B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
