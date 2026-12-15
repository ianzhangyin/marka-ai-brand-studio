import { BRAND_ICONS, getIconById } from './icons.js?v=20261215';

export const LOGO_FONTS = [
  {
    id: 'jakarta',
    labelEn: 'Modern Sans',
    labelZh: '现代黑体',
    family: "'Plus Jakarta Sans', 'Noto Sans SC', 'PingFang SC', -apple-system, sans-serif",
    weight: 800,
    sloganWeight: 500,
  },
  {
    id: 'playfair',
    labelEn: 'Luxury Serif',
    labelZh: '轻奢宋体',
    family: "'Playfair Display', 'Noto Serif SC', 'Songti SC', Georgia, serif",
    weight: 700,
    sloganWeight: 400,
  },
  {
    id: 'space',
    labelEn: 'Tech Geometric',
    labelZh: '科技几何',
    family: "'Space Grotesk', 'Noto Sans SC', 'PingFang SC', sans-serif",
    weight: 700,
    sloganWeight: 500,
  },
  {
    id: 'outfit',
    labelEn: 'Bold Rounded',
    labelZh: '圆润现代',
    family: "'Outfit', 'Noto Sans SC', 'PingFang SC', sans-serif",
    weight: 700,
    sloganWeight: 500,
  },
  {
    id: 'cormorant',
    labelEn: 'Editorial Classic',
    labelZh: '典雅人文',
    family: "'Cormorant Garamond', 'Noto Serif SC', 'STSong', serif",
    weight: 700,
    sloganWeight: 500,
  },
  {
    id: 'mono',
    labelEn: 'Studio Mono',
    labelZh: '极客等宽',
    family: "'JetBrains Mono', 'Noto Sans SC', monospace",
    weight: 700,
    sloganWeight: 400,
  },
];

export const LAYOUT_TYPES = [
  'icon-top',
  'icon-left',
  'badge',
  'monogram',
  'wordmark',
  'split',
];

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function hasCJK(text = '') {
  return /[\u4e00-\u9fff]/.test(text);
}

export function isColorDark(hex = '#FFFFFF') {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.52;
}

export function getFontById(id) {
  return LOGO_FONTS.find((f) => f.id === id) || LOGO_FONTS[0];
}

/**
 * Render a complete standalone SVG logo string (viewBox 0 0 400 300).
 */
