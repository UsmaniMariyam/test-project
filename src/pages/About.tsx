import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './About.css';

const About: React.FC = () => {
  const { currentLanguage, availableLanguages, changeLanguage } = useLanguage();

  return (
    <div className="about-page">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <a href="/" className="logo">MediGuide</a>
          <nav className="nav">
            <a href="/">Home</a>
            <a href="/symptom-checker">Symptom Checker</a>
            <a href="/chatbot">Chatbot</a>
            <a href="/about" className="active">About</a>
            <a href="/support">Support</a>
          </nav>
          <select
            value={currentLanguage}
            onChange={(e) => changeLanguage(e.target.value)}
            className="language-selector"
          >
            {availableLanguages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.nativeName}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About MediGuide</h1>
          <p>Empowering healthcare access through AI-powered multilingual guidance</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="about-content">
        {/* Mission Section */}
        <section className="content-section">
          <div className="section-container">
            <h2>Our Mission</h2>
            <p className="lead-text">
              MediGuide is dedicated to making healthcare information accessible to everyone, 
              regardless of language barriers. We believe that quality health guidance should 
              be available to all, in a language they understand.
            </p>
            <p>
              Our AI-powered platform provides trusted medical information, symptom checking, 
              and healthcare guidance in multiple Indian languages, helping millions make 
              informed decisions about their health.
            </p>
          </div>
        </section>

        {/* What We Do */}
        <section className="content-section gray-bg">
          <div className="section-container">
            <h2>What We Do</h2>
            <div className="features-grid">
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <h3>AI Health Assistant</h3>
                <p>24/7 access to AI-powered health guidance in your preferred language</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </div>
                <h3>Symptom Checker</h3>
                <p>Understand your symptoms with our intelligent assessment tool</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                  </svg>
                </div>
                <h3>Multilingual Support</h3>
                <p>Available in English, Hindi, Tamil, Telugu, and Bengali</p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="content-section">
          <div className="section-container">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <h3>Accessibility</h3>
                <p>Healthcare information should be available to everyone, everywhere</p>
              </div>
              <div className="value-card">
                <h3>Trust</h3>
                <p>We provide accurate, evidence-based health information</p>
              </div>
              <div className="value-card">
                <h3>Privacy</h3>
                <p>Your health data is secure and confidential</p>
              </div>
              <div className="value-card">
                <h3>Innovation</h3>
                <p>Leveraging AI to improve healthcare accessibility</p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="content-section stats-section">
          <div className="section-container">
            <h2>Our Impact</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-number">50,000+</div>
                <div className="stat-label">Active Users</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">5</div>
                <div className="stat-label">Languages Supported</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Availability</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">100%</div>
                <div className="stat-label">Secure & Private</div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="content-section gray-bg">
          <div className="section-container">
            <h2>Our Commitment</h2>
            <p className="lead-text">
              MediGuide is committed to bridging the healthcare information gap in India. 
              We work with medical professionals and AI experts to ensure our platform 
              provides accurate, helpful, and culturally sensitive health guidance.
            </p>
            <p>
              While we provide valuable health information, we always encourage users to 
              consult with qualified healthcare professionals for diagnosis and treatment. 
              MediGuide is a tool to empower, not replace, professional medical care.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="page-footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href="/about">About</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/support">Support</a>
            <a href="/contact">Contact Us</a>
          </div>
          <p className="copyright">© 2025 MediGuide. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default About;
