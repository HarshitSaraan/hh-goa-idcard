import React, { useRef, useState, useEffect } from 'react';
import { UploadCloud, Image as ImageIcon, Loader2 } from 'lucide-react';
import { processUploadedFile } from '../utils/helper';

export const PhotoUploader = ({ onPhotoLoaded }) => {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    await processFile(file);
  };

  const processFile = async (file) => {
    setIsLoading(true);
    try {
      const imgUrl = await processUploadedFile(file);
      const img = new Image();
      img.onload = () => {
        onPhotoLoaded(img, imgUrl);
        setIsLoading(false);
      };
      img.src = imgUrl;
    } catch (err) {
      console.error('Error loading image:', err);
      setIsLoading(false);
    }
  };

  // Support global drag & drop onto the entire page as well!
  useEffect(() => {
    const handleGlobalDragOver = (e) => {
      e.preventDefault();
      setIsDragOver(true);
    };

    const handleGlobalDragLeave = (e) => {
      if (e.clientX === 0 || e.clientY === 0) {
        setIsDragOver(false);
      }
    };

    const handleGlobalDrop = async (e) => {
      e.preventDefault();
      setIsDragOver(false);
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        if (file.type.startsWith('image/') || file.name.match(/\.(heic|heif|png|jpg|jpeg|webp)$/i)) {
          await processFile(file);
        }
      }
    };

    window.addEventListener('dragover', handleGlobalDragOver);
    window.addEventListener('dragleave', handleGlobalDragLeave);
    window.addEventListener('drop', handleGlobalDrop);

    return () => {
      window.removeEventListener('dragover', handleGlobalDragOver);
      window.removeEventListener('dragleave', handleGlobalDragLeave);
      window.removeEventListener('drop', handleGlobalDrop);
    };
  }, []);

  return (
    <div className="form-group">
      <div className="form-label">
        <span>1. Upload Your Photo</span>
        <span style={{ fontSize: '0.75rem', color: '#c2e8e4' }}>JPG, PNG, HEIC</span>
      </div>

      <div
        className={`dropzone ${isDragOver ? 'drag-active' : ''}`}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden-file-input"
          accept="image/png, image/jpeg, image/jpg, image/webp, image/heic, image/heif"
          onChange={handleFileChange}
        />

        <div className="dropzone-icon">
          {isLoading ? <Loader2 size={24} className="spin-animate" /> : <UploadCloud size={24} />}
        </div>

        <p className="dropzone-title">
          {isLoading ? 'Processing Photo...' : isDragOver ? 'Drop Photo Here!' : 'Click or Drag & Drop Photo'}
        </p>
        <p className="dropzone-sub">
          Supports <span>iPhone HEIC</span>, PNG, JPG. Direct drag-and-drop enabled!
        </p>
      </div>
    </div>
  );
};
