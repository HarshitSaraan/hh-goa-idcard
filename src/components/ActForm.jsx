import React, { useState } from 'react';
import { FormatSelector } from './FormatSelector';
import { PhotoUploader } from './PhotoUploader';
import { PhotoAdjuster } from './PhotoAdjuster';
import { ControlsIdCard } from './ControlsIdCard';
import { ControlsPfp } from './ControlsPfp';
import { Sparkles, ArrowRight, ChevronLeft, Camera, UserCheck } from 'lucide-react';

export const ActForm = ({
  activeFormat,
  onSelectFormat,
  onPhotoLoaded,
  transform,
  onChangeTransform,
  onResetTransform,
  userFields,
  onChangeFields,
  presetA,
  onSelectPresetA,
  presetB,
  onSelectPresetB,
  selectedStickers,
  onToggleSticker,
  showLanyard,
  onToggleLanyard,
  onBackToIntro,
  onSubmitForm
}) => {
  // Step 1: Upload Photo | Step 2: Name, Role, Stack
  const [formStep, setFormStep] = useState(1);

  return (
    <section className="act-section act-form">
      <div className="form-sheet-container glass-panel">
        
        {/* Stepper Header */}
        <div className="sheet-header">
          <button
            type="button"
            className="btn-back"
            onClick={formStep === 2 ? () => setFormStep(1) : onBackToIntro}
          >
            <ChevronLeft size={16} /> {formStep === 2 ? 'Back to Photo' : 'Back'}
          </button>

          <div className="sheet-step-badge">
            STEP {formStep} OF 2
          </div>
        </div>

        {/* Stepper Progress Bar */}
        <div className="stepper-bar-track">
          <div
            className="stepper-bar-fill"
            style={{ width: formStep === 1 ? '50%' : '100%' }}
          ></div>
        </div>

        {/* STEP 1: UPLOAD PHOTO & FORMAT */}
        {formStep === 1 && (
          <div className="form-step-content animation-fade-in">
            <div className="step-title-group">
              <Camera size={20} color="#FFDC00" />
              <h3>STEP 1: UPLOAD PHOTO</h3>
            </div>

            <FormatSelector
              activeFormat={activeFormat}
              onSelectFormat={onSelectFormat}
            />

            <div className="form-section-box">
              <PhotoUploader onPhotoLoaded={onPhotoLoaded} />
              <PhotoAdjuster
                transform={transform}
                onChangeTransform={onChangeTransform}
                onReset={onResetTransform}
              />
            </div>

            <button
              type="button"
              className="btn-summon"
              style={{ marginTop: '1rem' }}
              onClick={() => setFormStep(2)}
            >
              <span>NEXT: NAME, ROLE & STACK</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 2: NAME, ROLE & STACK */}
        {formStep === 2 && (
          <div className="form-step-content animation-fade-in">
            <div className="step-title-group">
              <UserCheck size={20} color="#FF007A" />
              <h3>STEP 2: NAME, ROLE & STACK</h3>
            </div>

            <div className="form-section-box">
              {activeFormat === 'FORMAT_A' ? (
                <ControlsPfp
                  selectedPreset={presetA}
                  onSelectPreset={onSelectPresetA}
                  selectedStickers={selectedStickers}
                  onToggleSticker={onToggleSticker}
                />
              ) : (
                <ControlsIdCard
                  userFields={userFields}
                  onChangeFields={onChangeFields}
                  selectedPreset={presetB}
                  onSelectPreset={onSelectPresetB}
                  showLanyard={showLanyard}
                  onToggleLanyard={onToggleLanyard}
                />
              )}
            </div>

            <button
              type="button"
              className="btn-summon"
              style={{ marginTop: '1rem' }}
              onClick={onSubmitForm}
            >
              <Sparkles size={18} />
              <span>SUMMON MY BUILDER ID</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
