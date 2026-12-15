import { TRANSLATIONS } from './i18n.js?v=20261215';
import { BRAND_ICONS } from './icons.js?v=20261215';
import {
  LOGO_FONTS,
  LAYOUT_TYPES,
  INSPIRATION_LOGOS,
  renderLogoSVG,
  generateLogoBatch,
  downloadLogoSVG,
  downloadLogoPNG,
  isColorDark,
} from './logoEngine.js?v=20261215';
import { renderBrandKitHTML } from './brandKit.js?v=20261215';
import { renderLevel2Page, ALL_INSPIRATION_LOGOS } from './pages.js?v=20261215';
import { renderLevel3Page } from './level3Pages.js?v=20261215';
import {
  COMPANY_LOCATION,
  buildGoogleMapEmbedUrl,
  renderLocationMapSection,
  renderFooterMapBar,
} from './locationMap.js?v=20261215';

const STORAGE_LANG_KEY = 'marka_lang';

const state = {
  lang: localStorage.getItem(STORAGE_LANG_KEY) || (navigator.language?.startsWith('zh') ? 'zh' : 'en'),
  view: 'landing', // 'landing' | 'page' | 'page3' | 'wizard' | 'generating' | 'gallery' | 'editor'
  activePageSlug: null,
  activeL3Slug: null,
  mapType: 'roadmap', // 'roadmap' | 'satellite'
  mapZoom: 16,
  // Level 2 interactive states
  l2BrandKitId: 'insp-1',
  l2IdeasFilter: 'all',
  l2FontPreviewText: '',
  l2BizCard: {
    company: 'Lumina AI',
    name: 'Alex Lin · 林致远',
    role: 'Founder & Creative Director',
    contact: 'alex@lumina.ai · www.lumina.ai',
    primary: '#5340FF',
    accent: '#00D4FF',
    darkBg: '#0F172A',
  },
  // Landing page state
  inspirationFilter: 'all',
  openFaqIndex: 0,
  landingBrandKitTab: 'card',
  // Wizard state
  wizardStep: 1,
  prefs: {
    companyName: '',
    slogan: '',
    industry: 'tech',
    selectedStyles: ['minimal'],
    selectedPalettes: ['indigo', 'midnight'],
    selectedSymbols: ['tech', 'geometric'],
  },
  // Gallery state
  generatedLogos: [],
  batchSeed: 0,
  galleryLayoutFilter: 'all',
  galleryFavoritesOnly: false,
  // Editor state
  activeLogo: null,
  editorTab: 'logo', // 'logo' | 'brandkit'
  canvasSurface: 'logo-bg', // 'logo-bg' | 'white' | 'dark' | 'transparent'
  exportTransparentPng: false,
};

function t() {
  return TRANSLATIONS[state.lang] || TRANSLATIONS.en;
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  render();
}

