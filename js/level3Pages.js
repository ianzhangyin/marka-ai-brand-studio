import {
  LOGO_FONTS,
  LAYOUT_TYPES,
  INSPIRATION_LOGOS,
  renderLogoSVG,
  isColorDark,
  getFontById,
} from './logoEngine.js?v=20261215';
import { BRAND_ICONS, getIconById } from './icons.js?v=20261215';
import { renderBrandKitHTML } from './brandKit.js?v=20261215';
import { ALL_INSPIRATION_LOGOS } from './pages.js?v=20261215c';

/* ==================== COLOR & CONTRAST UTILITIES ==================== */

function hexToRgb(hex = '#000000') {
  const clean = String(hex).replace('#', '').trim();
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  return {
    r: parseInt(full.slice(0, 2), 16) || 0,
    g: parseInt(full.slice(2, 4), 16) || 0,
    b: parseInt(full.slice(4, 6), 16) || 0,
  };
}

function relativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const channel = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function getContrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function getWcagLevel(ratio) {
  if (ratio >= 7) return { label: 'AAA', cls: 'pass-aaa' };
  if (ratio >= 4.5) return { label: 'AA', cls: 'pass-aa' };
  if (ratio >= 3) return { label: 'AA Large', cls: 'pass-large' };
  return { label: 'Decorative', cls: 'pass-large' };
}

/* ==================== CURATED LEVEL 3 METADATA ==================== */

const PALETTE_DETAILS = {
  indigo: {
    nameEn: 'Electric Indigo',
    nameZh: '电光靛蓝',
    primary: '#5340FF',
    accent: '#00D4FF',
    bg: '#FFFFFF',
    darkBg: '#0F172A',
    tint: '#EEF0FF',
    moodEn: 'Innovative, trustworthy, and forward-thinking — engineered for high-velocity digital products.',
    moodZh: '前沿创新、专业信赖、富有科技张力，专为高速成长的数字化与智能产品打造。',
    fitEn: 'SaaS, AI Platforms, FinTech, Developer Tools',
    fitZh: '人工智能、SaaS 软件、金融科技、开发者工具',
    usageEn: [
      { pct: '60%', role: 'Clean Canvas & Dark Ink', desc: 'Use #FFFFFF or #0F172A for generous whitespace and high-contrast reading surfaces.' },
      { pct: '30%', role: 'Electric Indigo Anchor', desc: 'Apply #5340FF on primary CTAs, brand marks, active states, and key headers.' },
      { pct: '10%', role: 'Cyan Signal Accent', desc: 'Reserve #00D4FF for micro-highlights, data badges, and dark-mode glow accents.' },
    ],
    usageZh: [
      { pct: '60%', role: '纯净留白与深色底板', desc: '以 #FFFFFF 或 #0F172A 构建通透的界面背景与高对比度阅读空间。' },
      { pct: '30%', role: '电光靛蓝品牌主锚点', desc: '将 #5340FF 用于品牌主标志、核心行动按钮、导航激活态与标题强调。' },
      { pct: '10%', role: '极光青点缀信号色', desc: '将 #00D4FF 克制地用于徽章、数据高亮与深色背景上的光感点缀。' },
    ],
  },
  midnight: {
    nameEn: 'Midnight Gold',
    nameZh: '黑金奢华',
    primary: '#D4AF37',
    accent: '#F5E6B3',
    bg: '#111827',
    darkBg: '#090D16',
    tint: '#FAF6E9',
    moodEn: 'Prestigious, refined, and timeless — evokes bespoke craftsmanship and quiet luxury.',
    moodZh: '尊贵典雅、沉静高级、历久弥新，传递高定工艺与克制的轻奢格调。',
    fitEn: 'Luxury Fashion, Private Wealth, Fine Dining, Hospitality',
    fitZh: '轻奢时尚、私人财富管理、高端餐饮、精品酒店',
    usageEn: [
      { pct: '60%', role: 'Obsidian Midnight Base', desc: 'Anchor packaging, hero sections, and business cards in deep #090D16 or #111827.' },
      { pct: '30%', role: 'Champagne & Gold Emblem', desc: 'Use #D4AF37 for logos, borders, foil stamping, and refined editorial headlines.' },
      { pct: '10%', role: 'Soft Ivory Highlight', desc: 'Pair #F5E6B3 for subtle secondary lines, monograms, and warm metadata.' },
    ],
    usageZh: [
      { pct: '60%', role: '午夜曜石深色基底', desc: '以 #090D16 或 #111827 铺陈包装礼盒、官网首屏与黑金名片底板。' },
      { pct: '30%', role: '经典鎏金品牌标志', desc: '将 #D4AF37 用于 Logo 烫金工艺、细线徽章边框与精致衬线标题。' },
      { pct: '10%', role: '香槟米金柔和点缀', desc: '用 #F5E6B3 提亮副标题、印章细节与高质感辅助文字。' },
    ],
  },
  emerald: {
    nameEn: 'Emerald Fresh',
    nameZh: '翡翠生机',
    primary: '#059669',
    accent: '#34D399',
    bg: '#FFFFFF',
    darkBg: '#064E3B',
    tint: '#ECFDF5',
    moodEn: 'Organic, restorative, and optimistic — communicates sustainability, freshness, and clarity.',
    moodZh: '自然生机、清透疗愈、充满生命力，传达环保可持续与健康品质。',
    fitEn: 'Specialty Tea, Wellness, CleanTech, Organic Food',
    fitZh: '新中式茶饮、大健康、清洁能源、有机食品',
    usageEn: [
      { pct: '60%', role: 'Crisp Paper & Mint Mist', desc: 'Keep layouts airy with #FFFFFF and #ECFDF5 so botanical accents breathe.' },
      { pct: '30%', role: 'Deep Emerald Identity', desc: 'Use #059669 and #064E3B for brand marks, primary buttons, and packaging.' },
      { pct: '10%', role: 'Spring Mint Accent', desc: 'Highlight fresh badges, leaf motifs, and success indicators with #34D399.' },
    ],
    usageZh: [
      { pct: '60%', role: '素雅白与浅翠底色', desc: '以 #FFFFFF 与 #ECFDF5 营造清爽呼吸感，凸显自然纯粹的气质。' },
      { pct: '30%', role: '深翡翠品牌识别色', desc: '将 #059669 与 #064E3B 运用于标志主体、茶罐包装与核心按钮。' },
      { pct: '10%', role: '嫩芽薄荷点缀色', desc: '用 #34D399 点缀植叶细节、环保认证标签与正向状态反馈。' },
    ],
  },
  coral: {
    nameEn: 'Coral Sunset',
    nameZh: '珊瑚落日',
    primary: '#F43F5E',
    accent: '#FB923C',
    bg: '#FFFFFF',
    darkBg: '#1F1218',
    tint: '#FFF1F2',
    moodEn: 'Energetic, warm, and unapologetically expressive — built to capture attention instantly.',
    moodZh: '充满活力、温暖热烈、极具感染力，一眼抓住年轻消费者的视觉焦点。',
    fitEn: 'Consumer Apps, Creative Food, Social Brands, Lifestyle',
    fitZh: '新消费品牌、创意餐饮、社交应用、潮流生活方式',
    usageEn: [
      { pct: '60%', role: 'Warm Neutral Canvas', desc: 'Balance bold coral energy with clean #FFFFFF and deep plum-charcoal #1F1218.' },
      { pct: '30%', role: 'Coral Rose Signature', desc: 'Deploy #F43F5E for hero logos, bold callouts, and memorable brand packaging.' },
      { pct: '10%', role: 'Sunset Tangerine Spark', desc: 'Use #FB923C for gradients, hover highlights, and energetic micro-accents.' },
    ],
    usageZh: [
      { pct: '60%', role: '明净中性平衡底色', desc: '用 #FFFFFF 与暖黑 #1F1218 稳住画面，避免高饱和色彩产生视觉疲劳。' },
      { pct: '30%', role: '珊瑚玫红视觉主色', desc: '将 #F43F5E 用于标志主体、核心转化按钮与高辨识度门店包装。' },
      { pct: '10%', role: '落日柑橘活力点缀', desc: '用 #FB923C 打造渐变光泽、标签微标与互动高亮细节。' },
    ],
  },
  slate: {
    nameEn: 'Monochrome Slate',
    nameZh: '极简石墨',
    primary: '#111827',
    accent: '#6B7280',
    bg: '#FFFFFF',
    darkBg: '#111827',
    tint: '#F3F4F6',
    moodEn: 'Architectural, disciplined, and gallery-ready — lets typography and form speak without noise.',
    moodZh: '建筑美学、克制纯粹、画廊级质感，让字体比例与几何造型成为绝对主角。',
    fitEn: 'Architecture, Design Studios, Editorial, Minimalist Retail',
    fitZh: '建筑空间、独立设计工作室、出版杂志、极简买手店',
    usageEn: [
      { pct: '60%', role: 'Gallery White Space', desc: 'Embrace #FFFFFF and #F3F4F6 with generous margins to elevate perceived craft.' },
      { pct: '30%', role: 'Architectural Ink', desc: 'Use #111827 for crisp wordmarks, structural rules, and high-contrast photography frames.' },
      { pct: '10%', role: 'Cool Graphite Accent', desc: 'Apply #6B7280 for captions, grid lines, and understated secondary iconography.' },
    ],
    usageZh: [
      { pct: '60%', role: '画廊级大面积留白', desc: '充分运用 #FFFFFF 与 #F3F4F6 的留白空间，烘托克制高级的艺术氛围。' },
      { pct: '30%', role: '石墨深墨主视觉', desc: '以 #111827 呈现锐利的字体标志、结构线条与强对比度作品展示。' },
      { pct: '10%', role: '冷灰金属辅助色', desc: '将 #6B7280 用于图注说明、网格分隔线与克制的辅助符号。' },
    ],
  },
  ocean: {
    nameEn: 'Ocean Teal',
    nameZh: '深海青蓝',
    primary: '#0284C7',
    accent: '#14B8A6',
    bg: '#FFFFFF',
    darkBg: '#0C2D48',
    tint: '#F0F9FF',
    moodEn: 'Calm, expansive, and deeply reliable — inspires confidence across global audiences.',
    moodZh: '沉稳清透、视野开阔、值得信赖，自带国际化专业形象与探索精神。',
    fitEn: 'Travel Tech, Cloud Infrastructure, Healthcare, EdTech',
    fitZh: '文旅出行、云计算架构、现代医疗、在线教育',
    usageEn: [
      { pct: '60%', role: 'Airy Sky & Deep Abyss', desc: 'Pair #FFFFFF or #F0F9FF with #0C2D48 for crisp light/dark surface contrast.' },
      { pct: '30%', role: 'Cerulean Brand Core', desc: 'Use #0284C7 for brand marks, primary links, and trustworthy UI anchors.' },
      { pct: '10%', role: 'Coastal Teal Accent', desc: 'Introduce #14B8A6 for directional arrows, progress bars, and fresh highlights.' },
    ],
    usageZh: [
      { pct: '60%', role: '晴空浅蓝与深海基底', desc: '结合 #FFFFFF、#F0F9FF 与深海蓝 #0C2D48，构建清晰稳重的层级。' },
      { pct: '30%', role: '蔚蓝品牌核心色', desc: '将 #0284C7 用于 Logo 主图形、关键按钮与专业信息图表。' },
      { pct: '10%', role: '碧海青绿点缀色', desc: '以 #14B8A6 增添清新动感，适合进度条、导航指示与徽章点缀。' },
    ],
  },
  plum: {
    nameEn: 'Royal Plum',
    nameZh: '皇家紫韵',
    primary: '#7C3AED',
    accent: '#EC4899',
    bg: '#FFFFFF',
    darkBg: '#1E1033',
    tint: '#FAF5FF',
    moodEn: 'Artistic, imaginative, and magnetic — bridges creative boldness with serene sophistication.',
    moodZh: '艺术浪漫、先锋想象、富有魅力，在创意张力与静谧美学之间取得绝妙平衡。',
    fitEn: 'Beauty & Skincare, Wellness, Creative Media, AI Art',
    fitZh: '美妆护肤、疗愈美学、数字内容媒体、创意科技',
    usageEn: [
      { pct: '60%', role: 'Soft Lilac & Velvet Dark', desc: 'Ground layouts with #FFFFFF, #FAF5FF, or rich velvet #1E1033.' },
      { pct: '30%', role: 'Royal Violet Identity', desc: 'Use #7C3AED for brand wordmarks, editorial banners, and signature packaging.' },
      { pct: '10%', role: 'Blossom Pink Accent', desc: 'Add warmth and flair with #EC4899 on badges, gradients, and subtle flourishes.' },
    ],
    usageZh: [
      { pct: '60%', role: '浅丁香与天鹅绒深底', desc: '以 #FFFFFF、#FAF5FF 或深紫夜幕 #1E1033 衬托优雅艺术氛围。' },
      { pct: '30%', role: '皇家紫韵识别主色', desc: '将 #7C3AED 用于标志主体、礼盒主色与品牌视觉焦点区域。' },
      { pct: '10%', role: '绯樱玫瑰点缀色', desc: '用 #EC4899 注入柔和暖意，点亮渐变光晕与精致微标。' },
    ],
  },
  terracotta: {
    nameEn: 'Warm Terracotta',
    nameZh: '赤陶暖阳',
    primary: '#C2410C',
    accent: '#F59E0B',
    bg: '#FFFBEB',
    darkBg: '#29150A',
    tint: '#FEF3C7',
    moodEn: 'Artisanal, grounded, and inviting — evokes roasted beans, sunlit clay, and human craft.',
    moodZh: '手作温度、质朴高级、亲切迷人，令人联想到精品烘焙、暖阳陶土与匠心器物。',
    fitEn: 'Coffee Roasters, Bakeries, Ceramics, Home & Living',
    fitZh: '精品咖啡烘焙、手工面包、器物陶瓷、家居生活方式',
    usageEn: [
      { pct: '60%', role: 'Warm Cream & Espresso', desc: 'Swap stark white for warm parchment #FFFBEB and roasted espresso #29150A.' },
      { pct: '30%', role: 'Kiln Terracotta Core', desc: 'Use #C2410C for tactile stamps, cup sleeves, and earthy brand signatures.' },
      { pct: '10%', role: 'Golden Amber Accent', desc: 'Illuminate menus, badges, and steam/sun icons with #F59E0B.' },
    ],
    usageZh: [
      { pct: '60%', role: '暖米纸张与浓缩咖啡底', desc: '用 #FFFBEB 暖米底色替代冷白，搭配深焙咖 #29150A 强化手作质感。' },
      { pct: '30%', role: '窑变赤陶主色', desc: '将 #C2410C 运用于咖啡杯套、品牌印章与实体门店招牌。' },
      { pct: '10%', role: '琥珀暖阳点缀色', desc: '用 #F59E0B 点亮菜单标签、阳光与热气图形细节。' },
    ],
  },
};

