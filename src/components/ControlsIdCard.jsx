import React from 'react';
import { STACK_OPTIONS } from '../utils/titleGenerator';

export const ControlsIdCard = ({
  userFields,
  onChangeFields,
  selectedPreset,
  onSelectPreset,
  showLanyard,
  onToggleLanyard
}) => {
  const presets = [
    { id: 'hacker', name: 'Hacker House', color: '#0B6839', icon: '🌴' },
    { id: 'sunset', name: 'Sunset Pass', color: '#FF007A', icon: '🌅' }
  ];

  return (
    <div className="idcard-controls-form">
      {/* Badge Theme Selector (2 Themes) */}
      <div className="form-group">
        <label className="form-label">Badge Theme</label>
        <div className="preset-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {presets.map((preset) => (
            <div
              key={preset.id}
              className={`preset-card ${(selectedPreset === preset.id || (selectedPreset === 'beach' && preset.id === 'hacker')) ? 'active' : ''}`}
              onClick={() => onSelectPreset(preset.id)}
            >
              <div
                className="preset-thumb"
                style={{ background: preset.color, color: '#fff' }}
              >
                {preset.icon}
              </div>
              <div className="preset-name">{preset.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Name and Handle Inputs */}
      <div className="form-group">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          className="input-text"
          placeholder="ALEX RIVERA"
          value={userFields.name}
          onChange={(e) => onChangeFields({ name: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label className="form-label">X Handle / Nickname</label>
        <input
          type="text"
          className="input-text"
          placeholder="@alex_codes"
          value={userFields.handle}
          onChange={(e) => onChangeFields({ handle: e.target.value })}
        />
      </div>

      {/* Stack Selection */}
      <div className="form-group">
        <label className="form-label">Stack / Role</label>
        <input
          type="text"
          className="input-text"
          placeholder="e.g. Fullstack & AI"
          value={userFields.stack}
          onChange={(e) => onChangeFields({ stack: e.target.value })}
          style={{ marginBottom: '0.4rem' }}
        />

        <div className="pill-group">
          {STACK_OPTIONS.map((stackOpt) => (
            <button
              key={stackOpt}
              type="button"
              className={`stack-pill ${userFields.stack === stackOpt ? 'selected' : ''}`}
              onClick={() => onChangeFields({ stack: stackOpt })}
            >
              {stackOpt}
            </button>
          ))}
        </div>
      </div>

      {/* Lanyard Clip Toggle */}
      <div className="lanyard-checkbox-row">
        <input
          type="checkbox"
          id="lanyard-toggle"
          checked={showLanyard}
          onChange={(e) => onToggleLanyard(e.target.checked)}
        />
        <label htmlFor="lanyard-toggle">
          Show Physical Lanyard Strap Clip
        </label>
      </div>
    </div>
  );
};
