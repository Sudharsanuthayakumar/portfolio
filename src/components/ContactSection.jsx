import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const ContactSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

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
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Construct mailto URL fallback to ensure genuine message delivery without server pretense
    const mailtoSubject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    const mailtoUrl = `mailto:sudharsanuthayakumar963@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    window.location.href = mailtoUrl;

    setFormSubmitted(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 6000);
  };

  return (
    <section id="contact" ref={sectionRef} className="section-padding contact-section">
      <div className="container">

        {/* Section Header */}
        <div className={`contact-header ${isVisible ? 'animate-in' : ''}`}>
          <span className="text-label">CONTACT</span>
        </div>

        {/* Closing Statement & Intro Grid */}
        <div className="contact-main-grid">

          {/* Left Column: Large Closing Statement */}
          <div className={`contact-statement-col ${isVisible ? 'animate-in' : ''}`}>
            <h2 className="contact-headline font-display">
              LET'S BUILD<br />
              SOMETHING<br />
              INTELLIGENT.
            </h2>

            <p className="contact-supporting-text">
              Interested in Data Science, Artificial Intelligence, Machine Learning, IoT, Embedded Systems, or innovative engineering opportunities? Let's connect.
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
                rel="noreferrer"
                className="btn btn-secondary social-btn"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://github.com/Sudharsanuthayakumar"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary social-btn"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>

          {/* Right Column: Premium Contact Form */}
          <div className={`contact-form-col ${isVisible ? 'animate-in' : ''}`}>

            <div className="contact-form-card">

              <div className="form-card-header">
                <h3 className="form-title font-display">SEND A DIRECT MESSAGE</h3>
                <p className="form-subtitle">Have an opportunity, project idea, or collaboration in mind? Send me a message.</p>
              </div>

              {formSubmitted ? (
                <div className="form-success-box">
                  <CheckCircle2 size={36} color="var(--accent-cobalt)" />
                  <h4 className="success-title font-display">MAIL CLIENT LAUNCHED</h4>
                  <p className="success-desc">
                    Your message draft has been dispatched to your email application. Sudharsan will respond to your email promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="editorial-contact-form">

                  <div className="form-row-2col">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">YOUR NAME</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">EMAIL ADDRESS</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-subject">SUBJECT</label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      placeholder="Project, internship, collaboration, or opportunity"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-message">MESSAGE</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Tell me about your idea or opportunity..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="form-input form-textarea"
                    />
                  </div>

                  <button type="submit" className="btn btn-cobalt submit-btn">
                    <Send size={16} />
                    <span>SEND MESSAGE</span>
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;

