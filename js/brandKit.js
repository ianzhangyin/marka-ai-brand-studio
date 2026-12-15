import { renderLogoSVG, isColorDark, getFontById } from './logoEngine.js?v=20261215';

/**
 * Renders the full live Brand Kit showcase HTML dynamically populated
 * with the user's current logo, brand colors, and typography.
 */
export function renderBrandKitHTML(logoConfig, t, lang) {
  const bk = t.brandKit;
  const primary = logoConfig.primaryColor || '#5340FF';
  const accent = logoConfig.accentColor || '#00D4FF';
  const bg = logoConfig.bgColor || '#FFFFFF';
  const darkSurface = isColorDark(bg) ? bg : '#0F172A';
  const lightSurface = '#FFFFFF';
  const font = getFontById(logoConfig.fontId);

  const logoOnLight = renderLogoSVG(
    { ...logoConfig, bgColor: lightSurface },
    { transparent: true }
  );
  const logoOnDark = renderLogoSVG(
    {
      ...logoConfig,
      bgColor: darkSurface,
      primaryColor: isColorDark(primary) ? '#FFFFFF' : primary,
    },
    { transparent: true }
  );
  const logoOnPrimary = renderLogoSVG(
    {
      ...logoConfig,
      bgColor: primary,
      primaryColor: isColorDark(primary) ? '#FFFFFF' : '#111827',
    },
    { transparent: true }
  );

  const name = logoConfig.companyName || 'Marka';
  const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'markabrand';
  const email = `hello@${slug}.com`;
  const domain = `www.${slug}.com`;

  const swatches = [
    { label: lang === 'zh' ? '品牌主色' : 'Primary', hex: primary.toUpperCase() },
    { label: lang === 'zh' ? '点缀亮色' : 'Accent', hex: accent.toUpperCase() },
    { label: lang === 'zh' ? '深色底板' : 'Dark Ink', hex: darkSurface.toUpperCase() },
    { label: lang === 'zh' ? '画布浅底' : 'Surface', hex: '#F8FAFC' },
  ];

  return `
    <div class="bk-grid">
      <!-- 1. Business Card Mockup -->
      <div class="bk-card bk-span-2">
        <div class="bk-card-header">
          <h4>${bk.cardTitle}</h4>
          <span class="bk-pill">3.5" × 2" · Print Ready</span>
        </div>
        <div class="bk-bizcards">
          <div class="bizcard bizcard-front" style="background: ${darkSurface};">
            <div class="bizcard-logo">${logoOnDark}</div>
            <div class="bizcard-stripe" style="background: linear-gradient(90deg, ${primary}, ${accent});"></div>
          </div>
          <div class="bizcard bizcard-back" style="background: #FFFFFF;">
            <div class="bizcard-back-top">
              <div class="bizcard-mini-logo">${logoOnLight}</div>
            </div>
            <div class="bizcard-info">
              <div class="bizcard-person">${lang === 'zh' ? '林致远 · Alex Lin' : 'Alex Lin'}</div>
              <div class="bizcard-role" style="color: ${primary};">${bk.cardRole}</div>
              <div class="bizcard-meta">${email} · ${domain}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. Social Media Kit -->
      <div class="bk-card">
        <div class="bk-card-header">
          <h4>${bk.socialTitle}</h4>
          <span class="bk-pill">Instagram · WeChat · X</span>
        </div>
        <div class="social-mock">
          <div class="social-banner" style="background: linear-gradient(135deg, ${primary}, ${darkSurface});">
            <div class="social-banner-glow" style="background: ${accent};"></div>
          </div>
          <div class="social-body">
            <div class="social-avatar" style="background: ${bg}; border-color: #FFFFFF;">
              ${renderLogoSVG(logoConfig, { compact: true })}
            </div>
            <div class="social-handle">${name} <span class="verified-dot" style="background:${primary}">✓</span></div>
            <div class="social-followers">${bk.socialFollowers}</div>
            <p class="social-bio">${logoConfig.slogan || bk.socialBio}</p>
          </div>
        </div>
      </div>

      <!-- 3. Merchandise Mockup -->
      <div class="bk-card">
        <div class="bk-card-header">
          <h4>${bk.merchTitle}</h4>
          <span class="bk-pill">Merch & Packaging</span>
        </div>
        <div class="merch-stage">
          <div class="merch-item">
            <div class="tote-bag">
              <div class="tote-handle"></div>
              <div class="tote-body">
                <div class="tote-print">${logoOnLight}</div>
              </div>
            </div>
            <span class="merch-label">${bk.merchTote}</span>
          </div>
          <div class="merch-item">
            <div class="coffee-cup">
              <div class="cup-lid"></div>
              <div class="cup-body" style="background: ${primary};">
                <div class="cup-sleeve">
                  <div class="cup-print">${logoOnPrimary}</div>
                </div>
              </div>
            </div>
            <span class="merch-label">${bk.merchCup}</span>
          </div>
        </div>
      </div>

      <!-- 4. Website Landing Preview -->
      <div class="bk-card bk-span-2">
        <div class="bk-card-header">
          <h4>${bk.webTitle}</h4>
          <span class="bk-pill">${domain}</span>
        </div>
        <div class="web-mock">
          <div class="web-browser-bar">
            <span></span><span></span><span></span>
            <div class="web-url">${domain}</div>
          </div>
          <div class="web-nav">
            <div class="web-nav-logo">${logoOnLight}</div>
            <div class="web-nav-links">
              ${bk.webNav.map((n) => `<span>${n}</span>`).join('')}
            </div>
            <div class="web-nav-cta" style="background: ${primary}; color: ${isColorDark(primary) ? '#FFFFFF' : '#111827'};">${bk.webCta}</div>
          </div>
          <div class="web-hero" style="background: linear-gradient(135deg, ${darkSurface} 0%, ${primary} 150%);">
            <div class="web-hero-badge" style="border-color: ${accent}; color: ${accent};">${name}</div>
            <h3 style="font-family: ${font.family};">${bk.webHeadline}</h3>
            <div class="web-hero-btn" style="background: ${accent}; color: ${isColorDark(accent) ? '#FFFFFF' : '#0F172A'};">${bk.webCta} →</div>
          </div>
        </div>
      </div>

      <!-- 5. Brand Guidelines -->
      <div class="bk-card bk-span-2">
        <div class="bk-card-header">
          <h4>${bk.guideTitle}</h4>
          <span class="bk-pill">VI System</span>
        </div>
        <div class="guide-grid">
          <div>
            <div class="guide-sublabel">${bk.guideColors}</div>
            <div class="swatch-row">
              ${swatches
                .map(
                  (s) => `
                <button class="swatch-card" data-copy-hex="${s.hex}" type="button">
                  <span class="swatch-color" style="background: ${s.hex};"></span>
                  <span class="swatch-name">${s.label}</span>
                  <span class="swatch-hex">${s.hex}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>
          <div>
            <div class="guide-sublabel">${bk.guideFonts}</div>
            <div class="font-spec-box">
              <div class="font-spec-sample" style="font-family: ${font.family}; font-weight: ${font.weight};">
                Aa 永 · ${name}
              </div>
              <div class="font-spec-meta">
                <span>${bk.guidePrimaryFont}: <strong>${lang === 'zh' ? font.labelZh : font.labelEn}</strong></span>
                <span>${bk.guideBodyFont}: <strong>Plus Jakarta Sans / Noto Sans SC</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
