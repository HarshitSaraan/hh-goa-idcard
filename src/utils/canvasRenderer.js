/**
 * Canvas Renderer Engine for HH Goa 2026
 * Features 2 Themes: 'hacker' (Villa Artwork) & 'sunset' (Vertical Ocean Sunset Artwork),
 * aspect-ratio cover background scaling (zero stretching), direct blended text, and clean branded footer.
 */

let cachedVillaBgImg = null;
let cachedSunsetBgImg = null;

// Pre-load Goa Villa Beach House Artwork image
const getVillaBgImage = () => {
  if (cachedVillaBgImg) return cachedVillaBgImg;
  const img = new Image();
  img.src = '/hh_goa_villa_artwork.jpg';
  cachedVillaBgImg = img;
  return img;
};

// Pre-load Sunset Beach Artwork image
const getSunsetBgImage = () => {
  if (cachedSunsetBgImg) return cachedSunsetBgImg;
  const img = new Image();
  img.src = '/hh_goa_sunset_artwork.jpg';
  cachedSunsetBgImg = img;
  return img;
};

// Trigger early pre-loads
getVillaBgImage();
getSunsetBgImage();

export const renderCanvas = async ({
  canvas,
  format = 'FORMAT_B',
  userImage,
  preset = 'hacker',
  userFields = {},
  transform = { zoom: 1, panX: 0, panY: 0, rotate: 0, warmth: 0 },
  options = { showLanyard: true, selectedStickers: [], editingField: null }
}) => {
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  
  if (format === 'FORMAT_A') {
    renderFormatA({ canvas, ctx, userImage, preset, transform, options });
  } else {
    await renderFormatB({ canvas, ctx, userImage, preset, userFields, transform, options });
  }
};

// ==========================================
// FORMAT A: PFP FRAME / OVERLAY (1080 x 1080)
// ==========================================
function renderFormatA({ canvas, ctx, userImage, preset, transform, options }) {
  const SIZE = 1080;
  canvas.width = SIZE;
  canvas.height = SIZE;

  ctx.clearRect(0, 0, SIZE, SIZE);

  // 1. Draw Background Artwork based on theme preset (aspect-ratio cover scale - zero stretch)
  drawHHGoaThemeBackground(ctx, SIZE, SIZE, preset);

  // 2. Render user photo centered
  const padding = 75;
  const innerSize = SIZE - padding * 2;

  ctx.save();
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, innerSize / 2, 0, Math.PI * 2);
  ctx.clip();

  if (userImage && userImage.complete && userImage.naturalWidth > 0) {
    const imgRatio = userImage.naturalWidth / userImage.naturalHeight;
    let drawW = innerSize;
    let drawH = innerSize;

    if (imgRatio > 1) {
      drawW = innerSize * imgRatio;
    } else {
      drawH = innerSize / imgRatio;
    }

    const finalW = drawW * transform.zoom;
    const finalH = drawH * transform.zoom;
    const centerX = SIZE / 2 + transform.panX * 2;
    const centerY = SIZE / 2 + transform.panY * 2;

    if (transform.warmth !== 0) {
      const sepiaVal = Math.min(100, Math.max(0, transform.warmth));
      ctx.filter = `sepia(${sepiaVal}%) contrast(${100 + transform.warmth * 0.15}%)`;
    }

    ctx.translate(centerX, centerY);
    if (transform.rotate) {
      ctx.rotate((transform.rotate * Math.PI) / 180);
    }
    ctx.drawImage(userImage, -finalW / 2, -finalH / 2, finalW, finalH);
    ctx.filter = 'none';
  } else {
    drawDefaultAvatarPlaceholder(ctx, SIZE / 2 - innerSize / 2, SIZE / 2 - innerSize / 2, innerSize);
  }
  ctx.restore();

  // 3. Branded Beach Frame Overlays
  drawFormatAFrameOverlay(ctx, SIZE, preset);

  // 4. Custom Stickers
  if (options.selectedStickers && options.selectedStickers.length > 0) {
    drawStickers(ctx, SIZE, options.selectedStickers);
  }
}

