import React from 'react';
import { Layers, Tag } from 'lucide-react';

export const ControlsPfp = ({ selectedPreset, onSelectPreset, selectedStickers, onToggleSticker }) => {
  const presets = [
    { id: 'beach', name: 'Goa Azure', color: '#60e3d0', icon: '🏖️' },
    { id: 'sunset', name: 'Sunset Vibe', color: '#FF007A', icon: '🌅' },
    { id: 'cyber', name: 'Cyber Neon', color: '#005b96', icon: '⚡' },
    { id: 'minimal', name: 'Minimal Crest', color: '#FFFFFF', icon: '🏛️' },
  ];

  return (
    <div>
      <div className="form-group">
        <div className="form-label">
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Layers size={14} /> 2. Frame Theme
          </span>
        </div>

        <div className="preset-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {presets.map((preset) => (
            <div
              key={preset.id}
              className={`preset-card ${selectedPreset === preset.id ? 'active' : ''}`}
              onClick={() => onSelectPreset(preset.id)}
            >
              <div
                className="preset-thumb"
                style={{ background: preset.color, color: preset.id === 'beach' || preset.id === 'minimal' ? '#000' : '#fff' }}
              >
                {preset.icon}
              </div>
              <div className="preset-name">{preset.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="form-group">
        <div className="form-label">
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Tag size={14} /> 3. Badges & Stickers
          </span>
        </div>

        <div className="pill-group">
          <button
            type="button"
            className={`stack-pill ${selectedStickers.includes('hacker') ? 'selected' : ''}`}
            onClick={() => onToggleSticker('hacker')}
          >
            ⚡ HACKER
          </button>
          <button
            type="button"
            className={`stack-pill ${selectedStickers.includes('vibecoder') ? 'selected' : ''}`}
            onClick={() => onToggleSticker('vibecoder')}
          >
            🌴 VIBECODER
          </button>
        </div>
      </div>
    </div>
  );
};
