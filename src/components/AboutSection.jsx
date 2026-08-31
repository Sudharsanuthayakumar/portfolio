import React, { useState, useEffect, useRef } from 'react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding border-bottom about-section">
      <div className="container">

        {/* Asymmetrical Editorial Grid */}
        <div className="about-grid">

          {/* Left Column: Section Label + Large Typography Statement */}
          <div className={`about-left-col ${isVisible ? 'animate-in' : ''}`}>

            {/* Section Label */}
            <div className="about-label-wrapper animate-label">
              <span className="text-label">ABOUT ME</span>
            </div>

            {/* Main Editorial Statement */}
            <h2 className="about-main-statement animate-statement">
              <span className="about-statement-line">I’M SUDHARSAN U.</span>
              <span className="about-statement-line">AN ASPIRING DATA</span>
              <span className="about-statement-line">SCIENTIST BUILDING</span>
              <span className="about-statement-line">INTELLIGENT SYSTEMS</span>
              <span className="about-statement-line accent">WITH AI, DATA & IoT.</span>
            </h2>

          </div>

          {/* Right Column: Professional Editorial Bio */}
          <div className={`about-right-col ${isVisible ? 'animate-in' : ''}`}>

            <div className="about-body-content animate-body">
              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  01 — BACKGROUND
                </span>
                “I’m an aspiring Data Scientist with a strong foundation in Data Science, Artificial Intelligence, Machine Learning, and IoT, currently pursuing my Bachelor’s degree in Electronics & Communication Engineering.”
              </p>

              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  02 — WHAT I BUILD
                </span>
                “My work focuses on developing intelligent, data-driven solutions that combine machine learning, computer vision, real-time data, and embedded systems to solve practical real-world challenges.”
              </p>

              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  03 — MY APPROACH
                </span>
                “I continuously strengthen my skills through hands-on projects, technical training, and experimentation, with a focus on building reliable AI-powered applications and intelligent systems.”
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;


