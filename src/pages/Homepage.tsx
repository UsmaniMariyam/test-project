import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import './Homepage.css';

const Homepage: React.FC = () => {
  const { t, currentLanguage, availableLanguages, changeLanguage } = useLanguage();
  const { isAuthenticated, user, login, loginWithGoogle, logout, isLoading, error } = useAuth();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      setEmail('');
      setPassword('');
    } catch (err) {
      // Error is handled in AuthContext
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (err) {
      // Error is handled in AuthContext
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="homepage">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo">MediGuide</div>
          <nav className="nav">
            <a href="/">{t('nav.home')}</a>
            <a href="/symptom-checker">{t('nav.symptomChecker')}</a>
            <a href="/chatbot">{t('nav.chatbot')}</a>
            <a href="/about">{t('nav.about')}</a>
            <a href="/support">{t('nav.support')}</a>
          </nav>
          <div className="header-actions">
            <select
              value={currentLanguage}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => changeLanguage(e.target.value)}
              className="language-selector"
            >
              {availableLanguages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.nativeName}
                </option>
              ))}
            </select>
            {isAuthenticated ? (
              <div className="user-menu">
                <span className="user-name">{user?.name}</span>
                <button className="logout-btn" onClick={handleLogout}>Logout</button>
              </div>
            ) : (
              <button className="login-btn">{t('nav.login')}</button>
            )}
          </div>
        </div>
      </header>

      {/* Emergency Banner */}
      <div className="emergency-banner">
        <div className="emergency-content">
          <svg className="emergency-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <span>For medical emergencies, call <strong>108</strong> or visit your nearest hospital immediately</span>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-badge">
              <svg className="badge-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              Trusted Healthcare Guidance
            </div>
            <h1 className="hero-title">{t('hero.title')}</h1>
            <p className="hero-subtitle">{t('hero.subtitle')}</p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Active Users</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">5</div>
                <div className="stat-label">Languages</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Available</div>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => window.location.href = '/chatbot'}>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
                {t('hero.startChat')}
              </button>
              <button className="btn btn-secondary" onClick={() => window.location.href = '/symptom-checker'}>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
                {t('hero.symptomChecker')}
              </button>
            </div>
          </div>
        </section>

        {/* Quick Access Panel */}
        <section className="quick-access-panel">
          <h2>{t('quickAccess.title')}</h2>
          {isAuthenticated ? (
            <div className="logged-in-panel">
              <p className="welcome-message">Welcome back, {user?.name}!</p>
              <div className="quick-actions">
                <button className="btn btn-primary" onClick={() => window.location.href = '/chatbot'}>
                  {t('hero.startChat')}
                </button>
                <button className="btn btn-secondary" onClick={() => window.location.href = '/symptom-checker'}>
                  {t('hero.symptomChecker')}
                </button>
              </div>
              <button className="btn btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <form className="login-form" onSubmit={handleLogin}>
                {error && <div className="error-message">{error}</div>}
                <input 
                  type="email" 
                  placeholder={t('quickAccess.email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <input 
                  type="password" 
                  placeholder={t('quickAccess.password')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                />
                <button type="submit" className="btn btn-primary" disabled={isLoading}>
                  {isLoading ? 'Logging in...' : t('quickAccess.login')}
                </button>
                <button 
                  type="button" 
                  className="btn btn-google" 
                  onClick={handleGoogleLogin}
                  disabled={isLoading}
                >
                  {t('quickAccess.googleLogin')}
                </button>
              </form>
              <p className="signup-link">
                {t('quickAccess.newUser')} <a href="/signup">{t('quickAccess.createAccount')}</a>
              </p>
            </>
          )}
          <div className="feature-badges">
            <span className="badge">{t('quickAccess.badges.verifiedData')}</span>
            <span className="badge">{t('quickAccess.badges.fastResponses')}</span>
            <span className="badge">{t('quickAccess.badges.multilingualSupport')}</span>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <div className="section-header">
            <span className="section-label">Our Services</span>
            <h2 className="section-title">Comprehensive Healthcare Solutions</h2>
            <p className="section-description">
              Access trusted medical guidance in your preferred language, anytime, anywhere
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
              <h3>{t('features.symptomChecker.title')}</h3>
              <p>{t('features.symptomChecker.description')}</p>
              <a href="/symptom-checker" className="service-link">
                Learn More →
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
              <h3>{t('features.chatbot.title')}</h3>
              <p>{t('features.chatbot.description')}</p>
              <a href="/chatbot" className="service-link">
                Learn More →
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="9" y1="9" x2="15" y2="9"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
              </div>
              <h3>{t('features.medicineInfo.title')}</h3>
              <p>{t('features.medicineInfo.description')}</p>
              <a href="/medicine-info" className="service-link">
                Learn More →
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h3>{t('features.secure.title')}</h3>
              <p>{t('features.secure.description')}</p>
              <a href="/security" className="service-link">
                Learn More →
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3>{t('features.available.title')}</h3>
              <p>{t('features.available.description')}</p>
              <a href="/availability" className="service-link">
                Learn More →
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon-wrapper">
                <svg className="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
              </div>
              <h3>{t('features.summary.title')}</h3>
              <p>{t('features.summary.description')}</p>
              <a href="/summary" className="service-link">
                Learn More →
              </a>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="how-it-works">
          <h2>{t('howItWorks.title')}</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <p>{t('howItWorks.step1')}</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <p>{t('howItWorks.step2')}</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <p>{t('howItWorks.step3')}</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <p>{t('howItWorks.step4')}</p>
            </div>
          </div>
        </section>

        {/* Patient Stories Section */}
        <section className="testimonials-section">
          <div className="section-header">
            <span className="section-label">Patient Stories</span>
            <h2 className="section-title">Trusted by Thousands Across India</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                "MediGuide helped me understand my symptoms in my native language. The AI chatbot is incredibly helpful and gave me peace of mind before visiting my doctor."
              </p>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div className="author-info">
                    <p className="author-name">Priya Sharma</p>
                    <p className="author-location">Mumbai, Maharashtra</p>
                  </div>
                </div>
                <div className="testimonial-rating">
                  <span>★★★★★</span>
                  <span className="rating-text">5.0</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                "As someone who speaks Tamil, I appreciate having health information in my language. The symptom checker is accurate and easy to use."
              </p>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div className="author-info">
                    <p className="author-name">Rajesh Kumar</p>
                    <p className="author-location">Chennai, Tamil Nadu</p>
                  </div>
                </div>
                <div className="testimonial-rating">
                  <span>★★★★★</span>
                  <span className="rating-text">5.0</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-text">
                "The 24/7 availability is a lifesaver. I can get health guidance anytime, and the doctor-ready summary feature helps me communicate better with my physician."
              </p>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="author-avatar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <div className="author-info">
                    <p className="author-name">Ananya Patel</p>
                    <p className="author-location">Bangalore, Karnataka</p>
                  </div>
                </div>
                <div className="testimonial-rating">
                  <span>★★★★★</span>
                  <span className="rating-text">5.0</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="trust-section">
          <h2>{t('trust.title')}</h2>
          <div className="trust-badges">
            <div className="trust-badge">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              <span>{t('trust.badges.secureAI')}</span>
            </div>
            <div className="trust-badge">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
              </svg>
              <span>{t('trust.badges.fast')}</span>
            </div>
            <div className="trust-badge">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <span>{t('trust.badges.reliable')}</span>
            </div>
            <div className="trust-badge">
              <svg className="trust-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                <line x1="2" y1="12" x2="22" y2="12"></line>
              </svg>
              <span>{t('trust.badges.multilingual')}</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-links">
            <a href="/about">{t('footer.about')}</a>
            <a href="/privacy">{t('footer.privacy')}</a>
            <a href="/terms">{t('footer.terms')}</a>
            <a href="/support">{t('footer.support')}</a>
            <a href="/contact">{t('footer.contact')}</a>
          </div>
          <p className="copyright">{t('footer.copyright')}</p>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
