import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const ContactSection = () => {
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
    <section id="contact" ref={sectionRef} className="section-padding contact-section">
      <div className="container">

        {/* Section Header */}
        <div className={`contact-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">CONTACT</span>
        </div>

        {/* Two-Column Contact Grid */}
        <div className="contact-main-grid">

          {/* Left Column: Closing Statement & Direct Contact Details */}
          <div className={`contact-statement-col ${isVisible ? 'animate-in' : ''}`}>
            <h2 className="contact-headline font-display">
              LET'S BUILD<br />
              SOMETHING<br />
              INTELLIGENT.
            </h2>

            <p className="contact-supporting-text">
              Passionate about applying Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision to develop intelligent solutions for real-world challenges. I'm open to exploring professional opportunities, connecting with industry experts, and collaborating on innovative projects.
            </p>

            {/* Direct Contact Cards */}
            <div className="contact-direct-cards">

              <a href="mailto:sudharsanuthayakumar963@gmail.com" className="contact-info-pill">
                <div className="info-pill-icon">
                  <Mail size={18} />
                </div>
                <div className="info-pill-details">
                  <span className="pill-label">EMAIL</span>
                  <span className="pill-val">sudharsanuthayakumar963@gmail.com</span>
                </div>
                <ArrowUpRight size={16} className="pill-arrow" />
              </a>

              <a href="tel:+917305221489" className="contact-info-pill">
                <div className="info-pill-icon">
                  <Phone size={18} />
                </div>
                <div className="info-pill-details">
                  <span className="pill-label">PHONE</span>
                  <span className="pill-val">+91 73052 21489</span>
                </div>
                <ArrowUpRight size={16} className="pill-arrow" />
              </a>

              <div className="contact-info-pill non-clickable">
                <div className="info-pill-icon">
                  <MapPin size={18} />
                </div>
                <div className="info-pill-details">
                  <span className="pill-label">LOCATION</span>
                  <span className="pill-val">Chennai, Tamil Nadu, India</span>
                </div>
              </div>

            </div>

            {/* Social Links Bar */}
            <div className="contact-social-bar">
              <span className="social-lbl font-display">CONNECT ON:</span>

              <a
                href="https://linkedin.com/in/sudharsanuthayakumar963"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary social-btn"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://github.com/Sudharsanuthayakumar"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary social-btn"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>

          {/* Right Column: 3D Blue Glass Paper Plane Visual */}
          <div className={`contact-visual-col ${isVisible ? 'animate-in' : ''}`}>
            <div className="contact-plane-stage">
              <div className="contact-plane-glow" aria-hidden="true" />
              <picture className="contact-plane-picture">
                <source srcSet="/contact-paper-plane.webp" type="image/webp" />
                <img
                  src="/contact-paper-plane.png"
                  alt="3D blue transparent glass paper plane"
                  width={958}
                  height={694}
                  decoding="async"
                  className="contact-plane-img"
                />
              </picture>
              <div className="contact-plane-shadow" aria-hidden="true" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