const FONT_DETAILS = {
  jakarta: {
    vibeEn: 'Clean, confident geometric sans-serif engineered for modern startups and digital-first brands.',
    vibeZh: '利落现代的几何无衬线字体，兼具理性与亲和力，适合科技初创、互联网产品与现代消费品牌。',
    latinPair: 'Plus Jakarta Sans + Inter',
    cjkPair: 'Noto Sans SC / PingFang SC (思源黑体 / 苹方)',
    notesEn: [
      'Balanced x-height keeps Latin headlines and Simplified Chinese characters visually level on the same baseline.',
      'Use +0.5px to +1.5px letter-spacing for Latin wordmarks, and +2px to +4px for 2–4 character Chinese brand names.',
      'Ideal for UI-heavy products where the logo font needs to harmonize seamlessly with app interfaces.',
    ],
    notesZh: [
      '中宫饱满、字高均衡，英文拉丁字母与简体中文混排时视觉基线高度一致。',
      '英文标志建议字距 +0.5px ~ +1.5px；2~4 字中文品牌名建议适当放宽至 +2px ~ +4px 增强呼吸感。',
      '非常适合重界面体验的科技产品，Logo 与 App / 官网正文风格浑然一体。',
    ],
    bestForEn: 'SaaS, AI Startups, Architecture, Modern Retail',
    bestForZh: 'SaaS、AI 科技、现代零售、创意工作室',
    samplePalette: 'indigo',
  },
  playfair: {
    vibeEn: 'High-contrast editorial serif delivering heritage, poise, and unmistakable luxury appeal.',
    vibeZh: '高对比度的优雅衬线体，笔锋舒展精致，自带轻奢底蕴、人文书卷气与东方美学韵味。',
    latinPair: 'Playfair Display + Plus Jakarta Sans',
    cjkPair: 'Noto Serif SC / Songti SC (思源宋体 / 华文宋体)',
    notesEn: [
      'Pair high-contrast serif display marks with a clean geometric sans (like Plus Jakarta Sans) for crisp UI body copy.',
      'Avoid using ultra-small sizes (< 12px) for high-contrast serifs; reserve them for logos, hero titles, and editorial pull-quotes.',
      'Pairs effortlessly with Noto Serif SC to give tea houses, fashion labels, and wellness brands a timeless bilingual voice.',
    ],
    notesZh: [
      '高对比度衬线体最适合与利落的无衬线体（如 Plus Jakarta Sans / 思源黑体）搭配正文，形成刚柔并济的层级。',
      '避免在小于 12px 的微小字号使用细衬线，将其保留给标志主体、首屏大标题与画册引文。',
      '与思源宋体搭配时，能为茶饮、美妆、轻奢与文化品牌赋予极具溢价感的双语气质。',
    ],
    bestForEn: 'Luxury Fashion, Tea & Fine Dining, Editorial, Wellness',
    bestForZh: '轻奢时尚、新中式茶饮、高端餐饮、疗愈美学',
    samplePalette: 'emerald',
  },
  space: {
    vibeEn: 'Sharp, unconventional neo-grotesque crafted for AI, deep tech, and boundary-pushing innovators.',
    vibeZh: '锐利前卫的科技几何无衬线体，独特的字怀细节专为 AI、未来科技与先锋团队而生。',
    latinPair: 'Space Grotesk + JetBrains Mono',
    cjkPair: 'Noto Sans SC Bold (思源黑体粗体)',
    notesEn: [
      'Distinctive geometric terminals give English wordmarks immediate tech recognition even without an icon.',
      'Pair with JetBrains Mono for technical specs, slogans, and version tags to reinforce engineering precision.',
      'Works exceptionally well on dark obsidian backgrounds with electric indigo or cyan accents.',
    ],
    notesZh: [
      '独特的几何切角让英文标志即使脱离图标也具备极高的科技辨识度。',
      '推荐与 JetBrains Mono 等宽体搭配用于副标口号与参数标签，强化精密极客质感。',
      '在深海黑或午夜蓝深色底板上搭配荧光青或电光蓝，视觉冲击力尤为出众。',
    ],
    bestForEn: 'AI Labs, Web3, Clean Energy, Outdoor Tech',
    bestForZh: 'AI 实验室、新能源、云计算、户外科技',
    samplePalette: 'ocean',
  },
  outfit: {
    vibeEn: 'Friendly, geometrically rounded sans-serif that feels approachable, vibrant, and contemporary.',
    vibeZh: '圆润亲和的现代几何体，笔画流畅饱满，非常适合咖啡餐饮、新消费与生活方式品牌。',
    latinPair: 'Outfit + Plus Jakarta Sans',
    cjkPair: 'PingFang SC / Noto Sans SC (苹方 / 思源黑体)',
    notesEn: [
      'Soft circular bowls create a welcoming tone that resonates with everyday consumer and hospitality audiences.',
      'Shines in both title case and all-caps badge lockups, maintaining legibility on coffee cups and mobile avatars.',
      'Combines smoothly with warm terracotta, coral, and emerald color systems.',
    ],
    notesZh: [
      '饱满圆润的几何弧线自带亲和力，极易拉近新消费、咖啡烘焙与大众生活品牌的距离。',
      '无论是常规大小写还是徽章全大写排版都清晰易读，在咖啡杯套与手机小图标上表现优异。',
      '与赤陶暖阳、珊瑚落日及翡翠生机色系搭配效果尤为融洽。',
    ],
    bestForEn: 'Coffee Roasters, E-Commerce, Consumer Apps, Lifestyle',
    bestForZh: '精品咖啡、新消费电商、美食烘焙、生活方式',
    samplePalette: 'terracotta',
  },
  cormorant: {
    vibeEn: 'Sculptural classical serif with dramatic proportions made for couture, fragrance, and ateliers.',
    vibeZh: '典雅舒展的古典人文衬线，线条如雕塑般精致，专为高定时装、香氛美妆与艺术空间打造。',
    latinPair: 'Cormorant Garamond + Outfit',
    cjkPair: 'Noto Serif SC / STSong (思源宋体 / 华文仿宋)',
    notesEn: [
      'Set English brand names in wide-tracked uppercase (+3px to +5px) for Parisian atelier elegance.',
      'Use weight 700 for logos so delicate hairlines stay sharp across digital screens and foil-stamped print.',
      'Complements delicate emblem borders, diamond or crown icons, and midnight-gold palettes.',
    ],
    notesZh: [
      '英文品牌名推荐开启全大写并配合 +3px ~ +5px 宽字距，呈现巴黎高定工坊般的优雅气场。',
      '标志场景建议使用 700 字重，确保纤细笔画在移动端屏幕与烫金印刷中同样清晰锐利。',
      '与徽章细线边框、皇冠或菱钻符号以及黑金配色堪称天作之合。',
    ],
    bestForEn: 'Couture Fashion, Beauty & Fragrance, Fine Jewelry, Boutique Hotels',
    bestForZh: '高定时装、美妆香氛、珠宝首饰、精品酒店',
    samplePalette: 'midnight',
  },
  mono: {
    vibeEn: 'Precision-engineered monospace built for developer tools, creative coders, and avant-garde studios.',
    vibeZh: '精密严谨的等宽代码字体，等距韵律凸显工程师文化，适合开发者工具、硬件极客与先锋机构。',
    latinPair: 'JetBrains Mono + Space Grotesk',
    cjkPair: 'Noto Sans SC Medium (思源黑体中等)',
    notesEn: [
      'Fixed character widths create an unmistakable rhythmic grid that looks sharp in split and monogram layouts.',
      'Pair with Space Grotesk for larger marketing headlines while keeping JetBrains Mono for logos, badges, and UI code.',
      'Works best with short, punchy brand names (4–12 characters) and high-contrast monochrome or indigo palettes.',
    ],
    notesZh: [
      '等宽字符自带强烈的机械秩序感，在现代分栏与首字印章版式中格外利落抢眼。',
      '推荐用 Space Grotesk 承载营销大标题，用 JetBrains Mono 统一标志、编号标签与界面细节。',
      '最适合简短有力的品牌名称，搭配极简石墨黑白或电光靛蓝更具先锋气质。',
    ],
    bestForEn: 'Developer Tools, Hardware Startups, Creative Tech, Design Collectives',
    bestForZh: '开发者工具、智能硬件、创意编程、先锋设计机构',
    samplePalette: 'slate',
  },
};

