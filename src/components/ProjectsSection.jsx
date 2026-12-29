import React, { useState, useEffect, useRef } from 'react';
import { Award, RotateCw, ChevronDown } from 'lucide-react';

const INITIAL_VISIBLE_COUNT = 4;

const PROJECTS_DATA = [
  {
    id: 'skin-disorder-prediction',
    title: 'Skin Disorder Prediction',
    category: 'MACHINE LEARNING / HEALTHCARE AI',
    accentColor: '#0D9488',
    accentRgb: '13, 148, 136',
    description: 'A machine learning project designed to classify six types of skin diseases using clinical and histopathological attributes to support early identification and clinical decision-making.',
    keyDetails: [
      'Performed data analysis and preprocessing on clinical and histopathological patient records.',
      'Handled missing values, feature correlations, and different feature scales.',
      'Trained and compared multiple classification algorithms, including Logistic Regression, SVM, Random Forest, and XGBoost.',
      'Explored machine learning-based decision support to help doctors identify potential skin disorders at an early stage.'
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning', 'Healthcare AI', 'XGBoost']
  },
  {
    id: 'walk-run-classification',
    title: 'Walk & Run Activity Classification',
    category: 'MACHINE LEARNING / ACTIVITY RECOGNITION',
    accentColor: '#7C3AED',
    accentRgb: '124, 58, 237',
    description: 'A machine learning project focused on classifying human physical activities as walking or running using wrist-based motion sensor data and predictive modelling.',
    keyDetails: [
      'Performed exploratory data analysis on 88,588 motion sensor records.',
      'Processed accelerometer and gyroscope readings to identify movement patterns.',
      'Developed and compared multiple machine learning classification models.',
      'Implemented a Multi-Layer Perceptron (MLP) neural network for activity classification.'
    ],
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning', 'MLP', 'XGBoost']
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
    id: 'traffic-ai',
    title: 'AI-Driven Intelligent Traffic Management, Vehicle Theft Detection & Emergency Green Corridor System for Smart Cities',
    category: 'COMPUTER VISION / DEEP LEARNING / SMART CITIES',
    accentColor: '#7C3AED',
    accentRgb: '124, 58, 237',
    description: 'An AI-powered smart city traffic intelligence framework that dynamically evaluates congestion, identifies stolen vehicles via automated number-plate recognition (ANPR), and clears green corridors for emergency vehicles.',
    tags: ['ESP32', 'Sensors', 'IoT', 'Real-Time Monitoring', 'Computer Vision', 'Deep Learning', 'Vehicle Detection', 'Traffic Density', 'Theft Detection', 'Emergency Corridor']
  },
  {
    id: 'weather-satellite',
    title: 'IoT-Based Weather Satellite System',
    category: 'INTERNET OF THINGS / EMBEDDED SYSTEMS',
    accentColor: '#2563EB',
    accentRgb: '37, 99, 235',
    description: 'An embedded systems project using Raspberry Pi Pico and multiple sensors to monitor environmental conditions, detect gas and smoke, track motion and orientation, and store sensor readings for further analysis.',
    keyDetails: [
      'Integrated Raspberry Pi Pico with multiple sensors for environmental monitoring.',
      'Used an MQ-2 sensor for gas and smoke detection.',
      'Integrated a BMP sensor and MPU6050 to monitor environmental parameters and motion or orientation.',
      'Used I2C communication for sensor interfacing and an SD card for storing collected sensor data.'
    ],
    tags: ['Raspberry Pi Pico', 'Python', 'IoT', 'MQ-2', 'BMP Sensor', 'MPU6050', 'I2C', 'SD Card']
  },
  {
    id: 'goods-bot',
    title: 'Autonomous Goods-Carrying Robot',
    category: 'AUTONOMOUS ROBOTICS / SMART LOGISTICS',
    accentColor: '#0891B2',
    accentRgb: '8, 145, 178',
    description: 'An autonomous robotic transport system designed to carry goods while detecting, tracking, and following a person without requiring a remote controller. The system is intended for applications such as hospital delivery, retail logistics, and material transportation.',
    keyDetails: [
      'Developed a robotic platform for autonomous goods transportation.',
      'Implemented human-following functionality without manual remote control.',
      'Used sensor-based detection and navigation for autonomous movement.',
      'Explored applications in hospital delivery, retail logistics, and material handling.'
    ],
    tags: ['Arduino', 'Robotics', 'Human Following', 'Ultrasonic Sensors', 'IR Sensors', 'Autonomous Navigation', 'Smart Logistics']
  },
];

const ProjectsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFlippedCard, setActiveFlippedCard] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isCollapsing, setIsCollapsing] = useState(false);
  const sectionRef = useRef(null);
  const collapseTimerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    return () => {
      if (collapseTimerRef.current) {
        clearTimeout(collapseTimerRef.current);
      }
    };
  }, []);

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

  const hasMoreProjects = PROJECTS_DATA.length > INITIAL_VISIBLE_COUNT;
  const visibleProjects = showAllProjects
    ? PROJECTS_DATA
    : PROJECTS_DATA.slice(0, INITIAL_VISIBLE_COUNT);

  const handleToggleProjects = () => {
    if (showAllProjects) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const hiddenIds = new Set(PROJECTS_DATA.slice(INITIAL_VISIBLE_COUNT).map((p) => p.id));

      if (reducedMotion) {
        setShowAllProjects(false);
        setActiveFlippedCard((prev) => (hiddenIds.has(prev) ? null : prev));
        return;
      }

      setIsCollapsing(true);
      if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current);
      collapseTimerRef.current = setTimeout(() => {
        setShowAllProjects(false);
        setIsCollapsing(false);
        setActiveFlippedCard((prev) => (hiddenIds.has(prev) ? null : prev));

        if (toggleBtnRef.current) {
          const rect = toggleBtnRef.current.getBoundingClientRect();
          if (rect.top < 80 || rect.bottom > window.innerHeight) {
            toggleBtnRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      }, 240);
    } else {
      if (collapseTimerRef.current) clearTimeout(collapseTimerRef.current);
      setIsCollapsing(false);
      setShowAllProjects(true);
    }
  };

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
          {visibleProjects.map((project, index) => {
            const isTouchFlipped = activeFlippedCard === project.id;
            const isExtraCard = index >= INITIAL_VISIBLE_COUNT;
            const extraCardClass = isExtraCard
              ? isCollapsing
                ? 'project-card-collapsing'
                : 'project-card-reveal'
              : '';

            return (
              <div
                key={project.id}
                tabIndex={0}
                role="button"
                aria-label={`Project: ${project.title}. Click to flip.`}
                className={`project-flip-card ${isTouchFlipped ? 'touch-flipped' : ''} ${extraCardClass}`}
                style={{
                  '--card-accent': project.accentColor,
                  '--card-accent-rgb': project.accentRgb,
                  ...(isExtraCard && !isCollapsing
                    ? { animationDelay: `${(index - INITIAL_VISIBLE_COUNT) * 0.08}s` }
                    : {}),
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

        {/* Centered Expand / Collapse Button (hidden if 4 or fewer projects) */}
        {hasMoreProjects && (
          <div className={`projects-toggle-wrapper ${isVisible ? 'animate-in' : ''}`}>
            <button
              ref={toggleBtnRef}
              type="button"
              className="btn btn-cobalt-subtle projects-toggle-btn"
              aria-expanded={showAllProjects && !isCollapsing}
              onClick={handleToggleProjects}
            >
              <span>{showAllProjects && !isCollapsing ? 'SHOW LESS' : 'MORE PROJECTS'}</span>
              <ChevronDown
                size={16}
                className={`projects-toggle-icon ${showAllProjects && !isCollapsing ? 'expanded' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default ProjectsSection;



