import React, { useState, useEffect, useRef } from 'react';
import {
  Code2,
  BarChart3,
  Brain,
  Database,
  Layers,
  Cpu,
  Sparkles,
  RotateCw
} from 'lucide-react';

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFlippedCard, setActiveFlippedCard] = useState(null);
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

  const handleCardClick = (id) => {
    setActiveFlippedCard((prevId) => (prevId === id ? null : id));
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
    e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
  };

  const skillGroups = [
    {
      id: '01',
      title: 'PROGRAMMING',
      accentColor: '#2563EB',
      accentRgb: '37, 99, 235',
      icon: Code2,
      preview: 'Python · Java · SQL',
      skills: ['Python', 'Java (Basics)', 'SQL']
    },
    {
      id: '02',
      title: 'DATA & ANALYTICS',
      accentColor: '#D97706',
      accentRgb: '217, 119, 6',
      icon: BarChart3,
      preview: 'Power BI · Tableau · Dashboards',
      skills: ['Power BI', 'Tableau', 'Advanced Excel', 'Dashboards', 'Real-Time Monitoring']
    },
    {
      id: '03',
      title: 'AI / MACHINE LEARNING',
      accentColor: '#7C3AED',
      accentRgb: '124, 58, 237',
      icon: Brain,
      preview: 'Computer Vision · Deep Learning · NLP',
      skills: ['Computer Vision', 'Deep Learning', 'Regression', 'Classification', 'Clustering', 'NLP Basics']
    },
    {
      id: '04',
      title: 'DATA SCIENCE & DATABASES & BIG DATA',
      accentColor: '#D97706',
      accentRgb: '217, 119, 6',
      icon: Database,
      preview: 'NumPy · Pandas · MySQL · MongoDB',
      skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'MySQL', 'MongoDB', 'PySpark']
    },
    {
      id: '05',
      title: 'DEVELOPMENT TOOLS & PLATFORMS',
      accentColor: '#0284C7',
      accentRgb: '2, 132, 199',
      icon: Layers,
      preview: 'Git · GitHub · React · Flask',
      skills: ['Git', 'GitHub', 'React', 'Flask', 'PyCharm', 'Google Colab', 'Anaconda']
    },
    {
      id: '06',
      title: 'IOT & EMBEDDED SYSTEMS & ELECTRONICS',
      accentColor: '#059669',
      accentRgb: '5, 150, 105',
      icon: Cpu,
      preview: 'ESP32 · Sensors · MQTT · Electronics',
      skills: ['ESP32', 'Sensors', 'MQTT', 'Cloud Integration', 'Advanced Electronics', 'Embedded Systems', 'PCB Design', 'PCB Assembly & Fabrication']
    },
    {
      id: '07',
      title: 'SOFT SKILLS',
      accentColor: '#7C3AED',
      accentRgb: '124, 58, 237',
      icon: Sparkles,
      preview: 'Communication · Creative Thinking',
      skills: ['Communication', 'Time Management', 'Honesty', 'Creative Thinking']
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="section-padding border-bottom skills-section">
      <div className="container">

        {/* Section Header */}
        <div className={`skills-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">SKILLS</span>
          <h2 className="section-title font-display">WHAT I WORK WITH.</h2>
        </div>

        {/* 3D Interactive Flip Skill Cards Grid */}
        <div className={`skills-wall-grid ${isVisible ? 'animate-in' : ''}`}>
          {skillGroups.map((group, index) => {
            const isOdd = index % 2 === 0;
            const isTouchFlipped = activeFlippedCard === group.id;
            const IconComponent = group.icon;

            return (
              <div
                key={group.id}
                tabIndex={0}
                role="button"
                aria-label={`Skill category: ${group.title}. Click to flip.`}
                className={`skill-flip-card ${isOdd ? 'slide-from-left' : 'slide-from-right'} ${isTouchFlipped ? 'touch-flipped' : ''}`}
                style={{
                  '--card-accent': group.accentColor,
                  '--card-accent-rgb': group.accentRgb
                }}
                onClick={() => handleCardClick(group.id)}
                onMouseMove={handleMouseMove}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(group.id);
                  }
                }}
              >
                <div className="skill-flip-card-inner">

                  {/* FRONT SIDE */}
                  <div className="skill-flip-card-front">
                    <div className="card-top-accent-line" style={{ backgroundColor: group.accentColor }} />
                    <div className="skill-front-main-content">
                      <div className="skill-category-icon-wrapper" style={{ backgroundColor: `rgba(${group.accentRgb}, 0.08)`, color: group.accentColor }}>
                        <IconComponent size={28} />
                      </div>
                      <h3 className="front-group-title">{group.title}</h3>
                      <p className="front-tech-preview">{group.preview}</p>
                    </div>

                    <div className="skill-front-footer">
                      <span className="flip-hint-wrapper">
                        <span className="flip-hint-text">EXPLORE SKILLS</span>
                        <RotateCw className="flip-icon" size={12} />
                      </span>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="skill-flip-card-back">
                    <div className="card-top-accent-line" style={{ backgroundColor: group.accentColor }} />
                    <div className="back-group-header">
                      <div className="back-group-title-wrapper">
                        <IconComponent size={16} color={group.accentColor} />
                        <h4 className="back-group-title">{group.title}</h4>
                      </div>
                      <span className="group-count" style={{ backgroundColor: `rgba(${group.accentRgb}, 0.08)`, color: group.accentColor }}>
                        {group.skills.length} TECHS
                      </span>
                    </div>

                    <div className="back-skill-tags-wrapper">
                      {group.skills.map((skill) => (
                        <span key={skill} className="skill-tag-pill">
                          <span className="tag-dot" style={{ backgroundColor: group.accentColor }}></span>
                          <span className="tag-text">{skill}</span>
                        </span>
                      ))}
                    </div>

                    <div className="skill-back-footer">
                      <span className="flip-hint-wrapper">
                        <RotateCw className="flip-icon flip-back-icon" size={12} />
                        <span className="flip-hint-text">FLIP BACK</span>
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;



