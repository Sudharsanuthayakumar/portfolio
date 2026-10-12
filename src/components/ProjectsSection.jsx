import React, { useState, useEffect, useRef } from 'react';
import { Award, RotateCw } from 'lucide-react';

const ProjectsSection = () => {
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

  const projectsData = [
    {
      id: 'idms',
      title: 'IoT-Intelligent Drainage Management System (IDMS)',
      category: 'SMART CITY / IOT / REAL-TIME ANALYTICS',
      accentColor: '#2563EB',
      accentRgb: '37, 99, 235',
      description: 'Developed an IoT-based smart drainage monitoring solution to continuously track water level, flow rate, overflow, and hazardous gas accumulation in drainage networks with real-time cloud alerts and analytics dashboards for flood prevention.',
      recognition: 'Selected for recognition at EDII (Entrepreneurship Development and Innovation Institute).',
      tags: ['ESP32', 'Sensors', 'IoT', 'Cloud Integration', 'Real-Time Monitoring', 'Analytics']
    },
    {
      id: 'ckd-prediction',
      title: 'Chronic Kidney Disease (CKD) Prediction',
      category: 'MACHINE LEARNING / HEALTHCARE AI',
      accentColor: '#0284C7',
      accentRgb: '2, 132, 199',
      description: 'A machine learning project focused on predicting the presence or absence of chronic kidney disease using a classification approach.',
      keyDetails: [
        'Explored data preprocessing and preparation for machine learning.',
        'Worked with model training and classification-based prediction.',
        'Applied machine learning concepts to a healthcare-related problem.',
        'Explored how data-driven predictions can support healthcare applications.'
      ],
      tags: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning']
    },
    {
      id: 'traffic-ai',
      title: 'AI-Driven Intelligent Traffic Management, Vehicle Theft Detection & Emergency Green Corridor System for Smart Cities',
      category: 'COMPUTER VISION / DEEP LEARNING / SMART CITIES',
      accentColor: '#7C3AED',
      accentRgb: '124, 58, 237',
      description: 'An AI-powered smart city traffic intelligence framework that dynamically evaluates congestion, identifies stolen vehicles via automated number-plate recognition (ANPR), and clears green corridors for emergency vehicles.',
      tags: [
        'Computer Vision',
        'Deep Learning',
        'Vehicle Detection',
        'Traffic Density',
        'ANPR Vision',
        'Theft Detection',
        'Emergency Corridor'
      ]
    },
    {
      id: 'waste-bot',
      title: 'AI-Powered Autonomous Waste Collection Robot with Smart Navigation & IoT Monitoring',
      category: 'ROBOTICS / AI / IOT',
      accentColor: '#0891B2',
      accentRgb: '8, 145, 178',
      description: 'An autonomous mobile robot for smart facility sanitation combining AI vision for real-time obstacle avoidance & path planning with IoT cloud sensors for continuous waste bin telemetry.',
      tags: [
        'AI Obstacle Avoidance',
        'Route Planning',
        'Smart Navigation',
        'IoT Sensors',
        'Cloud Connectivity',
        'Real-time Telemetry'
      ]
    },
    {
      id: 'goods-bot',
      title: 'Autonomous Goods Carrying Robot',
      category: 'AUTONOMOUS ROBOTICS / LOGISTICS',
      accentColor: '#0891B2',
      accentRgb: '8, 145, 178',
      description: 'A robotic transport platform capable of carrying goods and autonomously tracking and following humans without a remote controller, built for hospital delivery, retail logistics, and defense.',
      tags: ['Human-Following', 'Autonomous Logistics', 'Sensor Fusion', 'Hospital & Retail']
    },
    {
      id: 'blind-stick',
      title: 'Smart Blind Stick',
      category: 'EMBEDDED SYSTEMS / ASSISTIVE TECH',
      accentColor: '#059669',
      accentRgb: '5, 150, 105',
      description: 'An ultrasonic sensor and Arduino-based assistive navigation system designed to detect low-level and high-level obstacles and deliver real-time haptic/audio warnings.',
      tags: ['Arduino', 'Ultrasonic Sensors', 'Assistive Tech', 'Real-Time Haptic Alerts']
    },
  ];

  return (
    <section id="projects" ref={sectionRef} className="section-padding border-bottom projects-section">
      <div className="container">

        {/* Section Header */}
        <div className={`projects-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">SELECTED WORK</span>
          <h2 className="projects-main-heading font-display">
            <span className="heading-line">PROJECTS THAT</span>
            <span className="heading-line">TURN IDEAS INTO</span>
            <span className="heading-line highlight">INTELLIGENT SYSTEMS.</span>
          </h2>
        </div>

        {/* 2-Column Equal-Sized 3D Flip Card Grid */}
        <div className={`projects-grid-2col ${isVisible ? 'animate-in' : ''}`}>
          {projectsData.map((project) => {
            const isTouchFlipped = activeFlippedCard === project.id;

            return (
              <div
                key={project.id}
                tabIndex={0}
                role="button"
                aria-label={`Project: ${project.title}. Click to flip.`}
                className={`project-flip-card ${isTouchFlipped ? 'touch-flipped' : ''}`}
                style={{
                  '--card-accent': project.accentColor,
                  '--card-accent-rgb': project.accentRgb
                }}
                onClick={() => handleCardClick(project.id)}
                onMouseMove={handleMouseMove}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(project.id);
                  }
                }}
              >
                <div className="project-flip-card-inner">

                  {/* FRONT SIDE */}
                  <div className="project-flip-card-front">
                    <div className="card-top-accent-line" style={{ backgroundColor: project.accentColor }} />
                    <div className="card-front-content">
                      <div className="card-top-header">
                        <span className="card-header-badge" style={{ color: project.accentColor }}>
                          <span className="card-accent-dot" style={{ backgroundColor: project.accentColor }} />
                          PROJECT
                        </span>
                        <span className="card-category-tag">{project.category}</span>
                      </div>

                      <h3 className="card-project-title font-display">
                        {project.title}
                      </h3>
                    </div>

                    <div className="card-front-footer">
                      <span className="flip-hint-wrapper">
                        <span className="flip-hint-text">FLIP TO VIEW DETAILS</span>
                        <RotateCw className="flip-icon" size={13} />
                      </span>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="project-flip-card-back">
                    <div className="card-top-accent-line" style={{ backgroundColor: project.accentColor }} />
                    <div className="back-card-content">
                      <div className="back-section-label" style={{ color: project.accentColor }}>
                        PROJECT OVERVIEW
                      </div>
                      <p className="back-project-desc">{project.description}</p>

                      <div className="back-section-label tech-label" style={{ color: project.accentColor }}>
                        TECHNOLOGIES
                      </div>
                      <div className="back-project-tags">
                        {project.tags.map((tag) => (
                          <span key={tag} className="project-tag-pill">{tag}</span>
                        ))}
                      </div>

                      {project.keyDetails && (
                        <>
                          <div className="back-section-label tech-label" style={{ color: project.accentColor }}>
                            KEY DETAILS
                          </div>
                          <ul className="back-key-details">
                            {project.keyDetails.map((detail, idx) => (
                              <li key={idx} className="back-key-detail-item">{detail}</li>
                            ))}
                          </ul>
                        </>
                      )}

                      {project.recognition && (
                        <div className="back-edii-badge" style={{ borderColor: `rgba(${project.accentRgb}, 0.25)`, backgroundColor: `rgba(${project.accentRgb}, 0.05)` }}>
                          <Award size={14} color={project.accentColor} />
                          <span>{project.recognition}</span>
                        </div>
                      )}
                    </div>

                    <div className="card-back-footer">
                      <span className="flip-hint-wrapper">
                        <RotateCw className="flip-icon flip-back-icon" size={13} />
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

export default ProjectsSection;



