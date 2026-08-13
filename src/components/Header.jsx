import React from 'react';
import { Calendar, MapPin, Sparkles } from 'lucide-react';

export const Header = () => {
  return (
    <header className="header">
      <div className="header-top-tag">
        <span className="pulse-dot"></span>
        <Sparkles size={13} />
        <span>HH GOA 2026 ID CARD GENERATOR</span>
      </div>

      <div className="header-title-container">
        <h1 className="header-title-main">HACKER</h1>
        <div className="header-title-hindi-badge">
          <span className="header-title-hindi-text">गोवा</span>
        </div>
        <h1 className="header-title-main">HOUSE</h1>
      </div>

      <div className="header-date-badge">
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <MapPin size={14} /> GOA, INDIA
        </span>
        <span>•</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <Calendar size={14} /> 28 - 31 OCT 2026
        </span>
      </div>
    </header>
  );
};
