import React, { useState, useEffect } from 'react';

export const BeachBackground = () => {
  const [videoSrc, setVideoSrc] = useState('/background_vid.mp4');

  useEffect(() => {
    // Append timestamp to bypass browser video cache
    setVideoSrc(`/background_vid.mp4?v=${Date.now()}`);
  }, []);

  return (
    <div className="bg-container">
      <video
        key={videoSrc}
        className="bg-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={videoSrc} type="video/mp4" />
        {/* Fallback image if video fails or on low-power mode */}
        <img src="/beach_background.jpg" alt="Goa Beach" />
      </video>
      <div className="bg-video-overlay"></div>
    </div>
  );
};
