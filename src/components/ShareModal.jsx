import React, { useState } from 'react';
import { X, Twitter, Copy, Check, Download } from 'lucide-react';
import { getTweetIntentUrl, downloadCanvasAsImage } from '../utils/helper';

export const ShareModal = ({ isOpen, onClose, format, userFields, canvasRef }) => {
  const [copiedCaption, setCopiedCaption] = useState(false);

  if (!isOpen) return null;

  const formatTitle = format === 'FORMAT_A' ? 'PFP Frame' : 'Builder ID Badge';
  const name = userFields.name || 'Builder';
  const stack = userFields.stack || 'Hacker';
  const title = userFields.title || '🌴 Chief Vibing Officer';

  const captionText = format === 'FORMAT_A' 
    ? `Just customized my profile picture for Hacker House Goa 2026! 🌴⚡\n\nSee you at HH Goa (28-31 Oct 2026).\nGenerate yours now!`
    : `Just created my official HH Goa 2026 Builder ID! 🎫🌴\nName: ${name}\nStack: ${stack}\nTitle: ${title}\n\nReady to build in Goa (28-31 Oct 2026)!`;

  const tweetUrl = getTweetIntentUrl(formatTitle, captionText);

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(`${captionText}\n\n#FrameInGoa #HHGoa2026`);
    setCopiedCaption(true);
    setTimeout(() => setCopiedCaption(false), 2500);
  };

  const handleDownload = () => {
    if (canvasRef && canvasRef.current) {
      downloadCanvasAsImage(canvasRef.current, `HH_Goa_2026_${formatTitle.replace(/\s+/g, '_')}.png`);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Share to X (Twitter)</h3>
          <button type="button" className="btn-close" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <p style={{ fontSize: '0.9rem', color: '#a3c9b8', marginBottom: '1rem' }}>
          Attach your downloaded graphic and tweet with hashtag <span className="hashtag-highlight">#FrameInGoa</span>!
        </p>

        <div className="tweet-box">
          <p style={{ whitespace: 'pre-line' }}>{captionText}</p>
          <p style={{ marginTop: '0.75rem' }}>
            <span className="hashtag-highlight">#FrameInGoa #HHGoa2026 #HackerHouseGoa</span>
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ textDecoration: 'none', background: '#000', color: '#fff', border: '1px solid #FFDC00' }}
          >
            <Twitter size={20} fill="#1DA1F2" color="#1DA1F2" /> Open X Tweet Composer
          </a>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <button type="button" className="btn-share-x" onClick={handleCopyCaption}>
              {copiedCaption ? <Check size={18} color="#FFDC00" /> : <Copy size={18} />}
              {copiedCaption ? 'Caption Copied!' : 'Copy Caption'}
            </button>

            <button type="button" className="btn-share-x" onClick={handleDownload}>
              <Download size={18} /> Save Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
