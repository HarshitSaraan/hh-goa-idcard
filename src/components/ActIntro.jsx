import React from 'react';
import { ArrowRight, Sparkles, Waves } from 'lucide-react';

export const ActIntro = ({ onBegin }) => {
  return (
    <section className="act-section act-intro">
      <div className="intro-container glass-panel">
        <div className="header-top-tag">
          <span className="pulse-dot"></span>
          <Sparkles size={14} />
          <span>HACKER HOUSE GOA 2026</span>
        </div>

        <div className="header-title-container">
          <h1 className="header-title-main">HACKER</h1>
          <div className="header-title-hindi-badge">
            <span className="header-title-hindi-text">गोवा</span>
          </div>
          <h1 className="header-title-main">HOUSE</h1>
        </div>

        <div className="header-date-badge">
          <span>GOA, INDIA</span>
          <span>•</span>
          <span>28 &ndash; 31 OCT 2026</span>
        </div>

        <p className="intro-quote">
          &ldquo;Write your name in the sand at Hacker House Goa 2026. The sea takes it, and brings back your Builder ID.&rdquo;
        </p>

        <button type="button" className="btn-hero-sand" onClick={onBegin}>
          <Waves size={20} />
          <span>WRITE IT IN THE SAND</span>
          <ArrowRight size={20} />
        </button>

        <div className="intro-hashtags">
          <span>#FrameInGoa</span>
          <span>•</span>
          <span>#HHGoa2026</span>
        </div>
      </div>
    </section>
  );
};
