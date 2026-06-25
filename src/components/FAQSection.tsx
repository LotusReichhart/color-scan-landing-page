// src/components/FAQSection.tsx
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export const FAQSection: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container faq-container">
        <div className="faq-header text-center">
          <h2 className="title-md faq-title">{t.faq.title}</h2>
          <p className="faq-subtitle">{t.faq.subtitle}</p>
        </div>

        <div className="faq-list">
          {t.faq.list.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`glass-panel faq-item ${isOpen ? "faq-open" : ""}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question-row">
                  <h3 className="faq-question">{item.q}</h3>
                  <div className="chevron-wrapper">
                    <ChevronDown className="chevron-icon" size={20} />
                  </div>
                </div>
                
                <div className="faq-answer-wrapper">
                  <div className="faq-answer-content">
                    <p className="faq-answer">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .faq-section {
          padding: 8rem 0;
          position: relative;
        }

        .faq-container {
          max-width: 800px;
        }

        .faq-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .faq-title {
          margin-bottom: 1rem;
        }

        .faq-subtitle {
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .faq-item {
          padding: 1.5rem 2rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .faq-question-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.5rem;
        }

        .faq-question {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .chevron-wrapper {
          color: var(--text-secondary);
          transition: var(--transition-smooth);
          display: flex;
          align-items: center;
        }

        .faq-open .chevron-wrapper {
          transform: rotate(180deg);
          color: var(--accent-teal);
        }

        .faq-open .faq-question {
          color: var(--text-primary);
        }

        .faq-answer-wrapper {
          display: grid;
          grid-template-rows: 0fr;
          transition: grid-template-rows 300ms cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }

        .faq-open .faq-answer-wrapper {
          grid-template-rows: 1fr;
        }

        .faq-answer-content {
          min-height: 0;
        }

        .faq-answer {
          padding-top: 1rem;
          color: var(--text-secondary);
          font-size: 0.98rem;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .faq-section {
            padding: 5rem 0;
          }
          .faq-item {
            padding: 1.25rem 1.5rem;
          }
          .faq-question {
            font-size: 1.05rem;
          }
        }
      `}</style>
    </section>
  );
};
