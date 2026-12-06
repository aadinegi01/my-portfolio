import {
  ArrowUpRight,
  Compass,
  Cpu,
  Home,
  Layers,
  Mail,
  Sparkles,
  User,
  type LucideIcon,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ICON_MAP: Record<string, LucideIcon> = {
  home: Home,
  about: User,
  'tech-stack': Cpu,
  projects: Layers,
  'ai-ml': Sparkles,
  journey: Compass,
  contact: Mail,
};

const NAV_SHORT_LABEL: Record<string, string> = {
  home: 'Home',
  about: 'About',
  'tech-stack': 'Skills',
  projects: 'Projects',
  'ai-ml': 'AI/ML',
  journey: 'Journey',
  contact: 'Contact',
};

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="fixed top-3.5 inset-x-0 z-50 pointer-events-none px-3 sm:px-6">
      <div className="max-w-[1380px] mx-auto flex items-center justify-center lg:justify-between gap-3">
        {/* Left "My Portfolio" Wordmark (Desktop) */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="pointer-events-auto hidden lg:inline-flex items-center h-11 px-1 text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
        >
          <span className="text-[20px] font-semibold tracking-[-0.02em] leading-none text-white">
            My Portfolio
          </span>
        </a>

        {/* Center Translucent Frosted-Filter Navigation Dock */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto max-w-full inline-flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full bg-[#0C0C10]/58 backdrop-blur-2xl backdrop-saturate-150 border border-white/[0.18] shadow-[0_16px_44px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.20)]"
        >
          {portfolioData.navigation.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = NAV_ICON_MAP[item.id] ?? Home;
            const shortLabel = NAV_SHORT_LABEL[item.id] ?? item.label;

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                title={item.label}
                className={`group relative inline-flex items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50935] ${
                  isActive
                    ? 'px-3 sm:px-4 h-9 sm:h-10 text-white'
                    : 'w-8 h-9 sm:w-10 sm:h-10 text-white/75 hover:text-white hover:bg-white/[0.12]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'navActiveFilterPill'}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[#E50935] shadow-[0_6px_22px_rgba(229,9,53,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]"
                  />
                )}

                <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2">
                  <Icon
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0"
                    strokeWidth={isActive ? 2.25 : 1.9}
                    aria-hidden="true"
                  />
                  {isActive && (
                    <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap">
                      {shortLabel}
                    </span>
                  )}
                </span>

                {!isActive && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none hidden md:block absolute top-full mt-2.5 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-white/15 font-mono-tech text-[9.5px] tracking-[0.14em] uppercase text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg"
                  >
                    {item.label}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Translucent Red Action Button (Desktop, Rectangular) */}
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('contact');
          }}
          className="pointer-events-auto hidden lg:inline-flex items-center justify-center gap-2 h-11 px-5 rounded-none bg-[#E50935]/85 hover:bg-[#E50935] backdrop-blur-xl border border-white/20 text-white font-mono-tech text-[10.5px] font-medium tracking-[0.14em] uppercase shadow-[0_12px_32px_rgba(229,9,53,0.38),inset_0_1px_0_rgba(255,255,255,0.22)] transition-colors whitespace-nowrap shrink-0"
        >
          <span>TALK TO ME</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
