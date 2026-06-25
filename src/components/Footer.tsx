// src/components/Footer.tsx
import React from "react";
import { Camera } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo-group-footer">
            <div className="logo-icon-container">
              <Camera className="logo-icon" />
            </div>
            <span className="logo-text">Color Scan</span>
          </div>
          <p className="footer-desc">{t.footer.desc}</p>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">{t.footer.links}</h4>
          <ul className="footer-links">
            <li><a href="./#features">{t.nav.features}</a></li>
            <li><a href="./#faq">{t.nav.faq}</a></li>
            <li><a href="./#download">{t.nav.download}</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="footer-col-title">{t.footer.legal}</h4>
          <ul className="footer-links">
            <li><a href="./privacy.html">{t.nav.privacy}</a></li>
            <li><a href="./terms.html">{t.nav.terms}</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="copyright">
          &copy; {currentYear} Color Scan. {t.footer.rights}
        </p>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-glass);
          padding: 5rem 0 2rem;
          margin-top: auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 4rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid var(--border-glass);
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          max-width: 380px;
        }

        .logo-group-footer {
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
          -webkit-text-fill-color: initial;
        }

        .logo-icon {
          color: white;
          width: 20px;
          height: 20px;
        }

        .footer-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .footer-col-title {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: var(--text-secondary);
          font-size: 0.95rem;
          transition: var(--transition-smooth);
        }

        .footer-links a:hover {
          color: var(--text-primary);
          transform: translateX(4px);
          display: inline-block;
        }

        .footer-bottom {
          padding-top: 2rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .copyright {
          font-size: 0.9rem;
          color: var(--text-muted);
          text-align: center;
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .footer {
            padding: 3rem 0 1.5rem;
          }
        }
      `}</style>
    </footer>
  );
};