function drawFormatAFrameOverlay(ctx, SIZE, preset) {
  ctx.save();

  const isSunset = preset === 'sunset';
  const ringColor = isSunset ? '#FF007A' : '#FFDC00';
  const headerBg = isSunset ? 'rgba(70, 10, 40, 0.94)' : 'rgba(0, 48, 28, 0.94)';

  // Outer Ring
  ctx.strokeStyle = ringColor;
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 40, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = isSunset ? '#FFDC00' : '#FF007A';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 56, 0, Math.PI * 2);
  ctx.stroke();

  // Top Header Banner
  ctx.fillStyle = headerBg;
  roundRectPath(ctx, SIZE / 2 - 380, 30, 760, 95, 20);
  ctx.fill();
  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 3;
  ctx.stroke();

  // HACKER (Left)
  ctx.font = '900 46px "Cinzel", serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'right';
  ctx.fillText('HACKER', SIZE / 2 - 75, 78);

  // Pink "गोवा" Hindi Badge in the Middle
  ctx.fillStyle = '#FF007A';
  roundRectPath(ctx, SIZE / 2 - 55, 46, 110, 60, 14);
  ctx.fill();
  ctx.font = '700 36px "Rozha One", serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'center';
  ctx.fillText('गोवा', SIZE / 2, 76);

  // HOUSE (Right)
  ctx.font = '900 46px "Cinzel", serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'left';
  ctx.fillText('HOUSE', SIZE / 2 + 75, 78);

  // Bottom Beach Footer Banner
  ctx.fillStyle = headerBg;
  roundRectPath(ctx, 60, SIZE - 145, SIZE - 120, 85, 24);
  ctx.fill();
  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.font = '800 34px "Syne", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'left';
  ctx.fillText('GOA, INDIA', 100, SIZE - 102);

  ctx.font = '700 28px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'right';
  ctx.fillText('28 - 31 OCT 2026', SIZE - 100, SIZE - 102);

  ctx.restore();
}

// ==========================================
// FORMAT B: BUILDER ID CARD / BADGE (1000 x 1500)
// ==========================================
async function renderFormatB({ canvas, ctx, userImage, preset, userFields, transform, options }) {
  const WIDTH = 1000;
  const HEIGHT = 1500;
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  // Outer Mask & Clip
  ctx.save();
  roundRectPath(ctx, 40, 120, WIDTH - 80, HEIGHT - 180, 48);
  ctx.clip();

  // 1. Background Artwork (Hacker House vs Sunset Pass with proportional cover scaling)
  drawHHGoaThemeBackground(ctx, WIDTH, HEIGHT, preset);

  // 2. Header Banner Overlay
  drawBadgeHeader(ctx, WIDTH, preset);

  // 3. User Photo Box (y: 330 to 770)
  const photoBoxX = WIDTH / 2 - 220;
  const photoBoxY = 330;
  const photoBoxSize = 440;

  const isSunset = preset === 'sunset';
  const photoFrameBg = isSunset ? 'rgba(70, 10, 40, 0.7)' : 'rgba(0, 36, 22, 0.7)';

  ctx.save();
  ctx.fillStyle = photoFrameBg;
  roundRectPath(ctx, photoBoxX - 10, photoBoxY - 10, photoBoxSize + 20, photoBoxSize + 20, 28);
  ctx.fill();
  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 6;
  ctx.stroke();

  roundRectPath(ctx, photoBoxX, photoBoxY, photoBoxSize, photoBoxSize, 20);
  ctx.clip();

  if (userImage && userImage.complete && userImage.naturalWidth > 0) {
    const imgRatio = userImage.naturalWidth / userImage.naturalHeight;
    let drawW = photoBoxSize;
    let drawH = photoBoxSize;

    if (imgRatio > 1) {
      drawW = photoBoxSize * imgRatio;
    } else {
      drawH = photoBoxSize / imgRatio;
    }

    const finalW = drawW * transform.zoom;
    const finalH = drawH * transform.zoom;
    const centerX = photoBoxX + photoBoxSize / 2 + transform.panX * 2;
    const centerY = photoBoxY + photoBoxSize / 2 + transform.panY * 2;

    if (transform.warmth !== 0) {
      const sepiaVal = Math.min(100, Math.max(0, transform.warmth));
      ctx.filter = `sepia(${sepiaVal}%) contrast(${100 + transform.warmth * 0.15}%)`;
    }

    ctx.translate(centerX, centerY);
    if (transform.rotate) {
      ctx.rotate((transform.rotate * Math.PI) / 180);
    }
    ctx.drawImage(userImage, -finalW / 2, -finalH / 2, finalW, finalH);
    ctx.filter = 'none';
  } else {
    // DEFAULT PHOTO FALLBACK
    drawDefaultAvatarPlaceholder(ctx, photoBoxX, photoBoxY, photoBoxSize);
  }
  ctx.restore();

  // USER DETAILS (Name, Handle, Stack Pill)
  const name = userFields.name || 'YOUR NAME';
  const handle = userFields.handle || '@builder';
  const stack = userFields.stack || 'Fullstack & AI';

  const editingField = options.editingField;

  // 1. Name (Sunburst Yellow `#FFDC00` with dark stroke)
  if (editingField !== 'name') {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '900 56px "Syne", sans-serif';

    // Dark stroke outline
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 8;
    ctx.lineJoin = 'round';
    ctx.strokeText(name.toUpperCase(), WIDTH / 2, 980);

    ctx.fillStyle = '#FFDC00';
    ctx.fillText(name.toUpperCase(), WIDTH / 2, 980);
    ctx.restore();
  }

  // 2. Handle (Sky Blue `#90E0EF` or Gold with dark stroke)
  if (editingField !== 'handle') {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = '800 32px "Space Grotesk", sans-serif';

    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.strokeText(handle.startsWith('@') ? handle : `@${handle}`, WIDTH / 2, 1035);

    ctx.fillStyle = isSunset ? '#FFDC00' : '#90E0EF';
    ctx.fillText(handle.startsWith('@') ? handle : `@${handle}`, WIDTH / 2, 1035);
    ctx.restore();
  }

  // 3. Stack Pill (Hot Pink Pill with White text at 1075)
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
  ctx.shadowBlur = 8;
  ctx.fillStyle = '#FF007A';
  roundRectPath(ctx, WIDTH / 2 - 220, 1075, 440, 58, 29);
  ctx.fill();
  ctx.restore();

  if (editingField !== 'stack') {
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 27px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`⚡ ${stack}`, WIDTH / 2, 1113);
  }

  // 4. Clean Blended Footer (#FrameInGoa #HHGoa2026 at 1340)
  drawCleanBlendedBadgeFooter(ctx, WIDTH, HEIGHT, preset);

  // Holographic Water Sheen
  drawHolographicShine(ctx, WIDTH, HEIGHT);

  ctx.restore(); // Restore outer clip

  // Outer Badge Border Line (Gold)
  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 8;
  roundRectPath(ctx, 40, 120, WIDTH - 80, HEIGHT - 180, 48);
  ctx.stroke();

  if (options.showLanyard !== false) {
    drawLanyardTop(ctx, WIDTH);
  }
}

