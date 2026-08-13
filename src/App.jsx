import React, { useState, useEffect } from 'react';
import { SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { Header } from './components/Header';
import { FormatSelector } from './components/FormatSelector';
import { PhotoUploader } from './components/PhotoUploader';
import { PhotoAdjuster } from './components/PhotoAdjuster';
import { ControlsPfp } from './components/ControlsPfp';
import { ControlsIdCard } from './components/ControlsIdCard';
import { CanvasPreview } from './components/CanvasPreview';
import { ShareModal } from './components/ShareModal';
import { BeachBackground } from './components/BeachBackground';
import { createDefaultAvatar } from './utils/helper';

export function App() {
  const [activeFormat, setActiveFormat] = useState('FORMAT_B');
  const [userImage, setUserImage] = useState(null);

  // Collapsible Left/Right Controls (Default COLLAPSED = false so card is centered!)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Presets
  const [presetA, setPresetA] = useState('beach');
  const [presetB, setPresetB] = useState('beach');

  // Form Fields
  const [userFields, setUserFields] = useState({
    name: 'ALEX RIVERA',
    handle: '@alex_codes',
    stack: 'Fullstack & AI',
    title: '🌴 Chief Vibing Officer',
    motto: 'Building AI agents under palm trees 🌴',
    hackerId: 'HH26-GOA-0842'
  });

  // Photo transform controls
  const [transform, setTransform] = useState({
    zoom: 1,
    panX: 0,
    panY: 0,
    rotate: 0,
    warmth: 0
  });

  const [selectedStickers, setSelectedStickers] = useState(['hacker']);
  const [showLanyard, setShowLanyard] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  useEffect(() => {
    const defaultDataUrl = createDefaultAvatar();
    const img = new Image();
    img.onload = () => {
      setUserImage(img);
    };
    img.src = defaultDataUrl;
  }, []);

  const handlePhotoLoaded = (imgObj) => {
    setUserImage(imgObj);
    setTransform({ zoom: 1, panX: 0, panY: 0, rotate: 0, warmth: 0 });
  };

  const handleChangeTransform = (newTransform) => {
    setTransform((prev) => ({ ...prev, ...newTransform }));
  };

  const handleResetTransform = () => {
    setTransform({ zoom: 1, panX: 0, panY: 0, rotate: 0, warmth: 0 });
  };

  const handleChangeFields = (fields) => {
    setUserFields((prev) => ({ ...prev, ...fields }));
  };

  const handleToggleSticker = (stickerId) => {
    setSelectedStickers((prev) =>
      prev.includes(stickerId) ? prev.filter((s) => s !== stickerId) : [...prev, stickerId]
    );
  };

  return (
    <>
      <BeachBackground />

      <div className="app-wrapper">
        <Header />

        {/* ORIGINAL 3-SECTION COLLAPSED LAYOUT */}
        <div className={`generator-layout-3section ${isSidebarOpen ? 'panels-open' : 'panels-collapsed'}`}>
          
          {/* Floating Collapsible Button */}
          <button
            type="button"
            className="sidebar-toggle-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            title={isSidebarOpen ? 'Collapse Controls' : 'Expand Controls'}
          >
            <SlidersHorizontal size={15} />
            <span>{isSidebarOpen ? 'Hide Controls' : 'Customize & Controls'}</span>
            {isSidebarOpen ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
          </button>

          {/* SECTION 1 (LEFT): Upload Photo & Adjuster */}
          <aside className="collapsible-panel left-panel glass-panel">
            <FormatSelector
              activeFormat={activeFormat}
              onSelectFormat={(format) => setActiveFormat(format)}
            />

            <PhotoUploader onPhotoLoaded={handlePhotoLoaded} />

            <PhotoAdjuster
              transform={transform}
              onChangeTransform={handleChangeTransform}
              onReset={handleResetTransform}
            />
          </aside>

          {/* SECTION 2 (CENTER): ID Card Canvas Preview (Centered in Middle!) */}
          <main className="main-preview-area">
            <CanvasPreview
              format={activeFormat}
              userImage={userImage}
              preset={activeFormat === 'FORMAT_A' ? presetA : presetB}
              userFields={userFields}
              onChangeFields={handleChangeFields}
              transform={transform}
              onChangeTransform={handleChangeTransform}
              selectedStickers={selectedStickers}
              showLanyard={showLanyard}
              onOpenShareModal={() => setIsShareModalOpen(true)}
              onPhotoLoaded={handlePhotoLoaded}
            />
          </main>

          {/* SECTION 3 (RIGHT): Badge Theme & Form Inputs */}
          <aside className="collapsible-panel right-panel glass-panel">
            {activeFormat === 'FORMAT_A' ? (
              <ControlsPfp
                selectedPreset={presetA}
                onSelectPreset={setPresetA}
                selectedStickers={selectedStickers}
                onToggleSticker={handleToggleSticker}
              />
            ) : (
              <ControlsIdCard
                userFields={userFields}
                onChangeFields={handleChangeFields}
                selectedPreset={presetB}
                onSelectPreset={setPresetB}
                showLanyard={showLanyard}
                onToggleLanyard={setShowLanyard}
              />
            )}
          </aside>

        </div>
      </div>

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        format={activeFormat}
        userFields={userFields}
      />
    </>
  );
}
export default App;
