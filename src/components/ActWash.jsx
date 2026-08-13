import React, { useEffect, useState } from 'react';
import { Waves, FastForward } from 'lucide-react';

const STEPS = [
  'Etching name in the sand...',
  'Gathering ocean breeze...',
  'Synthesizing Builder ID...',
  'Bringing back your ID from the sea...'
];

export const ActWash = ({ onComplete }) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + 4;
        const sIndex = Math.min(STEPS.length - 1, Math.floor((next / 100) * STEPS.length));
        setStepIndex(sIndex);
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <section className="act-section act-wash">
      <div className="wash-overlay"></div>
      
      <div className="wash-content glass-panel">
        <div className="wash-icon-ring">
          <Waves size={40} className="ocean-wave-pulse" />
        </div>

        <h2 className="wash-title">THE SEA IS TAKING YOUR NAME...</h2>
        <p className="wash-step-text">{STEPS[stepIndex]}</p>

        {/* Progress Bar */}
        <div className="wash-progress-track">
          <div className="wash-progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <button type="button" className="btn-skip-wash" onClick={onComplete}>
          <FastForward size={14} />
          <span>SKIP ANIMATION</span>
        </button>
      </div>
    </section>
  );
};