const INDUSTRY_PLAYBOOKS = {
  tech: {
    id: 'tech',
    titleEn: 'Technology & AI Brands',
    titleZh: '科技与人工智能行业',
    summaryEn: 'Build instant credibility and future-ready authority with crisp geometric marks, luminous indigo/cyan accents, and precision neo-grotesque typography.',
    summaryZh: '以精炼的几何符号、电光靛蓝与极光青配色，搭配现代几何无衬线字体，在第一时间建立前沿专业的技术信赖感。',
    symbols: ['spark', 'prism', 'infinity-loop', 'bolt', 'layers'],
    palettes: ['indigo', 'ocean', 'slate'],
    fonts: ['space', 'jakarta', 'mono'],
    featuredLogoId: 'insp-1',
    tipsEn: [
      'Favor abstract geometric icons (sparks, prisms, nodes) that scale cleanly down to a 16px browser favicon or app icon.',
      'Design for dark mode first — developer and AI audiences spend most of their day in dark UIs.',
      'Keep slogans short (2–4 words) with wide tracking so they never compete with the primary mark.',
    ],
    tipsZh: [
      '优先选择星芒、棱镜、轨道节点等抽象几何图形，确保缩小至 16px 网页图标或 App 桌面图标依然清晰。',
      '优先验证深色模式表现——科技与开发者用户高频使用暗色界面，深底亮色组合更具辨识度。',
      '副标口号保持简短精炼（2~4 词），避免与主标志争夺视觉焦点。',
    ],
  },
  food: {
    id: 'food',
    titleEn: 'Coffee, Tea & Hospitality',
    titleZh: '咖啡茶饮与新餐饮',
    summaryEn: 'Evoke warmth, aroma, and artisanal care using botanical or tactile icons, earthy terracotta & emerald hues, and inviting typography.',
    summaryZh: '借由植叶、咖啡杯与焰火等具象温度符号，结合赤陶暖棕与翡翠绿配色，打造令人心生向往的餐饮与茶饮空间形象。',
    symbols: ['coffee-cup', 'leaf-twin', 'flame', 'sun-rise'],
    palettes: ['terracotta', 'emerald', 'coral'],
    fonts: ['outfit', 'playfair', 'jakarta'],
    featuredLogoId: 'insp-2',
    tipsEn: [
      'Test your logo on circular cup sleeves, stamp seals, and kraft paper bags — stacked and badge layouts excel here.',
      'Warm cream (#FFFBEB) and forest green (#064E3B) feel significantly more artisanal than sterile pure white.',
      'Pair a poetic Chinese serif or friendly rounded sans with an English roast/origin sub-line for modern cafe appeal.',
    ],
    tipsZh: [
      '重点测试标志在圆形杯贴、牛皮纸袋与店招灯箱上的落地效果——上下居中与徽章边框版式尤为出彩。',
      '用暖米底色（#FFFBEB）或深森绿（#064E3B）替代冷白，更能传递手作烘焙与茶道的松弛温度。',
      '中文采用温润宋体或圆润黑体，搭配简洁英文副标，轻松塑造高颜值精品门店调性。',
    ],
  },
  fashion: {
    id: 'fashion',
    titleEn: 'Fashion, Beauty & Luxury',
    titleZh: '时尚美妆与轻奢品牌',
    summaryEn: 'Command editorial presence and pricing power through high-contrast serifs, generous letter-spacing, emblem frames, and midnight-gold restraint.',
    summaryZh: '以高对比度轻奢衬线体、宽阔字距、精致徽章与黑金极简配色，赋予服装、美妆与生活方式品牌持久的溢价力与高级感。',
    symbols: ['diamond', 'crown', 'lotus', 'rings'],
    palettes: ['midnight', 'plum', 'slate'],
    fonts: ['cormorant', 'playfair', 'jakarta'],
    featuredLogoId: 'insp-3',
    tipsEn: [
      'Generous letter-spacing (+3px to +5px) instantly elevates wordmarks on woven clothing labels and cosmetic bottles.',
      'Maintain a monochrome black/white/gold version so the logo adapts smoothly to embossing, embroidery, and foil stamping.',
      'Less is more: a refined wordmark or thin-line emblem often outlasts overly ornate illustrations.',
    ],
    tipsZh: [
      '拉宽字距（+3px ~ +5px）能让标志在服装织唛、化妆品瓶身与礼盒丝带上瞬间呈现高定质感。',
      '务必保留纯黑、纯白与鎏金单色版本，完美适配压纹、刺绣与烫金等奢侈品包装工艺。',
      '少即是多：克制的纯粹字体标或细线徽章，往往比繁复插画更经得起时尚周期考验。',
    ],
  },
  design: {
    id: 'design',
    titleEn: 'Architecture & Creative Studios',
    titleZh: '建筑空间与创意机构',
    summaryEn: 'Let your portfolio shine with Swiss-inspired minimalism, structural geometry, monochrome slate anchors, and bold typographic confidence.',
    summaryZh: '以瑞士极简网格、建筑几何符号与石墨黑白主调，用克制而笃定的视觉语言，让工作室的作品本身成为绝对焦点。',
    symbols: ['arch', 'cube', 'prism', 'rings'],
    palettes: ['slate', 'coral', 'indigo'],
    fonts: ['jakarta', 'mono', 'space'],
    featuredLogoId: 'insp-7',
    tipsEn: [
      'Horizontal and split lockups align cleanly with architectural drawing title blocks, slide decks, and portfolio headers.',
      'Use a 90% monochrome system with a single surgical accent color (like coral or electric indigo) for memorable contrast.',
      'Structural symbols like arches and isometric cubes subtly echo spatial craft without feeling literal.',
    ],
    tipsZh: [
      '左右横版与现代分栏版式能与建筑图纸图签、提案 PPT 页眉及作品集网站完美对齐。',
      '采用 90% 黑白灰体系搭配 10% 锐利点缀色（如珊瑚红或靛蓝），高级且过目难忘。',
      '拱门、立体方块等结构化几何符号能含蓄呼应空间与设计专业度，避免直白俗套。',
    ],
  },
  travel: {
    id: 'travel',
    titleEn: 'Travel & Outdoor Lifestyle',
    titleZh: '文旅出行与户外探索',
    summaryEn: 'Inspire wanderlust and motion with alpine peaks, aero wings, and compass emblems paired with expansive ocean teal and sunrise amber.',
    summaryZh: '用山峰、罗盘与羽翼等探索符号，搭配深海青蓝与晨曦琥珀色，点燃用户对远方、自由与户外冒险的向往。',
    symbols: ['mountain', 'compass', 'wing', 'sun-rise', 'wave'],
    palettes: ['ocean', 'emerald', 'terracotta'],
    fonts: ['space', 'jakarta', 'outfit'],
    featuredLogoId: 'insp-6',
    tipsEn: [
      'Bold silhouettes like peaks and compasses remain instantly recognizable on woven gear patches, luggage tags, and stickers.',
      'Combine deep ocean blues or pine greens with a warm amber accent to suggest horizon light and adventure.',
      'Ensure both stacked (for merchandise) and horizontal (for booking sites) variants stay optically balanced.',
    ],
    tipsZh: [
      '轮廓鲜明的山峰与罗盘图形，在户外装备刺绣章、行李牌与车贴上依然具备超强远距识别度。',
      '以深海蓝或松林绿为主调，点缀一抹晨曦琥珀暖色，自然唤起地平线与旅途联想。',
      '建议同时准备上下居中（周边装备）与左右横版（官网预订页）两种版式灵活切换。',
    ],
  },
  wellness: {
    id: 'wellness',
    titleEn: 'Health, Mind & Wellness',
    titleZh: '大健康与疗愈美学',
    summaryEn: 'Project calm, trust, and holistic balance through serene lotus or wave forms, soft plum & botanical greens, and airy editorial typography.',
    summaryZh: '以禅意莲华、流光波纹等舒缓图形，结合柔和紫韵与自然草木色，传递身心平衡、专业疗愈与值得托付的宁静感。',
    symbols: ['lotus', 'leaf-twin', 'wave', 'sun-rise'],
    palettes: ['plum', 'emerald', 'ocean'],
    fonts: ['playfair', 'cormorant', 'outfit'],
    featuredLogoId: 'insp-8',
    tipsEn: [
      'Soft pastel backgrounds (#FAF5FF, #ECFDF5) reduce visual tension and create an immediate sense of sanctuary.',
      'Wordmarks with wide letter-spacing and subtle accent bars feel serene on skincare bottles, yoga studios, and apps.',
      'Avoid jagged shapes or harsh neon contrasts; favor smooth curves and balanced symmetry.',
    ],
    tipsZh: [
      '柔和浅紫（#FAF5FF）或浅翠（#ECFDF5）底色能有效降低视觉压迫感，营造松弛疗愈空间。',
      '宽字距纯粹字体标搭配精致装饰线，在护肤瓶身、瑜伽空间与冥想 App 中格外显高级。',
      '尽量避免尖锐锯齿造型或刺眼荧光撞色，优先采用流畅曲线与对称平衡构图。',
    ],
  },
};