// Fallback Default Builder Avatar Graphic
function drawDefaultAvatarPlaceholder(ctx, x, y, size) {
  ctx.save();
  const grad = ctx.createLinearGradient(x, y, x + size, y + size);
  grad.addColorStop(0, '#004225');
  grad.addColorStop(0.5, '#015e38');
  grad.addColorStop(1, '#002615');
  ctx.fillStyle = grad;
  ctx.fillRect(x, y, size, size);

  // Golden sun circle
  ctx.fillStyle = 'rgba(255, 220, 0, 0.25)';
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size * 0.38, size * 0.28, 0, Math.PI * 2);
  ctx.fill();

  // Silhouette avatar head & shoulders
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size * 0.36, size * 0.16, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x + size / 2, y + size * 0.88, size * 0.34, 0, Math.PI * 2);
  ctx.fill();

  // "UPLOAD PHOTO" badge at bottom of photo box
  ctx.fillStyle = '#FF007A';
  roundRectPath(ctx, x + size * 0.12, y + size * 0.78, size * 0.76, size * 0.15, 12);
  ctx.fill();
  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.font = '800 22px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('📷 UPLOAD PHOTO', x + size / 2, y + size * 0.87);

  ctx.restore();
}

// Draw Background Image with Proportional Cover Scaling (ZERO STRETCHING)
function drawHHGoaThemeBackground(ctx, WIDTH, HEIGHT, preset = 'hacker') {
  const bgImg = preset === 'sunset' ? getSunsetBgImage() : getVillaBgImage();
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    const imgRatio = bgImg.naturalWidth / bgImg.naturalHeight;
    const targetRatio = WIDTH / HEIGHT;

    let drawW, drawH, drawX, drawY;

    if (imgRatio > targetRatio) {
      drawH = HEIGHT;
      drawW = HEIGHT * imgRatio;
      drawX = (WIDTH - drawW) / 2;
      drawY = 0;
    } else {
      drawW = WIDTH;
      drawH = WIDTH / imgRatio;
      drawX = 0;
      drawY = (HEIGHT - drawH) / 2;
    }

    ctx.drawImage(bgImg, drawX, drawY, drawW, drawH);
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    if (preset === 'sunset') {
      grad.addColorStop(0, '#004b23');
      grad.addColorStop(0.5, '#006c3b');
      grad.addColorStop(1, '#ffb703');
    } else {
      grad.addColorStop(0, '#003822');
      grad.addColorStop(0.5, '#015e38');
      grad.addColorStop(1, '#002616');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }
}

