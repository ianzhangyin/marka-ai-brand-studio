import {
  INSPIRATION_LOGOS,
  LOGO_FONTS,
  LAYOUT_TYPES,
  renderLogoSVG,
  isColorDark,
} from './logoEngine.js';
import { renderBrandKitHTML } from './brandKit.js';
import { COMPANY_LOCATION, renderLocationMapSection } from './locationMap.js';

export const EXTRA_INSPIRATION_LOGOS = [
  {
    id: 'insp-9',
    industry: 'finance',
    companyName: 'Apex Capital',
    slogan: 'GLOBAL WEALTH PARTNERS',
    layout: 'icon-left',
    iconId: 'shield',
    showSymbol: true,
    primaryColor: '#0F172A',
    accentColor: '#D4AF37',
    bgColor: '#FFFFFF',
    fontId: 'playfair',
    fontSize: 30,
    letterSpacing: 1.5,
    uppercase: true,
    symbolSize: 58,
  },
  {
    id: 'insp-10',
    industry: 'ecommerce',
    companyName: '拾光好物',
    slogan: 'CURATED LIVING',
    layout: 'badge',
    iconId: 'sun-rise',
    showSymbol: true,
    primaryColor: '#C2410C',
    accentColor: '#F59E0B',
    bgColor: '#FFFBEB',
    fontId: 'outfit',
    fontSize: 32,
    letterSpacing: 4,
    uppercase: false,
    symbolSize: 58,
  },
  {
    id: 'insp-11',
    industry: 'education',
    companyName: 'Kinetix Labs',
    slogan: 'LEARN WITHOUT LIMITS',
    layout: 'split',
    iconId: 'layers',
    showSymbol: true,
    primaryColor: '#0284C7',
    accentColor: '#14B8A6',
    bgColor: '#F0F9FF',
    fontId: 'space',
    fontSize: 30,
    letterSpacing: 1,
    uppercase: false,
    symbolSize: 60,
  },
  {
    id: 'insp-13',
    industry: 'tech',
    companyName: 'VoltFlow',
    slogan: 'CLEAN ENERGY CLOUD',
    layout: 'icon-top',
    iconId: 'bolt',
    showSymbol: true,
    primaryColor: '#10B981',
    accentColor: '#34D399',
    bgColor: '#064E3B',
    fontId: 'space',
    fontSize: 34,
    letterSpacing: 1.5,
    uppercase: false,
    symbolSize: 64,
  },
  {
    id: 'insp-14',
    industry: 'travel',
    companyName: '云途探索',
    slogan: 'AERO EXPEDITIONS',
    layout: 'icon-left',
    iconId: 'wing',
    showSymbol: true,
    primaryColor: '#1D4ED8',
    accentColor: '#38BDF8',
    bgColor: '#EFF6FF',
    fontId: 'jakarta',
    fontSize: 32,
    letterSpacing: 3,
    uppercase: false,
    symbolSize: 62,
  },
  {
    id: 'insp-15',
    industry: 'food',
    companyName: 'EMBER ROAST',
    slogan: 'FIRE CRAFTED KITCHEN',
    layout: 'icon-top',
    iconId: 'flame',
    showSymbol: true,
    primaryColor: '#F43F5E',
    accentColor: '#FB923C',
    bgColor: '#1F1218',
    fontId: 'outfit',
    fontSize: 30,
    letterSpacing: 2.5,
    uppercase: true,
    symbolSize: 66,
  },
  {
    id: 'insp-16',
    industry: 'fashion',
    companyName: 'SOVEREIGN',
    slogan: 'ATELIER PARIS · SHANGHAI',
    layout: 'icon-top',
    iconId: 'crown',
    showSymbol: true,
    primaryColor: '#111827',
    accentColor: '#D4AF37',
    bgColor: '#F8FAFC',
    fontId: 'cormorant',
    fontSize: 36,
    letterSpacing: 5,
    uppercase: true,
    symbolSize: 60,
  },
];

export const ALL_INSPIRATION_LOGOS = [...INSPIRATION_LOGOS, ...EXTRA_INSPIRATION_LOGOS];

const PALETTE_META = {
  indigo: {
    moodEn: 'Innovative, trustworthy, forward-thinking',
    moodZh: '前沿创新、专业信赖、科技感',
    fitEn: 'SaaS, AI, FinTech, Digital Products',
    fitZh: '人工智能、SaaS、科技与数字产品',
  },
  midnight: {
    moodEn: 'Prestigious, refined, exclusive',
    moodZh: '尊贵典雅、高级质感、轻奢格调',
    fitEn: 'Luxury Fashion, Consulting, Fine Dining',
    fitZh: '轻奢时尚、高端咨询、私享餐饮',
  },
  emerald: {
    moodEn: 'Fresh, organic, sustainable',
    moodZh: '自然生机、可持续、疗愈感',
    fitEn: 'Tea & Coffee, Wellness, Eco Brands',
    fitZh: '茶饮咖啡、大健康、环保可持续品牌',
  },
  coral: {
    moodEn: 'Energetic, warm, creative',
    moodZh: '充满活力、温暖热情、年轻创意',
    fitEn: 'Consumer Apps, Food, Lifestyle',
    fitZh: '新消费、创意餐饮、生活方式品牌',
  },
  slate: {
    moodEn: 'Minimalist, architectural, timeless',
    moodZh: '极简克制、建筑美学、历久弥新',
    fitEn: 'Architecture, Studios, Editorial',
    fitZh: '建筑设计、创意工作室、独立杂志',
  },
  ocean: {
    moodEn: 'Calm, reliable, expansive',
    moodZh: '沉稳清透、可靠视野、全球化',
    fitEn: 'Travel, Cloud Infra, Healthcare',
    fitZh: '文旅出行、云计算、医疗健康',
  },
  plum: {
    moodEn: 'Artistic, imaginative, bold',
    moodZh: '艺术气息、浪漫想象、先锋表达',
    fitEn: 'Beauty, Media, Creative Agencies',
    fitZh: '美妆护肤、数字媒体、艺术机构',
  },
  terracotta: {
    moodEn: 'Artisanal, grounded, inviting',
    moodZh: '手作温度、质朴高级、亲和力',
    fitEn: 'Coffee Roasters, Ceramics, Home Decor',
    fitZh: '精品烘焙、器物家居、手作生活',
  },
};

