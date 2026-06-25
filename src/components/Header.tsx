// src/components/Header.tsx
import React from "react";
import { Camera, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

interface HeaderProps {
  isLegalPage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ isLegalPage = false }) => {
  const { language, setLanguage, t } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "vi" : "en");
  };

  const getHomeLink = () => "./";
  const getFeaturesLink = () => isLegalPage ? "./#features" : "#features";
  const getFaqLink = () => isLegalPage ? "./#faq" : "#faq";

  return (
    <header className="sticky-header">
      <div className="container header-container">
        <a href={getHomeLink()} className="logo-group">
          <div className="logo-icon-container">
            <Camera className="logo-icon" />
          </div>
          <span className="logo-text">Color Scan</span>
        </a>

        <nav className="nav-menu">
          <a href={getFeaturesLink()} className="nav-link">
            {t.nav.features}
          </a>
          <a href={getFaqLink()} className="nav-link">
            {t.nav.faq}
          </a>
          <a href={isLegalPage ? "./#download" : "#download"} className="btn-nav">
            {t.nav.download}
          </a>
        </nav>

        <div className="header-actions">
          <button onClick={toggleLanguage} className="lang-toggle-btn" aria-label="Toggle language">
            <Globe size={18} />
            <span className="lang-label">{language === "en" ? "EN" : "VI"}</span>
          </button>
        </div>
      </div>

      <style>{`
        .sticky-header {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 100;
          background: rgba(3, 4, 7, 0.75);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-glass);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 70px;
        }

        .logo-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1.5rem;
          font-weight: 800;
          font-family: var(--font-heading);
          background: var(--accent-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .logo-icon-container {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: var(--accent-gradient);
          padding: 1px;
          -webkit-text-fill-color: initial; /* Reset gradient fill for icon wrapper */
        }

        .logo-icon {
          color: white;
          width: 20px;
          height: 20px;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link {
          font-size: 0.95rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition-smooth);
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .btn-nav {
          background: var(--bg-glass);
          color: var(--text-primary);
          border: 1px solid var(--border-glass);
          border-radius: 9999px;
          padding: 0.5rem 1.2rem;
          font-size: 0.9rem;
          font-weight: 600;
          transition: var(--transition-smooth);
        }

        .btn-nav:hover {
          background: var(--bg-glass-hover);
          border-color: var(--border-glass-active);
          transform: translateY(-1px);
        }

        .header-actions {
          display: flex;
          align-items: center;
        }

        .lang-toggle-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--bg-glass);
          color: var(--text-primary);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          padding: 0.5rem 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .lang-toggle-btn:hover {
          background: var(--bg-glass-hover);
          border-color: var(--border-glass-active);
        }

        .lang-label {
          font-size: 0.85rem;
        }

        @media (max-width: 768px) {
          .nav-menu {
            display: none; /* Hide standard links on mobile */
          }
        }
      `}</style>
    </header>
  );
};
