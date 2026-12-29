import React, { useState, useEffect, useRef } from 'react';
import { Download, Eye } from 'lucide-react';

const ResumeSection = () => {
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
    <section id="resume" ref={sectionRef} className="section-padding border-bottom resume-section">
      <div className="container">

        {/* Section Header */}
        <div className={`resume-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">RESUME</span>
        </div>

        {/* Centered Editorial Resume CTA Box */}
        <div className={`resume-cta-box ${isVisible ? 'animate-in' : ''}`}>
          <div className="resume-content-col">
            <h2 className="resume-headline font-display">
              WANT TO KNOW MORE?
            </h2>

            <p className="resume-supporting-text">
              Explore my complete academic, technical and professional journey.
            </p>

            <div className="resume-actions-group">
              <a
                href="/Sudharsan_U_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cobalt-subtle"
              >
                <Eye size={17} />
                <span>VIEW RESUME</span>
              </a>

              <a
                href="/Sudharsan_U_Resume.pdf"
                download="Sudharsan_U_Resume.pdf"
                className="btn btn-secondary"
              >
                <Download size={17} />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ResumeSection;
