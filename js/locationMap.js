/**
 * Company location details & Google Maps embed interface for MIKO LABS LIMITED.
 */
export const COMPANY_LOCATION = {
  companyName: 'MIKO LABS LIMITED',
  supportEmail: 'support@mikolabs.net',
  web3FormsEndpoint: 'https://api.web3forms.com/submit',
  web3FormsAccessKey: 'd77b487e-d9ab-425a-875a-52f9ebbe1fd4',
  addressEn: '807A, 8/F, TWO HARBOURFRONT, 22 TAK FUNG STREET, HUNG HOM, HONG KONG',
  addressZh: '香港九龙红磡德丰街 22 号海滨广场二座 8 楼 807A 室',
  mapQuery: 'Two Harbourfront, 22 Tak Fung Street, Hung Hom, Hong Kong',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Two+Harbourfront,+22+Tak+Fung+Street,+Hung+Hom,+Hong+Kong',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Two+Harbourfront,+22+Tak+Fung+Street,+Hung+Hom,+Hong+Kong',
};

/**
 * Build Google Maps Embed iframe URL for the company address.
 */
export function buildGoogleMapEmbedUrl({ lang = 'en', mapType = 'roadmap', zoom = 16 } = {}) {
  const safeZoom = Math.min(19, Math.max(13, Number(zoom) || 16));
  const params = new URLSearchParams({
    q: COMPANY_LOCATION.mapQuery,
    t: mapType === 'satellite' ? 'k' : '',
    z: String(safeZoom),
    ie: 'UTF8',
    iwloc: 'B',
    hl: lang === 'zh' ? 'zh-CN' : 'en',
    output: 'embed',
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}

/**
 * Render full interactive Google Maps company location section (Homepage, About, Contact).
 */
export function renderLocationMapSection({ lang = 'en', mapType = 'roadmap', zoom = 16, altBg = false } = {}) {
  const isZh = lang === 'zh';
  const embedUrl = buildGoogleMapEmbedUrl({ lang, mapType, zoom });

  return `
    <section class="section ${altBg ? 'section-alt' : ''}" id="company-location">
      <div class="container">
        <div class="location-grid">
          <div class="location-info-card">
            <span class="eyebrow">${isZh ? '公司地址 · GOOGLE 地图' : 'COMPANY LOCATION · GOOGLE MAPS'}</span>
            <h2 class="location-title">${COMPANY_LOCATION.companyName}</h2>
            <p class="location-subtitle">
              ${
                isZh
                  ? '欢迎与我们联系商务合作、企业品牌定制或授权咨询。以下为本公司香港注册与办公地址。'
                  : 'Connect with our Hong Kong headquarters for enterprise brand kits, licensing inquiries, and partnerships.'
              }
            </p>

            <div class="location-address-box">
              <div class="location-address-label">
                <span>📍</span>
                <span>${isZh ? '公司注册与办公地址' : 'Registered & Office Address'}</span>
              </div>
              <div class="location-address-text">${COMPANY_LOCATION.addressEn}</div>
              ${isZh ? `<div class="location-address-zh">${COMPANY_LOCATION.addressZh}</div>` : ''}
              <div class="location-email-row">
                <span>✉ ${isZh ? '联系邮箱：' : 'Email: '}</span>
                <a href="mailto:${COMPANY_LOCATION.supportEmail}">${COMPANY_LOCATION.supportEmail}</a>
              </div>
            </div>

            <div class="location-actions">
              <a
                class="btn btn-primary"
                href="${COMPANY_LOCATION.googleMapsUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${isZh ? '在 Google 地图中打开 ↗' : 'Open in Google Maps ↗'}
              </a>
              <a
                class="btn btn-secondary"
                href="${COMPANY_LOCATION.directionsUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${isZh ? '获取路线导航' : 'Get Directions'}
              </a>
              <button class="btn btn-secondary" type="button" data-copy-address>
                ${isZh ? '复制地址' : 'Copy Address'}
              </button>
            </div>
          </div>

          <div class="location-map-card">
            <div class="location-map-toolbar">
              <div class="location-map-badge">
                <span class="location-map-dot"></span>
                <span>Google Maps · ${isZh ? '香港红磡海滨广场二座' : 'Two Harbourfront, Hung Hom'}</span>
              </div>
              <div class="location-map-controls">
                <div class="location-mode-group" role="group" aria-label="Map View Mode">
                  <button
                    class="location-ctrl-btn ${mapType === 'roadmap' ? 'active' : ''}"
                    type="button"
                    data-map-type="roadmap"
                  >
                    ${isZh ? '标准地图' : 'Map'}
                  </button>
                  <button
                    class="location-ctrl-btn ${mapType === 'satellite' ? 'active' : ''}"
                    type="button"
                    data-map-type="satellite"
                  >
                    ${isZh ? '卫星视图' : 'Satellite'}
                  </button>
                </div>
                <div class="location-zoom-group" role="group" aria-label="Map Zoom">
                  <button class="location-ctrl-btn" type="button" data-map-zoom="out" title="${isZh ? '缩小' : 'Zoom out'}">−</button>
                  <button class="location-ctrl-btn" type="button" data-map-zoom="in" title="${isZh ? '放大' : 'Zoom in'}">+</button>
                </div>
              </div>
            </div>
            <div class="location-map-frame">
              <iframe
                class="location-map-iframe"
                data-google-map-iframe
                title="${COMPANY_LOCATION.companyName} — ${COMPANY_LOCATION.addressEn}"
                src="${embedUrl}"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

/**
 * Render compact dark-themed Google Maps bar for the global footer on subpages.
 */
export function renderFooterMapBar({ lang = 'en', mapType = 'roadmap', zoom = 16 } = {}) {
  const isZh = lang === 'zh';
  const embedUrl = buildGoogleMapEmbedUrl({ lang, mapType, zoom });

  return `
    <div class="footer-location-bar">
      <div class="footer-location-copy">
        <div class="footer-location-eyebrow">📍 ${isZh ? '公司地址 · GOOGLE 地图' : 'HEADQUARTERS · GOOGLE MAPS'}</div>
        <div class="footer-location-company">${COMPANY_LOCATION.companyName}</div>
        <div class="footer-location-addr">${COMPANY_LOCATION.addressEn}</div>
        ${isZh ? `<div class="footer-location-addr-zh">${COMPANY_LOCATION.addressZh}</div>` : ''}
        <div class="footer-location-addr-zh">✉ <a href="mailto:${COMPANY_LOCATION.supportEmail}" style="color:#a5b4fc; font-weight:600;">${COMPANY_LOCATION.supportEmail}</a></div>
        <div class="footer-location-actions">
          <a
            class="footer-map-link"
            href="${COMPANY_LOCATION.googleMapsUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${isZh ? '在 Google 地图中打开 ↗' : 'Open in Google Maps ↗'}
          </a>
          <a
            class="footer-map-link"
            href="${COMPANY_LOCATION.directionsUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${isZh ? '路线导航' : 'Directions'}
          </a>
          <button class="footer-map-link" type="button" data-copy-address>
            ${isZh ? '复制地址' : 'Copy Address'}
          </button>
        </div>
      </div>
      <div class="footer-location-map">
        <div class="footer-map-toolbar">
          <span>Google Maps</span>
          <div class="footer-map-modes">
            <button
              class="footer-map-ctrl ${mapType === 'roadmap' ? 'active' : ''}"
              type="button"
              data-map-type="roadmap"
            >
              ${isZh ? '地图' : 'Map'}
            </button>
            <button
              class="footer-map-ctrl ${mapType === 'satellite' ? 'active' : ''}"
              type="button"
              data-map-type="satellite"
            >
              ${isZh ? '卫星' : 'Satellite'}
            </button>
          </div>
        </div>
        <iframe
          class="footer-map-iframe"
          data-google-map-iframe
          title="${COMPANY_LOCATION.companyName} — ${COMPANY_LOCATION.addressEn}"
          src="${embedUrl}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  `;
}
