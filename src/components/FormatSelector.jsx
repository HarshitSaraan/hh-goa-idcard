import React from 'react';
import { Camera, IdCard } from 'lucide-react';

export const FormatSelector = ({ activeFormat, onSelectFormat }) => {
  return (
    <div className="format-tabs-container">
      {/* Smooth sliding pill indicator background */}
      <div
        className="sliding-tab-highlight"
        style={{
          transform: activeFormat === 'FORMAT_B' ? 'translateX(100%)' : 'translateX(0%)'
        }}
      ></div>

      <button
        type="button"
        className={`format-tab-item ${activeFormat === 'FORMAT_A' ? 'active' : ''}`}
        onClick={() => onSelectFormat('FORMAT_A')}
      >
        <Camera size={14} />
        <span>PFP Frame</span>
      </button>

      <button
        type="button"
        className={`format-tab-item ${activeFormat === 'FORMAT_B' ? 'active' : ''}`}
        onClick={() => onSelectFormat('FORMAT_B')}
      >
        <IdCard size={14} />
        <span>Builder ID Card</span>
      </button>
    </div>
  );
};
