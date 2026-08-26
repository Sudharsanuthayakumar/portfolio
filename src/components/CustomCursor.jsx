import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const isTouchDevice = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      isTouchDevice.current = true;
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let targetRingScale = 1;
    let isClicking = false;
    let isHovered = false;
    let isVisible = false;
    let animationFrameId = null;
    let isRunning = false;

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dotX = mouseX;
        dotY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = isHovered ? '0.85' : '0.45';
      }

      startLoop();
    };

    const handleMouseDown = () => {
      isClicking = true;
      targetRingScale = 0.85;
      startLoop();
    };

    const handleMouseUp = () => {
      isClicking = false;
      targetRingScale = isHovered ? 1.25 : 1;
      startLoop();
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const hovered = Boolean(
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('.project-flip-card') ||
        target.closest('.skill-flip-card') ||
        target.closest('.contact-info-pill') ||
        target.closest('.social-btn') ||
        target.closest('.cert-wall-item')
      );

      if (hovered !== isHovered) {
        isHovered = hovered;
        targetRingScale = isClicking ? 0.85 : (isHovered ? 1.25 : 1);
        if (ringRef.current) {
          ringRef.current.style.backgroundColor = isHovered ? 'rgba(30, 64, 175, 0.08)' : 'transparent';
          ringRef.current.style.borderColor = isHovered ? 'var(--accent-cobalt)' : 'rgba(30, 64, 175, 0.5)';
        }
        startLoop();
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Smooth Lerp Loop with Automatic Idle Sleep
    const render = () => {
      const easeDot = prefersReducedMotion ? 1 : 0.55;
      const easeRing = prefersReducedMotion ? 1 : 0.18;
      const easeScale = 0.2;

      dotX += (mouseX - dotX) * easeDot;
      dotY += (mouseY - dotY) * easeDot;

      ringX += (mouseX - ringX) * easeRing;
      ringY += (mouseY - ringY) * easeRing;

      ringScale += (targetRingScale - ringScale) * easeScale;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) scale(${ringScale})`;
      }

      // Check if motion has settled
      const distRing = Math.hypot(mouseX - ringX, mouseY - ringY);
      const distDot = Math.hypot(mouseX - dotX, mouseY - dotY);
      const scaleDiff = Math.abs(targetRingScale - ringScale);

      if (distRing < 0.1 && distDot < 0.1 && scaleDiff < 0.005) {
        isRunning = false;
      } else {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      {/* Central Dot */}
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          margin: '-3px 0 0 -3px',
          borderRadius: '50%',
          backgroundColor: 'var(--accent-cobalt)',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: 0,
          transition: 'opacity 0.2s ease',
          boxShadow: '0 0 10px rgba(30, 64, 175, 0.4)',
          willChange: 'transform'
        }}
      />

      {/* Outer Spring Ring */}
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          margin: '-16px 0 0 -16px',
          borderRadius: '50%',
          border: '1.5px solid rgba(30, 64, 175, 0.5)',
          backgroundColor: 'transparent',
          pointerEvents: 'none',
          zIndex: 99998,
          opacity: 0,
          transition: 'opacity 0.2s ease, background-color 0.2s ease, border-color 0.2s ease',
          willChange: 'transform'
        }}
      />
    </>
  );
};

export default CustomCursor;
