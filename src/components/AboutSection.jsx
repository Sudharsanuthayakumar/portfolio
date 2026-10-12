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
              <span className="about-statement-line">AN ASPIRING</span>
              <span className="about-statement-line accent">AI, DATA SCIENCE</span>
              <span className="about-statement-line accent">&amp; IoT ENGINEER.</span>
            </h2>

          </div>

          {/* Right Column: Professional Editorial Bio */}
          <div className={`about-right-col ${isVisible ? 'animate-in' : ''}`}>

            <div className="about-body-content animate-body">
              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  01 — BACKGROUND
                </span>
                “I’m an aspiring AI, Data Science &amp; IoT Engineer currently pursuing a Bachelor’s degree in Electronics &amp; Communication Engineering. I’m developing my expertise in data analysis, machine learning, artificial intelligence, and connected systems.”
              </p>

              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  02 — WHAT I BUILD
                </span>
                “I develop intelligent, data-driven solutions that combine machine learning, computer vision, real-time data, and IoT technologies to address practical real-world challenges.”
              </p>

              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  03 — MY APPROACH
                </span>
                “I strengthen my technical skills through hands-on projects, continuous learning, and professional training. My goal is to build reliable, practical AI-powered solutions that turn data into meaningful insights and solutions.”
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;


