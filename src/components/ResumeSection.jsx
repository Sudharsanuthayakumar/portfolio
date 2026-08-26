import React, { useState, useEffect, useRef } from 'react';
import { Download, Eye, X, Mail, Phone, MapPin } from 'lucide-react';

const ResumeSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const toggleModal = (open) => {
    setIsModalOpen(open);
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  return (
    <section id="resume" ref={sectionRef} className="section-padding border-bottom resume-section">
      <div className="container">

        {/* Section Header */}
        <div className={`resume-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">RESUME</span>
        </div>

        {/* Professional Editorial CTA Box */}
        <div className={`resume-cta-box ${isVisible ? 'animate-in' : ''}`}>

          <div className="resume-grid">

            {/* Left Content Side */}
            <div className="resume-content-col">
              <h2 className="resume-headline font-display">
                WANT TO<br />
                KNOW MORE?
              </h2>

              <p className="resume-supporting-text">
                Explore my complete academic, technical and professional journey.
              </p>

              <div className="resume-actions-group">
                <button
                  onClick={() => toggleModal(true)}
                  className="btn btn-cobalt"
                >
                  <Eye size={17} />
                  <span>VIEW RESUME</span>
                </button>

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

            {/* Right Visual Document Preview Mockup */}
            <div className="resume-visual-col">
              <div className="resume-paper-mockup" onClick={() => toggleModal(true)}>

                {/* Paper Header */}
                <div className="paper-header">
                  <div className="paper-brand">
                    <h3 className="paper-name font-display">SUDHARSAN U</h3>
                    <p className="paper-subtitle">Electronics & Communication Engineering | Data Science | AI | IoT</p>
                  </div>
                </div>

                {/* Paper Body Preview */}
                <div className="paper-body-preview">
                  <div className="paper-section-block">
                    <span className="paper-sec-label">EDUCATION</span>
                    <span className="paper-sec-val">
                      B.E. Electronics & Communication Engineering<br />
                      Velammal Engineering College<br />
                      CGPA: 7.3 / 10
                    </span>
                  </div>

                  <div className="paper-section-block">
                    <span className="paper-sec-label">SELECTED PROJECTS</span>
                    <span className="paper-sec-val">
                      • IoT-Intelligent Drainage Management System (IDMS)<br />
                      • AI-Driven Intelligent Traffic Management, Vehicle Theft Detection & Emergency Green Corridor System<br />
                      • AI-Powered Autonomous Waste Collection Robot<br />
                      • Autonomous Goods Carrying Robot<br />
                      • Smart Blind Stick
                    </span>
                  </div>

                  <div className="paper-section-block">
                    <span className="paper-sec-label">EXPERIENCE</span>
                    <span className="paper-sec-val">
                      • RETECH Solutions — Embedded Systems Intern<br />
                      • Southern Railway — Signals & Telecommunication Training<br />
                      • Pyroferus Technologies — Java Developer Intern
                    </span>
                  </div>

                  <div className="paper-section-block">
                    <span className="paper-sec-label">CERTIFICATIONS</span>
                    <span className="paper-sec-val">
                      • Certified Data Scientist — DataMites<br />
                      • Cryptography and Network Security — NPTEL<br />
                      • Data Science for Engineers — NPTEL<br />
                      • Introduction to Embedded Systems — Infosys Springboard<br />
                      • Electronics Mastery — LMES Academy
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Editorial Resume Modal Drawer */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => toggleModal(false)}>
          <div className="modal-content-card resume-modal-card" onClick={(e) => e.stopPropagation()}>

            <button className="modal-close-btn" onClick={() => toggleModal(false)} aria-label="Close modal">
              <X size={20} />
            </button>

            <div className="resume-doc-header">
              <div>
                <span className="text-label" style={{ fontSize: '0.7rem' }}>CURRICULUM VITAE</span>
                <h2 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: '0.2rem' }}>SUDHARSAN U</h2>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cobalt)', marginTop: '0.1rem' }}>
                  ASPIRING DATA SCIENTIST & AI / IOT SPECIALIST
                </div>
              </div>

              <a
                href="/Sudharsan_U_Resume.pdf"
                download="Sudharsan_U_Resume.pdf"
                className="btn btn-cobalt"
                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
              >
                <Download size={15} />
                <span>DOWNLOAD PDF</span>
              </a>
            </div>

            <div className="resume-doc-body">

              {/* Contact Header */}
              <div className="doc-section">
                <div className="doc-contact-row">
                  <span><Mail size={14} color="var(--accent-cobalt)" /> sudharsanuthayakumar963@gmail.com</span>
                  <span><Phone size={14} color="var(--accent-cobalt)" /> +91 73052 21489</span>
                  <span><MapPin size={14} color="var(--accent-cobalt)" /> Chennai, TN, India</span>
                </div>
              </div>

              {/* Summary */}
              <div className="doc-section">
                <h3 className="doc-sec-title">PROFILE SUMMARY</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Aspiring Data Scientist with a strong foundation in IoT systems and Artificial Intelligence, currently pursuing B.E. in Electronics & Communication Engineering (2023–2027). Experienced in building intelligent, data-driven solutions from smart drainage monitoring platforms to AI traffic management systems.
                </p>
              </div>

              {/* Education */}
              <div className="doc-section">
                <h3 className="doc-sec-title">EDUCATION</h3>
                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.95rem' }}>
                    <span>B.E. — Electronics & Communication Engineering</span>
                    <span>2023 – 2027</span>
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Velammal Engineering College (Anna University, Chennai) — CGPA: 7.3 / 10
                  </div>
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.95rem' }}>
                    <span>Higher & Secondary Education — PCM</span>
                    <span>Velammal Vidyashram, CBSE</span>
                  </div>
                </div>
              </div>

              {/* Key Projects */}
              <div className="doc-section">
                <h3 className="doc-sec-title">SELECTED PROJECTS</h3>
                <ul className="doc-list">
                  <li><strong>IoT-Intelligent Drainage Management System (IDMS):</strong> Smart drainage monitoring with real-time cloud alerts & telemetry. (EDII Recognized)</li>
                  <li><strong>AI-Driven Intelligent Traffic Management & Emergency Corridor:</strong> ANPR vision, theft detection, and automated green corridor routing.</li>
                  <li><strong>AI-Powered Autonomous Waste Collection Robot:</strong> Smart navigation, obstacle avoidance, and real-time bin telemetry.</li>
                  <li><strong>Autonomous Goods Carrying Robot & Smart Blind Stick:</strong> Human-following tracking system and ultrasonic assistive hardware.</li>
                </ul>
              </div>

              {/* Work Experience */}
              <div className="doc-section">
                <h3 className="doc-sec-title">PRACTICAL EXPERIENCE</h3>
                <ul className="doc-list">
                  <li><strong>Embedded Systems Intern</strong> — Retech Solutions Pvt Ltd (Nov–Dec 2025): Arduino Fire Alarm System prototyping & sensor integration.</li>
                  <li><strong>Internship Trainee (S&T)</strong> — Southern Railway (Dec 2024): Track circuits, axle counters, interlocking, and telecom networks.</li>
                  <li><strong>Java Developer Intern</strong> — Pyroferus Technology (Jun–Aug 2024): Core Java & object-oriented application development.</li>
                </ul>
              </div>

              {/* Certifications */}
              <div className="doc-section">
                <h3 className="doc-sec-title">CERTIFICATIONS</h3>
                <ul className="doc-list inline-list">
                  <li>• Certified Data Scientist (DataMites - In Progress)</li>
                  <li>• Cryptography and Network Security (NPTEL)</li>
                  <li>• Data Science For Engineers (NPTEL)</li>
                  <li>• Introduction to Embedded Systems (Infosys Springboard)</li>
                  <li>• Diploma Certification in Electronics Mastery (LMES Academy)</li>
                  <li>• Honours Diploma in Computer Application (CSC)</li>
                </ul>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default ResumeSection;


