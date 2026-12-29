import React, { useEffect, useState } from 'react';

const GlobalBackground = ({ activeSection = 'hero' }) => {
  const [isPaused, setIsPaused] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div
      className={`global-bg-container section-${activeSection}${isPaused ? ' bg-paused' : ''}`}
      aria-hidden="true"
    >
      {/* 1. Base Subtle Radial Blue Lights */}
      <div className="bg-radial-light light-1" />
      <div className="bg-radial-light light-2" />
      <div className="bg-radial-light light-3" />

      {/* 2. Faint Technical Data Grid */}
      <div className="bg-data-grid" />

      {/* 3. Fine Grain Noise Texture Overlay */}
      <div className="bg-noise-overlay" />

      {/* 4. Abstract Vector Neural Connection Lines & Data Flow SVGs */}
      <svg className="bg-connection-svg" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
        <path
          d="M-100,200 C300,100 400,450 800,300 C1100,180 1350,380 1540,250"
          stroke="rgba(30, 64, 175, 0.065)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          className="bg-svg-path path-float-1"
        />
        <path
          d="M-50,650 C250,550 500,750 950,580 C1200,480 1400,720 1550,600"
          stroke="rgba(30, 64, 175, 0.05)"
          strokeWidth="1"
          className="bg-svg-path path-float-2"
        />
        <path
          d="M100,-50 C200,300 150,600 300,950"
          stroke="rgba(30, 64, 175, 0.04)"
          strokeWidth="1"
          strokeDasharray="6 8"
          className="bg-svg-path path-float-3"
        />
        <path
          d="M1340,-50 C1200,250 1300,650 1150,950"
          stroke="rgba(30, 64, 175, 0.045)"
          strokeWidth="1"
          className="bg-svg-path path-float-1"
        />

        <circle cx="300" cy="100" r="3" fill="rgba(30, 64, 175, 0.15)" className="node-pulse-1" />
        <circle cx="800" cy="300" r="2.5" fill="rgba(30, 64, 175, 0.12)" className="node-pulse-2" />
        <circle cx="1100" cy="180" r="3" fill="rgba(30, 64, 175, 0.14)" className="node-pulse-3" />
        <circle cx="500" cy="750" r="2.5" fill="rgba(30, 64, 175, 0.12)" className="node-pulse-1" />
        <circle cx="950" cy="580" r="3" fill="rgba(30, 64, 175, 0.15)" className="node-pulse-2" />
      </svg>

      {/* 5. Sparse Decorative Data Particles */}
      <div className="bg-particle particle-1" />
      <div className="bg-particle particle-2" />
      <div className="bg-particle particle-3" />
      <div className="bg-particle particle-4" />
      <div className="bg-particle particle-5" />
      <div className="bg-particle particle-6" />
      <div className="bg-particle particle-7" />
      <div className="bg-particle particle-8" />
    </div>
  );
};

export default React.memo(GlobalBackground);
