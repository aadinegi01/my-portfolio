import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollSkydiverOverlay } from './components/CharacterChoreography';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { TechStack } from './components/TechStack';
import { AIExploration } from './components/AIExploration';
import { Projects } from './components/Projects';
import { Journey } from './components/Journey';
import { MilestonesAndProfiles } from './components/MilestonesAndProfiles';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import {
  getActiveSectionFromOffsets,
  type SectionOffset,
} from './utils/portfolioLogic';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().bottom + 14 : 84;
      const y = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'tech-stack',
      'ai-ml',
      'projects',
      'journey',
      'milestones',
      'contact',
    ];

    const handleScroll = () => {
      const offsets: SectionOffset[] = [];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          offsets.push({ id, top: el.offsetTop });
        }
      }

      const nextActive = getActiveSectionFromOffsets(offsets, window.scrollY);
      setActiveSection(nextActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#EFE7DA] text-[#0F3F2B] font-sans-clean">
      <ScrollProgress />
      <ScrollSkydiverOverlay />
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />
      <main>
        <Hero onNavigate={navigateToSection} />
        <About />
        <TechStack />
        <AIExploration />
        <Projects />
        <Journey />
        <MilestonesAndProfiles />
        <Contact />
      </main>
      <Footer onNavigate={navigateToSection} />
    </div>
  );
}
