import React, { useState, useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    const currentRef = footerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer ref={footerRef} className={`footer-minimal-container ${isVisible ? 'animate-in' : ''}`}>
      <div className="container">

        <div className="footer-minimal-grid">

          {/* Brand & Location Block */}
          <div className="footer-left-block">
            <h2 className="footer-minimal-name font-display">SUDHARSAN U</h2>
            <div className="footer-minimal-tag">AI & MACHINE LEARNING ENGINEER</div>
            <div className="footer-minimal-location">Chennai, Tamil Nadu, India</div>
          </div>

          {/* Minimal Text Links */}
          <div className="footer-right-block">
            <div className="footer-text-links">
              <a
                href="https://linkedin.com/in/sudharsanuthayakumar963"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-text-link"
              >
                <span>LINKEDIN</span>
                <ArrowUpRight size={13} className="footer-link-icon" />
              </a>

              <a
                href="https://github.com/Sudharsanuthayakumar"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-text-link"
              >
                <span>GITHUB</span>
                <ArrowUpRight size={13} className="footer-link-icon" />
              </a>

              <a
                href="mailto:sudharsanuthayakumar963@gmail.com"
                className="footer-text-link"
              >
                <span>EMAIL</span>
                <ArrowUpRight size={13} className="footer-link-icon" />
              </a>
            </div>

            <div className="footer-bottom-row">
              <span className="footer-copyright">© 2027 SUDHARSAN U. ALL RIGHTS RESERVED.</span>
              <button onClick={scrollToTop} className="footer-top-link" aria-label="Scroll to top">
                <span>TOP</span>
                <ArrowUp size={12} className="footer-top-icon" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;


