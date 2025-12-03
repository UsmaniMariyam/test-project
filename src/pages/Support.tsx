import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Support.css';

const Support: React.FC = () => {
  const { currentLanguage, availableLanguages, changeLanguage } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const faqs = [
    {
      question: 'Is MediGuide free to use?',
      answer: 'Yes, MediGuide is completely free to use. We believe healthcare information should be accessible to everyone.',
    },
    {
      question: 'Can MediGuide replace my doctor?',
      answer: 'No, MediGuide provides general health information and guidance. Always consult with a qualified healthcare professional for diagnosis and treatment.',
    },
    {
      question: 'Which languages are supported?',
      answer: 'MediGuide currently supports English, Hindi, Tamil, Telugu, and Bengali. We are working on adding more languages.',
    },
    {
      question: 'Is my health data secure?',
      answer: 'Yes, we take your privacy seriously. All your health data is encrypted and stored securely. We never share your personal information with third parties.',
    },
    {
      question: 'How accurate is the AI health assistant?',
      answer: 'Our AI is trained on medical literature and guidelines. However, it provides general information only. For accurate diagnosis, please consult a healthcare professional.',
    },
    {
      question: 'What should I do in a medical emergency?',
      answer: 'In case of a medical emergency, immediately call 108 or visit your nearest emergency room. Do not rely on online tools for emergency situations.',
    },
  ];

  return (
    <div className="support-page">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <a href="/" className="logo">MediGuide</a>
          <nav className="nav">
            <a href="/">Home</a>
            <a href="/symptom-checker">Symptom Checker</a>
            <a href="/chatbot">Chatbot</a>
            <a href="/about">About</a>
            <a href="/support" className="active">Support</a>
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
      <section className="support-hero">
        <div className="hero-content">
          <h1>How Can We Help You?</h1>
          <p>Find answers to common questions or get in touch with our support team</p>
        </div>
      </section>

      {/* Main Content */}
      <main className="support-content">
        {/* Quick Help Cards */}
        <section className="quick-help-section">
          <div className="section-container">
            <div className="help-cards">
              <div className="help-card">
                <div className="help-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                  </svg>
                </div>
                <h3>FAQs</h3>
                <p>Find quick answers to common questions</p>
              </div>
              <div className="help-card">
                <div className="help-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
                <h3>Live Chat</h3>
                <p>Chat with our AI assistant 24/7</p>
              </div>
              <div className="help-card">
                <div className="help-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <h3>Email Support</h3>
                <p>Get help via email within 24 hours</p>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Notice */}
        <section className="emergency-notice">
          <div className="section-container">
            <div className="notice-box">
              <svg className="notice-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                <line x1="12" y1="9" x2="12" y2="13"></line>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
              <div className="notice-content">
                <h3>Medical Emergency?</h3>
                <p>For immediate medical assistance, call <strong>108</strong> or visit your nearest emergency room. Do not use this form for emergencies.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="faqs-section">
          <div className="section-container">
            <h2>Frequently Asked Questions</h2>
            <div className="faqs-list">
              {faqs.map((faq, index) => (
                <div key={index} className="faq-item">
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="contact-section">
          <div className="section-container">
            <h2>Still Need Help?</h2>
            <p className="section-subtitle">Fill out the form below and we'll get back to you within 24 hours</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="technical">Technical Issue</option>
                  <option value="account">Account Help</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="submit-button">
                Send Message
              </button>
            </form>
          </div>
        </section>

        {/* Contact Info */}
        <section className="contact-info-section">
          <div className="section-container">
            <div className="contact-info-grid">
              <div className="contact-info-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                <h3>Email</h3>
                <p>support@mediguide.com</p>
              </div>
              <div className="contact-info-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <h3>Response Time</h3>
                <p>Within 24 hours</p>
              </div>
              <div className="contact-info-card">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <h3>Location</h3>
                <p>India</p>
              </div>
            </div>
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

export default Support;
