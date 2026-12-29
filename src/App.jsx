import React, { useState, useEffect, Suspense, lazy } from 'react';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';
import ErrorBoundary from './components/ErrorBoundary';
import GlobalBackground from './components/GlobalBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';

// Lazy-load non-critical visual layers & below-the-fold sections for faster FCP/LCP
const ThreeBackground = lazy(() => import('./components/ThreeBackground'));
const CustomCursor = lazy(() => import('./components/CustomCursor'));
const AboutSection = lazy(() => import('./components/AboutSection'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const ExperienceSection = lazy(() => import('./components/ExperienceSection'));
const EducationSection = lazy(() => import('./components/EducationSection'));
const ResumeSection = lazy(() => import('./components/ResumeSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const Footer = lazy(() => import('./components/Footer'));

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'resume', 'contact'];

const LENIS_OPTIONS = {
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  wheelMultiplier: 1.0,
  touchMultiplier: 1.5,
  infinite: false,
};

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observed = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    const observeAvailableSections = () => {
      SECTION_IDS.forEach((id) => {
        if (observed.has(id)) return;
        const element = document.getElementById(id);
        if (element) {
          observer.observe(element);
          observed.add(id);
        }
      });
    };

    observeAvailableSections();

    // Watch main container until all lazy-loaded sections have mounted and been observed
    let mutationObserver = null;
    if (observed.size < SECTION_IDS.length && typeof MutationObserver !== 'undefined') {
      mutationObserver = new MutationObserver(() => {
        observeAvailableSections();
        if (observed.size === SECTION_IDS.length) {
          mutationObserver.disconnect();
          mutationObserver = null;
        }
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
    };
  }, []);

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      <div className="portfolio-app" style={{ position: 'relative', zIndex: 1 }}>
        {/* Keyboard Accessibility Skip Link */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Global AI & Data Science Background Visual System */}
        <GlobalBackground activeSection={activeSection} />

        {/* Premium Custom Cursor System (desktop-only lazy chunk) */}
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>

        {/* Global 3D Ambient Background Component (lazy-loaded off critical path) */}
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <ThreeBackground activeSection={activeSection} />
          </Suspense>
        </ErrorBoundary>

        {/* Sticky Minimal Navbar */}
        <Navbar activeSection={activeSection} />

        {/* Main Single Page Sections */}
        <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
          <HeroSection />
          <Suspense fallback={null}>
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <ExperienceSection />
            <EducationSection />
            <ResumeSection />
            <ContactSection />
          </Suspense>
        </main>

        {/* Footer */}
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </ReactLenis>
  );
}

export default App;
