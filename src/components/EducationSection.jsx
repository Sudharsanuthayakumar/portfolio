import React, { useState, useEffect, useRef } from 'react';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

const EducationSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCert, setHoveredCert] = useState(null);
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

  const certificationsData = [
    {
      id: '01',
      title: 'Certified Data Scientist',
      issuer: 'DataMites',
      status: 'In Progress',
      highlightStatus: true
    },
    {
      id: '02',
      title: 'Cryptography and Network Security',
      issuer: 'NPTEL',
      status: null
    },
    {
      id: '03',
      title: 'Data Science For Engineers',
      issuer: 'NPTEL',
      status: null
    },
    {
      id: '04',
      title: 'Introduction to Embedded Systems',
      issuer: 'Infosys Springboard',
      status: null
    },
    {
      id: '05',
      title: 'Diploma Certification in Electronics Mastery',
      issuer: 'LMES Academy',
      status: null
    },
    {
      id: '06',
      title: 'Honours Diploma in Computer Application',
      issuer: 'CSC Computer Education Pvt Ltd',
      status: null
    }
  ];

  const pcmSubjects = ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'];

  return (
    <section id="education" ref={sectionRef} className="section-padding border-bottom education-section">
      <div className="container">

        {/* Section Header */}
        <div className={`education-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">EDUCATION & CERTIFICATIONS</span>
          <h2 className="section-title font-display">ACADEMIC FOUNDATION & CREDENTIALS.</h2>
        </div>

        {/* 2-Column Editorial Grid */}
        <div className={`edu-cert-grid ${isVisible ? 'animate-in' : ''}`}>

          {/* Left Column: Formal Education */}
          <div className="edu-left-col">

            {/* Primary Degree Card */}
            <div className="edu-primary-card">

              <div className="edu-card-badge">
                <GraduationCap size={16} color="var(--accent-cobalt)" />
                <span>PRIMARY DEGREE</span>
              </div>

              <h3 className="edu-degree font-display">
                B.E. — Electronics & Communication Engineering
              </h3>

              <div className="edu-institution-info">
                <span className="inst-name">Velammal Engineering College</span>
                <span className="inst-affil">Anna University, Chennai</span>
              </div>

              <div className="edu-meta-bar">
                <div className="edu-meta-item">
                  <Calendar size={14} color="var(--accent-cobalt)" />
                  <span>Apr 2023 – May 2027</span>
                </div>

                <div className="cgpa-pill">
                  <span className="cgpa-lbl">CGPA:</span>
                  <span className="cgpa-val">7.3 / 10</span>
                </div>
              </div>

            </div>

            {/* Secondary Education Card */}
            <div className="edu-secondary-card">

              <div className="edu-card-badge">
                <BookOpen size={15} color="var(--text-muted)" />
                <span>HIGHER SECONDARY EDUCATION</span>
              </div>

              <h4 className="edu-sec-title font-display">
                Higher & Secondary Education — PCM
              </h4>

              <div className="edu-institution-info">
                <span className="inst-name">Velammal Vidyashram, CBSE</span>
              </div>

              <div className="pcm-subjects-wrapper">
                <span className="subjects-lbl">CORE SUBJECTS:</span>
                <div className="subjects-tags">
                  {pcmSubjects.map((sub) => (
                    <span key={sub} className="subject-pill">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Certifications Credential Wall */}
          <div className="cert-right-col">

            <div className="cert-header-bar">
              <Award size={18} color="var(--accent-cobalt)" />
              <h3 className="cert-heading font-display">PROFESSIONAL CERTIFICATIONS</h3>
              <span className="cert-count">{certificationsData.length} CREDENTIALS</span>
            </div>

            <div className="cert-wall-list">
              {certificationsData.map((cert) => {
                const isHovered = hoveredCert === cert.id;

                return (
                  <div
                    key={cert.id}
                    className={`cert-wall-item ${isHovered ? 'hovered' : ''}`}
                    onMouseEnter={() => setHoveredCert(cert.id)}
                    onMouseLeave={() => setHoveredCert(null)}
                  >
                    <div className="cert-info">
                      <h4 className="cert-title">{cert.title}</h4>
                      <span className="cert-issuer">{cert.issuer}</span>
                    </div>

                    {cert.status && (
                      <span className={`cert-status-badge ${cert.highlightStatus ? 'in-progress' : ''}`}>
                        {cert.status}
                      </span>
                    )}

                    <span className="cert-accent-line"></span>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default EducationSection;

