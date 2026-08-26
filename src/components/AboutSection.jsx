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
              <span className="about-statement-line">AN ASPIRING DATA SCIENTIST</span>
              <span className="about-statement-line">WORKING AT THE INTERSECTION</span>
              <span className="about-statement-line accent">OF AI, DATA, AND IOT.</span>
            </h2>

          </div>

          {/* Right Column: Professional Editorial Bio */}
          <div className={`about-right-col ${isVisible ? 'animate-in' : ''}`}>

            <div className="about-body-content animate-body">
              <p className="about-paragraph">
                “I’m an aspiring Data Scientist with a foundation in Data Science, Artificial Intelligence, Machine Learning, and IoT, currently pursuing my Bachelor’s degree in Electronics & Communication Engineering.”
              </p>

              <p className="about-paragraph">
                “My work focuses on building intelligent, data-driven solutions that connect real-time data, machine learning, and embedded systems to solve practical problems.”
              </p>

              <p className="about-paragraph">
                “I’m continuously developing my skills through hands-on projects and professional training, with a strong interest in Data Science, Artificial Intelligence, Machine Learning, and real-world applications.”
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;


