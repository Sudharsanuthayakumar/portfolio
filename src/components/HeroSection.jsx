import React, { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { ArrowDown, Mail, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const TECH_BADGES = [
  { label: 'Python', posClass: 'badge-pos-1' },
  { label: 'Artificial Intelligence', mobileLabel: 'AI', posClass: 'badge-pos-2' },
  { label: 'Machine Learning', mobileLabel: 'ML', posClass: 'badge-pos-3' },
  { label: 'Deep Learning', mobileLabel: 'DL', posClass: 'badge-pos-4' },
  { label: 'Computer Vision', mobileLabel: 'CV', posClass: 'badge-pos-5' },
  { label: 'OpenCV', posClass: 'badge-pos-6' },
];

const HeroSection = () => {
  const visualRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (visualRef.current && window.scrollY < window.innerHeight * 1.5) {
            visualRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.08}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      if (lenis) {
        lenis.scrollTo(target, { offset: -60, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="hero" className="hero-section border-bottom">
      <div className="container hero-container">

        <div className="hero-grid">

          {/* Left Column: Editorial Headline & Content */}
          <div className="hero-content-col">

            {/* Professional Title Eyebrow */}
            <div className="hero-eyebrow animate-fade-up">
              <span className="text-label eyebrow-accent">AI &amp; MACHINE LEARNING ENGINEER</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="hero-headline animate-reveal-head">
              <span className="hero-headline-line">I BUILD INTELLIGENT</span>
              <span className="hero-headline-line hero-headline-accent">AI-POWERED SOLUTIONS</span>
              <span className="hero-headline-line">USING MACHINE LEARNING.</span>
            </h1>

            {/* Specializations Line */}
            <p className="hero-specializations animate-slide-left">
              <span className="hero-spec-item">Artificial Intelligence</span>
              <span className="hero-spec-sep" aria-hidden="true">|</span>
              <span className="hero-spec-item">Machine Learning</span>
              <span className="hero-spec-sep" aria-hidden="true">|</span>
              <span className="hero-spec-item">Deep Learning</span>
              <span className="hero-spec-sep" aria-hidden="true">|</span>
              <span className="hero-spec-item">Computer Vision</span>
            </p>

            {/* Supporting Bio Text */}
            <p className="hero-supporting-text animate-slide-left">
              I build intelligent AI-powered solutions using Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision — transforming complex data into practical, scalable applications.
            </p>

            {/* CTA Action Buttons */}
            <div className="hero-cta-group animate-pop-cta">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, 'projects')}
                className="btn btn-primary"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowDown size={16} />
              </a>

              <a
                href="/Sudharsan_U_Resume.pdf"
                download="Sudharsan_U_Resume.pdf"
                className="btn btn-secondary btn-cobalt-subtle"
              >
                <Download size={16} />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="hero-social-links animate-pop-cta">
              <a
                href="https://linkedin.com/in/sudharsanuthayakumar963"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-item"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://github.com/Sudharsanuthayakumar"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link-item"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>

              <a
                href="mailto:sudharsanuthayakumar963@gmail.com"
                className="social-link-item"
              >
                <Mail size={16} />
                <span>Email</span>
              </a>
            </div>

          </div>

          {/* Right Column: Premium Portrait Visual Presentation */}
          <div className="hero-visual-col animate-slide-right">
            <div
              ref={visualRef}
              className="hero-visual-wrapper"
            >

              {/* Floating Technical Labels Positioned Around Portrait */}
              {TECH_BADGES.map((badge, index) => (
                <div
                  key={badge.label}
                  className={`floating-tech-badge ${badge.posClass} animate-stagger-pill`}
                  style={{ animationDelay: `${0.6 + index * 0.12}s` }}
                >
                  <span className="badge-dot"></span>
                  {badge.mobileLabel ? (
                    <>
                      <span className="badge-text-desktop">{badge.label}</span>
                      <span className="badge-text-mobile">{badge.mobileLabel}</span>
                    </>
                  ) : (
                    <span>{badge.label}</span>
                  )}
                </div>
              ))}

              {/* Subtle Blue Ambient Glow (Depth effect behind photo) */}
              <div className="hero-ambient-glow" aria-hidden="true" />

              {/* Architectural Offset Decorative Frame */}
              <div className="hero-decorative-frame" aria-hidden="true" />

              {/* Premium Editorial Portrait Frame (4:5 Aspect Ratio) */}
              <div className="hero-portrait-frame">
                <div className="portrait-image-container">
                  <picture style={{ display: 'block', width: '100%', height: '100%' }}>
                    <source srcSet="/profile.webp" type="image/webp" />
                    <img
                      src="/profile.jpg"
                      alt="Sudharsan U — AI & Machine Learning Engineer"
                      width={768}
                      height={1024}
                      fetchPriority="high"
                      decoding="async"
                      className="portrait-img"
                    />
                  </picture>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Parallax Scroll Indicator */}
        <div className="hero-scroll-wrapper">
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, 'about')}
            className="scroll-indicator"
            aria-label="Scroll to explore About section"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} className="scroll-bounce-arrow" />
          </a>
        </div>

      </div>
    </section>
  );
};

export default React.memo(HeroSection);