function openLevel2Page(slug, pushHash = true) {
  state.activePageSlug = slug;
  state.activeL3Slug = null;
  state.view = 'page';
  if (pushHash) {
    window.location.hash = `#/page/${slug}`;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function openLevel3Page(l2Slug, l3Slug, pushHash = true) {
  state.activePageSlug = l2Slug;
  state.activeL3Slug = l3Slug;
  state.view = 'page3';
  if (pushHash) {
    window.location.hash = `#/page/${l2Slug}/${l3Slug}`;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function goHome(pushHash = true) {
  state.view = 'landing';
  state.activePageSlug = null;
  state.activeL3Slug = null;
  if (pushHash && window.location.hash.startsWith('#/page/')) {
    history.pushState('', document.title, window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function syncFromHash() {
  const matchL3 = window.location.hash.match(/^#\/page\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
  if (matchL3) {
    openLevel3Page(matchL3[1], matchL3[2], false);
    return;
  }
  const match = window.location.hash.match(/^#\/page\/([a-z0-9-]+)$/);
  if (match) {
    openLevel2Page(match[1], false);
  } else if (state.view === 'page' || state.view === 'page3') {
    goHome(false);
  }
}

function startWizardWithName(name = '') {
  state.prefs.companyName = name.trim();
  state.wizardStep = 1;
  state.view = 'wizard';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function openLogoInEditor(logoObj, tab = 'logo') {
  state.activeLogo = { ...logoObj };
  state.editorTab = tab;
  state.canvasSurface = 'logo-bg';
  state.view = 'editor';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

function runLogoGeneration() {
  if (!state.prefs.companyName.trim()) {
    state.prefs.companyName = state.lang === 'zh' ? '筑境空间' : 'Nova Studio';
  }
  state.view = 'generating';
  render();
  setTimeout(() => {
    state.batchSeed = 0;
    state.generatedLogos = generateLogoBatch(state.prefs, t().palettes, 18, 0);
    state.galleryLayoutFilter = 'all';
    state.galleryFavoritesOnly = false;
    state.view = 'gallery';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }, 900);
}

/* ==================== RENDER NAVBAR ==================== */
function renderNavbar() {
  const tr = t();
  const isLanding = state.view === 'landing';

  return `
    <header class="navbar">
      <div class="container navbar-inner">
        <button class="brand-lockup" data-action="go-home" type="button">
          <span class="brand-mark">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" fill="currentColor"/>
            </svg>
          </span>
          <span>${tr.brandName}</span>
        </button>

        ${
          isLanding
            ? `
          <nav class="nav-links">
            <a href="#how-it-works">${tr.nav.howItWorks}</a>
            <a href="#features">${tr.nav.brandKit}</a>
            <a href="#inspiration">${tr.nav.inspiration}</a>
            <a href="#pricing">${tr.nav.pricing}</a>
          </nav>`
            : `
          <nav class="nav-links">
            <button class="btn btn-ghost" data-action="go-home" type="button">← ${tr.nav.backHome}</button>
          </nav>`
        }

        <div class="nav-actions">
          <div class="lang-toggle" role="group" aria-label="Language Switcher">
            <button class="lang-btn ${state.lang === 'en' ? 'active' : ''}" data-lang="en" type="button">EN</button>
            <button class="lang-btn ${state.lang === 'zh' ? 'active' : ''}" data-lang="zh" type="button">中文</button>
          </div>
          ${
            isLanding
              ? `<button class="btn btn-primary" data-action="start-free" type="button">${tr.nav.startFree}</button>`
              : ''
          }
        </div>
      </div>
    </header>
  `;
}

/* ==================== RENDER LANDING PAGE ==================== */
function renderLanding() {
  const tr = t();
  const heroShowcase = INSPIRATION_LOGOS.slice(0, 4);

  const filteredInspiration =
    state.inspirationFilter === 'all'
      ? INSPIRATION_LOGOS
      : INSPIRATION_LOGOS.filter((l) => l.industry === state.inspirationFilter);

  const showcaseLogo = state.lang === 'zh' ? INSPIRATION_LOGOS[1] : INSPIRATION_LOGOS[0];

  return `
    <!-- HERO -->
    <section class="hero">
      <div class="container">
        <div class="hero-center">
          <div class="hero-badge">✦ ${tr.hero.badge}</div>
          <h1 class="hero-title">${tr.hero.title}</h1>
          <p class="hero-subtitle">${tr.hero.subtitle}</p>

          <form class="hero-form" id="hero-form">
            <input
              type="text"
              class="hero-input"
              id="hero-company-input"
              placeholder="${tr.hero.placeholder}"
              value="${state.prefs.companyName}"
              autocomplete="off"
            />
            <button class="btn btn-primary btn-lg" type="submit">${tr.hero.cta} →</button>
          </form>

          <div class="hero-examples">
            <span>${tr.hero.tryExamples}</span>
            ${tr.hero.examples
              .map(
                (ex) =>
                  `<button class="example-chip" data-example="${ex}" type="button">${ex}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="hero-showcase-strip">
          ${heroShowcase
            .map(
              (logo) => `
            <div class="hero-mini-card" data-open-insp="${logo.id}" title="${tr.inspiration.customize}">
              ${renderLogoSVG(logo)}
            </div>`
            )
            .join('')}
        </div>

        <div class="trust-bar">
          <div class="trust-stats">
            <span class="stars">★★★★★</span>
            <span>${tr.hero.trustRating}</span>
            <span>·</span>
            <span>${tr.hero.trustCount}</span>
          </div>
          <div class="media-logos">
            <span>FORBES</span>
            <span>TECHCRUNCH</span>
            <span>FAST COMPANY</span>
            <span>PRODUCT HUNT</span>
            <span>36KR</span>
          </div>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="section" id="how-it-works">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${tr.howItWorks.eyebrow}</span>
          <h2 class="section-title">${tr.howItWorks.title}</h2>
          <p class="section-subtitle">${tr.howItWorks.subtitle}</p>
        </div>

        <div class="steps-grid">
          ${tr.howItWorks.steps
            .map(
              (step) => `
            <div class="step-card">
              <div class="step-num">${step.num}</div>
              <h3>${step.title}</h3>
              <p>${step.desc}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- FEATURES: LOGO MAKER & BRAND KIT -->
    <section class="section section-alt" id="features">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${tr.features.eyebrow}</span>
          <h2 class="section-title">${tr.features.title}</h2>
        </div>

        <!-- Logo Maker Split -->
        <div class="feature-split">
          <div class="feature-copy">
            <h3>${tr.features.logoMakerTitle}</h3>
            <p>${tr.features.logoMakerDesc}</p>
            <ul class="check-list">
              ${tr.features.logoMakerBullets
                .map((b) => `<li><span class="check-dot">✓</span><span>${b}</span></li>`)
                .join('')}
            </ul>
            <button class="btn btn-primary btn-lg" data-action="start-free" type="button">
              ${tr.features.logoMakerCta} →
            </button>
          </div>
          <div class="feature-visual">
            <div class="mini-editor-preview">
              ${INSPIRATION_LOGOS.slice(4, 8)
                .map(
                  (logo) => `
                <div class="mini-editor-tile" data-open-insp="${logo.id}" style="cursor:pointer;">
                  ${renderLogoSVG(logo)}
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <!-- Brand Kit Split -->
        <div class="feature-split reverse">
          <div class="feature-visual">
            ${renderBrandKitHTML(showcaseLogo, tr, state.lang)}
          </div>
          <div class="feature-copy">
            <h3>${tr.features.brandKitTitle}</h3>
            <p>${tr.features.brandKitDesc}</p>
            <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:26px;">
              ${Object.values(tr.features.brandKitTabs)
                .map((label) => `<span class="bk-pill" style="font-size:12px; padding:6px 12px;">✦ ${label}</span>`)
                .join('')}
            </div>
            <button class="btn btn-primary btn-lg" data-open-insp-bk="${showcaseLogo.id}" type="button">
              ${tr.features.brandKitCta} →
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- INSPIRATION GALLERY -->
    <section class="section" id="inspiration">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${tr.inspiration.eyebrow}</span>
          <h2 class="section-title">${tr.inspiration.title}</h2>
          <p class="section-subtitle">${tr.inspiration.subtitle}</p>
        </div>

        <div class="filter-pills">
          <button class="pill-btn ${state.inspirationFilter === 'all' ? 'active' : ''}" data-insp-filter="all" type="button">
            ${tr.inspiration.all}
          </button>
          ${['tech', 'food', 'fashion', 'design', 'realestate', 'travel', 'wellness']
            .map((indId) => {
              const ind = tr.industries.find((i) => i.id === indId);
              return `
                <button class="pill-btn ${state.inspirationFilter === indId ? 'active' : ''}" data-insp-filter="${indId}" type="button">
                  ${ind ? ind.label : indId}
                </button>`;
            })
            .join('')}
        </div>

        <div class="logo-grid">
          ${filteredInspiration
            .map(
              (logo) => `
            <div class="logo-card" data-open-insp="${logo.id}">
              ${renderLogoSVG(logo)}
              <div class="logo-card-overlay">
                <span class="logo-card-cta">${tr.inspiration.customize}</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- PRICING -->
    <section class="section section-alt" id="pricing">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${tr.pricing.eyebrow}</span>
          <h2 class="section-title">${tr.pricing.title}</h2>
          <p class="section-subtitle">${tr.pricing.subtitle}</p>
        </div>

        <div class="pricing-grid">
          ${tr.pricing.plans
            .map(
              (plan) => `
            <div class="pricing-card ${plan.highlight ? 'highlight' : ''}">
              ${plan.highlight ? `<span class="popular-badge">${tr.pricing.popular}</span>` : ''}
              <h3>${plan.name}</h3>
              <div class="pricing-price">
                <strong>${plan.price}</strong>
                <span>${plan.period}</span>
              </div>
              <p class="pricing-desc">${plan.desc}</p>
              <ul class="check-list">
                ${plan.features
                  .map((f) => `<li><span class="check-dot">✓</span><span>${f}</span></li>`)
                  .join('')}
              </ul>
              <button class="btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'} btn-lg" data-action="start-free" type="button" style="width:100%;">
                ${plan.cta}
              </button>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${tr.testimonials.eyebrow}</span>
          <h2 class="section-title">${tr.testimonials.title}</h2>
        </div>

        <div class="testimonials-grid">
          ${tr.testimonials.items
            .map(
              (item) => `
            <div class="testimonial-card">
              <div class="stars">★★★★★</div>
              <p class="testimonial-quote">${item.quote}</p>
              <div class="testimonial-author">
                <strong>${item.author}</strong>
                <span>${item.role}</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">${tr.faq.eyebrow}</span>
          <h2 class="section-title">${tr.faq.title}</h2>
        </div>

        <div class="faq-list">
          ${tr.faq.items
            .map(
              (item, idx) => `
            <div class="faq-item ${state.openFaqIndex === idx ? 'open' : ''}">
              <button class="faq-q" data-faq="${idx}" type="button">
                <span>${item.q}</span>
                <span>${state.openFaqIndex === idx ? '−' : '+'}</span>
              </button>
              <div class="faq-a">${item.a}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- COMPANY LOCATION & GOOGLE MAPS -->
    ${renderLocationMapSection({ lang: state.lang, mapType: state.mapType, zoom: state.mapZoom, altBg: false })}

    <!-- BOTTOM CTA -->
    <section class="cta-banner">
      <div class="container">
        <h2>${tr.ctaBanner.title}</h2>
        <p>${tr.ctaBanner.subtitle}</p>
        <form class="hero-form" id="bottom-cta-form" style="max-width:560px;">
          <input type="text" class="hero-input" id="bottom-company-input" placeholder="${tr.ctaBanner.placeholder}" />
          <button class="btn btn-primary btn-lg" type="submit">${tr.ctaBanner.button}</button>
        </form>
      </div>
    </section>

    <!-- FOOTER -->
    ${renderFooter({ includeMap: false })}
  `;
}

function renderFooter({ includeMap = false } = {}) {
  const tr = t();
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand-lockup" data-action="go-home" style="color:#fff; margin-bottom:14px; cursor:pointer;">
              <span class="brand-mark">✦</span>
              <span>${tr.brandName}</span>
            </div>
            <p style="font-size:14px; color:#94a3b8; margin:0; max-width:300px;">${tr.footer.desc}</p>
            <p class="footer-operator">${tr.footer.operatedBy}</p>
            <p class="footer-address">${tr.footer.address}</p>
            <div class="footer-address-links">
              <a href="mailto:${COMPANY_LOCATION.supportEmail}">${COMPANY_LOCATION.supportEmail}</a>
              <a href="${COMPANY_LOCATION.googleMapsUrl}" target="_blank" rel="noopener noreferrer">${tr.footer.mapLink}</a>
              <button type="button" data-copy-address>${state.lang === 'zh' ? '复制地址' : 'Copy Address'}</button>
            </div>
          </div>
          <div>
            <h4>${tr.footer.products}</h4>
            <ul>${tr.footer.productLinks
              .map((l) => `<li><a href="#/page/${l.slug}" data-page="${l.slug}">${l.label}</a></li>`)
              .join('')}</ul>
          </div>
          <div>
            <h4>${tr.footer.inspiration}</h4>
            <ul>${tr.footer.inspirationLinks
              .map((l) => `<li><a href="#/page/${l.slug}" data-page="${l.slug}">${l.label}</a></li>`)
              .join('')}</ul>
          </div>
          <div>
            <h4>${tr.footer.company}</h4>
            <ul>${tr.footer.companyLinks
              .map((l) => `<li><a href="#/page/${l.slug}" data-page="${l.slug}">${l.label}</a></li>`)
              .join('')}</ul>
          </div>
        </div>
        ${includeMap ? renderFooterMapBar({ lang: state.lang, mapType: state.mapType, zoom: state.mapZoom }) : ''}
        <div class="footer-bottom">
          <span>${tr.footer.copyright}</span>
          <span>EN / 中文 · Bilingual AI Brand Studio</span>
        </div>
      </div>
    </footer>
  `;
}

/* ==================== RENDER WIZARD ==================== */
function renderWizard() {
  const tr = t();
  const w = tr.wizard;
  const total = 5;
  const step = state.wizardStep;
  const pct = Math.round((step / total) * 100);

  let stepContent = '';

  if (step === 1) {
    stepContent = `
      <h2 class="wizard-title">${w.step1Title}</h2>
      <p class="wizard-sub">${w.step1Sub}</p>
      <div class="option-grid">
        ${tr.industries
          .map(
            (ind) => `
          <button class="option-tile ${state.prefs.industry === ind.id ? 'selected' : ''}" data-pick-industry="${ind.id}" type="button">
            <strong>${ind.label}</strong>
          </button>`
          )
          .join('')}
      </div>
    `;
  } else if (step === 2) {
    stepContent = `
      <h2 class="wizard-title">${w.step2Title}</h2>
      <p class="wizard-sub">${w.step2Sub}</p>
      <div class="option-grid">
        ${tr.styles
          .map(
            (st) => `
          <button class="option-tile ${state.prefs.selectedStyles.includes(st.id) ? 'selected' : ''}" data-toggle-style="${st.id}" type="button">
            <strong>${st.label}</strong>
            <span>${st.desc}</span>
          </button>`
          )
          .join('')}
      </div>
    `;
  } else if (step === 3) {
    stepContent = `
      <h2 class="wizard-title">${w.step3Title}</h2>
      <p class="wizard-sub">${w.step3Sub}</p>
      <div class="option-grid">
        ${tr.palettes
          .map(
            (pal) => `
          <button class="option-tile ${state.prefs.selectedPalettes.includes(pal.id) ? 'selected' : ''}" data-toggle-palette="${pal.id}" type="button">
            <div class="palette-dots">
              <span class="palette-dot" style="background:${pal.primary}"></span>
              <span class="palette-dot" style="background:${pal.accent}"></span>
              <span class="palette-dot" style="background:${pal.darkBg}"></span>
            </div>
            <strong>${pal.name}</strong>
          </button>`
          )
          .join('')}
      </div>
    `;
  } else if (step === 4) {
    stepContent = `
      <h2 class="wizard-title">${w.step4Title}</h2>
      <p class="wizard-sub">${w.step4Sub}</p>
      <div class="form-group">
        <label for="wiz-company">${w.companyLabel}</label>
        <input id="wiz-company" class="text-input" type="text" placeholder="${w.companyPlaceholder}" value="${state.prefs.companyName}" />
      </div>
      <div class="form-group">
        <label for="wiz-slogan">${w.sloganLabel}</label>
        <input id="wiz-slogan" class="text-input" type="text" placeholder="${w.sloganPlaceholder}" value="${state.prefs.slogan}" />
      </div>
      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:28px;">
        <span style="font-size:13px; color:var(--ink-muted); font-weight:600;">${w.sloganSuggestions}</span>
        ${tr.slogans
          .map(
            (s) =>
              `<button class="example-chip" data-pick-slogan="${s}" type="button">${s}</button>`
          )
          .join('')}
      </div>
    `;
  } else if (step === 5) {
    stepContent = `
      <h2 class="wizard-title">${w.step5Title}</h2>
      <p class="wizard-sub">${w.step5Sub}</p>
      <div class="option-grid">
        ${tr.symbolCategories
          .map((cat) => {
            const sampleIcon = BRAND_ICONS.find((i) => i.category === cat.id) || BRAND_ICONS[0];
            return `
              <button class="option-tile ${state.prefs.selectedSymbols.includes(cat.id) ? 'selected' : ''}" data-toggle-symbol="${cat.id}" type="button" style="align-items:center; text-align:center;">
                <svg width="42" height="42" viewBox="0 0 64 64">${sampleIcon.render('#5340FF', '#00D4FF')}</svg>
                <strong>${cat.label}</strong>
              </button>`;
          })
          .join('')}
      </div>
    `;
  }

  return `
    <div class="wizard-shell">
      <div class="container">
        <div class="wizard-card">
          <div class="wizard-progress-bar">
            <div class="wizard-progress-fill" style="width:${pct}%"></div>
          </div>
          <div class="wizard-meta">${w.stepOf.replace('{current}', step).replace('{total}', total)}</div>
          ${stepContent}
          <div class="wizard-footer">
            <button class="btn btn-secondary" data-action="wiz-back" type="button">
              ← ${w.back}
            </button>
            <div style="display:flex; gap:10px;">
              ${
                step < total
                  ? `<button class="btn btn-primary btn-lg" data-action="wiz-next" type="button">${w.next} →</button>`
                  : `<button class="btn btn-primary btn-lg" data-action="wiz-generate" type="button">✦ ${w.generate}</button>`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderGenerating() {
  const w = t().wizard;
  return `
    <div class="wizard-shell">
      <div class="container">
        <div class="wizard-card generating-box">
          <div class="spinner"></div>
          <h2 class="wizard-title">${w.generatingTitle}</h2>
          <p class="wizard-sub" style="margin-bottom:0;">${w.generatingSub}</p>
        </div>
      </div>
    </div>
  `;
}

/* ==================== RENDER GALLERY ==================== */
function renderGallery() {
  const tr = t();
  const g = tr.gallery;
  let logos = state.generatedLogos;

  if (state.galleryFavoritesOnly) {
    logos = logos.filter((l) => l.favorite);
  }
  if (state.galleryLayoutFilter !== 'all') {
    logos = logos.filter((l) => l.layout === state.galleryLayoutFilter);
  }

  const favCount = state.generatedLogos.filter((l) => l.favorite).length;

  return `
    <div class="gallery-shell">
      <div class="container">
        <div class="gallery-topbar">
          <div>
            <h1>${g.title}</h1>
            <p>${g.subtitle}</p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-secondary" data-action="edit-brief" type="button">${g.editBrief}</button>
            <button class="btn btn-primary" data-action="generate-more" type="button">↻ ${g.generateMore}</button>
          </div>
        </div>

        <div class="gallery-controls">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span style="font-size:13px; font-weight:700; color:var(--ink-muted);">${g.layoutFilter}</span>
            ${['all', ...LAYOUT_TYPES]
              .map(
                (lay) => `
              <button class="pill-btn ${state.galleryLayoutFilter === lay ? 'active' : ''}" data-gallery-layout="${lay}" type="button">
                ${g.layouts[lay]}
              </button>`
              )
              .join('')}
          </div>
          <button class="pill-btn ${state.galleryFavoritesOnly ? 'active' : ''}" data-action="toggle-fav-filter" type="button">
            ♥ ${g.favoritesOnly} (${favCount})
          </button>
        </div>

        <div class="logo-grid">
          ${logos
            .map(
              (logo) => `
            <div class="logo-card" data-open-gen="${logo.id}">
              <button class="fav-btn ${logo.favorite ? 'active' : ''}" data-fav-id="${logo.id}" type="button" title="Favorite">
                ${logo.favorite ? '♥' : '♡'}
              </button>
              ${renderLogoSVG(logo)}
              <div class="logo-card-overlay">
                <span class="logo-card-cta">${g.customizeBtn}</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </div>
  `;
}

/* ==================== RENDER EDITOR & BRAND KIT STUDIO ==================== */
function renderEditor() {
  const tr = t();
  const ed = tr.editor;
  const logo = state.activeLogo;
  if (!logo) return '';

  const surfaceBgMap = {
    'logo-bg': null,
    white: '#FFFFFF',
    dark: '#0F172A',
    transparent: null,
  };

  const isTransparentPreview = state.canvasSurface === 'transparent';
  const stageSvg = renderLogoSVG(logo, {
    transparent: isTransparentPreview,
    overrideBg: surfaceBgMap[state.canvasSurface],
  });

  return `
    <div class="studio-shell">
      <div class="studio-header">
        <div style="display:flex; align-items:center; gap:12px;">
          <button class="btn btn-secondary" data-action="back-from-editor" type="button">
            ← ${state.generatedLogos.length ? ed.backToGallery : tr.nav.backHome}
          </button>
        </div>

        <div class="studio-tabs">
          <button class="studio-tab ${state.editorTab === 'logo' ? 'active' : ''}" data-editor-tab="logo" type="button">
            ✦ ${ed.tabLogo}
          </button>
          <button class="studio-tab ${state.editorTab === 'brandkit' ? 'active' : ''}" data-editor-tab="brandkit" type="button">
            ❖ ${ed.tabBrandKit}
          </button>
        </div>

        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-secondary" data-action="download-svg" type="button">↓ ${ed.downloadSvg}</button>
          <button class="btn btn-primary" data-action="download-png" type="button">↓ ${ed.downloadPng}</button>
        </div>
      </div>

      <div class="studio-body">
        <!-- LEFT CONTROLS -->
        <aside class="editor-sidebar">
          <!-- Brand Text -->
          <div class="control-section">
            <h4 class="control-title">${ed.sections.text}</h4>
            <div class="form-group" style="margin-bottom:12px;">
              <label for="ed-name">${ed.companyName}</label>
              <input id="ed-name" class="text-input" type="text" value="${logo.companyName}" />
            </div>
            <div class="form-group" style="margin-bottom:0;">
              <label for="ed-slogan">${ed.slogan}</label>
              <input id="ed-slogan" class="text-input" type="text" value="${logo.slogan || ''}" />
            </div>
          </div>

          <!-- Layout -->
          <div class="control-section">
            <h4 class="control-title">${ed.sections.layout}</h4>
            <div class="layout-chips">
              ${LAYOUT_TYPES.map(
                (lay) => `
                <button class="chip-btn ${logo.layout === lay ? 'active' : ''}" data-set-layout="${lay}" type="button">
                  ${tr.gallery.layouts[lay]}
                </button>`
              ).join('')}
            </div>
          </div>

          <!-- Colors -->
          <div class="control-section">
            <h4 class="control-title">${ed.sections.palette}</h4>
            <div class="preset-swatches">
              ${tr.palettes
                .map(
                  (pal) => `
                <button
                  class="preset-swatch"
                  style="background: linear-gradient(135deg, ${pal.primary} 50%, ${pal.accent} 50%);"
                  title="${pal.name}"
                  data-apply-palette="${pal.id}"
                  type="button"
                ></button>`
                )
                .join('')}
            </div>
            <div class="color-pickers">
              <label class="color-field">
                <span>${ed.primaryColor}</span>
                <input type="color" id="ed-primary" value="${logo.primaryColor}" />
              </label>
              <label class="color-field">
                <span>${ed.accentColor}</span>
                <input type="color" id="ed-accent" value="${logo.accentColor}" />
              </label>
              <label class="color-field">
                <span>${ed.bgColor}</span>
                <input type="color" id="ed-bg" value="${logo.bgColor}" />
              </label>
            </div>
            <button class="btn btn-secondary" data-action="invert-colors" type="button" style="width:100%; font-size:12px; padding:8px;">
              ◐ ${ed.invertColors}
            </button>
            <label class="toggle-row" style="margin-top:12px;">
              <span>${ed.transparentBg}</span>
              <input type="checkbox" id="ed-transparent-png" ${state.exportTransparentPng ? 'checked' : ''} />
            </label>
          </div>

          <!-- Typography -->
          <div class="control-section">
            <h4 class="control-title">${ed.sections.typography}</h4>
            <div class="layout-chips" style="grid-template-columns:1fr 1fr; margin-bottom:14px;">
              ${LOGO_FONTS.map(
                (f) => `
                <button class="chip-btn ${logo.fontId === f.id ? 'active' : ''}" data-set-font="${f.id}" type="button" style="font-family:${f.family};">
                  ${state.lang === 'zh' ? f.labelZh : f.labelEn}
                </button>`
              ).join('')}
            </div>
            <div class="range-row">
              <span>${ed.fontSize}</span>
              <span>${logo.fontSize}px</span>
            </div>
            <input type="range" class="range-input" id="ed-fontsize" min="20" max="48" value="${logo.fontSize}" />

            <div class="range-row">
              <span>${ed.letterSpacing}</span>
              <span>${logo.letterSpacing}</span>
            </div>
            <input type="range" class="range-input" id="ed-spacing" min="0" max="8" step="0.5" value="${logo.letterSpacing}" />

            <label class="toggle-row">
              <span>${ed.uppercase}</span>
              <input type="checkbox" id="ed-uppercase" ${logo.uppercase ? 'checked' : ''} />
            </label>
          </div>

          <!-- Symbol -->
          <div class="control-section">
            <h4 class="control-title">${ed.sections.symbol}</h4>
            <label class="toggle-row" style="margin-top:0; margin-bottom:12px;">
              <span>${ed.showSymbol}</span>
              <input type="checkbox" id="ed-show-symbol" ${logo.showSymbol ? 'checked' : ''} />
            </label>
            <div class="range-row">
              <span>${ed.symbolSize}</span>
              <span>${logo.symbolSize}px</span>
            </div>
            <input type="range" class="range-input" id="ed-symbol-size" min="40" max="92" value="${logo.symbolSize}" />
            <div class="icon-picker-grid">
              ${BRAND_ICONS.map(
                (ic) => `
                <button class="icon-pick-btn ${logo.iconId === ic.id ? 'active' : ''}" data-set-icon="${ic.id}" title="${state.lang === 'zh' ? ic.nameZh : ic.nameEn}" type="button">
                  <svg width="26" height="26" viewBox="0 0 64 64">${ic.render(logo.primaryColor, logo.accentColor)}</svg>
                </button>`
              ).join('')}
            </div>
          </div>
        </aside>

        <!-- RIGHT LIVE STAGE -->
        <main class="studio-stage">
          ${
            state.editorTab === 'logo'
              ? `
            <div class="canvas-wrapper">
              <div class="logo-stage-card ${isTransparentPreview ? 'checkerboard' : ''}" id="live-logo-stage">
                ${stageSvg}
              </div>
              <div class="surface-bar">
                <span>${ed.canvasBg}</span>
                <button class="surface-dot ${state.canvasSurface === 'logo-bg' ? 'active' : ''}" style="background:${logo.bgColor};" data-surface="logo-bg" title="Brand BG" type="button"></button>
                <button class="surface-dot ${state.canvasSurface === 'white' ? 'active' : ''}" style="background:#FFFFFF;" data-surface="white" title="White" type="button"></button>
                <button class="surface-dot ${state.canvasSurface === 'dark' ? 'active' : ''}" style="background:#0F172A;" data-surface="dark" title="Dark" type="button"></button>
                <button class="surface-dot ${state.canvasSurface === 'transparent' ? 'active' : ''}" style="background: repeating-conic-gradient(#cbd5e1 0% 25%, #fff 0% 50%) 50% / 10px 10px;" data-surface="transparent" title="Transparent" type="button"></button>
              </div>
            </div>`
              : `
            <div style="max-width:960px; margin:0 auto;">
              <div style="margin-bottom:20px;">
                <h2 style="margin:0 0 4px; font-size:24px; font-weight:800;">${tr.brandKit.title}</h2>
                <p style="margin:0; color:var(--ink-secondary); font-size:14px;">${tr.brandKit.subtitle}</p>
              </div>
              ${renderBrandKitHTML(logo, tr, state.lang)}
            </div>`
          }
        </main>
      </div>
    </div>
  `;
}

/* ==================== MAIN RENDER & EVENT BINDING ==================== */
function render() {
  const root = document.getElementById('app');
  let mainHTML = '';

  if (state.view === 'landing') mainHTML = renderLanding();
  else if (state.view === 'page') {
    const hasDedicatedMap = ['about', 'contact'].includes(state.activePageSlug);
    mainHTML = renderLevel2Page(state.activePageSlug, state, t()) + renderFooter({ includeMap: !hasDedicatedMap });
  } else if (state.view === 'page3') {
    mainHTML = renderLevel3Page(state.activePageSlug, state.activeL3Slug, state, t()) + renderFooter({ includeMap: true });
  } else if (state.view === 'wizard') mainHTML = renderWizard();
  else if (state.view === 'generating') mainHTML = renderGenerating();
  else if (state.view === 'gallery') mainHTML = renderGallery();
  else if (state.view === 'editor') mainHTML = renderEditor();

  root.innerHTML = renderNavbar() + mainHTML;
  bindEvents();
}

function updateLiveStageOnly() {
  if (state.view !== 'editor' || !state.activeLogo) return;
  if (state.editorTab === 'logo') {
    const stage = document.getElementById('live-logo-stage');
    if (stage) {
      const surfaceBgMap = {
        'logo-bg': null,
        white: '#FFFFFF',
        dark: '#0F172A',
        transparent: null,
      };
      stage.innerHTML = renderLogoSVG(state.activeLogo, {
        transparent: state.canvasSurface === 'transparent',
        overrideBg: surfaceBgMap[state.canvasSurface],
      });
    }
  } else {
    render();
  }
}

function bindEvents() {
  // Language switcher
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // Home / Start free / Footer Level 2 navigation
  document.querySelectorAll('[data-action="go-home"]').forEach((btn) => {
    btn.addEventListener('click', () => goHome(true));
  });

  document.querySelectorAll('[data-page]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      openLevel2Page(link.dataset.page, true);
    });
  });

  document.querySelectorAll('[data-l3-page]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const raw = link.dataset.l3Page || '';
      const parts = raw.split('/');
      if (parts.length === 2 && parts[0] && parts[1]) {
        openLevel3Page(parts[0], parts[1], true);
      }
    });
  });

  // Level 2 inline forms
  const l2HeroForm = document.getElementById('l2-hero-form');
  if (l2HeroForm) {
    l2HeroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('l2-hero-input');
      startWizardWithName(input?.value || '');
    });
  }

  const l2CtaForm = document.getElementById('l2-cta-form');
  if (l2CtaForm) {
    l2CtaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('l2-cta-input');
      startWizardWithName(input?.value || '');
    });
  }

  // Level 2 Logo Maker layout cards
  document.querySelectorAll('[data-open-custom-layout]').forEach((el) => {
    el.addEventListener('click', () => {
      const lay = el.dataset.openCustomLayout;
      const base = state.lang === 'zh' ? INSPIRATION_LOGOS[4] : INSPIRATION_LOGOS[0];
      openLogoInEditor({ ...base, layout: lay, showSymbol: lay !== 'wordmark' }, 'logo');
    });
  });

  // Level 2 Brand Kit brand switcher
  document.querySelectorAll('[data-l2-bk-brand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.l2BrandKitId = btn.dataset.l2BkBrand;
      render();
    });
  });

  // Level 2 Business Card live customizer
  const bcCompany = document.getElementById('bc-company');
  const bcName = document.getElementById('bc-name');
  const bcRole = document.getElementById('bc-role');
  const bcContact = document.getElementById('bc-contact');
  if (bcCompany && bcName && bcRole && bcContact) {
    bcCompany.addEventListener('input', (e) => {
      state.l2BizCard.company = e.target.value;
      const cardLogo = {
        ...INSPIRATION_LOGOS[0],
        companyName: state.l2BizCard.company || 'Marka',
        slogan: '',
        primaryColor: state.l2BizCard.primary,
        accentColor: state.l2BizCard.accent,
        bgColor: state.l2BizCard.darkBg,
      };
      const frontLogo = document.querySelector('#bc-front-preview .bizcard-logo');
      const backLogo = document.querySelector('#bc-back-preview .bizcard-mini-logo');
      if (frontLogo) {
        frontLogo.innerHTML = renderLogoSVG(
          { ...cardLogo, primaryColor: isColorDark(state.l2BizCard.primary) ? '#FFFFFF' : state.l2BizCard.primary },
          { transparent: true }
        );
      }
      if (backLogo) {
        backLogo.innerHTML = renderLogoSVG({ ...cardLogo, bgColor: '#FFFFFF' }, { transparent: true });
      }
    });
    bcName.addEventListener('input', (e) => {
      state.l2BizCard.name = e.target.value;
      const out = document.getElementById('bc-out-name');
      if (out) out.textContent = e.target.value;
    });
    bcRole.addEventListener('input', (e) => {
      state.l2BizCard.role = e.target.value;
      const out = document.getElementById('bc-out-role');
      if (out) out.textContent = e.target.value;
    });
    bcContact.addEventListener('input', (e) => {
      state.l2BizCard.contact = e.target.value;
      const out = document.getElementById('bc-out-contact');
      if (out) out.textContent = e.target.value;
    });
  }

  document.querySelectorAll('[data-bc-palette]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pal = t().palettes.find((p) => p.id === btn.dataset.bcPalette);
      if (pal) {
        state.l2BizCard.primary = pal.primary;
        state.l2BizCard.accent = pal.accent;
        state.l2BizCard.darkBg = pal.darkBg;
        render();
      }
    });
  });

  // Level 2 Logo Ideas filter & click
  document.querySelectorAll('[data-l2-ideas-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.l2IdeasFilter = btn.dataset.l2IdeasFilter;
      render();
    });
  });

  document.querySelectorAll('[data-open-any-insp]').forEach((el) => {
    el.addEventListener('click', () => {
      const found = ALL_INSPIRATION_LOGOS.find((l) => l.id === el.dataset.openAnyInsp);
      if (found) openLogoInEditor(found, 'logo');
    });
  });

  // Level 2 Color Palettes try in Editor
  document.querySelectorAll('[data-try-palette]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pal = t().palettes.find((p) => p.id === btn.dataset.tryPalette);
      if (pal) {
        const base = state.lang === 'zh' ? INSPIRATION_LOGOS[4] : INSPIRATION_LOGOS[0];
        openLogoInEditor(
          { ...base, primaryColor: pal.primary, accentColor: pal.accent, bgColor: pal.bg },
          'logo'
        );
      }
    });
  });

  // Level 2 Font Pairings live preview & try in Editor
  const fontPrevInput = document.getElementById('l2-font-preview-input');
  if (fontPrevInput) {
    fontPrevInput.addEventListener('input', (e) => {
      state.l2FontPreviewText = e.target.value;
      const fallback = state.lang === 'zh' ? '筑境空间 Lumina' : 'Lumina Studio';
      document.querySelectorAll('[data-font-sample]').forEach((el) => {
        el.textContent = state.l2FontPreviewText || fallback;
      });
    });
  }

  document.querySelectorAll('[data-try-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const base = state.lang === 'zh' ? INSPIRATION_LOGOS[4] : INSPIRATION_LOGOS[0];
      openLogoInEditor(
        {
          ...base,
          companyName: state.l2FontPreviewText.trim() || base.companyName,
          fontId: btn.dataset.tryFont,
        },
        'logo'
      );
    });
  });

  // Level 2 Industry Guides -> start wizard pre-configured
  document.querySelectorAll('[data-start-industry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.prefs.industry = btn.dataset.startIndustry;
      state.wizardStep = 2;
      state.view = 'wizard';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      render();
    });
  });

  // Level 2 Contact form -> deliver directly to support@mikolabs.net
  const contactForm = document.getElementById('l2-contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const isZh = state.lang === 'zh';
      const name = document.getElementById('contact-name')?.value.trim() || '';
      const email = document.getElementById('contact-email')?.value.trim() || '';
      const topic = document.getElementById('contact-topic')?.value.trim() || '';
      const message = document.getElementById('contact-msg')?.value.trim() || '';
      const honey = document.getElementById('contact-honey')?.value.trim() || '';
      const submitBtn = document.getElementById('contact-submit-btn');
      const statusEl = document.getElementById('contact-form-status');

      if (!name || !email || !message) return;

      const defaultBtnText = isZh ? '提交留言 →' : 'Send Message →';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = isZh ? '正在发送至 support@mikolabs.net ...' : 'Sending to support@mikolabs.net ...';
      }
      if (statusEl) {
        statusEl.className = 'contact-form-status';
        statusEl.innerHTML = '';
      }

      const subject = `[MIKO LABS / Marka] ${topic} - ${name}`;
      const mailtoBody = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        '',
        message,
      ].join('\n');
      const mailtoHref = `mailto:${COMPANY_LOCATION.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      try {
        const res = await fetch(COMPANY_LOCATION.formSubmitEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            topic,
            message,
            _replyto: email,
            _subject: subject,
            _template: 'table',
            _captcha: 'false',
            _honey: honey,
            source: window.location.href,
          }),
        });

        const data = await res.json().catch(() => ({}));
        const accepted = res.ok && (data.success === 'true' || data.success === true);

        if (!accepted) {
          throw new Error(data.message || 'Delivery failed');
        }

        showToast(
          isZh
            ? `留言已发送至 ${COMPANY_LOCATION.supportEmail}！我们将在 24 小时内回复您。`
            : `Message sent to ${COMPANY_LOCATION.supportEmail}! We will reply within 24 hours.`
        );
        if (statusEl) {
          statusEl.className = 'contact-form-status show success';
          statusEl.innerHTML = isZh
            ? `✓ 留言已成功发送至 <strong>${COMPANY_LOCATION.supportEmail}</strong>，我们的双语支持团队将在 24 小时内通过邮件回复您。`
            : `✓ Your message has been sent to <strong>${COMPANY_LOCATION.supportEmail}</strong>. Our bilingual team will reply within 24 hours.`;
        }
        contactForm.reset();
      } catch (_err) {
        showToast(
          isZh
            ? `网络发送受限，请点击下方链接直接通过邮件发送至 ${COMPANY_LOCATION.supportEmail}`
            : `Network blocked direct delivery — please use the email button below to send to ${COMPANY_LOCATION.supportEmail}.`
        );
        if (statusEl) {
          statusEl.className = 'contact-form-status show fallback';
          statusEl.innerHTML = isZh
            ? `当前网络环境无法直连表单服务，您可以 <a href="${mailtoHref}">点击此处一键打开邮箱客户端发送至 ${COMPANY_LOCATION.supportEmail}</a>（留言内容已自动填充）。`
            : `Direct submission was blocked by your network. <a href="${mailtoHref}">Click here to send your pre-filled message to ${COMPANY_LOCATION.supportEmail}</a> via your mail app.`;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = defaultBtnText;
        }
      }
    });
  }

  document.querySelectorAll('[data-action="start-free"]').forEach((btn) => {
    btn.addEventListener('click', () => startWizardWithName(state.prefs.companyName));
  });

  // Hero form
  const heroForm = document.getElementById('hero-form');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('hero-company-input');
      startWizardWithName(input?.value || '');
    });
  }

  const bottomForm = document.getElementById('bottom-cta-form');
  if (bottomForm) {
    bottomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('bottom-company-input');
      startWizardWithName(input?.value || '');
    });
  }

  // Example chips
  document.querySelectorAll('[data-example]').forEach((btn) => {
    btn.addEventListener('click', () => {
      startWizardWithName(btn.dataset.example);
    });
  });

  // Inspiration filters & cards
  document.querySelectorAll('[data-insp-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.inspirationFilter = btn.dataset.inspFilter;
      render();
    });
  });

  document.querySelectorAll('[data-open-insp]').forEach((el) => {
    el.addEventListener('click', () => {
      const found = INSPIRATION_LOGOS.find((l) => l.id === el.dataset.openInsp);
      if (found) openLogoInEditor(found, 'logo');
    });
  });

  document.querySelectorAll('[data-open-insp-bk]').forEach((el) => {
    el.addEventListener('click', () => {
      const found = ALL_INSPIRATION_LOGOS.find((l) => l.id === el.dataset.openInspBk);
      if (found) openLogoInEditor(found, 'brandkit');
    });
  });

  // FAQ accordion
  document.querySelectorAll('[data-faq]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.faq);
      state.openFaqIndex = state.openFaqIndex === idx ? -1 : idx;
      render();
    });
  });

  // Wizard controls
  document.querySelectorAll('[data-pick-industry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.prefs.industry = btn.dataset.pickIndustry;
      render();
    });
  });

  document.querySelectorAll('[data-toggle-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleStyle;
      const arr = state.prefs.selectedStyles;
      if (arr.includes(id)) {
        state.prefs.selectedStyles = arr.filter((x) => x !== id);
      } else if (arr.length < 3) {
        state.prefs.selectedStyles = [...arr, id];
      }
      render();
    });
  });

  document.querySelectorAll('[data-toggle-palette]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.togglePalette;
      const arr = state.prefs.selectedPalettes;
      if (arr.includes(id)) {
        state.prefs.selectedPalettes = arr.filter((x) => x !== id);
      } else if (arr.length < 3) {
        state.prefs.selectedPalettes = [...arr, id];
      }
      render();
    });
  });

  document.querySelectorAll('[data-toggle-symbol]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleSymbol;
      const arr = state.prefs.selectedSymbols;
      if (arr.includes(id)) {
        state.prefs.selectedSymbols = arr.filter((x) => x !== id);
      } else if (arr.length < 3) {
        state.prefs.selectedSymbols = [...arr, id];
      }
      render();
    });
  });

  const wizCompany = document.getElementById('wiz-company');
  if (wizCompany) {
    wizCompany.addEventListener('input', (e) => {
      state.prefs.companyName = e.target.value;
    });
  }

  const wizSlogan = document.getElementById('wiz-slogan');
  if (wizSlogan) {
    wizSlogan.addEventListener('input', (e) => {
      state.prefs.slogan = e.target.value;
    });
  }

  document.querySelectorAll('[data-pick-slogan]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.prefs.slogan = btn.dataset.pickSlogan;
      render();
    });
  });

  const wizBack = document.querySelector('[data-action="wiz-back"]');
  if (wizBack) {
    wizBack.addEventListener('click', () => {
      if (state.wizardStep > 1) {
        state.wizardStep -= 1;
        render();
      } else {
        state.view = 'landing';
        render();
      }
    });
  }

  const wizNext = document.querySelector('[data-action="wiz-next"]');
  if (wizNext) {
    wizNext.addEventListener('click', () => {
      state.wizardStep = Math.min(5, state.wizardStep + 1);
      render();
    });
  }

  const wizGen = document.querySelector('[data-action="wiz-generate"]');
  if (wizGen) {
    wizGen.addEventListener('click', () => runLogoGeneration());
  }

  // Gallery controls
  const editBriefBtn = document.querySelector('[data-action="edit-brief"]');
  if (editBriefBtn) {
    editBriefBtn.addEventListener('click', () => {
      state.wizardStep = 1;
      state.view = 'wizard';
      render();
    });
  }

  const genMoreBtn = document.querySelector('[data-action="generate-more"]');
  if (genMoreBtn) {
    genMoreBtn.addEventListener('click', () => {
      state.batchSeed += 1;
      const more = generateLogoBatch(state.prefs, t().palettes, 12, state.batchSeed);
      state.generatedLogos = [...more, ...state.generatedLogos];
      render();
    });
  }

  document.querySelectorAll('[data-gallery-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.galleryLayoutFilter = btn.dataset.galleryLayout;
      render();
    });
  });

  const favFilterBtn = document.querySelector('[data-action="toggle-fav-filter"]');
  if (favFilterBtn) {
    favFilterBtn.addEventListener('click', () => {
      state.galleryFavoritesOnly = !state.galleryFavoritesOnly;
      render();
    });
  }

  document.querySelectorAll('[data-fav-id]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = state.generatedLogos.find((l) => l.id === btn.dataset.favId);
      if (target) {
        target.favorite = !target.favorite;
        render();
      }
    });
  });

  document.querySelectorAll('[data-open-gen]').forEach((card) => {
    card.addEventListener('click', () => {
      const target = state.generatedLogos.find((l) => l.id === card.dataset.openGen);
      if (target) openLogoInEditor(target, 'logo');
    });
  });

  // Editor controls
  const backEditor = document.querySelector('[data-action="back-from-editor"]');
  if (backEditor) {
    backEditor.addEventListener('click', () => {
      state.view = state.generatedLogos.length ? 'gallery' : 'landing';
      render();
    });
  }

  document.querySelectorAll('[data-editor-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.editorTab = btn.dataset.editorTab;
      render();
    });
  });

  const edName = document.getElementById('ed-name');
  if (edName) {
    edName.addEventListener('input', (e) => {
      state.activeLogo.companyName = e.target.value;
      updateLiveStageOnly();
    });
  }

  const edSlogan = document.getElementById('ed-slogan');
  if (edSlogan) {
    edSlogan.addEventListener('input', (e) => {
      state.activeLogo.slogan = e.target.value;
      updateLiveStageOnly();
    });
  }

  document.querySelectorAll('[data-set-layout]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeLogo.layout = btn.dataset.setLayout;
      if (btn.dataset.setLayout !== 'wordmark') {
        state.activeLogo.showSymbol = true;
      }
      render();
    });
  });

  document.querySelectorAll('[data-apply-palette]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pal = t().palettes.find((p) => p.id === btn.dataset.applyPalette);
      if (pal) {
        state.activeLogo.primaryColor = pal.primary;
        state.activeLogo.accentColor = pal.accent;
        state.activeLogo.bgColor = pal.bg;
        render();
      }
    });
  });

  const edPrimary = document.getElementById('ed-primary');
  if (edPrimary) {
    edPrimary.addEventListener('input', (e) => {
      state.activeLogo.primaryColor = e.target.value;
      updateLiveStageOnly();
    });
  }

  const edAccent = document.getElementById('ed-accent');
  if (edAccent) {
    edAccent.addEventListener('input', (e) => {
      state.activeLogo.accentColor = e.target.value;
      updateLiveStageOnly();
    });
  }

  const edBg = document.getElementById('ed-bg');
  if (edBg) {
    edBg.addEventListener('input', (e) => {
      state.activeLogo.bgColor = e.target.value;
      state.canvasSurface = 'logo-bg';
      updateLiveStageOnly();
    });
  }

  const invertBtn = document.querySelector('[data-action="invert-colors"]');
  if (invertBtn) {
    invertBtn.addEventListener('click', () => {
      const dark = isColorDark(state.activeLogo.bgColor);
      if (dark) {
        state.activeLogo.bgColor = '#FFFFFF';
        if (state.activeLogo.primaryColor.toUpperCase() === '#FFFFFF') {
          state.activeLogo.primaryColor = '#111827';
        }
      } else {
        state.activeLogo.bgColor = '#0F172A';
        if (isColorDark(state.activeLogo.primaryColor)) {
          state.activeLogo.primaryColor = '#FFFFFF';
        }
      }
      state.canvasSurface = 'logo-bg';
      render();
    });
  }

  const edTransPng = document.getElementById('ed-transparent-png');
  if (edTransPng) {
    edTransPng.addEventListener('change', (e) => {
      state.exportTransparentPng = e.target.checked;
    });
  }

  document.querySelectorAll('[data-set-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeLogo.fontId = btn.dataset.setFont;
      render();
    });
  });

  const edFontSize = document.getElementById('ed-fontsize');
  if (edFontSize) {
    edFontSize.addEventListener('input', (e) => {
      state.activeLogo.fontSize = Number(e.target.value);
      updateLiveStageOnly();
    });
  }

  const edSpacing = document.getElementById('ed-spacing');
  if (edSpacing) {
    edSpacing.addEventListener('input', (e) => {
      state.activeLogo.letterSpacing = Number(e.target.value);
      updateLiveStageOnly();
    });
  }

  const edUppercase = document.getElementById('ed-uppercase');
  if (edUppercase) {
    edUppercase.addEventListener('change', (e) => {
      state.activeLogo.uppercase = e.target.checked;
      updateLiveStageOnly();
    });
  }

  const edShowSymbol = document.getElementById('ed-show-symbol');
  if (edShowSymbol) {
    edShowSymbol.addEventListener('change', (e) => {
      state.activeLogo.showSymbol = e.target.checked;
      updateLiveStageOnly();
    });
  }

  const edSymbolSize = document.getElementById('ed-symbol-size');
  if (edSymbolSize) {
    edSymbolSize.addEventListener('input', (e) => {
      state.activeLogo.symbolSize = Number(e.target.value);
      updateLiveStageOnly();
    });
  }

  document.querySelectorAll('[data-set-icon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeLogo.iconId = btn.dataset.setIcon;
      state.activeLogo.showSymbol = true;
      render();
    });
  });

  document.querySelectorAll('[data-surface]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.canvasSurface = btn.dataset.surface;
      render();
    });
  });

  // Downloads
  const dlSvg = document.querySelector('[data-action="download-svg"]');
  if (dlSvg) {
    dlSvg.addEventListener('click', () => {
      downloadLogoSVG(state.activeLogo, state.exportTransparentPng);
      showToast(t().editor.toastSvg);
    });
  }

  const dlPng = document.querySelector('[data-action="download-png"]');
  if (dlPng) {
    dlPng.addEventListener('click', async () => {
      await downloadLogoPNG(state.activeLogo, state.exportTransparentPng);
      showToast(t().editor.toastPng);
    });
  }

  // Copy HEX color in Brand Kit
  document.querySelectorAll('[data-copy-hex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const hex = btn.dataset.copyHex;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(hex).catch(() => {});
      }
      showToast(`${t().editor.toastCopied} ${hex}`);
    });
  });

  // Copy company address
  document.querySelectorAll('[data-copy-address]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(COMPANY_LOCATION.addressEn).catch(() => {});
      }
      showToast(t().footer.copiedAddress);
    });
  });

  // Google Maps interactive mode & zoom controls
  const syncGoogleMapsIframes = () => {
    const nextSrc = buildGoogleMapEmbedUrl({
      lang: state.lang,
      mapType: state.mapType,
      zoom: state.mapZoom,
    });
    document.querySelectorAll('[data-google-map-iframe]').forEach((iframe) => {
      iframe.src = nextSrc;
    });
    document.querySelectorAll('[data-map-type]').forEach((el) => {
      el.classList.toggle('active', el.dataset.mapType === state.mapType);
    });
  };

  document.querySelectorAll('[data-map-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mapType = btn.dataset.mapType === 'satellite' ? 'satellite' : 'roadmap';
      syncGoogleMapsIframes();
    });
  });

  document.querySelectorAll('[data-map-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = btn.dataset.mapZoom === 'in' ? 1 : -1;
      state.mapZoom = Math.min(19, Math.max(13, state.mapZoom + delta));
      syncGoogleMapsIframes();
    });
  });
}

// Initial render + hash routing support
document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
window.addEventListener('hashchange', syncFromHash);
if (window.location.hash.startsWith('#/page/')) {
  syncFromHash();
} else {
  render();
}
