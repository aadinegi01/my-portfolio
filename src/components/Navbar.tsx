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
      {/* Centered Floating Frosted-White Dock */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-2xl bg-[#FFFFFF]/88 backdrop-blur-md border border-[#87CEEB]/45 shadow-[0_10px_32px_rgba(36,123,160,0.14)]">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="Go to top — ADITYA.dev"
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
            activeSection === 'home'
              ? 'bg-[#247BA0] text-[#FFFFFF] shadow-[0_4px_14px_rgba(36,123,160,0.28)]'
              : 'text-[#0B2239] hover:bg-[#EAF7FF] hover:text-[#247BA0]'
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
                    ? 'bg-[#247BA0] text-[#FFFFFF] font-semibold shadow-[0_4px_14px_rgba(36,123,160,0.24)]'
                    : 'text-[#0B2239]/75 hover:text-[#247BA0] hover:bg-[#EAF7FF]'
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
          className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[#0B2239] hover:bg-[#EAF7FF] hover:text-[#247BA0] cursor-pointer"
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
        <div className="pointer-events-auto md:hidden fixed top-20 inset-x-4 rounded-2xl bg-[#FFFFFF]/96 backdrop-blur-lg border border-[#87CEEB]/50 shadow-[0_20px_50px_rgba(36,123,160,0.18)] p-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="px-4 py-3 rounded-xl text-sm font-medium text-[#0B2239] hover:bg-[#EAF7FF] hover:text-[#247BA0] transition-colors"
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