export function renderLogoSVG(config, options = {}) {
  const {
    companyName = 'Marka',
    slogan = '',
    layout = 'icon-top',
    iconId = 'spark',
    showSymbol = true,
    primaryColor = '#5340FF',
    accentColor = '#00D4FF',
    bgColor = '#FFFFFF',
    fontId = 'jakarta',
    fontSize = 36,
    letterSpacing = 1,
    uppercase = false,
    symbolSize = 68,
  } = config;

  const { transparent = false, overrideBg = null, compact = false } = options;

  const activeBg = overrideBg || bgColor;
  const darkSurface = !transparent && isColorDark(activeBg);
  const textColor = darkSurface
    ? (isColorDark(primaryColor) ? '#FFFFFF' : primaryColor)
    : (primaryColor === '#FFFFFF' ? '#111827' : primaryColor);

  const subTextColor = darkSurface ? 'rgba(255,255,255,0.72)' : 'rgba(17,24,39,0.58)';
  const iconPrimary = darkSurface && isColorDark(primaryColor) ? '#FFFFFF' : primaryColor;
  const iconAccent = accentColor;

  const font = getFontById(fontId);
  const rawName = (companyName || 'Marka').trim();
  const displayName = uppercase && !hasCJK(rawName) ? rawName.toUpperCase() : rawName;
  const displaySlogan = (slogan || '').trim();

  // Auto-scale font size slightly for long brand names so it never clips
  const cjk = hasCJK(displayName);
  const effectiveLen = cjk ? displayName.length * 1.65 : displayName.length;
  let computedFontSize = fontSize;
  if (effectiveLen > 12) {
    computedFontSize = Math.max(18, Math.round(fontSize * (12 / effectiveLen)));
  }
  const sloganSize = Math.max(11, Math.round(computedFontSize * 0.34));
  const tracking = cjk ? Math.min(letterSpacing * 1.4, 8) : letterSpacing;

  const icon = getIconById(iconId);
  const iconMarkup = icon.render(iconPrimary, iconAccent);

  const bgRect = transparent
    ? ''
    : `<rect width="400" height="300" fill="${escapeXml(activeBg)}" rx="${compact ? 0 : 0}"/>`;

  let body = '';

  if (layout === 'icon-top') {
    const iconY = displaySlogan ? 52 : 66;
    const scale = symbolSize / 64;
    const iconX = 200 - symbolSize / 2;
    const textY = showSymbol ? iconY + symbolSize + 44 : (displaySlogan ? 148 : 162);
    const sloganY = textY + sloganSize + 14;

    body = `
      ${showSymbol ? `<g transform="translate(${iconX}, ${iconY}) scale(${scale})">${iconMarkup}</g>` : ''}
      <text x="200" y="${textY}" text-anchor="middle" fill="${escapeXml(textColor)}"
        font-family="${escapeXml(font.family)}" font-size="${computedFontSize}" font-weight="${font.weight}"
        letter-spacing="${tracking}">${escapeXml(displayName)}</text>
      ${displaySlogan ? `
      <text x="200" y="${sloganY}" text-anchor="middle" fill="${escapeXml(subTextColor)}"
        font-family="${escapeXml(font.family)}" font-size="${sloganSize}" font-weight="${font.sloganWeight}"
        letter-spacing="${cjk ? 2.5 : 2.2}">${escapeXml(displaySlogan)}</text>` : ''}
    `;
  } else if (layout === 'icon-left') {
    const sSize = Math.min(symbolSize, 66);
    const scale = sSize / 64;
    const startX = showSymbol ? 48 : 200;
    const iconY = 150 - sSize / 2;
    const textX = showSymbol ? startX + sSize + 20 : 200;
    const anchor = showSymbol ? 'start' : 'middle';
    const leftFontSize = Math.min(computedFontSize, effectiveLen > 9 ? 26 : 32);
    const textY = displaySlogan ? 146 : 158;
    const sloganY = textY + sloganSize + 11;

    body = `
      ${showSymbol ? `<g transform="translate(${startX}, ${iconY}) scale(${scale})">${iconMarkup}</g>` : ''}
      <text x="${textX}" y="${textY}" text-anchor="${anchor}" fill="${escapeXml(textColor)}"
        font-family="${escapeXml(font.family)}" font-size="${leftFontSize}" font-weight="${font.weight}"
        letter-spacing="${tracking}">${escapeXml(displayName)}</text>
      ${displaySlogan ? `
      <text x="${textX}" y="${sloganY}" text-anchor="${anchor}" fill="${escapeXml(subTextColor)}"
        font-family="${escapeXml(font.family)}" font-size="${sloganSize}" font-weight="${font.sloganWeight}"
        letter-spacing="${cjk ? 1.8 : 1.5}">${escapeXml(displaySlogan)}</text>` : ''}
    `;
  } else if (layout === 'badge') {
    const sSize = Math.min(symbolSize * 0.78, 52);
    const scale = sSize / 64;
    const iconX = 200 - sSize / 2;
    const iconY = displaySlogan ? 68 : 78;
    const badgeFontSize = Math.min(computedFontSize, 30);
    const textY = showSymbol ? iconY + sSize + 38 : 156;
    const sloganY = textY + sloganSize + 12;

    body = `
      <rect x="44" y="38" width="312" height="224" rx="24" fill="none" stroke="${escapeXml(iconPrimary)}" stroke-width="3"/>
      <rect x="52" y="46" width="296" height="208" rx="18" fill="none" stroke="${escapeXml(iconAccent)}" stroke-width="1.5" opacity="0.65"/>
      ${showSymbol ? `<g transform="translate(${iconX}, ${iconY}) scale(${scale})">${iconMarkup}</g>` : ''}
      <text x="200" y="${textY}" text-anchor="middle" fill="${escapeXml(textColor)}"
        font-family="${escapeXml(font.family)}" font-size="${badgeFontSize}" font-weight="${font.weight}"
        letter-spacing="${tracking + 0.5}">${escapeXml(displayName)}</text>
      ${displaySlogan ? `
      <text x="200" y="${sloganY}" text-anchor="middle" fill="${escapeXml(subTextColor)}"
        font-family="${escapeXml(font.family)}" font-size="${sloganSize}" font-weight="${font.sloganWeight}"
        letter-spacing="2">${escapeXml(displaySlogan)}</text>` : ''}
    `;
  } else if (layout === 'monogram') {
    const initial = Array.from(rawName)[0] ? Array.from(rawName)[0].toUpperCase() : 'M';
    const monoBg = iconPrimary;
    const monoText = isColorDark(monoBg) ? '#FFFFFF' : '#111827';
    const boxSize = Math.min(symbolSize + 8, 78);
    const boxX = 200 - boxSize / 2;
    const boxY = displaySlogan ? 52 : 64;
    const textY = boxY + boxSize + 44;
    const sloganY = textY + sloganSize + 13;

    body = `
      <rect x="${boxX}" y="${boxY}" width="${boxSize}" height="${boxSize}" rx="18" fill="${escapeXml(monoBg)}"/>
      <circle cx="${boxX + boxSize - 11}" cy="${boxY + 11}" r="5" fill="${escapeXml(iconAccent)}"/>
      <text x="200" y="${boxY + boxSize * 0.68}" text-anchor="middle" fill="${escapeXml(monoText)}"
        font-family="${escapeXml(font.family)}" font-size="${Math.round(boxSize * 0.52)}" font-weight="800">${escapeXml(initial)}</text>
      <text x="200" y="${textY}" text-anchor="middle" fill="${escapeXml(textColor)}"
        font-family="${escapeXml(font.family)}" font-size="${computedFontSize}" font-weight="${font.weight}"
        letter-spacing="${tracking}">${escapeXml(displayName)}</text>
      ${displaySlogan ? `
      <text x="200" y="${sloganY}" text-anchor="middle" fill="${escapeXml(subTextColor)}"
        font-family="${escapeXml(font.family)}" font-size="${sloganSize}" font-weight="${font.sloganWeight}"
        letter-spacing="2">${escapeXml(displaySlogan)}</text>` : ''}
    `;
  } else if (layout === 'wordmark') {
    const wmSize = Math.min(computedFontSize + 8, 46);
    const textY = displaySlogan ? 148 : 162;
    const barY = textY + 16;
    const sloganY = barY + sloganSize + 14;

    body = `
      <text x="200" y="${textY}" text-anchor="middle" fill="${escapeXml(textColor)}"
        font-family="${escapeXml(font.family)}" font-size="${wmSize}" font-weight="${font.weight}"
        letter-spacing="${tracking + 1.5}">${escapeXml(displayName)}</text>
      <rect x="166" y="${barY}" width="68" height="4.5" rx="2.25" fill="${escapeXml(iconAccent)}"/>
      ${displaySlogan ? `
      <text x="200" y="${sloganY}" text-anchor="middle" fill="${escapeXml(subTextColor)}"
        font-family="${escapeXml(font.family)}" font-size="${sloganSize}" font-weight="${font.sloganWeight}"
        letter-spacing="2.4">${escapeXml(displaySlogan)}</text>` : ''}
    `;
  } else if (layout === 'split') {
    // Modern icon tile on left + crisp vertical accent divider + brand text
    const tileSize = 68;
    const tileX = 48;
    const tileY = 150 - tileSize / 2;
    const innerScale = 44 / 64;
    const tileIconMarkup = icon.render(
      isColorDark(iconPrimary) ? '#FFFFFF' : '#111827',
      iconAccent
    );
    const textX = tileX + tileSize + 24;
    const splitFontSize = Math.min(computedFontSize, effectiveLen > 9 ? 24 : 30);
    const textY = displaySlogan ? 146 : 158;
    const sloganY = textY + sloganSize + 11;

    body = `
      <rect x="${tileX}" y="${tileY}" width="${tileSize}" height="${tileSize}" rx="16" fill="${escapeXml(iconPrimary)}"/>
      <g transform="translate(${tileX + 12}, ${tileY + 12}) scale(${innerScale})">${tileIconMarkup}</g>
      <line x1="${tileX + tileSize + 12}" y1="${tileY + 10}" x2="${tileX + tileSize + 12}" y2="${tileY + tileSize - 10}" stroke="${escapeXml(iconAccent)}" stroke-width="2.5" stroke-linecap="round"/>
      <text x="${textX}" y="${textY}" text-anchor="start" fill="${escapeXml(textColor)}"
        font-family="${escapeXml(font.family)}" font-size="${splitFontSize}" font-weight="${font.weight}"
        letter-spacing="${tracking}">${escapeXml(displayName)}</text>
      ${displaySlogan ? `
      <text x="${textX}" y="${sloganY}" text-anchor="start" fill="${escapeXml(subTextColor)}"
        font-family="${escapeXml(font.family)}" font-size="${sloganSize}" font-weight="${font.sloganWeight}"
        letter-spacing="1.4">${escapeXml(displaySlogan)}</text>` : ''}
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%" role="img" aria-label="${escapeXml(displayName)} logo">${bgRect}${body}</svg>`;
}

/**
 * Generates a curated batch of diverse AI logo designs from user preferences.
 */
export function generateLogoBatch(prefs, palettesCatalog, count = 18, seedOffset = 0) {
  const {
    companyName = 'Marka',
    slogan = '',
    selectedStyles = [],
    selectedPalettes = [],
    selectedSymbols = [],
  } = prefs;

  const activePalettes =
    selectedPalettes.length > 0
      ? palettesCatalog.filter((p) => selectedPalettes.includes(p.id))
      : palettesCatalog.slice(0, 5);

  const matchingIcons =
    selectedSymbols.length > 0
      ? BRAND_ICONS.filter((ic) => selectedSymbols.includes(ic.category))
      : BRAND_ICONS;

  const iconPool = matchingIcons.length >= 4 ? matchingIcons : BRAND_ICONS;

  // Map preferred styles to font & layout weights
  const preferredFonts = [];
  if (selectedStyles.includes('luxury')) preferredFonts.push('playfair', 'cormorant');
  if (selectedStyles.includes('tech')) preferredFonts.push('space', 'mono');
  if (selectedStyles.includes('minimal')) preferredFonts.push('jakarta', 'outfit');
  if (selectedStyles.includes('organic')) preferredFonts.push('outfit', 'cormorant');
  if (preferredFonts.length === 0) {
    preferredFonts.push('jakarta', 'space', 'playfair', 'outfit', 'cormorant');
  }

  const results = [];
  for (let i = 0; i < count; i++) {
    const idx = i + seedOffset * count;
    const palette = activePalettes[idx % activePalettes.length];
    const icon = iconPool[(idx * 3 + 1) % iconPool.length];
    const layout = LAYOUT_TYPES[idx % LAYOUT_TYPES.length];
    const fontId = preferredFonts[idx % preferredFonts.length];
    const useDarkCard = idx % 4 === 2 || palette.id === 'midnight';

    results.push({
      id: `logo-${Date.now()}-${idx}`,
      companyName: companyName.trim() || 'Marka',
      slogan: idx % 3 === 1 ? '' : slogan,
      layout,
      iconId: icon.id,
      showSymbol: layout !== 'wordmark',
      primaryColor: useDarkCard && isColorDark(palette.primary) ? '#FFFFFF' : palette.primary,
      accentColor: palette.accent,
      bgColor: useDarkCard ? palette.darkBg : palette.bg,
      fontId,
      fontSize: hasCJK(companyName) ? 34 : 34,
      letterSpacing: fontId === 'playfair' || fontId === 'cormorant' ? 2 : 1,
      uppercase: !hasCJK(companyName) && (idx % 3 === 0),
      symbolSize: 66,
      favorite: false,
    });
  }
  return results;
}

/**
 * Curated Inspiration Gallery presets (clickable into Editor).
 */
export const INSPIRATION_LOGOS = [
  {
    id: 'insp-1',
    industry: 'tech',
    companyName: 'Lumina AI',
    slogan: 'INTELLIGENT FUTURES',
    layout: 'split',
    iconId: 'spark',
    showSymbol: true,
    primaryColor: '#5340FF',
    accentColor: '#00D4FF',
    bgColor: '#0F172A',
    fontId: 'space',
    fontSize: 32,
    letterSpacing: 1.5,
    uppercase: false,
    symbolSize: 64,
  },
  {
    id: 'insp-2',
    industry: 'food',
    companyName: '青禾茶室',
    slogan: '东方草木 · 慢品时光',
    layout: 'icon-top',
    iconId: 'leaf-twin',
    showSymbol: true,
    primaryColor: '#065F46',
    accentColor: '#34D399',
    bgColor: '#F0FDF4',
    fontId: 'playfair',
    fontSize: 34,
    letterSpacing: 4,
    uppercase: false,
    symbolSize: 64,
  },
  {
    id: 'insp-3',
    industry: 'fashion',
    companyName: 'AURELIA',
    slogan: 'MAISON DE LUXE',
    layout: 'badge',
    iconId: 'diamond',
    showSymbol: true,
    primaryColor: '#D4AF37',
    accentColor: '#F5E6B3',
    bgColor: '#111827',
    fontId: 'cormorant',
    fontSize: 32,
    letterSpacing: 4,
    uppercase: true,
    symbolSize: 58,
  },
  {
    id: 'insp-4',
    industry: 'food',
    companyName: 'Nova Coffee',
    slogan: 'SMALL BATCH ROASTERS',
    layout: 'icon-left',
    iconId: 'coffee-cup',
    showSymbol: true,
    primaryColor: '#9A3412',
    accentColor: '#F59E0B',
    bgColor: '#FFFBEB',
    fontId: 'outfit',
    fontSize: 30,
    letterSpacing: 0.5,
    uppercase: false,
    symbolSize: 60,
  },
  {
    id: 'insp-12',
    industry: 'realestate',
    companyName: '筑境空间',
    slogan: 'MODERN ARCHITECTURE',
    layout: 'monogram',
    iconId: 'cube',
    showSymbol: true,
    primaryColor: '#18181B',
    accentColor: '#A1A1AA',
    bgColor: '#FFFFFF',
    fontId: 'jakarta',
    fontSize: 34,
    letterSpacing: 4,
    uppercase: false,
    symbolSize: 64,
  },
  {
    id: 'insp-6',
    industry: 'travel',
    companyName: 'Peak Outdoors',
    slogan: 'BEYOND THE HORIZON',
    layout: 'icon-top',
    iconId: 'mountain',
    showSymbol: true,
    primaryColor: '#0F766E',
    accentColor: '#F59E0B',
    bgColor: '#FFFFFF',
    fontId: 'space',
    fontSize: 30,
    letterSpacing: 1.5,
    uppercase: true,
    symbolSize: 68,
  },
  {
    id: 'insp-7',
    industry: 'design',
    companyName: 'ARCH STUDIO',
    slogan: 'SPATIAL DESIGN',
    layout: 'icon-left',
    iconId: 'arch',
    showSymbol: true,
    primaryColor: '#18181B',
    accentColor: '#F43F5E',
    bgColor: '#F8FAFC',
    fontId: 'jakarta',
    fontSize: 28,
    letterSpacing: 2,
    uppercase: true,
    symbolSize: 60,
  },
  {
    id: 'insp-8',
    industry: 'wellness',
    companyName: '静岚美学',
    slogan: 'SERENE WELLNESS',
    layout: 'wordmark',
    iconId: 'lotus',
    showSymbol: false,
    primaryColor: '#7C3AED',
    accentColor: '#EC4899',
    bgColor: '#FAF5FF',
    fontId: 'playfair',
    fontSize: 38,
    letterSpacing: 5,
    uppercase: false,
    symbolSize: 64,
  },
];

/**
 * Trigger real browser download of vector SVG file.
 */
export function downloadLogoSVG(config, transparent = false) {
  const svgStr = renderLogoSVG(config, { transparent });
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (config.companyName || 'marka-logo').replace(/[^a-zA-Z0-9\u4e00-\u9fff-_]/g, '-');
  a.href = url;
  a.download = `${safeName}-logo.svg`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Trigger real browser download of 1600x1200 high-resolution PNG via HTML5 Canvas.
 */
export function downloadLogoPNG(config, transparent = false) {
  return new Promise((resolve) => {
    const svgStr = renderLogoSVG(config, { transparent });
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (!transparent) {
        ctx.fillStyle = config.bgColor || '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        const pngUrl = URL.createObjectURL(pngBlob);
        const a = document.createElement('a');
        const safeName = (config.companyName || 'marka-logo').replace(/[^a-zA-Z0-9\u4e00-\u9fff-_]/g, '-');
        a.href = pngUrl;
        a.download = `${safeName}-logo-1600x1200.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(pngUrl);
        resolve();
      }, 'image/png');
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve();
    };
    img.src = url;
  });
}