const LAYOUT_DETAILS = {
  'icon-top': {
    titleEn: 'Stacked (Icon Top)',
    titleZh: '上下居中版式',
    taglineEn: 'The timeless vertical lockup with centered symmetry and effortless balance.',
    taglineZh: '最经典耐看的垂直居中构图，视觉重心稳定，几乎适配所有商业场景。',
    ratioEn: '4:3 / 1:1 Square Friendly',
    ratioZh: '适配 4:3 与 1:1 方形画布',
    whenEn: [
      'Social media avatars, app icons, storefront signs, and product packaging fronts.',
      'Brands with medium-length names (5–14 characters) that benefit from a strong central anchor.',
      'Pitch deck covers and hero centers where symmetry creates instant authority.',
    ],
    whenZh: [
      '社交媒体头像、产品包装正面、实体门店招牌与礼盒居中烫金。',
      '中短长度品牌名称（2~6 个汉字或 5~14 个英文字母），居中对齐最具仪式感。',
      '路演 PPT 封面与官网首屏，对称结构能够迅速建立品牌权威感。',
    ],
    avoidEn: 'Ultra-thin website navigation bars where vertical height is limited to 32–48px.',
    avoidZh: '高度受限（32~48px）的细长网页顶部导航栏，建议此时切换为左右横版。',
    industriesEn: 'Tea & Coffee, AI Startups, Travel, Wellness',
    industriesZh: '茶饮咖啡、AI 科技、文旅户外、大健康',
  },
  'icon-left': {
    titleEn: 'Horizontal (Icon Left)',
    titleZh: '左右横版布局',
    taglineEn: 'Streamlined left-to-right lockup built for digital headers, documents, and modern SaaS.',
    taglineZh: '符合自然阅读动线的横向排版，专为官网导航栏、商务文档与现代软件界面打造。',
    ratioEn: '3:1 / Wide Header Friendly',
    ratioZh: '适配宽幅页眉与 3:1 横版比例',
    whenEn: [
      'Website navigation bars, email signatures, letterheads, and pitch deck footers.',
      'Longer company names that read much more comfortably on a single horizontal line.',
      'B2B, SaaS, architecture, and consulting firms prioritizing crisp legibility.',
    ],
    whenZh: [
      '网站顶部导航栏、企业邮件签名、商务合同抬头与 PPT 页脚。',
      '字符较长的公司全称，横向展开更利于快速完整阅读。',
      'SaaS 软件、建筑设计、金融咨询等强调专业利落感的 B2B 品牌。',
    ],
    avoidEn: 'Tight circular avatars where wide horizontal text becomes too small to read.',
    avoidZh: '极小的圆形头像框，横向文字缩小后易显得局促，建议头像改用单独图标或印章版。',
    industriesEn: 'SaaS, Finance, Architecture, Coffee Shops',
    industriesZh: 'SaaS、金融咨询、建筑设计、精品咖啡',
  },
  badge: {
    titleEn: 'Emblem (Framed Badge)',
    titleZh: '徽章边框版式',
    taglineEn: 'Double-framed heritage seal that commands presence on packaging, apparel, and signage.',
    taglineZh: '双层精致线框包裹的徽章印记，自带品牌沉淀感，在包装、服饰与实体招牌上气场十足。',
    ratioEn: '4:3 Framed Seal',
    ratioZh: '4:3 规整徽章画框',
    whenEn: [
      'Luxury houses, artisanal roasters, craft studios, and curated retail labels.',
      'Stickers, hang tags, wax seals, tote bags, and embroidered merchandise.',
      'Overlaying onto textured photography where the frame protects legibility.',
    ],
    whenZh: [
      '轻奢时尚、精品烘焙、手作工坊与精选生活方式买手店。',
      '服装吊牌、封口贴纸、帆布托特包与刺绣徽章等实体文创周边。',
      '需要叠加在实景摄影背景上时，边框能有效界定视觉边界。',
    ],
    avoidEn: 'Tiny 16px favicons where thin double-border strokes can blur together.',
    avoidZh: '16px 极小网页图标场景，细双线边框容易糊成一片，建议小尺寸使用纯图形。',
    industriesEn: 'Luxury Fashion, E-Commerce, Hospitality, Heritage Brands',
    industriesZh: '轻奢时尚、精选电商、精品酒店、传承品牌',
  },
  monogram: {
    titleEn: 'Monogram (Initial Seal)',
    titleZh: '首字印章版式',
    taglineEn: 'Bold initial tile with an accent dot — turns your first letter or character into an instant icon.',
    taglineZh: '将品牌首字凝练为高辨识度方圆印章，配以灵动点缀色圆点，自带大厂与独立工作室气质。',
    ratioEn: '1:1 App Icon + Lockup',
    ratioZh: '天然适配 App 图标与品牌组合标',
    whenEn: [
      'Mobile apps and SaaS platforms needing an unmistakable square launcher icon.',
      'Chinese and English brands with a memorable first character (e.g. 星, 筑, M, A).',
      'Founders who want a clean, geometric mark without relying on literal objects.',
    ],
    whenZh: [
      '需要高辨识度方形桌面图标的移动 App、小程序与 SaaS 平台。',
      '首字极具记忆点的中英文品牌（如“星”“筑”“M”“A”等）。',
      '偏好抽象极简风格、不希望受限于具象物体的创业团队与设计机构。',
    ],
    avoidEn: 'Brands whose names start with a generic prefix shared by many competitors.',
    avoidZh: '若品牌首字在同行业中高度重复（如“新”“大”），建议改用独特几何图标增强区分度。',
    industriesEn: 'Tech Startups, Architecture, Venture Capital, Personal Brands',
    industriesZh: '科技初创、建筑空间、投资机构、个人工作室',
  },
  wordmark: {
    titleEn: 'Wordmark (Pure Typography)',
    titleZh: '纯粹字体版式',
    taglineEn: 'Icon-free typographic mastery accented by a minimalist underline bar — pure confidence.',
    taglineZh: '摒弃多余图形干扰，以考究字距与极简点缀线展现纯粹的字体美学与品牌自信。',
    ratioEn: 'Flexible Editorial Strip',
    ratioZh: '灵动画册与极简标题比例',
    whenEn: [
      'Distinctive, short brand names (2–4 Chinese characters or 4–10 Latin letters) that speak for themselves.',
      'Beauty, wellness, editorial media, and luxury labels inspired by iconic fashion houses.',
      'Clean packaging and minimalist websites where typography carries the entire identity.',
    ],
    whenZh: [
      '朗朗上口、极具辨识度的简短品牌名（2~4 个汉字或 4~10 个英文字母）。',
      '美妆护肤、疗愈美学、独立媒体与向经典高定致敬的时尚品牌。',
      '追求极致留白与纯粹高级感的包装设计与极简官网。',
    ],
    avoidEn: 'Very long multi-word company names that need a compact visual anchor.',
    avoidZh: '过长的多词公司全称，纯文字容易显得松散，建议搭配左侧图形锚定视觉。',
    industriesEn: 'Wellness, Beauty, Luxury Fashion, Media',
    industriesZh: '疗愈美学、美妆护肤、轻奢时尚、数字媒体',
  },
  split: {
    titleEn: 'Modern Split (Tile + Divider)',
    titleZh: '现代分栏版式',
    taglineEn: 'High-contrast icon tile separated from typography by a crisp vertical accent rule.',
    taglineZh: '色块图标方块与品牌文字以锐利垂直点缀线分隔，兼具秩序感与前沿数字产品张力。',
    ratioEn: '2.5:1 Digital Signature',
    ratioZh: '2.5:1 现代数字产品黄金比例',
    whenEn: [
      'AI products, developer tools, edtech platforms, and modern B2B brands.',
      'Presentations, product headers, and dark-mode landing pages where contrast shines.',
      'Teams that want the icon tile to double as a standalone app/social avatar.',
    ],
    whenZh: [
      'AI 产品、开发者工具、在线教育平台与前沿 B2B 科技公司。',
      '产品发布页、暗黑模式官网与科技感十足的融资路演材料。',
      '希望左侧圆角方块图标可直接独立提取作为 App 图标或公众号头像的团队。',
    ],
    avoidEn: 'Classical heritage or organic handmade brands seeking soft, unstructured warmth.',
    avoidZh: '偏重古典手作、自然随性调性的传统茶饮或手工烘焙品牌，可选上下居中或徽章版。',
    industriesEn: 'AI & Cloud, EdTech, SaaS, Digital Agencies',
    industriesZh: 'AI 云计算、在线教育、SaaS、数字创意机构',
  },
};

/* ==================== SHARED HELPERS ==================== */

function getIndustryLabel(industryId, tr) {
  const found = tr.industries.find((i) => i.id === industryId);
  return found ? found.label : industryId;
}

