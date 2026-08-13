import React, { useRef, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { renderCanvas } from '../utils/canvasRenderer';
import { downloadCanvasAsImage, copyCanvasToClipboard, processUploadedFile } from '../utils/helper';
import { Download, Share2, Copy, Check, MousePointerClick } from 'lucide-react';

export const CanvasPreview = ({
  format,
  userImage,
  preset,
  userFields,
  onChangeFields,
  transform,
  onChangeTransform,
  selectedStickers,
  showLanyard,
  onOpenShareModal,
  onPhotoLoaded
}) => {
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [copiedToast, setCopiedToast] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [inlineInputStyle, setInlineInputStyle] = useState({});

  // Mouse Drag Tracking
  const isMouseDown = useRef(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const dragDistance = useRef(0);

  useEffect(() => {
    if (canvasRef.current) {
      renderCanvas({
        canvas: canvasRef.current,
        format,
        userImage,
        preset,
        userFields,
        transform,
        options: {
          showLanyard,
          selectedStickers,
          editingField
        }
      });
    }
  }, [format, userImage, preset, userFields, transform, selectedStickers, showLanyard, editingField]);

  const handleMouseDown = (e) => {
    isMouseDown.current = true;
    dragStartPos.current = { x: e.clientX, y: e.clientY };
    dragDistance.current = 0;
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown.current) return; // Prevent hover panning

    const dx = e.clientX - dragStartPos.current.x;
    const dy = e.clientY - dragStartPos.current.y;
    dragDistance.current += Math.hypot(dx, dy);

    onChangeTransform({
      panX: transform.panX + dx * 0.5,
      panY: transform.panY + dy * 0.5
    });

    dragStartPos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isMouseDown.current = false;
  };

  const handleMouseLeave = () => {
    isMouseDown.current = false;
  };

  // Click handler: Click Photo to Upload, Click Text to Edit In-Place
  const handleCanvasClick = (e) => {
    if (dragDistance.current >= 8 || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const clickYRel = (e.clientY - rect.top) / rect.height; // Relative Y (0 to 1)

    // 1. CLICK PHOTO AREA TO TRIGGER FILE PICKER DIALOG
    if (format === 'FORMAT_B' && clickYRel >= 0.20 && clickYRel <= 0.52) {
      fileInputRef.current?.click();
      return;
    } else if (format === 'FORMAT_A' && clickYRel >= 0.08 && clickYRel <= 0.90) {
      fileInputRef.current?.click();
      return;
    }

    // 2. CLICK TEXT TO EDIT IN-PLACE
    if (format === 'FORMAT_B') {
      if (clickYRel >= 0.635 && clickYRel <= 0.685) {
        triggerInPlaceEdit('name', rect, 0.653, {
          fontSize: `${rect.width * 0.052}px`,
          fontFamily: 'Syne, sans-serif',
          fontWeight: '900',
          color: '#FFDC00',
          textTransform: 'uppercase'
        });
      } else if (clickYRel >= 0.685 && clickYRel <= 0.715) {
        triggerInPlaceEdit('handle', rect, 0.69, {
          fontSize: `${rect.width * 0.029}px`,
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: '800',
          color: '#90E0EF'
        });
      } else if (clickYRel >= 0.715 && clickYRel <= 0.765) {
        triggerInPlaceEdit('stack', rect, 0.735, {
          fontSize: `${rect.width * 0.025}px`,
          fontFamily: 'Space Grotesk, sans-serif',
          fontWeight: '800',
          color: '#FFFFFF'
        });
      } else {
        setEditingField(null);
      }
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file && onPhotoLoaded) {
      try {
        const imgUrl = await processUploadedFile(file);
        const img = new Image();
        img.onload = () => {
          onPhotoLoaded(img, imgUrl);
        };
        img.src = imgUrl;
      } catch (err) {
        console.error('Error processing photo:', err);
      }
    }
  };

  const triggerInPlaceEdit = (fieldName, rect, relativeY, styleProps) => {
    setEditingField(fieldName);
    setInlineInputStyle({
      top: `${rect.height * relativeY}px`,
      left: `${rect.width * 0.1}px`,
      width: `${rect.width * 0.8}px`,
      ...styleProps
    });
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const filename = format === 'FORMAT_A' ? 'HH_Goa_2026_PFP_Frame.png' : 'HH_Goa_2026_Builder_Badge.png';
    downloadCanvasAsImage(canvasRef.current, filename);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFDC00', '#FF007A', '#014d2e', '#ffffff']
    });
  };

  const handleCopyImage = async () => {
    if (!canvasRef.current) return;
    const success = await copyCanvasToClipboard(canvasRef.current);
    if (success) {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 3000);
    }
  };

  return (
    <div className="preview-container">
      {/* Hidden file input triggered when clicking photo on canvas */}
      <input
        type="file"
        ref={fileInputRef}
        hidden
        accept="image/png, image/jpeg, image/jpg, image/webp, image/heic, image/heif"
        onChange={handleFileChange}
      />

      <div className={`canvas-frame-box ${format === 'FORMAT_B' ? 'badge-mode' : ''}`}>
        
        {format === 'FORMAT_B' && showLanyard && (
          <div className="lanyard-top">
            <div className="lanyard-strap"></div>
            <div className="lanyard-clip"></div>
          </div>
        )}

        {/* HTML5 Canvas Container */}
        <div style={{ position: 'relative', width: '100%' }}>
          <canvas
            ref={canvasRef}
            className="preview-canvas"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            onClick={handleCanvasClick}
          />

          {/* Seamless In-Place Text Editing */}
          {editingField && (
            <input
              type="text"
              autoFocus
              className="in-place-text-input"
              style={{
                position: 'absolute',
                transform: 'translateY(-50%)',
                ...inlineInputStyle
              }}
              value={userFields[editingField] || ''}
              onChange={(e) => onChangeFields({ [editingField]: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setEditingField(null);
              }}
              onBlur={() => setEditingField(null)}
            />
          )}
        </div>

        {/* Interactive Hint */}
        <div className="canvas-hint">
          <MousePointerClick size={12} />
          <span>Click photo to upload • Click text to edit in-place</span>
        </div>

        {/* Equal 3-Button Action Grid */}
        <div className="action-bar-equal">
          <button
            type="button"
            className="btn-action-equal btn-download"
            onClick={handleDownload}
            title="Download high-res PNG image"
          >
            <Download size={14} />
            <span>Download</span>
          </button>

          <button
            type="button"
            className="btn-action-equal btn-share"
            onClick={onOpenShareModal}
            title="Share graphic on X"
          >
            <Share2 size={14} />
            <span>Share to X</span>
          </button>

          <button
            type="button"
            className="btn-action-equal btn-copy"
            onClick={handleCopyImage}
            title="Copy PNG image to clipboard"
          >
            <Copy size={14} />
            <span>Copy</span>
          </button>
        </div>

      </div>

      {/* Copy Toast Notification */}
      {copiedToast && (
        <div className="toast">
          <Check size={16} /> Image copied to clipboard!
        </div>
      )}
    </div>
  );
};
