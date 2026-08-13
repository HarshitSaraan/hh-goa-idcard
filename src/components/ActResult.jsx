import React from 'react';
import { CanvasPreview } from './CanvasPreview';
import { RefreshCw, Sparkles } from 'lucide-react';

export const ActResult = ({
  activeFormat,
  userImage,
  presetA,
  presetB,
  userFields,
  onChangeFields,
  transform,
  onChangeTransform,
  selectedStickers,
  showLanyard,
  onOpenShareModal,
  onCreateAnother
}) => {
  return (
    <section className="act-section act-result">
      <div className="result-container">
        
        {/* Top Header Tag */}
        <div className="result-top-bar">
          <div className="header-top-tag">
            <span className="pulse-dot"></span>
            <Sparkles size={13} />
            <span>YOUR BUILDER ID IS READY</span>
          </div>

          <button type="button" className="btn-again-top" onClick={onCreateAnother}>
            <RefreshCw size={14} />
            <span>CREATE ANOTHER</span>
          </button>
        </div>

        {/* Center ID Card Canvas Preview */}
        <div className="result-card-center">
          <CanvasPreview
            format={activeFormat}
            userImage={userImage}
            preset={activeFormat === 'FORMAT_A' ? presetA : presetB}
            userFields={userFields}
            onChangeFields={onChangeFields}
            transform={transform}
            onChangeTransform={onChangeTransform}
            selectedStickers={selectedStickers}
            showLanyard={showLanyard}
            onOpenShareModal={onOpenShareModal}
          />
        </div>

      </div>
    </section>
  );
};
