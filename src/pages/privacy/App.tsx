// src/pages/privacy/App.tsx
import React from "react";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { useLanguage } from "../../context/LanguageContext";

export const App: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="legal-app">
      <Header isLegalPage={true} />

      <main className="container legal-main">
        <div className="glow-container">
          <div className="glow-orb glow-orb-1"></div>
          <div className="glow-orb glow-orb-3"></div>
        </div>

        <article className="glass-panel legal-content-box animate-fade-up">
          <h1 className="title-md legal-page-title">{t.privacy.title}</h1>
          <p className="last-updated">{t.privacy.lastUpdated}</p>
          
          <div className="divider"></div>

          <p className="intro-text">{t.privacy.introduction}</p>

          <div className="legal-sections">
            {t.privacy.sections.map((section, idx) => (
              <section key={idx} className="legal-section-block">
                <h2 className="title-sm section-heading">{section.heading}</h2>
                <p className="section-body">{section.content}</p>
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />

      <style>{`
        .legal-app {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .legal-main {
          padding: 5rem 1.5rem;
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .legal-content-box {
          width: 100%;
          max-width: 850px;
          padding: 4rem 3.5rem;
        }

        .legal-page-title {
          font-family: var(--font-heading);
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .last-updated {
          color: var(--text-muted);
          font-size: 0.95rem;
          font-weight: 500;
        }

        .divider {
          width: 100%;
          height: 1px;
          background: var(--border-glass-active);
          margin: 2rem 0;
        }

        .intro-text {
          font-size: 1.05rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 2.5rem;
        }

        .legal-sections {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .legal-section-block {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .section-heading {
          font-family: var(--font-heading);
          color: var(--text-primary);
          font-size: 1.3rem;
        }

        .section-body {
          color: var(--text-secondary);
          font-size: 0.98rem;
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .legal-main {
            padding: 3rem 1rem;
          }
          .legal-content-box {
            padding: 2.5rem 1.5rem;
          }
          .section-heading {
            font-size: 1.15rem;
          }
        }
      `}</style>
    </div>
  );
};
