import React, { useState, useEffect, useRef } from 'react';
import AboutAIGraphic from './AboutAIGraphic';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      observer.disconnect();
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
              <span className="about-statement-line">AN</span>
              <span className="about-statement-line accent">AI &amp; MACHINE</span>
              <span className="about-statement-line accent">LEARNING ENGINEER.</span>
            </h2>

            {/* Subtle 3D Abstract AI Neural Network Graphic */}
            <AboutAIGraphic isVisible={isVisible} />

          </div>

          {/* Right Column: Professional Editorial Bio */}
          <div className={`about-right-col ${isVisible ? 'animate-in' : ''}`}>

            <div className="about-body-content animate-body">
              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  01 — BACKGROUND
                </span>
                I'm an AI &amp; Machine Learning Engineer with a strong foundation in Artificial Intelligence and Machine Learning. I have successfully completed an AI &amp; Machine Learning Engineer course and am currently pursuing a Bachelor's degree in Electronics &amp; Communication Engineering, expected to graduate in 2027. I continuously enhance my technical expertise through hands-on projects, practical implementation, and continuous learning.
              </p>

              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  02 — WHAT I BUILD
                </span>
                I develop intelligent solutions using Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision. My work focuses on applications such as image processing, object detection, predictive modelling, and intelligent automation. I also explore integrating AI technologies with IoT devices and sensor-based systems to create practical solutions for real-world challenges.
              </p>

              <p className="about-paragraph">
                <span style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', color: 'var(--text-main)', marginBottom: '0.4rem' }}>
                  03 — MY APPROACH
                </span>
                I believe in combining technical knowledge with practical implementation to solve real-world challenges. Through hands-on projects, continuous learning, and experimentation, I continuously strengthen my expertise in AI, Machine Learning, and related technologies. My goal is to transform innovative ideas into efficient, reliable, and meaningful technological solutions.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;


