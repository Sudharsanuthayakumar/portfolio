import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, CheckCircle2 } from 'lucide-react';

const ExperienceSection = () => {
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

  const experiencesData = [
    {
      id: 'exp-02',
      num: '01',
      role: 'Embedded Systems Intern',
      company: 'Retech Solutions Pvt Ltd',
      location: 'Chennai, India',
      duration: 'Nov 2025 – Dec 2025',
      year: '2025',
      bullets: [
        'Built an Arduino-based Fire Alarm System using temperature and smoke sensors to detect fire hazards and trigger real-time alerts.',
        'Gained hands-on experience in embedded systems design, sensor integration and circuit prototyping.'
      ]
    },
    {
      id: 'exp-03',
      num: '02',
      role: 'Internship Trainee — Signal & Telecommunication Department',
      company: 'Southern Railway, Indian Railways',
      location: 'Chennai, India',
      duration: 'Dec 2024',
      year: '2024',
      bullets: [
        'Completed in-plant training gaining hands-on exposure to track circuits and axle counters for train detection, and interlocking systems for safe train movement.',
        'Worked with color light signals, point machines, relays, optical fiber and copper-based telecom networks, PA systems, emergency communication and control room coordination.'
      ]
    },
    {
      id: 'exp-01',
      num: '03',
      role: 'Java Developer Intern',
      company: 'Pyroferus Technology',
      location: 'Chennai, India',
      duration: 'Jun 2024 – Aug 2024',
      year: '2024',
      bullets: [
        'Designed and developed Java-based applications, applying core Java and object-oriented programming concepts.',
        'Strengthened programming, problem-solving and teamwork skills through real-world software development practices.'
      ]
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="section-padding border-bottom experience-section">
      <div className="container">

        {/* Section Header */}
        <div className={`experience-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">EXPERIENCE</span>
          <h2 className="section-title font-display">PRACTICAL EXPERIENCE & INTERNSHIPS.</h2>
        </div>

        {/* Editorial Vertical Timeline */}
        <div className={`timeline-wrapper ${isVisible ? 'animate-in' : ''}`}>
          <div className="timeline-track"></div>

          {experiencesData.map((exp, index) => {
            const isOdd = index % 2 === 0;

            return (
              <div
                key={exp.id}
                className={`timeline-item ${isOdd ? 'timeline-item-left' : 'timeline-item-right'}`}
              >

                {/* Year Marker Badge */}
                <div className="timeline-year-node">
                  <span className="timeline-node-dot"></span>
                  <span className="timeline-year-text">{exp.year}</span>
                </div>

                {/* Entry Card */}
                <div className="timeline-card">

                  <div className="timeline-card-header">
                    <div>
                      <div className="timeline-duration-row">
                        <div className="timeline-duration-badge">
                          <Calendar size={13} />
                          <span>{exp.duration}</span>
                        </div>
                        <span className="timeline-mobile-year-badge">{exp.year}</span>
                      </div>

                      <h3 className="timeline-role font-display">{exp.role}</h3>

                      <div className="timeline-company-info">
                        <span className="company-name">{exp.company}</span>
                        <span className="company-sep">•</span>
                        <span className="company-loc">
                          <MapPin size={13} color="var(--accent-cobalt)" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <ul className="timeline-bullets">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="bullet-item">
                        <CheckCircle2 size={16} color="var(--accent-cobalt)" className="bullet-icon" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;

