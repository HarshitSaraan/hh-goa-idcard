import React from 'react';
import { ZoomIn, RotateCcw, Sun, Move } from 'lucide-react';

export const PhotoAdjuster = ({ transform, onChangeTransform, onReset }) => {
  return (
    <div className="controls-section">
      <div className="form-label" style={{ marginBottom: '0.85rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Move size={14} /> Adjust Photo Position & Tone
        </span>
        <button
          type="button"
          className="btn-icon"
          onClick={onReset}
          title="Reset position"
          style={{ width: '28px', height: '28px' }}
        >
          <RotateCcw size={14} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Row 1: Zoom Slider */}
        <div>
          <div style={{ fontSize: '0.82rem', color: '#c2e8e4', display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
            <span style={{ fontWeight: 600 }}>Zoom Scale</span>
            <span style={{ color: '#ffdc00', fontWeight: 700 }}>{transform.zoom.toFixed(1)}x</span>
          </div>
          <div className="slider-group">
            <ZoomIn size={16} color="#FFDC00" />
            <input
              type="range"
              className="range-input"
              min="0.5"
              max="3.0"
              step="0.05"
              value={transform.zoom}
              onChange={(e) => onChangeTransform({ zoom: parseFloat(e.target.value) })}
            />
          </div>
        </div>

        {/* Row 2: Beach Tone Filter Slider (Moved below Zoom) */}
        <div>
          <div style={{ fontSize: '0.82rem', color: '#c2e8e4', display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
            <span style={{ fontWeight: 600 }}>Beach Tone Filter</span>
            <span style={{ color: '#ff007a', fontWeight: 700 }}>{transform.warmth}%</span>
          </div>
          <div className="slider-group">
            <Sun size={16} color="#FF007A" />
            <input
              type="range"
              className="range-input"
              min="0"
              max="100"
              step="5"
              value={transform.warmth}
              onChange={(e) => onChangeTransform({ warmth: parseInt(e.target.value, 10) })}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
