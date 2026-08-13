import heic2any from 'heic2any';

// Helper to convert HEIC/HEIF files to standard JPEG URL
export const processUploadedFile = async (file) => {
  const fileType = file.name.split('.').pop().toLowerCase();
  
  if (fileType === 'heic' || fileType === 'heif') {
    try {
      const convertedBlob = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.9
      });
      const blob = Array.isArray(convertedBlob) ? convertedBlob[0] : convertedBlob;
      return URL.createObjectURL(blob);
    } catch (err) {
      console.error('HEIC conversion failed, trying normal reader:', err);
      return URL.createObjectURL(file);
    }
  }

  return URL.createObjectURL(file);
};

// Generate default avatar placeholder if user hasn't uploaded yet
export const createDefaultAvatar = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');

  // Vibrant gradient background
  const grad = ctx.createLinearGradient(0, 0, 600, 600);
  grad.addColorStop(0, '#00482B');
  grad.addColorStop(0.5, '#015e38');
  grad.addColorStop(1, '#002E1B');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 600);

  // Decorative sun & palm lines
  ctx.fillStyle = 'rgba(255, 220, 0, 0.15)';
  ctx.beginPath();
  ctx.arc(300, 240, 180, 0, Math.PI * 2);
  ctx.fill();

  // Silhouette avatar icon
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.arc(300, 240, 80, 0, Math.PI * 2); // Head
  ctx.fill();

  ctx.beginPath();
  ctx.arc(300, 520, 170, 0, Math.PI * 2); // Body
  ctx.fill();

  // Palm tree icon silhouette in background
  ctx.strokeStyle = 'rgba(255, 220, 0, 0.25)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(300, 240, 200, Math.PI * 0.8, Math.PI * 1.8);
  ctx.stroke();

  return canvas.toDataURL('image/png');
};

// High-res Download Canvas as PNG file
export const downloadCanvasAsImage = (canvas, filename = 'HH_Goa_2026_Badge.png') => {
  if (!canvas) return;
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png', 1.0);
  link.click();
};

// Copy Canvas Image directly to user Clipboard
export const copyCanvasToClipboard = async (canvas) => {
  if (!canvas || !navigator.clipboard) return false;
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) {
        resolve(false);
        return;
      }
      try {
        const item = new ClipboardItem({ 'image/png': blob });
        await navigator.clipboard.write([item]);
        resolve(true);
      } catch (err) {
        console.error('Copy to clipboard failed:', err);
        resolve(false);
      }
    }, 'image/png');
  });
};

// Generate pre-filled Twitter / X Intent URL
export const getTweetIntentUrl = (formatName = 'Builder ID', captionText = '') => {
  const defaultText = captionText || `Just generated my HH Goa 2026 ${formatName}! 🌴⚡ Ready for Hacker House Goa (28-31 Oct 2026). Check out mine and build yours!`;
  const hashtags = 'FrameInGoa,HHGoa2026,HackerHouseGoa';
  const url = `https://x.com/intent/tweet?text=${encodeURIComponent(defaultText)}&hashtags=${encodeURIComponent(hashtags)}`;
  return url;
};