function drawBadgeHeader(ctx, WIDTH, preset = 'hacker') {
  const isSunset = preset === 'sunset';
  ctx.fillStyle = isSunset ? 'rgba(0, 50, 30, 0.92)' : 'rgba(0, 44, 26, 0.92)';
  ctx.fillRect(40, 120, WIDTH - 80, 190);

  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 310);
  ctx.lineTo(WIDTH - 40, 310);
  ctx.stroke();

  // HACKER (Left)
  ctx.font = '900 58px "Cinzel", serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'right';
  ctx.fillText('HACKER', WIDTH / 2 - 80, 200);

  // Pink "गोवा" Hindi Badge in the Middle
  ctx.fillStyle = '#FF007A';
  roundRectPath(ctx, WIDTH / 2 - 60, 150, 120, 70, 16);
  ctx.fill();

  ctx.font = '700 42px "Rozha One", serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'center';
  ctx.fillText('गोवा', WIDTH / 2, 197);

  // HOUSE (Right)
  ctx.font = '900 58px "Cinzel", serif';
  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'left';
  ctx.fillText('HOUSE', WIDTH / 2 + 80, 200);

  ctx.font = '700 25px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.fillText('GOA, INDIA  •  28 - 31 OCT 2026', WIDTH / 2, 268);
}

// CLEAN BLENDED FOOTER - NO QR & NO BUILDER ID
function drawCleanBlendedBadgeFooter(ctx, WIDTH, HEIGHT, preset = 'hacker') {
  const footerY = HEIGHT - 180;

  ctx.save();
  ctx.font = '900 28px "Space Grotesk", sans-serif';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 5;
  ctx.strokeText('#FrameInGoa   #HHGoa2026', WIDTH / 2, footerY + 80);

  ctx.fillStyle = '#FFDC00';
  ctx.textAlign = 'center';
  ctx.fillText('#FrameInGoa   #HHGoa2026', WIDTH / 2, footerY + 80);
  ctx.restore();
}

function drawLanyardTop(ctx, WIDTH) {
  ctx.fillStyle = '#00180e';
  ctx.beginPath();
  ctx.ellipse(WIDTH / 2, 160, 45, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#FFDC00';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#aaaaaa';
  roundRectPath(ctx, WIDTH / 2 - 40, 70, 80, 75, 10);
  ctx.fill();

  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#FFDC00';
  ctx.fillRect(WIDTH / 2 - 30, 0, 20, 80);
  ctx.fillRect(WIDTH / 2 + 10, 0, 20, 80);

  ctx.fillStyle = '#000000';
  for (let y = 0; y < 80; y += 20) {
    ctx.fillRect(WIDTH / 2 - 30, y, 20, 10);
    ctx.fillRect(WIDTH / 2 + 10, y + 10, 20, 10);
  }
}

function drawHolographicShine(ctx, WIDTH, HEIGHT) {
  const grad = ctx.createLinearGradient(0, 120, WIDTH, HEIGHT);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
  grad.addColorStop(0.3, 'rgba(255, 220, 0, 0.06)');
  grad.addColorStop(0.6, 'rgba(255, 0, 122, 0.05)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
  ctx.fillStyle = grad;
  ctx.fillRect(40, 120, WIDTH - 80, HEIGHT - 180);
}

function roundRectPath(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawStickers(ctx, SIZE, stickers) {
  ctx.save();
  stickers.forEach((sticker) => {
    if (sticker === 'hacker') {
      ctx.fillStyle = '#FF007A';
      roundRectPath(ctx, SIZE - 280, 140, 200, 60, 12);
      ctx.fill();
      ctx.font = '800 28px "Syne", sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('⚡ HACKER', SIZE - 180, 180);
    } else if (sticker === 'vibecoder') {
      ctx.fillStyle = '#FFDC00';
      roundRectPath(ctx, 80, 140, 220, 60, 12);
      ctx.fill();
      ctx.font = '800 26px "Syne", sans-serif';
      ctx.fillStyle = '#000000';
      ctx.fillText('🌴 VIBECODER', 190, 180);
    }
  });
  ctx.restore();
}
