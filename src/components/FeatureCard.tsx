// src/components/FeatureCard.tsx
import React from "react";
import type { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  delayIndex?: number;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, desc, delayIndex = 0 }) => {
  const animationDelayClass = `delay-${delayIndex * 100}`;

  return (
    <div className={`glass-panel feature-card animate-fade-up ${animationDelayClass}`}>
      <div className="feature-icon-container">
        <Icon className="feature-icon" size={24} />
      </div>
      <h3 className="title-sm feature-title">{title}</h3>
      <p className="feature-desc">{desc}</p>

      <style>{`
        .feature-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.25rem;
          position: relative;
          overflow: hidden;
        }

        .feature-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(0, 242, 254, 0.05) 0%, rgba(255, 0, 85, 0.05) 100%);
          opacity: 0;
          transition: var(--transition-smooth);
          z-index: 0;
        }

        .feature-card:hover::before {
          opacity: 1;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 40px 0 rgba(0, 242, 254, 0.15);
        }

        .feature-icon-container {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: rgba(0, 242, 254, 0.12);
          border: 1px solid rgba(0, 242, 254, 0.2);
          color: var(--accent-teal);
          transition: var(--transition-smooth);
          z-index: 1;
        }

        .feature-card:hover .feature-icon-container {
          background: var(--accent-gradient);
          color: white;
          transform: scale(1.05);
        }

        .feature-icon {
          transition: var(--transition-smooth);
        }

        .feature-title {
          color: var(--text-primary);
          z-index: 1;
          margin-top: 0.5rem;
        }

        .feature-desc {
          color: var(--text-secondary);
          font-size: 0.95rem;
          line-height: 1.6;
          z-index: 1;
        }
      `}</style>
    </div>
  );
};