function renderL3Breadcrumb(categoryLabel, l2Slug, l2Title, l3Title, isZh) {
  return `
    <div class="l2-breadcrumb">
      <button class="l2-crumb-link" data-action="go-home" type="button">${isZh ? '首页' : 'Home'}</button>
      <span>/</span>
      <span>${categoryLabel}</span>
      <span>/</span>
      <button class="l2-crumb-link" data-page="${l2Slug}" type="button">${l2Title}</button>
      <span>/</span>
      <strong>${l3Title}</strong>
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

function renderLightDarkPair(logoConfig, isZh) {
  const lightVariant = {
    ...logoConfig,
    bgColor: '#FFFFFF',
    primaryColor: logoConfig.primaryColor?.toUpperCase() === '#FFFFFF' ? '#111827' : logoConfig.primaryColor,
  };
  const darkBg = isColorDark(logoConfig.bgColor) ? logoConfig.bgColor : '#0F172A';
  const darkVariant = {
    ...logoConfig,
    bgColor: darkBg,
    primaryColor: isColorDark(logoConfig.primaryColor) ? '#FFFFFF' : logoConfig.primaryColor,
  };

  return `
    <div class="l3-surface-grid">
      <div class="l3-surface-card">
        <div class="l3-surface-label">
          <span>${isZh ? '浅色画布表现 (Light Surface)' : 'Light Surface Preview'}</span>
          <span class="bk-pill">#FFFFFF</span>
        </div>
        <div class="l3-surface-stage">
          ${renderLogoSVG(lightVariant)}
        </div>
      </div>
      <div class="l3-surface-card">
        <div class="l3-surface-label">
          <span>${isZh ? '深色画布表现 (Dark Surface)' : 'Dark Surface Preview'}</span>
          <span class="bk-pill">${darkBg.toUpperCase()}</span>
        </div>
        <div class="l3-surface-stage">
          ${renderLogoSVG(darkVariant)}
        </div>
      </div>
    </div>
  `;
}

function renderSiblingSection(l2Slug, items, heading, isZh) {
  if (!items || items.length === 0) return '';
  return `
    <section class="section section-alt">
      <div class="container">
        <div class="section-header" style="margin-bottom:32px;">
          <span class="eyebrow">${isZh ? '继续探索相关专题' : 'EXPLORE RELATED'}</span>
          <h2 class="section-title" style="font-size:28px;">${heading}</h2>
        </div>
        <div class="l3-sibling-grid">
          ${items
            .map(
              (item) => `
            <button class="l3-sibling-card" data-l3-page="${l2Slug}/${item.slug}" type="button">
              ${item.thumb ? `<div class="l3-sibling-thumb">${item.thumb}</div>` : ''}
              <div class="l3-sibling-body">
                <strong>${item.title}</strong>
                <span>${item.desc}</span>
              </div>
            </button>`
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

/* ==================== EXPORT: LEVEL 3 LINK DIRECTORY ==================== */

export function getLevel3LinksFor(l2Slug, lang = 'en') {
  const isZh = lang === 'zh';

  switch (l2Slug) {
    case 'logo-ideas':
      return ALL_INSPIRATION_LOGOS.map((logo) => ({
        slug: logo.id,
        title: logo.companyName,
        desc: logo.slogan || logo.industry,
      }));

    case 'color-palettes':
      return Object.entries(PALETTE_DETAILS).map(([id, p]) => ({
        slug: id,
        title: isZh ? p.nameZh : p.nameEn,
        desc: isZh ? p.fitZh : p.fitEn,
      }));

    case 'font-pairings':
      return LOGO_FONTS.map((f) => {
        const meta = FONT_DETAILS[f.id] || FONT_DETAILS.jakarta;
        return {
          slug: f.id,
          title: isZh ? f.labelZh : f.labelEn,
          desc: isZh ? meta.bestForZh : meta.bestForEn,
        };
      });

    case 'industry-guides':
      return Object.values(INDUSTRY_PLAYBOOKS).map((g) => ({
        slug: g.id,
        title: isZh ? g.titleZh : g.titleEn,
        desc: isZh ? g.summaryZh : g.summaryEn,
      }));

    case 'logo-maker':
      return LAYOUT_TYPES.map((lay) => {
        const d = LAYOUT_DETAILS[lay] || LAYOUT_DETAILS['icon-top'];
        return {
          slug: lay,
          title: isZh ? d.titleZh : d.titleEn,
          desc: isZh ? d.taglineZh : d.taglineEn,
        };
      });

    default:
      return [];
  }
}

/* ==================== EXPORT: LEVEL 3 PAGE RENDERER ==================== */

export function renderLevel3Page(l2Slug, l3Slug, state, tr) {
  const isZh = state.lang === 'zh';
  const catProducts = tr.footer.products;
  const catInsp = tr.footer.inspiration;

  switch (l2Slug) {
    /* ---------- 1. LOGO CASE STUDY (logo-ideas/<id>) ---------- */
    case 'logo-ideas': {
      const logo = ALL_INSPIRATION_LOGOS.find((l) => l.id === l3Slug) || ALL_INSPIRATION_LOGOS[0];
      const font = getFontById(logo.fontId);
      const icon = getIconById(logo.iconId);
      const industryLabel = getIndustryLabel(logo.industry, tr);
      const layoutLabel = tr.gallery.layouts[logo.layout] || logo.layout;
      const colorSwatches = [
        { role: isZh ? '品牌主色' : 'Primary', hex: logo.primaryColor.toUpperCase() },
        { role: isZh ? '点缀亮色' : 'Accent', hex: logo.accentColor.toUpperCase() },
        { role: isZh ? '默认底色' : 'Background', hex: logo.bgColor.toUpperCase() },
      ];
      const primaryContrast = getContrastRatio(logo.primaryColor, logo.bgColor);
      const wcag = getWcagLevel(primaryContrast);

      const siblings = ALL_INSPIRATION_LOGOS.filter((l) => l.id !== logo.id)
        .sort((a, b) => (b.industry === logo.industry ? 1 : 0) - (a.industry === logo.industry ? 1 : 0))
        .slice(0, 6)
        .map((s) => ({
          slug: s.id,
          title: s.companyName,
          desc: `${getIndustryLabel(s.industry, tr)} · ${tr.gallery.layouts[s.layout] || s.layout}`,
          thumb: renderLogoSVG(s, { compact: true }),
        }));

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderL3Breadcrumb(catInsp, 'logo-ideas', isZh ? 'Logo 案例库' : 'Logo Ideas', logo.companyName, isZh)}
            <span class="eyebrow">${isZh ? `品牌案例深度解析 · ${industryLabel}` : `LOGO CASE STUDY · ${industryLabel.toUpperCase()}`}</span>
            <h1 class="l2-title">${logo.companyName}</h1>
            <p class="l2-subtitle">
              ${
                logo.slogan
                  ? `${logo.slogan} — `
                  : ''
              }${
                isZh
                  ? `结合「${layoutLabel}」版式、${font.labelZh}排版与 ${icon.nameZh} 矢量图形打造的 ${industryLabel} 品牌标志方案。`
                  : `Crafted with a ${layoutLabel} layout, ${font.labelEn} typography, and the ${icon.nameEn} vector mark for ${industryLabel}.`
              }
            </p>
            <div class="l3-hero-actions">
              <button class="btn btn-primary btn-lg" data-open-any-insp="${logo.id}" type="button">
                ${isZh ? '在编辑器中定制此 Logo →' : 'Customize in Editor →'}
              </button>
              <button class="btn btn-secondary btn-lg" data-page="logo-ideas" type="button">
                ← ${isZh ? '返回全部案例' : 'All Logo Ideas'}
              </button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header" style="margin-bottom:32px;">
              <span class="eyebrow">${isZh ? '双表面实时预览' : 'LIGHT & DARK SURFACES'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? '浅色与深色背景自适应表现' : 'Live Vector Preview on Light & Dark Surfaces'}</h2>
            </div>
            ${renderLightDarkPair(logo, isZh)}

            <div class="section-header" style="margin-top:56px; margin-bottom:28px;">
              <span class="eyebrow">${isZh ? '设计基因拆解' : 'DESIGN BREAKDOWN'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? '字体、版式、图形与色彩参数' : 'Typography, Layout, Symbol & Color System'}</h2>
            </div>

            <div class="l3-breakdown-grid">
              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '字体排版' : 'Typography'}</h4>
                  <span class="bk-pill">${font.id}</span>
                </div>
                <div class="l3-meta-list">
                  <div class="l3-meta-row">
                    <span>${isZh ? '精选字体' : 'Typeface'}</span>
                    <strong>${isZh ? font.labelZh : font.labelEn}</strong>
                  </div>
                  <div class="l3-meta-row">
                    <span>${isZh ? '字号 / 字距' : 'Size / Tracking'}</span>
                    <strong>${logo.fontSize}px · ${logo.letterSpacing}px</strong>
                  </div>
                  <div class="l3-meta-row">
                    <span>${isZh ? '字重 / 大小写' : 'Weight / Case'}</span>
                    <strong>${font.weight} · ${logo.uppercase ? 'UPPERCASE' : 'Mixed'}</strong>
                  </div>
                </div>
                <button class="btn btn-ghost" data-l3-page="font-pairings/${font.id}" type="button" style="margin-top:14px; padding:6px 0; font-size:13px;">
                  ${isZh ? '查看此字体详情 →' : 'Explore Font Specimen →'}
                </button>
              </div>

              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '版式与图形' : 'Layout & Symbol'}</h4>
                  <span class="bk-pill">${logo.layout}</span>
                </div>
                <div class="l3-meta-list">
                  <div class="l3-meta-row">
                    <span>${isZh ? '版式架构' : 'Layout'}</span>
                    <strong>${layoutLabel}</strong>
                  </div>
                  <div class="l3-meta-row">
                    <span>${isZh ? '品牌图形' : 'Symbol'}</span>
                    <strong>${logo.showSymbol ? (isZh ? icon.nameZh : icon.nameEn) : (isZh ? '纯粹字体标' : 'Wordmark Only')}</strong>
                  </div>
                  <div class="l3-meta-row">
                    <span>${isZh ? '对比度检测' : 'Contrast'}</span>
                    <strong>${primaryContrast.toFixed(1)}:1 (${wcag.label})</strong>
                  </div>
                </div>
                <button class="btn btn-ghost" data-l3-page="logo-maker/${logo.layout}" type="button" style="margin-top:14px; padding:6px 0; font-size:13px;">
                  ${isZh ? '深入了解此版式 →' : 'Layout Deep-Dive →'}
                </button>
              </div>

              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '点击复制 HEX 配色' : 'Color Specs (Click to Copy)'}</h4>
                  <span class="bk-pill">HEX</span>
                </div>
                <div class="l3-swatch-grid">
                  ${colorSwatches
                    .map(
                      (sw) => `
                    <button class="l3-swatch-tile" data-copy-hex="${sw.hex}" type="button">
                      <span class="l3-swatch-block" style="background:${sw.hex};"></span>
                      <span class="l3-swatch-info">
                        <strong>${sw.role}</strong>
                        <code>${sw.hex}</code>
                      </span>
                    </button>`
                    )
                    .join('')}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header" style="margin-bottom:32px;">
              <span class="eyebrow">${isZh ? '全场景品牌套件实时预览' : 'LIVE BRAND KIT PREVIEW'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? `${logo.companyName} 全套商业物料落地效果` : `See ${logo.companyName} across real-world Brand Kit assets`}</h2>
            </div>
            ${renderBrandKitHTML(logo, tr, state.lang)}
            <div style="text-align:center; margin-top:36px;">
              <button class="btn btn-primary btn-lg" data-open-any-insp="${logo.id}" type="button">
                ${isZh ? '基于此案例定制我的品牌 →' : 'Customize This Logo in Editor →'}
              </button>
            </div>
          </div>
        </section>

        ${renderSiblingSection(
          'logo-ideas',
          siblings,
          isZh ? '更多精选品牌 Logo 案例' : 'More Curated Logo Case Studies',
          isZh
        )}
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 2. COLOR SYSTEM DEEP-DIVE (color-palettes/<id>) ---------- */
    case 'color-palettes': {
      const palId = PALETTE_DETAILS[l3Slug] ? l3Slug : 'indigo';
      const detail = PALETTE_DETAILS[palId];
      const palFromTr = tr.palettes.find((p) => p.id === palId) || detail;
      const palName = palFromTr.name || (isZh ? detail.nameZh : detail.nameEn);

      const swatches = [
        { role: isZh ? '品牌主色 (30%)' : 'Primary (30%)', hex: detail.primary },
        { role: isZh ? '点缀亮色 (10%)' : 'Accent (10%)', hex: detail.accent },
        { role: isZh ? '深色底板 (60%)' : 'Dark Surface (60%)', hex: detail.darkBg },
        { role: isZh ? '浅色底板 (60%)' : 'Light Surface (60%)', hex: detail.bg },
        { role: isZh ? '柔和浅底 (Tint)' : 'Soft Tint', hex: detail.tint },
      ];

      const contrastPairs = [
        { label: isZh ? '主色文字 · 浅色背景' : 'Primary on Light', fg: detail.primary, bg: '#FFFFFF' },
        { label: isZh ? '纯白文字 · 主色按钮' : 'White on Primary', fg: '#FFFFFF', bg: detail.primary },
        { label: isZh ? '纯白文字 · 深色底板' : 'White on Dark Surface', fg: '#FFFFFF', bg: detail.darkBg },
        { label: isZh ? '点缀色 · 深色底板' : 'Accent on Dark Surface', fg: detail.accent, bg: detail.darkBg },
      ];

      const sampleBase = isZh
        ? { ...INSPIRATION_LOGOS[4], companyName: '筑境空间', slogan: 'BRAND COLOR SYSTEM' }
        : { ...INSPIRATION_LOGOS[0], companyName: 'Lumina Studio', slogan: 'BRAND COLOR SYSTEM' };
      const previewLogo = {
        ...sampleBase,
        primaryColor: detail.primary,
        accentColor: detail.accent,
        bgColor: detail.bg,
      };

      const usageList = isZh ? detail.usageZh : detail.usageEn;

      const siblings = tr.palettes
        .filter((p) => p.id !== palId)
        .slice(0, 6)
        .map((p) => {
          const m = PALETTE_DETAILS[p.id] || PALETTE_DETAILS.indigo;
          return {
            slug: p.id,
            title: p.name,
            desc: isZh ? m.fitZh : m.fitEn,
            thumb: `
              <div class="l2-palette-strip" style="height:64px;">
                <span style="background:${p.primary};"></span>
                <span style="background:${p.accent};"></span>
                <span style="background:${p.darkBg};"></span>
              </div>`,
          };
        });

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderL3Breadcrumb(catInsp, 'color-palettes', isZh ? '品牌配色方案' : 'Color Palettes', palName, isZh)}
            <span class="eyebrow">${isZh ? '色彩系统深度指南 · COLOR SYSTEM' : 'COLOR SYSTEM DEEP-DIVE'}</span>
            <h1 class="l2-title">${palName}</h1>
            <p class="l2-subtitle">${isZh ? detail.moodZh : detail.moodEn}</p>
            <div class="l3-hero-actions">
              <button class="btn btn-primary btn-lg" data-try-palette="${palId}" type="button">
                ${isZh ? '在编辑器中应用此配色 →' : 'Try This Palette in Editor →'}
              </button>
              <button class="btn btn-secondary btn-lg" data-page="color-palettes" type="button">
                ← ${isZh ? '返回全部配色' : 'All Color Palettes'}
              </button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header" style="margin-bottom:28px;">
              <span class="eyebrow">${isZh ? '标准色卡 · 点击复制 HEX' : 'CLICK-TO-COPY SWATCHES'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? '核心色彩值与角色定义' : 'Core Palette Swatches & Roles'}</h2>
            </div>
            <div class="l3-swatch-grid">
              ${swatches
                .map(
                  (sw) => `
                <button class="l3-swatch-tile" data-copy-hex="${sw.hex.toUpperCase()}" type="button">
                  <span class="l3-swatch-block" style="background:${sw.hex};"></span>
                  <span class="l3-swatch-info">
                    <strong>${sw.role}</strong>
                    <code>${sw.hex.toUpperCase()}</code>
                  </span>
                </button>`
                )
                .join('')}
            </div>

            <div class="bk-card" style="margin-top:36px;">
              <div class="bk-card-header">
                <h4>${isZh ? '60 / 30 / 10 黄金视觉比例分配' : '60 / 30 / 10 Brand & UI Usage Ratio'}</h4>
                <span class="bk-pill">${isZh ? `适用：${detail.fitZh}` : `Best for: ${detail.fitEn}`}</span>
              </div>
              <div class="l3-ratio-bar">
                <div class="l3-ratio-seg" style="width:60%; background:${detail.darkBg}; color:#FFFFFF;">60%</div>
                <div class="l3-ratio-seg" style="width:30%; background:${detail.primary}; color:${isColorDark(detail.primary) ? '#FFFFFF' : '#111827'};">30%</div>
                <div class="l3-ratio-seg" style="width:10%; background:${detail.accent}; color:${isColorDark(detail.accent) ? '#FFFFFF' : '#111827'};">10%</div>
              </div>
              <div class="l3-ratio-legend">
                ${usageList
                  .map(
                    (u) => `
                  <div>
                    <strong>${u.pct} · ${u.role}</strong>
                    <p>${u.desc}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="section-header" style="margin-top:56px; margin-bottom:28px;">
              <span class="eyebrow">${isZh ? 'WCAG 无障碍对比度检测' : 'ACCESSIBLE CONTRAST PAIRS'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? '可读性与屏幕对比度实测' : 'WCAG Contrast & Legibility Verification'}</h2>
            </div>
            <div class="l3-contrast-grid">
              ${contrastPairs
                .map((pair) => {
                  const ratio = getContrastRatio(pair.fg, pair.bg);
                  const badge = getWcagLevel(ratio);
                  return `
                    <div class="l3-contrast-card" style="background:${pair.bg}; color:${pair.fg};">
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:12px;">
                        <span style="font-size:12px; font-weight:700; opacity:0.85;">${pair.label}</span>
                        <span class="l3-contrast-badge ${badge.cls}">${ratio.toFixed(1)}:1 · ${badge.label}</span>
                      </div>
                      <div style="font-size:22px; font-weight:800; margin-bottom:6px;">
                        ${isZh ? '品牌标题示例 · Aa 永' : 'Brand Headline · Aa Bb'}
                      </div>
                      <div style="font-size:12px; opacity:0.8; font-family:'JetBrains Mono', monospace;">
                        FG ${pair.fg.toUpperCase()} / BG ${pair.bg.toUpperCase()}
                      </div>
                    </div>`;
                })
                .join('')}
            </div>

            <div class="section-header" style="margin-top:56px; margin-bottom:28px;">
              <span class="eyebrow">${isZh ? '实时 LOGO 配色预览' : 'LIVE LOGO PREVIEW'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? `使用「${palName}」渲染的标志效果` : `Live Logo Preview in ${palName}`}</h2>
            </div>
            ${renderLightDarkPair(previewLogo, isZh)}

            <div style="text-align:center; margin-top:32px;">
              <button class="btn btn-primary btn-lg" data-try-palette="${palId}" type="button">
                ${isZh ? `用「${palName}」设计我的 Logo →` : `Launch Editor with ${palName} →`}
              </button>
            </div>
          </div>
        </section>

        ${renderSiblingSection(
          'color-palettes',
          siblings,
          isZh ? '探索其他品牌配色方案' : 'Explore Other Brand Color Systems',
          isZh
        )}
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 3. TYPOGRAPHY SPECIMEN (font-pairings/<id>) ---------- */
    case 'font-pairings': {
      const font = getFontById(l3Slug);
      const meta = FONT_DETAILS[font.id] || FONT_DETAILS.jakarta;
      const fontTitle = isZh ? font.labelZh : font.labelEn;
      const pal = PALETTE_DETAILS[meta.samplePalette] || PALETTE_DETAILS.indigo;

      const scaleRows = [
        {
          role: isZh ? '标志展示 · Logo' : 'Logo Display',
          spec: `44px · Weight ${font.weight}`,
          size: 44,
          weight: font.weight,
          tracking: '0.02em',
          sample: isZh ? '筑境空间 · Lumina' : 'Lumina Studio · 印刻',
        },
        {
          role: isZh ? '主标题 · H1' : 'Heading H1',
          spec: `34px · Weight ${font.weight}`,
          size: 34,
          weight: font.weight,
          tracking: '-0.02em',
          sample: isZh ? '用好设计点亮品牌第一印象' : 'Build a brand people remember',
        },
        {
          role: isZh ? '副标题 · H2' : 'Subheading H2',
          spec: '24px · Weight 700',
          size: 24,
          weight: 700,
          tracking: '-0.01em',
          sample: isZh ? '中英双语排版比例自动微调' : 'Balanced bilingual typography at every scale',
        },
        {
          role: isZh ? '正文排版 · Body' : 'Body Copy',
          spec: '16px · Weight 400',
          size: 16,
          weight: 400,
          tracking: '0',
          sample: isZh
            ? '从名片、社媒头像到官网首屏，统一的字体层级让品牌在每一个触点都散发专业可信的质感。'
            : 'Consistent typographic hierarchy ensures your brand feels cohesive across websites, packaging, and social media.',
        },
        {
          role: isZh ? '口号微标 · Slogan' : 'Slogan / Caption',
          spec: `12px · Weight ${font.sloganWeight} · +2.4px`,
          size: 12,
          weight: font.sloganWeight,
          tracking: '0.2em',
          sample: isZh ? 'DESIGNED FOR MODERN BRANDS · 匠心智造' : 'DESIGNED FOR MODERN BRANDS · EST. 2026',
        },
      ];

      const sampleLogos = [
        {
          ...INSPIRATION_LOGOS[0],
          companyName: isZh ? '云途探索' : 'Lumina AI',
          slogan: 'INTELLIGENT DESIGN',
          fontId: font.id,
          layout: 'icon-top',
          primaryColor: pal.primary,
          accentColor: pal.accent,
          bgColor: pal.bg,
        },
        {
          ...INSPIRATION_LOGOS[2],
          companyName: isZh ? '青禾美学' : 'ATELIER',
          slogan: isZh ? '东方当代设计' : 'MODERN CRAFT',
          fontId: font.id,
          layout: 'badge',
          primaryColor: pal.primary,
          accentColor: pal.accent,
          bgColor: pal.darkBg,
        },
        {
          ...INSPIRATION_LOGOS[6],
          companyName: isZh ? '筑境空间' : 'MONOLITH',
          slogan: 'STUDIO ARCHIVE',
          fontId: font.id,
          layout: 'wordmark',
          showSymbol: false,
          primaryColor: pal.primary,
          accentColor: pal.accent,
          bgColor: '#FFFFFF',
        },
      ];

      const siblings = LOGO_FONTS.filter((f) => f.id !== font.id).map((f) => {
        const m = FONT_DETAILS[f.id] || FONT_DETAILS.jakarta;
        return {
          slug: f.id,
          title: isZh ? f.labelZh : f.labelEn,
          desc: isZh ? m.bestForZh : m.bestForEn,
          thumb: `<div style="font-family:${f.family}; font-weight:${f.weight}; font-size:24px; padding:14px 10px; text-align:center; background:var(--bg-alt); border-radius:10px;">Aa 永</div>`,
        };
      });

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderL3Breadcrumb(catInsp, 'font-pairings', isZh ? '中英字体搭配' : 'Font Pairings', fontTitle, isZh)}
            <span class="eyebrow">${isZh ? `双语字体样本 · ${font.id.toUpperCase()}` : `TYPOGRAPHY SPECIMEN · ${font.id.toUpperCase()}`}</span>
            <h1 class="l2-title" style="font-family:${font.family};">${fontTitle}</h1>
            <p class="l2-subtitle">${isZh ? meta.vibeZh : meta.vibeEn}</p>
            <div class="l3-hero-actions">
              <button class="btn btn-primary btn-lg" data-try-font="${font.id}" type="button">
                ${isZh ? '在编辑器中使用此字体 →' : 'Use This Font in Editor →'}
              </button>
              <button class="btn btn-secondary btn-lg" data-page="font-pairings" type="button">
                ← ${isZh ? '返回字体实验室' : 'All Font Pairings'}
              </button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header" style="margin-bottom:28px;">
              <span class="eyebrow">${isZh ? '双语字阶层级样本' : 'BILINGUAL TYPE SCALE'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? '从 Logo 展示到正文的完整排版比例' : 'Logo, H1, H2 & Body Specimen'}</h2>
            </div>

            <div class="bk-card">
              <div class="l3-type-scale">
                ${scaleRows
                  .map(
                    (row) => `
                  <div class="l3-type-row">
                    <div class="l3-type-meta">
                      <strong>${row.role}</strong>
                      <span>${row.spec}</span>
                    </div>
                    <div class="l3-type-sample" style="font-family:${font.family}; font-size:${row.size}px; font-weight:${row.weight}; letter-spacing:${row.tracking};">
                      ${row.sample}
                    </div>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="l3-playbook-grid" style="margin-top:32px;">
              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '中英混排与搭配建议' : 'CJK + Latin Pairing Notes'}</h4>
                  <span class="bk-pill">Bilingual Guide</span>
                </div>
                <ul class="check-list" style="margin-bottom:0;">
                  ${(isZh ? meta.notesZh : meta.notesEn)
                    .map((n) => `<li><span class="check-dot">✓</span><span>${n}</span></li>`)
                    .join('')}
                </ul>
              </div>

              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '推荐字体栈与适用场景' : 'Recommended Stack & Fit'}</h4>
                  <span class="bk-pill">CSS Stack</span>
                </div>
                <div class="l3-meta-list">
                  <div class="l3-meta-row">
                    <span>${isZh ? '英文推荐搭配' : 'Latin Pairing'}</span>
                    <strong>${meta.latinPair}</strong>
                  </div>
                  <div class="l3-meta-row">
                    <span>${isZh ? '中文推荐搭配' : 'CJK Pairing'}</span>
                    <strong>${meta.cjkPair}</strong>
                  </div>
                  <div class="l3-meta-row">
                    <span>${isZh ? '适用品牌行业' : 'Ideal Industries'}</span>
                    <strong>${isZh ? meta.bestForZh : meta.bestForEn}</strong>
                  </div>
                </div>
                <button class="btn btn-primary" data-try-font="${font.id}" type="button" style="width:100%; margin-top:20px;">
                  ${isZh ? `用「${fontTitle}」实时预览我的品牌 →` : `Try ${fontTitle} with My Brand →`}
                </button>
              </div>
            </div>

            <div class="section-header" style="margin-top:56px; margin-bottom:28px;">
              <span class="eyebrow">${isZh ? '真实标志应用示例' : 'LIVE SAMPLE LOGOS'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? `使用「${fontTitle}」生成的不同版式` : `Sample Logos Set in ${fontTitle}`}</h2>
            </div>
            <div class="logo-grid" style="grid-template-columns: repeat(3, 1fr);">
              ${sampleLogos
                .map(
                  (sample) => `
                <div class="l2-demo-card">
                  <div class="l2-demo-svg" data-try-font="${font.id}" style="cursor:pointer;">
                    ${renderLogoSVG(sample)}
                  </div>
                  <div class="l2-demo-foot">
                    <strong>${tr.gallery.layouts[sample.layout] || sample.layout}</strong>
                    <button class="btn btn-ghost" data-try-font="${font.id}" type="button" style="padding:6px 10px; font-size:12px;">
                      ${isZh ? '在编辑器中试用 →' : 'Try in Editor →'}
                    </button>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>

        ${renderSiblingSection(
          'font-pairings',
          siblings,
          isZh ? '对比其他品牌精选字体' : 'Explore Other Curated Typefaces',
          isZh
        )}
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 4. INDUSTRY BRAND PLAYBOOK (industry-guides/<id>) ---------- */
    case 'industry-guides': {
      const playbook = INDUSTRY_PLAYBOOKS[l3Slug] || INDUSTRY_PLAYBOOKS.tech;
      const indTitle = isZh ? playbook.titleZh : playbook.titleEn;
      const featuredLogo =
        ALL_INSPIRATION_LOGOS.find((l) => l.id === playbook.featuredLogoId) || ALL_INSPIRATION_LOGOS[0];
      const matchingLogos = ALL_INSPIRATION_LOGOS.filter((l) => l.industry === playbook.id);
      const displayLogos = matchingLogos.length > 0 ? matchingLogos : [featuredLogo];

      const recIcons = playbook.symbols.map((id) => getIconById(id));
      const recPalettes = playbook.palettes
        .map((id) => ({
          id,
          detail: PALETTE_DETAILS[id],
          trPal: tr.palettes.find((p) => p.id === id),
        }))
        .filter((x) => x.detail);
      const recFonts = playbook.fonts.map((id) => getFontById(id));

      const siblings = Object.values(INDUSTRY_PLAYBOOKS)
        .filter((g) => g.id !== playbook.id)
        .map((g) => {
          const thumbLogo = ALL_INSPIRATION_LOGOS.find((l) => l.id === g.featuredLogoId) || ALL_INSPIRATION_LOGOS[0];
          return {
            slug: g.id,
            title: isZh ? g.titleZh : g.titleEn,
            desc: isZh ? g.summaryZh : g.summaryEn,
            thumb: renderLogoSVG(thumbLogo, { compact: true }),
          };
        });

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderL3Breadcrumb(catInsp, 'industry-guides', isZh ? '行业视觉指南' : 'Industry Guides', indTitle, isZh)}
            <span class="eyebrow">${isZh ? '行业品牌视觉手册 · BRAND PLAYBOOK' : 'INDUSTRY BRAND PLAYBOOK'}</span>
            <h1 class="l2-title">${indTitle}</h1>
            <p class="l2-subtitle">${isZh ? playbook.summaryZh : playbook.summaryEn}</p>
            <div class="l3-hero-actions">
              <button class="btn btn-primary btn-lg" data-start-industry="${playbook.id}" type="button">
                ${isZh ? '按此行业启动 AI 向导 →' : 'Start Wizard for This Industry →'}
              </button>
              <button class="btn btn-secondary btn-lg" data-page="industry-guides" type="button">
                ← ${isZh ? '返回全部行业指南' : 'All Industry Guides'}
              </button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="l3-playbook-grid">
              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '推荐图形符号库' : 'Recommended Brand Symbols'}</h4>
                  <span class="bk-pill">${recIcons.length} ${isZh ? '款矢量图形' : 'Vectors'}</span>
                </div>
                <div class="l3-symbol-grid">
                  ${recIcons
                    .map(
                      (ic) => `
                    <div class="l3-symbol-card">
                      <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
                        ${ic.render(featuredLogo.primaryColor, featuredLogo.accentColor)}
                      </svg>
                      <span>${isZh ? ic.nameZh : ic.nameEn}</span>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>

              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '行业视觉设计法则' : 'Key Design Principles'}</h4>
                  <span class="bk-pill">Playbook</span>
                </div>
                <ul class="check-list" style="margin-bottom:0;">
                  ${(isZh ? playbook.tipsZh : playbook.tipsEn)
                    .map((tip) => `<li><span class="check-dot">✓</span><span>${tip}</span></li>`)
                    .join('')}
                </ul>
              </div>
            </div>

            <div class="section-header" style="margin-top:52px; margin-bottom:24px;">
              <span class="eyebrow">${isZh ? '推荐配色与字体组合' : 'RECOMMENDED PALETTES & FONTS'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? '经过验证的色彩与字体公式' : 'Proven Color & Typography Formulas'}</h2>
            </div>

            <div class="l2-palette-grid">
              ${recPalettes
                .map(({ id, detail, trPal }) => {
                  const name = trPal ? trPal.name : (isZh ? detail.nameZh : detail.nameEn);
                  return `
                    <div class="bk-card">
                      <div class="l2-palette-strip">
                        <button class="l2-strip-seg" style="background:${detail.primary};" data-copy-hex="${detail.primary}" type="button">
                          <span>${detail.primary}</span>
                        </button>
                        <button class="l2-strip-seg" style="background:${detail.accent};" data-copy-hex="${detail.accent}" type="button">
                          <span>${detail.accent}</span>
                        </button>
                        <button class="l2-strip-seg" style="background:${detail.darkBg};" data-copy-hex="${detail.darkBg}" type="button">
                          <span>${detail.darkBg}</span>
                        </button>
                      </div>
                      <h3 style="margin:14px 0 6px; font-size:17px;">${name}</h3>
                      <p style="margin:0 0 14px; font-size:13px; color:var(--ink-secondary);">${isZh ? detail.moodZh : detail.moodEn}</p>
                      <button class="btn btn-secondary" data-l3-page="color-palettes/${id}" type="button" style="width:100%;">
                        ${isZh ? '查看完整色彩指南 →' : 'View Color Deep-Dive →'}
                      </button>
                    </div>`;
                })
                .join('')}
            </div>

            <div class="l2-palette-grid" style="margin-top:22px;">
              ${recFonts
                .map((f) => {
                  const fm = FONT_DETAILS[f.id] || FONT_DETAILS.jakarta;
                  return `
                    <div class="bk-card">
                      <div class="bk-card-header">
                        <h4>${isZh ? f.labelZh : f.labelEn}</h4>
                        <span class="bk-pill">${f.id}</span>
                      </div>
                      <div class="l2-font-specimen" style="font-family:${f.family}; font-weight:${f.weight};">
                        ${featuredLogo.companyName}
                      </div>
                      <p style="margin:0 0 14px; font-size:13px; color:var(--ink-secondary);">${isZh ? fm.vibeZh : fm.vibeEn}</p>
                      <button class="btn btn-secondary" data-l3-page="font-pairings/${f.id}" type="button" style="width:100%;">
                        ${isZh ? '查看字体样本 →' : 'View Font Specimen →'}
                      </button>
                    </div>`;
                })
                .join('')}
            </div>

            <div class="section-header" style="margin-top:56px; margin-bottom:24px;">
              <span class="eyebrow">${isZh ? '同行业精选案例' : 'MATCHING SAMPLE LOGOS'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? `${indTitle} 标志灵感` : `Sample Logos for ${indTitle}`}</h2>
            </div>
            <div class="logo-grid" style="grid-template-columns: repeat(${Math.min(3, Math.max(2, displayLogos.length))}, 1fr);">
              ${displayLogos
                .map(
                  (logo) => `
                <div class="l2-demo-card">
                  <div class="l2-demo-svg" data-l3-page="logo-ideas/${logo.id}" style="cursor:pointer;">
                    ${renderLogoSVG(logo)}
                  </div>
                  <div class="l2-demo-foot">
                    <strong>${logo.companyName}</strong>
                    <button class="btn btn-ghost" data-open-any-insp="${logo.id}" type="button" style="padding:6px 10px; font-size:12px;">
                      ${isZh ? '编辑此案例 →' : 'Edit Logo →'}
                    </button>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </section>

        <section class="section section-alt">
          <div class="container">
            <div class="section-header" style="margin-bottom:32px;">
              <span class="eyebrow">${isZh ? '行业品牌套件示范' : 'INDUSTRY BRAND KIT PREVIEW'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? `看看 ${indTitle} 品牌如何一键延展全套物料` : `Full Brand Kit Preview for ${indTitle}`}</h2>
            </div>
            ${renderBrandKitHTML(featuredLogo, tr, state.lang)}
            <div style="text-align:center; margin-top:36px;">
              <button class="btn btn-primary btn-lg" data-start-industry="${playbook.id}" type="button">
                ${isZh ? `立即为我的${indTitle}品牌生成 Logo →` : `Generate My ${indTitle} Logo →`}
              </button>
            </div>
          </div>
        </section>

        ${renderSiblingSection(
          'industry-guides',
          siblings,
          isZh ? '浏览更多行业品牌手册' : 'Explore Other Industry Playbooks',
          isZh
        )}
        ${renderBottomPageCta(tr)}
      `;
    }

    /* ---------- 5. LAYOUT ARCHETYPE DEEP-DIVE (logo-maker/<lay>) ---------- */
    case 'logo-maker': {
      const lay = LAYOUT_TYPES.includes(l3Slug) ? l3Slug : 'icon-top';
      const detail = LAYOUT_DETAILS[lay] || LAYOUT_DETAILS['icon-top'];
      const layTitle = isZh ? detail.titleZh : detail.titleEn;

      const samplePrimary = isZh
        ? {
            ...INSPIRATION_LOGOS[4],
            companyName: '筑境空间',
            slogan: 'AI BRAND ENGINE',
            layout: lay,
            showSymbol: lay !== 'wordmark',
          }
        : {
            ...INSPIRATION_LOGOS[0],
            companyName: 'Lumina AI',
            slogan: 'AI BRAND ENGINE',
            layout: lay,
            showSymbol: lay !== 'wordmark',
          };

      const sampleSecondary = isZh
        ? {
            ...INSPIRATION_LOGOS[1],
            companyName: '青禾茶室',
            slogan: '东方草木 · 慢品时光',
            layout: lay,
            showSymbol: lay !== 'wordmark',
          }
        : {
            ...INSPIRATION_LOGOS[3],
            companyName: 'Nova Coffee',
            slogan: 'SMALL BATCH ROASTERS',
            layout: lay,
            showSymbol: lay !== 'wordmark',
          };

      const siblings = LAYOUT_TYPES.filter((x) => x !== lay).map((x) => {
        const d = LAYOUT_DETAILS[x] || LAYOUT_DETAILS['icon-top'];
        return {
          slug: x,
          title: isZh ? d.titleZh : d.titleEn,
          desc: isZh ? d.taglineZh : d.taglineEn,
          thumb: renderLogoSVG({ ...samplePrimary, layout: x, showSymbol: x !== 'wordmark' }, { compact: true }),
        };
      });

      return `
        <section class="l2-hero">
          <div class="container">
            ${renderL3Breadcrumb(catProducts, 'logo-maker', isZh ? 'AI Logo 制作' : 'Logo Maker', layTitle, isZh)}
            <span class="eyebrow">${isZh ? `版式架构深度解析 · ${lay.toUpperCase()}` : `LAYOUT DEEP-DIVE · ${lay.toUpperCase()}`}</span>
            <h1 class="l2-title">${layTitle}</h1>
            <p class="l2-subtitle">${isZh ? detail.taglineZh : detail.taglineEn}</p>
            <div class="l3-hero-actions">
              <button class="btn btn-primary btn-lg" data-open-custom-layout="${lay}" type="button">
                ${isZh ? '在编辑器中试用此版式 →' : 'Try This Layout in Editor →'}
              </button>
              <button class="btn btn-secondary btn-lg" data-page="logo-maker" type="button">
                ← ${isZh ? '返回全部版式' : 'All Layout Archetypes'}
              </button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="container">
            <div class="section-header" style="margin-bottom:28px;">
              <span class="eyebrow">${isZh ? '浅色与深色实时示例' : 'LIVE LIGHT & DARK EXAMPLES'}</span>
              <h2 class="section-title" style="font-size:28px;">${isZh ? `「${layTitle}」在真实品牌上的视觉表现` : `${layTitle} on Light & Dark Surfaces`}</h2>
            </div>
            ${renderLightDarkPair(samplePrimary, isZh)}

            <div class="l3-playbook-grid" style="margin-top:36px;">
              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '何时最适合使用此版式？' : 'When to Use This Layout'}</h4>
                  <span class="bk-pill">${isZh ? detail.ratioZh : detail.ratioEn}</span>
                </div>
                <ul class="check-list" style="margin-bottom:0;">
                  ${(isZh ? detail.whenZh : detail.whenEn)
                    .map((item) => `<li><span class="check-dot">✓</span><span>${item}</span></li>`)
                    .join('')}
                </ul>
              </div>

              <div class="bk-card">
                <div class="bk-card-header">
                  <h4>${isZh ? '避坑提示与适配行业' : 'Placement Notes & Best Fit'}</h4>
                  <span class="bk-pill">Pro Tips</span>
                </div>
                <div class="l2-rules-list">
                  <div class="l2-rule-item no">
                    <span class="l2-rule-icon">!</span>
                    <div>
                      <strong>${isZh ? '谨慎使用场景' : 'Watch Out For'}</strong>
                      <p>${isZh ? detail.avoidZh : detail.avoidEn}</p>
                    </div>
                  </div>
                  <div class="l2-rule-item ok">
                    <span class="l2-rule-icon">✓</span>
                    <div>
                      <strong>${isZh ? '高频适用行业' : 'Top Industries'}</strong>
                      <p>${isZh ? detail.industriesZh : detail.industriesEn}</p>
                    </div>
                  </div>
                </div>
                <button class="btn btn-primary" data-open-custom-layout="${lay}" type="button" style="width:100%; margin-top:20px;">
                  ${isZh ? `立即用「${layTitle}」定制 Logo →` : `Open Editor with ${layTitle} →`}
                </button>
              </div>
            </div>

            <div class="section-header" style="margin-top:52px; margin-bottom:24px;">
              <span class="eyebrow">${isZh ? '跨行业风格延展' : 'CROSS-INDUSTRY VARIATION'}</span>
              <h2 class="section-title" style="font-size:26px;">${isZh ? '同一版式在不同行业气质下的表现' : 'Same Layout, Different Brand Personality'}</h2>
            </div>
            ${renderLightDarkPair(sampleSecondary, isZh)}
          </div>
        </section>

        ${renderSiblingSection(
          'logo-maker',
          siblings,
          isZh ? '探索其余 5 大专业版式' : 'Explore the Other 5 Layout Archetypes',
          isZh
        )}
        ${renderBottomPageCta(tr)}
      `;
    }

    default:
      return '';
  }
}
