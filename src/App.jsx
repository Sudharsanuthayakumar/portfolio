import React, { useState, useEffect } from 'react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import ErrorBoundary from './components/ErrorBoundary';
import GlobalBackground from './components/GlobalBackground';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'resume', 'contact'];

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
        infinite: false
      }}
    >
      <div className="portfolio-app" style={{ position: 'relative', zIndex: 1 }}>
        {/* Global AI & Data Science Background Visual System */}
        <GlobalBackground activeSection={activeSection} />

        {/* Premium Custom Cursor System */}
        <CustomCursor />

        {/* Global 3D Ambient Background Component */}
        <ErrorBoundary fallback={null}>
          <ThreeBackground activeSection={activeSection} />
        </ErrorBoundary>

        {/* Sticky Minimal Navbar */}
        <Navbar activeSection={activeSection} />

        {/* Main Single Page Sections */}
        <main style={{ position: 'relative', zIndex: 1 }}>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <ResumeSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