const FONT_META = {
  jakarta: {
    vibeEn: 'Clean, confident geometric sans for modern startups and tech brands.',
    vibeZh: '利落现代的几何无衬线，适合科技初创、互联网产品与现代消费品牌。',
    pairEn: 'Pairs with: Inter / Noto Sans SC',
    pairZh: '推荐搭配：Inter / 思源黑体',
  },
  playfair: {
    vibeEn: 'High-contrast editorial serif delivering luxury, heritage, and poise.',
    vibeZh: '高对比度的优雅衬线，展现轻奢、人文底蕴与东方美学质感。',
    pairEn: 'Pairs with: Plus Jakarta Sans / Noto Serif SC',
    pairZh: '推荐搭配：Plus Jakarta Sans / 思源宋体',
  },
  space: {
    vibeEn: 'Quirky, sharp neo-grotesque built for AI, Web3, and bold innovators.',
    vibeZh: '锐利前卫的科技几何体，专为 AI、未来科技与先锋工作室打造。',
    pairEn: 'Pairs with: JetBrains Mono / Noto Sans SC',
    pairZh: '推荐搭配：JetBrains Mono / 思源黑体',
  },
  outfit: {
    vibeEn: 'Friendly, balanced geometric letterforms ideal for consumer & lifestyle.',
    vibeZh: '圆润亲和的现代无衬线，非常适合餐饮咖啡、新消费与生活方式品牌。',
    pairEn: 'Pairs with: Plus Jakarta Sans / PingFang SC',
    pairZh: '推荐搭配：Plus Jakarta Sans / 苹方黑体',
  },
  cormorant: {
    vibeEn: 'Refined classical proportions made for couture, beauty, and hospitality.',
    vibeZh: '典雅舒展的古典比例，适合高定时装、美妆香氛与精品酒店。',
    pairEn: 'Pairs with: Outfit / Noto Serif SC',
    pairZh: '推荐搭配：Outfit / 思源宋体',
  },
  mono: {
    vibeEn: 'Precision-engineered monospace for developer tools and studio collectives.',
    vibeZh: '精密严谨的等宽字体，适合开发者工具、硬件极客与先锋设计机构。',
    pairEn: 'Pairs with: Space Grotesk / Noto Sans SC',
    pairZh: '推荐搭配：Space Grotesk / 思源黑体',
  },
};

function renderBreadcrumb(categoryLabel, pageTitle, isZh) {
  return `
    <div class="l2-breadcrumb">
      <button class="l2-crumb-link" data-action="go-home" type="button">${isZh ? '首页' : 'Home'}</button>
      <span>/</span>
      <span>${categoryLabel}</span>
      <span>/</span>
      <strong>${pageTitle}</strong>
    </div>
  `;
}

function renderBottomPageCta(tr) {
  return `
    <section class="cta-banner" style="margin-top:40px;">
      <div class="container">
        <h2>${tr.ctaBanner.title}</h2>
        <p>${tr.ctaBanner.subtitle}</p>
        <form class="hero-form" id="l2-cta-form" style="max-width:560px;">
          <input type="text" class="hero-input" id="l2-cta-input" placeholder="${tr.ctaBanner.placeholder}" />
          <button class="btn btn-primary btn-lg" type="submit">${tr.ctaBanner.button}</button>
        </form>
      </div>
    </section>
  `;
}

/* ==================== 13 LEVEL-2 PAGE RENDERERS ==================== */

