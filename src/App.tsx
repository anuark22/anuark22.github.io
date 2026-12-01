import React from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { CascadeRail } from './components/layout/CascadeRail';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { AboutCascadeSection } from './components/sections/AboutCascadeSection';
import { ArchitectureSection } from './components/sections/ArchitectureSection';
import { ContactSection } from './components/sections/ContactSection';
import { HeroSection } from './components/sections/HeroSection';
import { JourneySection } from './components/sections/JourneySection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TechStackSection } from './components/sections/TechStackSection';
import { NAV_CHAPTERS } from './data/portfolioData';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';

const CHAPTER_IDS = NAV_CHAPTERS.map((chapter) => chapter.id);

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(CHAPTER_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-ink">
        <AmbientBackground />
        <ScrollProgress />
        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <CascadeRail activeSection={activeSection} />

        <main>
          <HeroSection />
          <AboutCascadeSection />
          <TechStackSection />
          <ArchitectureSection />
          <JourneySection />
          <ProjectsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