export function renderLevel2Page(slug, state, tr) {
  const isZh = state.lang === 'zh';
  const catProducts = tr.footer.products;
  const catInsp = tr.footer.inspiration;
  const catCompany = tr.footer.company;

  switch (slug) {
    /* ---------- 1. LOGO MAKER ---------- */
    case 'logo-maker': {
      const sampleBase = isZh
        ? { ...INSPIRATION_LOGOS[4], companyName: '筑境空间', slogan: 'AI BRAND ENGINE' }
        : { ...INSPIRATION_LOGOS[0], companyName: 'Lumina AI', slogan: 'AI BRAND ENGINE' };

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catProducts, isZh ? 'AI Logo 制作' : 'Logo Maker', isZh)}
            <span class="eyebrow">${isZh ? '产品核心 · AI LOGO 制作' : 'PRODUCT · AI LOGO MAKER'}</span>
            <h1 class="l2-title">${isZh ? '几分钟内，用 AI 设计媲美工作室水准的品牌 Logo' : 'Design a studio-quality logo in minutes with AI'}</h1>
            <p class="l2-subtitle">${isZh ? '输入品牌名称，选择行业与审美偏好，Marka 印刻实时生成 6 大专业版式、矢量图标与双语字体组合。' : 'Enter your brand name, pick your industry and aesthetic, and Marka generates 6 balanced layout archetypes with crisp vector symbols and bilingual typography.'}</p>
            <form class="hero-form" id="l2-hero-form" style="margin-top:28px;">
              <input type="text" class="hero-input" id="l2-hero-input" placeholder="${tr.hero.placeholder}" value="${state.prefs.companyName}" />
              <button class="btn btn-primary btn-lg" type="submit">${tr.hero.cta} →</button>
            </form>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header">
              <span class="eyebrow">${isZh ? '6 大专业版式系统' : '6 LAYOUT ARCHETYPES'}</span>
              <h2 class="section-title">${isZh ? '每一种版式，都经过网格与比例微调' : 'Every layout is optically balanced by design'}</h2>
            </div>
            <div class="logo-grid" style="grid-template-columns: repeat(3, 1fr);">
              ${LAYOUT_TYPES.map((lay) => {
                const variant = { ...sampleBase, layout: lay, showSymbol: lay !== 'wordmark' };
                return `
                  <div class="l2-demo-card">
                    <div class="l2-demo-svg" data-open-custom-layout="${lay}" style="cursor:pointer;">
                      ${renderLogoSVG(variant)}
                    </div>
                    <div class="l2-demo-foot">
                      <strong>${tr.gallery.layouts[lay]}</strong>
                      <div class="l2-demo-actions">
                        <a href="#/page/logo-maker/${lay}" class="l2-l3-link" data-l3-page="logo-maker/${lay}">
                          ${isZh ? '版式解析 →' : 'Deep Dive →'}
                        </a>
                        <button class="btn btn-ghost" data-open-custom-layout="${lay}" type="button" style="padding:6px 10px; font-size:12px;">
                          ${isZh ? '试用' : 'Try'}
                        </button>
                      </div>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header">
              <span class="eyebrow">${isZh ? '专业交付规格' : 'WHAT YOU GET'}</span>
              <h2 class="section-title">${isZh ? '线上线下全场景即刻可用' : 'Ready for web, print, and merch from day one'}</h2>
            </div>
            <div class="steps-grid">
              <div class="step-card">
                <div class="step-num">SVG</div>
                <h3>${isZh ? '无损矢量源文件' : 'Infinite-Scale Vector SVG'}</h3>
                <p>${isZh ? '无论印在名片还是巨幅户外广告牌，边缘始终锐利清晰，支持任意设计软件二次编辑。' : 'Razor-sharp at any size—from a 16px favicon to a 20-foot trade show billboard.'}</p>
              </div>
              <div class="step-card">
                <div class="step-num">PNG</div>
                <h3>${isZh ? '1600px 高清透明底' : '1600px Transparent PNG'}</h3>
                <p>${isZh ? '一键勾选导出透明背景，轻松叠加到 PPT、官网头图、视频水印与社媒海报上。' : 'Export crisp high-resolution PNGs with transparent backgrounds for decks, websites, and social.'}</p>
              </div>
              <div class="step-card">
                <div class="step-num">中/En</div>
                <h3>${isZh ? '双语排版引擎' : 'Bilingual Typography Engine'}</h3>
                <p>${isZh ? '自动识别中英文字符长度与视觉重心，智能优化字号与字距，告别中文字体拥挤感。' : 'Smart CJK & Latin detection automatically balances sizing, tracking, and visual weight.'}</p>
              </div>
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 2. BRAND KIT ---------- */
    case 'brand-kit': {
      const kitChoices = [INSPIRATION_LOGOS[0], INSPIRATION_LOGOS[1], INSPIRATION_LOGOS[2], INSPIRATION_LOGOS[3]];
      const activeBrand = kitChoices.find((b) => b.id === state.l2BrandKitId) || kitChoices[0];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catProducts, isZh ? '品牌套件' : 'Brand Kit', isZh)}
            <span class="eyebrow">${isZh ? '产品核心 · 品牌套件' : 'PRODUCT · BRAND KIT'}</span>
            <h1 class="l2-title">${isZh ? '一套 Logo，自动延展 300+ 全套商业品牌物料' : 'Turn one logo into 300+ cohesive brand assets'}</h1>
            <p class="l2-subtitle">${isZh ? '点击下方不同示例品牌，实时预览 Marka 印刻如何将标志、配色与字体自动同步到名片、社媒、官网、周边与 VI 规范中。' : 'Switch between sample brands below to watch Marka automatically apply the logo, colors, and typography across cards, social, web, merch, and VI guidelines.'}</p>
            <div class="filter-pills" style="margin-top:26px; margin-bottom:0;">
              ${kitChoices
                .map(
                  (b) => `
                <button class="pill-btn ${activeBrand.id === b.id ? 'active' : ''}" data-l2-bk-brand="${b.id}" type="button">
                  ${b.companyName}
                </button>`
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            ${renderBrandKitHTML(activeBrand, tr, state.lang)}
            <div style="text-align:center; margin-top:36px;">
              <button class="btn btn-primary btn-lg" data-open-insp-bk="${activeBrand.id}" type="button">
                ${isZh ? '在品牌工作台中定制此套件 →' : 'Customize this Brand Kit in Studio →'}
              </button>
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 3. BUSINESS CARDS ---------- */
    case 'business-cards': {
      const bc = state.l2BizCard;
      const cardLogo = {
        ...INSPIRATION_LOGOS[0],
        companyName: bc.company || (isZh ? '筑境空间' : 'Lumina AI'),
        slogan: bc.slogan || '',
        primaryColor: bc.primary,
        accentColor: bc.accent,
        bgColor: bc.darkBg,
      };
      const logoOnDark = renderLogoSVG(
        { ...cardLogo, primaryColor: isColorDark(bc.primary) ? '#FFFFFF' : bc.primary },
        { transparent: true }
      );
      const logoOnLight = renderLogoSVG(
        { ...cardLogo, bgColor: '#FFFFFF' },
        { transparent: true }
      );

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catProducts, isZh ? '商务名片' : 'Business Cards', isZh)}
            <span class="eyebrow">${isZh ? '品牌物料 · 印刷级商务名片' : 'BRAND ASSETS · BUSINESS CARDS'}</span>
            <h1 class="l2-title">${isZh ? '让人过目不忘的高端商务名片设计' : 'Print-ready business cards tailored to your brand'}</h1>
            <p class="l2-subtitle">${isZh ? '在下方直接输入你的姓名与职位，实时预览双面商务名片排版效果，支持一键同步至完整品牌套件。' : 'Type your details below to preview a live front-and-back print-ready business card automatically styled to your brand.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-tool-grid">
              <div class="l2-tool-panel">
                <h3 style="margin:0 0 18px;">${isZh ? '实时编辑名片信息' : 'Live Card Customizer'}</h3>
                <div class="form-group">
                  <label>${isZh ? '品牌 / 公司名称' : 'Company Name'}</label>
                  <input class="text-input" id="bc-company" value="${bc.company}" />
                </div>
                <div class="form-group">
                  <label>${isZh ? '姓名' : 'Full Name'}</label>
                  <input class="text-input" id="bc-name" value="${bc.name}" />
                </div>
                <div class="form-group">
                  <label>${isZh ? '职位头衔' : 'Role / Title'}</label>
                  <input class="text-input" id="bc-role" value="${bc.role}" />
                </div>
                <div class="form-group">
                  <label>${isZh ? '邮箱与网站' : 'Email & Website'}</label>
                  <input class="text-input" id="bc-contact" value="${bc.contact}" />
                </div>
                <div class="form-group" style="margin-bottom:0;">
                  <label>${isZh ? '选择名片主题色' : 'Card Theme Palette'}</label>
                  <div class="preset-swatches">
                    ${tr.palettes
                      .map(
                        (pal) => `
                      <button
                        class="preset-swatch"
                        style="background: linear-gradient(135deg, ${pal.primary} 50%, ${pal.darkBg} 50%);"
                        data-bc-palette="${pal.id}"
                        title="${pal.name}"
                        type="button"
                      ></button>`
                      )
                      .join('')}
                  </div>
                </div>
              </div>

              <div class="l2-tool-stage">
                <div class="bk-bizcards" style="grid-template-columns:1fr; max-width:520px; margin:0 auto;">
                  <div class="bizcard bizcard-front" id="bc-front-preview" style="background: ${bc.darkBg};">
                    <div class="bizcard-logo">${logoOnDark}</div>
                    <div class="bizcard-stripe" style="background: linear-gradient(90deg, ${bc.primary}, ${bc.accent});"></div>
                  </div>
                  <div class="bizcard bizcard-back" id="bc-back-preview" style="background: #FFFFFF;">
                    <div class="bizcard-back-top">
                      <div class="bizcard-mini-logo">${logoOnLight}</div>
                    </div>
                    <div class="bizcard-info">
                      <div class="bizcard-person" id="bc-out-name">${bc.name}</div>
                      <div class="bizcard-role" id="bc-out-role" style="color: ${bc.primary};">${bc.role}</div>
                      <div class="bizcard-meta" id="bc-out-contact">${bc.contact}</div>
                    </div>
                  </div>
                </div>
                <div class="l2-spec-pills">
                  <span class="bk-pill">90 × 54 mm / 3.5" × 2"</span>
                  <span class="bk-pill">300 DPI CMYK</span>
                  <span class="bk-pill">3mm ${isZh ? '出血位规范' : 'Print Bleed'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 4. SOCIAL MEDIA KIT ---------- */
    case 'social-media-kit': {
      const sample = isZh ? INSPIRATION_LOGOS[1] : INSPIRATION_LOGOS[0];
      const platforms = [
        { name: isZh ? '微信公众号 / 视频号' : 'Instagram & Threads', size: '1080 × 1080 px · 900 × 383 px', desc: isZh ? '高清圆形头像、推文首图与品牌横幅一键匹配。' : 'Profile avatars, square feed posts, and story cover templates.' },
        { name: isZh ? '小红书 / 抖音品牌号' : 'LinkedIn Company Page', size: '1128 × 191 px · 400 × 400 px', desc: isZh ? '适配移动端高刷屏幕的视觉比例与统一品牌色。' : 'Crisp cover banners and executive profile frames.' },
        { name: isZh ? 'X (Twitter) & YouTube' : 'X (Twitter) & YouTube', size: '1500 × 500 px · 2560 × 1440 px', desc: isZh ? '宽屏频道头图与视频角标水印，强化频道辨识度。' : 'Widescreen channel art, headers, and video watermarks.' },
      ];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catProducts, isZh ? '社媒视觉包' : 'Social Media Kit', isZh)}
            <span class="eyebrow">${isZh ? '品牌物料 · 社交媒体套件' : 'BRAND ASSETS · SOCIAL MEDIA KIT'}</span>
            <h1 class="l2-title">${isZh ? '全平台精准尺寸，打造一眼识别的社媒主页' : 'Pixel-perfect social profiles across every platform'}</h1>
            <p class="l2-subtitle">${isZh ? '无需反复查尺寸表。Marka 印刻自动将你的 Logo 与品牌色适配至主流海内外社交平台的头像、封面与贴文模板。' : 'Stop guessing aspect ratios. Marka automatically formats your logo and palette for every major social channel.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="steps-grid" style="margin-bottom:44px;">
              ${platforms
                .map(
                  (p) => `
                <div class="step-card">
                  <span class="bk-pill" style="margin-bottom:14px; display:inline-block;">${p.size}</span>
                  <h3>${p.name}</h3>
                  <p>${p.desc}</p>
                </div>`
                )
                .join('')}
            </div>

            <div class="feature-visual" style="max-width:760px; margin:0 auto;">
              <div class="social-mock">
                <div class="social-banner" style="height:140px; background: linear-gradient(135deg, ${sample.primaryColor}, #0F172A);">
                  <div class="social-banner-glow" style="background:${sample.accentColor};"></div>
                </div>
                <div class="social-body">
                  <div class="social-avatar" style="width:86px; height:86px; margin-top:-43px; background:${sample.bgColor};">
                    ${renderLogoSVG(sample, { compact: true })}
                  </div>
                  <div class="social-handle" style="font-size:18px;">${sample.companyName} <span class="verified-dot" style="background:${sample.primaryColor}">✓</span></div>
                  <div class="social-followers">${tr.brandKit.socialFollowers}</div>
                  <p class="social-bio">${sample.slogan} · ${tr.brandKit.socialBio}</p>
                </div>
              </div>
              <div style="text-align:center; margin-top:22px;">
                <button class="btn btn-primary" data-open-insp-bk="${sample.id}" type="button">
                  ${isZh ? '定制我的社媒视觉包 →' : 'Customize My Social Kit →'}
                </button>
              </div>
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 5. BRAND GUIDELINES ---------- */
    case 'brand-guidelines': {
      const sample = isZh ? INSPIRATION_LOGOS[4] : INSPIRATION_LOGOS[0];
      const rules = isZh
        ? [
            { ok: true, title: '保持安全留白区', desc: 'Logo 四周至少保留图标高度 25% 的净空区域，确保视觉呼吸感。' },
            { ok: true, title: '高对比度背景使用', desc: '浅色背景使用主色版本，深色背景切换反白或亮金版本。' },
            { ok: false, title: '禁止拉伸或变形', desc: '请始终等比例缩放 SVG 矢量文件，切勿随意改变宽高比。' },
            { ok: false, title: '禁止杂乱背景叠加', desc: '避免将标志直接放在高饱和或低对比度的复杂照片之上。' },
          ]
        : [
            { ok: true, title: 'Maintain Clearspace', desc: 'Keep at least 25% of the symbol height as clear breathing room around the logo.' },
            { ok: true, title: 'Ensure High Contrast', desc: 'Use the primary lockup on light surfaces and the inverted version on dark backgrounds.' },
            { ok: false, title: 'Do Not Stretch or Skew', desc: 'Always scale the vector SVG proportionally without distorting aspect ratios.' },
            { ok: false, title: 'Avoid Low-Contrast Clutter', desc: 'Never place the mark over busy photography without a clean overlay.' },
          ];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catProducts, isZh ? '品牌视觉规范' : 'Brand Guidelines', isZh)}
            <span class="eyebrow">${isZh ? '品牌资产 · 视觉识别手册 (VI)' : 'BRAND ASSETS · BRAND GUIDELINES'}</span>
            <h1 class="l2-title">${isZh ? '自动生成专业级品牌 VI 手册，团队协作始终统一' : 'One-page Brand Guidelines that keep every team aligned'}</h1>
            <p class="l2-subtitle">${isZh ? '每套品牌套件都会自动沉淀标志安全区、标准色板 HEX 值、中英字体层级与使用禁区，方便随时分享给设计师与合作伙伴。' : 'Every Brand Kit includes your exact color codes, typography hierarchy, clearspace rules, and usage do’s & don’ts.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-vi-grid">
              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '标志安全留白示意' : 'Logo Clearspace & Grid'}</h4>
                  <span class="bk-pill">1x Grid</span>
                </div>
                <div class="l2-clearspace-box">
                  <div class="l2-clearspace-inner">
                    ${renderLogoSVG(sample)}
                  </div>
                </div>
              </div>

              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '品牌规范使用准则' : 'Usage Do’s & Don’ts'}</h4>
                  <span class="bk-pill">VI Rules</span>
                </div>
                <div class="l2-rules-list">
                  ${rules
                    .map(
                      (r) => `
                    <div class="l2-rule-item ${r.ok ? 'ok' : 'no'}">
                      <span class="l2-rule-icon">${r.ok ? '✓' : '✕'}</span>
                      <div>
                        <strong>${r.title}</strong>
                        <p>${r.desc}</p>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 6. LOGO IDEAS ---------- */
    case 'logo-ideas': {
      const filtered =
        state.l2IdeasFilter === 'all'
          ? ALL_INSPIRATION_LOGOS
          : ALL_INSPIRATION_LOGOS.filter((l) => l.industry === state.l2IdeasFilter);

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catInsp, isZh ? 'Logo 案例库' : 'Logo Ideas', isZh)}
            <span class="eyebrow">${isZh ? '设计灵感 · 精选案例库' : 'INSPIRATION · LOGO IDEAS'}</span>
            <h1 class="l2-title">${isZh ? '探索 16+ 跨行业双语品牌 Logo 灵感' : 'Explore 16+ curated bilingual logo ideas'}</h1>
            <p class="l2-subtitle">${isZh ? '按行业筛选精选设计，点击任意 Logo 即可直接载入实时编辑器，修改文字、配色与图形并导出文件。' : 'Filter by industry and click any concept to open it directly in the Marka Editor and make it your own.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="filter-pills">
              <button class="pill-btn ${state.l2IdeasFilter === 'all' ? 'active' : ''}" data-l2-ideas-filter="all" type="button">
                ${tr.inspiration.all} (${ALL_INSPIRATION_LOGOS.length})
              </button>
              ${tr.industries
                .map(
                  (ind) => `
                <button class="pill-btn ${state.l2IdeasFilter === ind.id ? 'active' : ''}" data-l2-ideas-filter="${ind.id}" type="button">
                  ${ind.label}
                </button>`
                )
                .join('')}
            </div>

            <div class="logo-grid">
              ${filtered
                .map(
                  (logo) => `
                <div class="l2-demo-card">
                  <div class="logo-card l2-idea-stage" data-open-any-insp="${logo.id}">
                    ${renderLogoSVG(logo)}
                    <div class="logo-card-overlay">
                      <span class="logo-card-cta">${tr.inspiration.customize}</span>
                    </div>
                  </div>
                  <div class="l2-demo-foot">
                    <strong class="l2-idea-name">${logo.companyName}</strong>
                    <a href="#/page/logo-ideas/${logo.id}" class="l2-l3-link" data-l3-page="logo-ideas/${logo.id}">
                      ${isZh ? '案例解析 →' : 'Case Study →'}
                    </a>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 7. COLOR PALETTES ---------- */
    case 'color-palettes': {
      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catInsp, isZh ? '品牌配色方案' : 'Color Palettes', isZh)}
            <span class="eyebrow">${isZh ? '设计灵感 · 色彩心理学' : 'INSPIRATION · COLOR PALETTES'}</span>
            <h1 class="l2-title">${isZh ? '精选品牌配色方案与色彩心理学指南' : 'Curated brand color palettes & color psychology'}</h1>
            <p class="l2-subtitle">${isZh ? '点击任意 HEX 色值即可一键复制，或直接将整套配色应用到实时 Logo 编辑器中预览效果。' : 'Click any HEX code to copy it instantly, or launch the Logo Editor pre-loaded with any palette below.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-palette-grid">
              ${tr.palettes
                .map((pal) => {
                  const meta = PALETTE_META[pal.id] || PALETTE_META.indigo;
                  return `
                    <div class="bk-card">
                      <div class="l2-palette-strip">
                        <button class="l2-strip-seg" style="background:${pal.primary};" data-copy-hex="${pal.primary}" type="button">
                          <span>${pal.primary}</span>
                        </button>
                        <button class="l2-strip-seg" style="background:${pal.accent};" data-copy-hex="${pal.accent}" type="button">
                          <span>${pal.accent}</span>
                        </button>
                        <button class="l2-strip-seg" style="background:${pal.darkBg};" data-copy-hex="${pal.darkBg}" type="button">
                          <span>${pal.darkBg}</span>
                        </button>
                      </div>
                      <h3 style="margin:16px 0 6px; font-size:18px;">${pal.name}</h3>
                      <p style="margin:0 0 8px; font-size:14px; color:var(--ink-secondary);">${isZh ? meta.moodZh : meta.moodEn}</p>
                      <div style="font-size:12px; color:var(--ink-muted); margin-bottom:16px;">
                        <strong>${isZh ? '适用行业：' : 'Best for: '}</strong>${isZh ? meta.fitZh : meta.fitEn}
                      </div>
                      <div class="l2-card-actions">
                        <a href="#/page/color-palettes/${pal.id}" class="btn btn-primary" data-l3-page="color-palettes/${pal.id}">
                          ${isZh ? '配色深度解析 →' : 'Palette Deep-Dive →'}
                        </a>
                        <button class="btn btn-secondary" data-try-palette="${pal.id}" type="button">
                          ${isZh ? '在编辑器试用' : 'Try in Editor'}
                        </button>
                      </div>
                    </div>`;
                })
                .join('')}
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 8. FONT PAIRINGS ---------- */
    case 'font-pairings': {
      const previewText = state.l2FontPreviewText;

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catInsp, isZh ? '中英字体搭配' : 'Font Pairings', isZh)}
            <span class="eyebrow">${isZh ? '设计灵感 · 双语字体美学' : 'INSPIRATION · FONT PAIRINGS'}</span>
            <h1 class="l2-title">${isZh ? '中英双语品牌字体搭配实验室' : 'Interactive English & Chinese font pairing lab'}</h1>
            <p class="l2-subtitle">${isZh ? '在下方输入你的品牌名称，实时对比 6 款精选标志字体在中文与英文下的视觉气质。' : 'Type your brand name below to compare all 6 curated logo typefaces live in both English and Chinese.'}</p>
            <div style="max-width:520px; margin:24px auto 0;">
              <input
                type="text"
                class="text-input"
                id="l2-font-preview-input"
                value="${previewText}"
                placeholder="${isZh ? '输入文字实时预览字体效果...' : 'Type brand name to preview fonts...'}"
                style="text-align:center; font-size:18px; font-weight:700;"
              />
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-palette-grid">
              ${LOGO_FONTS.map((f) => {
                const meta = FONT_META[f.id] || FONT_META.jakarta;
                return `
                  <div class="bk-card">
                    <div class="bk-card-header">
                      <h4>${isZh ? f.labelZh : f.labelEn}</h4>
                      <span class="bk-pill">${f.id}</span>
                    </div>
                    <div class="l2-font-specimen" data-font-sample style="font-family:${f.family}; font-weight:${f.weight};">
                      ${previewText || (isZh ? '筑境空间 Lumina' : 'Lumina Studio')}
                    </div>
                    <p style="margin:0 0 8px; font-size:14px; color:var(--ink-secondary);">${isZh ? meta.vibeZh : meta.vibeEn}</p>
                    <div style="font-size:12px; color:var(--ink-muted); margin-bottom:16px;">${isZh ? meta.pairZh : meta.pairEn}</div>
                    <div class="l2-card-actions">
                      <a href="#/page/font-pairings/${f.id}" class="btn btn-primary" data-l3-page="font-pairings/${f.id}">
                        ${isZh ? '字体样本解析 →' : 'Specimen Deep-Dive →'}
                      </a>
                      <button class="btn btn-secondary" data-try-font="${f.id}" type="button">
                        ${isZh ? '使用此字体' : 'Use in Editor'}
                      </button>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 9. INDUSTRY GUIDES ---------- */
    case 'industry-guides': {
      const guides = [
        {
          id: 'tech',
          logo: INSPIRATION_LOGOS[0],
          titleEn: 'Technology & AI Brands',
          titleZh: '科技与人工智能行业',
          tipsEn: 'Use crisp geometric symbols (sparks, prisms, nodes), electric indigo or cyan accents, and clean grotesque typography.',
          tipsZh: '推荐使用星芒、棱镜或轨道节点等几何符号，搭配电光靛蓝或青色点缀，以及利落的现代无衬线字体。',
        },
        {
          id: 'food',
          logo: INSPIRATION_LOGOS[1],
          titleEn: 'Coffee, Tea & Hospitality',
          titleZh: '咖啡茶饮与新餐饮',
          tipsEn: 'Warm terracotta, forest greens, botanical leaves, and approachable rounded or editorial serif fonts create instant warmth.',
          tipsZh: '森系翡翠绿、赤陶暖棕搭配植叶或手作杯具符号，结合温和衬线或圆润字体，传递松弛与匠心。',
        },
        {
          id: 'fashion',
          logo: INSPIRATION_LOGOS[2],
          titleEn: 'Fashion, Beauty & Luxury',
          titleZh: '时尚美妆与轻奢品牌',
          tipsEn: 'High-contrast serifs, generous letter-spacing, emblem frames, and midnight-gold palettes communicate timeless elegance.',
          tipsZh: '大字距轻奢衬线体、细线徽章边框与黑金或米白极简配色，瞬间拉升品牌高级感与溢价力。',
        },
        {
          id: 'design',
          logo: INSPIRATION_LOGOS[6],
          titleEn: 'Architecture & Creative Studios',
          titleZh: '建筑空间与创意机构',
          tipsEn: 'Monochrome slate, structural arches or isometric cubes, and bold Swiss-style horizontal lockups stand out effortlessly.',
          tipsZh: '石墨黑灰配一抹高饱和点缀色，结合拱门、立体方块等建筑结构符号，凸显克制而先锋的审美。',
        },
        {
          id: 'travel',
          logo: INSPIRATION_LOGOS[5],
          titleEn: 'Travel & Outdoor Lifestyle',
          titleZh: '文旅出行与户外探索',
          tipsEn: 'Alpine peaks, compass stars, and aero wings paired with ocean teal and sunrise amber evoke freedom and motion.',
          tipsZh: '山峰、罗盘与羽翼图形搭配深海青蓝与晨曦琥珀色，自带探索精神与开阔视野。',
        },
        {
          id: 'wellness',
          logo: INSPIRATION_LOGOS[7],
          titleEn: 'Health, Mind & Wellness',
          titleZh: '大健康与疗愈美学',
          tipsEn: 'Minimalist wordmarks, zen lotus motifs, and soft plum or sage tones project calm, balance, and trust.',
          tipsZh: '极简字体标、禅意莲花与柔和紫韵或鼠尾草绿，传递宁静、平衡与专业疗愈体验。',
        },
      ];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catInsp, isZh ? '行业视觉指南' : 'Industry Guides', isZh)}
            <span class="eyebrow">${isZh ? '设计灵感 · 行业品牌手册' : 'INSPIRATION · INDUSTRY GUIDES'}</span>
            <h1 class="l2-title">${isZh ? '不同行业如何打造高辨识度的品牌视觉？' : 'Branding playbooks tailored to your industry'}</h1>
            <p class="l2-subtitle">${isZh ? '总结 6 大热门赛道的符号选择、色彩策略与字体法则，点击即可按该行业直接启动 AI Logo 向导。' : 'Discover proven symbol, color, and typography formulas across 6 major industries—then launch the AI Wizard pre-configured for yours.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-palette-grid">
              ${guides
                .map(
                  (g) => `
                <div class="bk-card" style="display:flex; flex-direction:column; gap:14px;">
                  <div style="border-radius:14px; overflow:hidden; border:1px solid var(--border-subtle); aspect-ratio:4/3;">
                    ${renderLogoSVG(g.logo)}
                  </div>
                  <h3 style="margin:0; font-size:19px;">${isZh ? g.titleZh : g.titleEn}</h3>
                  <p style="margin:0; font-size:14px; color:var(--ink-secondary); flex:1;">${isZh ? g.tipsZh : g.tipsEn}</p>
                  <div class="l2-card-actions">
                    <a href="#/page/industry-guides/${g.id}" class="btn btn-primary" data-l3-page="industry-guides/${g.id}">
                      ${isZh ? '查看完整手册 →' : 'Full Playbook →'}
                    </a>
                    <button class="btn btn-secondary" data-start-industry="${g.id}" type="button">
                      ${isZh ? '制作 Logo' : 'Start Wizard'}
                    </button>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 10. ABOUT US ---------- */
    case 'about': {
      const stats = isZh
        ? [
            { num: '2,000万+', label: '服务全球创业者' },
            { num: '300+', label: '品牌套件视觉模板' },
            { num: '180+', label: '覆盖国家与地区' },
            { num: 'EN / 中文', label: '原生双语美学引擎' },
          ]
        : [
            { num: '20M+', label: 'Entrepreneurs Served' },
            { num: '300+', label: 'Brand Kit Templates' },
            { num: '180+', label: 'Countries Worldwide' },
            { num: 'EN / 中文', label: 'Native Bilingual Engine' },
          ];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catCompany, isZh ? '品牌故事' : 'About Us', isZh)}
            <span class="eyebrow">${isZh ? '关于 MIKO LABS LIMITED · MARKA 印刻' : 'ABOUT MIKO LABS LIMITED · MARKA'}</span>
            <h1 class="l2-title">${isZh ? '让每一位创业者，都能轻松拥有世界级的品牌设计' : 'Making world-class brand design accessible to every founder'}</h1>
            <p class="l2-subtitle">${isZh ? '我们相信好设计不该只是大公司的特权。Marka 印刻由 MIKO LABS LIMITED 运营，将设计美学规则与 AI 实时生成能力结合，助力全球与出海团队从第一天起就以专业姿态亮相。' : 'Great design shouldn’t require a \$20,000 agency retainer. Operated by MIKO LABS LIMITED, Marka combines timeless typographic craft with AI so founders everywhere can launch with confidence.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-stats-grid">
              ${stats
                .map(
                  (s) => `
                <div class="l2-stat-card">
                  <strong>${s.num}</strong>
                  <span>${s.label}</span>
                </div>`
                )
                .join('')}
            </div>

            <div class="steps-grid" style="margin-top:48px;">
              <div class="step-card">
                <div class="step-num">01</div>
                <h3>${isZh ? '设计品质至上' : 'Craft Over Clutter'}</h3>
                <p>${isZh ? '我们拒绝粗糙的素材拼接，坚持网格对齐、矢量几何与经得起时间考验的现代视觉系统。' : 'Every icon, grid, and font pairing is curated by senior brand designers—never generic clip-art.'}</p>
              </div>
              <div class="step-card">
                <div class="step-num">02</div>
                <h3>${isZh ? '天生为双语而生' : 'Bilingual by Default'}</h3>
                <p>${isZh ? '深度打磨中文方块字与英文拉丁字母的混排比例，赋能本土创新与全球化出海品牌。' : 'Purpose-built for both English and Simplified Chinese so cross-border brands look equally sharp everywhere.'}</p>
              </div>
              <div class="step-card">
                <div class="step-num">03</div>
                <h3>${isZh ? '从 Logo 到增长' : 'Beyond Just a Logo'}</h3>
                <p>${isZh ? '通过品牌套件自动贯通名片、社媒、官网与周边，让品牌视觉真正落地到日常经营。' : 'A logo is just step one. Our Brand Kit turns your mark into a complete marketing engine in one click.'}</p>
              </div>
            </div>
          </div>
        </section>
        ${renderLocationMapSection({ lang: state.lang, mapType: state.mapType, zoom: state.mapZoom, altBg: true })}
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 11. PRICING ---------- */
    case 'pricing': {
      const matrix = isZh
        ? [
            ['高分辨率 PNG 导出 (1600px)', '✓', '✓', '✓'],
            ['完整商业使用版权', '✓', '✓', '✓'],
            ['无损矢量源文件 (SVG / EPS / PDF)', '—', '✓', '✓'],
            ['透明底、深色与单色多版本', '—', '✓', '✓'],
            ['300+ 品牌套件模板（名片/社媒/官网）', '—', '—', '✓'],
            ['自动生成品牌 VI 规范手册', '—', '—', '✓'],
            ['购买后无限次修改与重新导出', '—', '—', '✓'],
          ]
        : [
            ['High-Resolution PNG (1600px)', '✓', '✓', '✓'],
            ['Full Commercial Ownership', '✓', '✓', '✓'],
            ['Vector Files (SVG, EPS, PDF)', '—', '✓', '✓'],
            ['Transparent, Dark & Monochrome Variants', '—', '✓', '✓'],
            ['300+ Brand Kit Templates (Cards, Social, Web)', '—', '—', '✓'],
            ['Automated Brand Guidelines Sheet', '—', '—', '✓'],
            ['Unlimited Post-Purchase Logo Edits', '—', '—', '✓'],
          ];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catCompany, isZh ? '价格方案' : 'Pricing', isZh)}
            <span class="eyebrow">${tr.pricing.eyebrow}</span>
            <h1 class="l2-title">${tr.pricing.title}</h1>
            <p class="l2-subtitle">${tr.pricing.subtitle}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="pricing-grid" style="margin-bottom:64px;">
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
                    ${plan.features.map((f) => `<li><span class="check-dot">✓</span><span>${f}</span></li>`).join('')}
                  </ul>
                  <button class="btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'} btn-lg" data-action="start-free" type="button" style="width:100%;">
                    ${plan.cta}
                  </button>
                </div>`
                )
                .join('')}
            </div>

            <div class="section-header" style="margin-bottom:28px;">
              <h2 class="section-title" style="font-size:28px;">${isZh ? '详细功能对比' : 'Detailed Feature Comparison'}</h2>
            </div>
            <div class="l2-table-wrap">
              <table class="l2-table">
                <thead>
                  <tr>
                    <th>${isZh ? '核心权益' : 'Feature'}</th>
                    <th>${isZh ? '基础版' : 'Basic'}</th>
                    <th>${isZh ? '专业版' : 'Premium'}</th>
                    <th style="color:var(--primary);">${isZh ? '品牌套件订阅' : 'Brand Kit'}</th>
                  </tr>
                </thead>
                <tbody>
                  ${matrix
                    .map(
                      (row) => `
                    <tr>
                      <td><strong>${row[0]}</strong></td>
                      <td>${row[1]}</td>
                      <td>${row[2]}</td>
                      <td style="color:var(--primary); font-weight:800;">${row[3]}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      `;
    }

    /* ---------- 12. REVIEWS ---------- */
    case 'reviews': {
      const moreStories = isZh
        ? [
            ...tr.testimonials.items,
            {
              quote: '“导出的 SVG 文件直接发给印刷厂做咖啡杯和包装袋，印刷师傅夸我们的文件非常规范清晰！”',
              author: '苏晚晴',
              role: '主理人 · 拾光好物',
            },
            {
              quote: '“用配色实验室选定了深海青蓝，半小时就统一了公司官网、PPT 模板和领英主页的视觉。”',
              author: '张浩然',
              role: '产品负责人 · Kinetix Labs',
            },
            {
              quote: '“从 0 到 1 启动建筑工作室，Marka 的极简黑白版式完全契合我们的空间美学定位。”',
              author: '顾知行',
              role: '合伙人 · 筑境空间',
            },
          ]
        : [
            ...tr.testimonials.items,
            {
              quote: '“Sent the exported SVG straight to our packaging printer for coffee bags and cups—zero revisions needed.”',
              author: 'Elena Park',
              role: 'Founder, Ember Roast',
            },
            {
              quote: '“The color palette explorer helped us lock in our brand identity and unify our website and LinkedIn in an afternoon.”',
              author: 'David Okafor',
              role: 'Head of Product, Kinetix Labs',
            },
            {
              quote: '“Clean Swiss minimalism out of the box. Our architecture studio clients think we hired a boutique agency.”',
              author: 'Hannah Lindqvist',
              role: 'Partner, Arch Studio',
            },
          ];

      const bars = [
        { star: '5 ★', pct: 88 },
        { star: '4 ★', pct: 9 },
        { star: '3 ★', pct: 2 },
        { star: '2 ★', pct: 1 },
        { star: '1 ★', pct: 0 },
      ];

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catCompany, isZh ? '用户评价' : 'Reviews', isZh)}
            <span class="eyebrow">${isZh ? '真实口碑 · 4.8 / 5' : 'CUSTOMER LOVE · 4.8 / 5'}</span>
            <h1 class="l2-title">${isZh ? '来自全球创业者与品牌主理人的真实评价' : 'Rated 4.8/5 by founders and creators worldwide'}</h1>
            <p class="l2-subtitle">${isZh ? '看看各行各业的团队如何使用 Marka 印刻在几十分钟内完成专业品牌升级。' : 'See how startups, cafes, studios, and global teams launch memorable brands with Marka.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-rating-summary">
              <div class="l2-rating-score">
                <strong>4.8</strong>
                <div class="stars" style="font-size:22px;">★★★★★</div>
                <span>${isZh ? '基于 14,280+ 条真实评价' : 'Based on 14,280+ verified reviews'}</span>
              </div>
              <div class="l2-rating-bars">
                ${bars
                  .map(
                    (b) => `
                  <div class="l2-bar-row">
                    <span>${b.star}</span>
                    <div class="l2-bar-track"><div class="l2-bar-fill" style="width:${b.pct}%"></div></div>
                    <span>${b.pct}%</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="testimonials-grid" style="margin-top:40px;">
              ${moreStories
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
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 13. CONTACT ---------- */
    case 'contact': {
      return `
        <section class="l2-hero">
          <div class="container">
            ${renderBreadcrumb(catCompany, isZh ? '联系我们' : 'Contact', isZh)}
            <span class="eyebrow">${isZh ? '客户支持 · 联系我们' : 'SUPPORT · CONTACT US'}</span>
            <h1 class="l2-title">${isZh ? '有任何品牌设计或合作需求？我们随时为您解答' : 'We’re here to help you build your brand'}</h1>
            <p class="l2-subtitle">${isZh ? '无论是版权授权咨询、企业定制品牌套件，还是产品建议，我们的双语支持团队将在 24 小时内回复。' : 'Questions about licensing, Brand Kit subscriptions, or enterprise teams? Our bilingual support team replies within 24 hours.'}</p>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l2-tool-grid">
              <div class="l2-tool-panel">
                <h3 style="margin:0 0 18px;">${isZh ? '发送在线留言' : 'Send us a message'}</h3>
                <form id="l2-contact-form" action="https://formsubmit.co/${COMPANY_LOCATION.supportEmail}" method="POST">
                  <input type="text" name="_honey" id="contact-honey" tabindex="-1" autocomplete="off" style="display:none;" aria-hidden="true" />
                  <div class="form-group">
                    <label for="contact-name">${isZh ? '您的姓名' : 'Your Name'}</label>
                    <input class="text-input" id="contact-name" name="name" required placeholder="${isZh ? '例如：林致远' : 'e.g. Alex Lin'}" />
                  </div>
                  <div class="form-group">
                    <label for="contact-email">${isZh ? '电子邮箱' : 'Email Address'}</label>
                    <input class="text-input" id="contact-email" name="email" type="email" required placeholder="you@company.com" />
                  </div>
                  <div class="form-group">
                    <label for="contact-topic">${isZh ? '咨询主题' : 'Topic'}</label>
                    <select class="text-input" id="contact-topic" name="topic">
                      <option>${isZh ? 'Logo 版权与下载咨询' : 'Logo Licensing & Downloads'}</option>
                      <option>${isZh ? '品牌套件订阅服务' : 'Brand Kit Subscription'}</option>
                      <option>${isZh ? '企业定制与商务合作' : 'Enterprise & Partnerships'}</option>
                      <option>${isZh ? '产品反馈与建议' : 'Product Feedback'}</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label for="contact-msg">${isZh ? '详细内容' : 'Message'}</label>
                    <textarea class="text-input" id="contact-msg" name="message" rows="4" required placeholder="${isZh ? '请描述您的问题或需求...' : 'Tell us how we can help...'}"></textarea>
                  </div>
                  <button class="btn btn-primary btn-lg" id="contact-submit-btn" type="submit" style="width:100%;">
                    ${isZh ? '提交留言 →' : 'Send Message →'}
                  </button>
                  <div id="contact-form-status" class="contact-form-status" aria-live="polite"></div>
                </form>
              </div>

              <div style="display:grid; gap:20px; align-content:start;">
                <div class="step-card">
                  <div class="step-num">✉</div>
                  <h3>${isZh ? '官方支持邮箱' : 'Direct Email Support'}</h3>
                  <p>
                    <a href="mailto:${COMPANY_LOCATION.supportEmail}" style="color:var(--primary); font-weight:700;">${COMPANY_LOCATION.supportEmail}</a>
                  </p>
                </div>
                <div class="step-card">
                  <div class="step-num">⏱</div>
                  <h3>${isZh ? '双语响应时效' : 'Bilingual Support SLA'}</h3>
                  <p>${isZh ? '周一至周日 9:00–22:00 (GMT+8)，平均响应时间低于 2 小时。' : 'Mon–Sun, English & Mandarin support with < 2h average response time.'}</p>
                </div>
                <div class="step-card">
                  <div class="step-num">⌘</div>
                  <h3>${isZh ? '公司地址' : 'Company Address'}</h3>
                  <p>
                    <strong>${COMPANY_LOCATION.companyName}</strong><br/>
                    ${COMPANY_LOCATION.addressEn}
                    ${isZh ? `<br/><span style="font-size:13px; color:var(--ink-muted);">${COMPANY_LOCATION.addressZh}</span>` : ''}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        ${renderLocationMapSection({ lang: state.lang, mapType: state.mapType, zoom: state.mapZoom, altBg: true })}
      `;
    }

    default:
      return '';
  }
}
