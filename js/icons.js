// 24 hand-crafted geometric SVG brand symbols (viewBox="0 0 64 64")
// Each returns inner SVG markup using primary (p) and accent (a) colors.

export const BRAND_ICONS = [
  {
    id: 'spark',
    category: 'tech',
    nameEn: 'AI Spark',
    nameZh: '星芒灵感',
    render: (p, a) => `
      <path d="M32 6 C34 22 42 30 58 32 C42 34 34 42 32 58 C30 42 22 34 6 32 C22 30 30 22 32 6 Z" fill="${p}"/>
      <circle cx="49" cy="15" r="4.5" fill="${a}"/>
    `,
  },
  {
    id: 'prism',
    category: 'geometric',
    nameEn: 'Hex Prism',
    nameZh: '六边棱镜',
    render: (p, a) => `
      <polygon points="32,6 55,19 55,45 32,58 9,45 9,19" fill="none" stroke="${p}" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="32,16 46,24 46,40 32,48 18,40 18,24" fill="${a}" opacity="0.9"/>
      <path d="M32 6 L32 32 L55 45 M32 32 L9 45" stroke="${p}" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'infinity-loop',
    category: 'tech',
    nameEn: 'Orbit Node',
    nameZh: '轨道节点',
    render: (p, a) => `
      <circle cx="32" cy="32" r="22" fill="none" stroke="${p}" stroke-width="4.5" stroke-dasharray="95 25" stroke-linecap="round"/>
      <circle cx="32" cy="32" r="10" fill="${p}"/>
      <circle cx="49" cy="17" r="5.5" fill="${a}"/>
    `,
  },
  {
    id: 'leaf-twin',
    category: 'nature',
    nameEn: 'Botanical Leaf',
    nameZh: '青禾双叶',
    render: (p, a) => `
      <path d="M14 48 C14 24 30 12 52 12 C52 34 38 48 14 48 Z" fill="${p}"/>
      <path d="M14 48 C24 38 35 28 46 18" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
      <path d="M16 44 C10 34 12 22 22 14 C24 24 22 34 16 44 Z" fill="${a}"/>
    `,
  },
  {
    id: 'mountain',
    category: 'explore',
    nameEn: 'Alpine Peak',
    nameZh: '山野双峰',
    render: (p, a) => `
      <path d="M6 50 L26 16 L40 38 L46 28 L58 50 Z" fill="${p}" stroke-linejoin="round"/>
      <polygon points="26,16 19,28 26,25 33,28" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="48" cy="16" r="6" fill="${a}"/>
    `,
  },
  {
    id: 'diamond',
    category: 'luxury',
    nameEn: 'Facet Diamond',
    nameZh: '切面菱钻',
    render: (p, a) => `
      <polygon points="18,12 46,12 58,26 32,56 6,26" fill="${p}"/>
      <polygon points="18,12 46,12 32,26" fill="${a}" opacity="0.85"/>
      <polyline points="6,26 58,26" stroke="#FFFFFF" stroke-width="2.2" opacity="0.6"/>
      <polyline points="18,12 23,26 32,56 41,26 46,12" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.5"/>
    `,
  },
  {
    id: 'coffee-cup',
    category: 'food',
    nameEn: 'Artisan Cup',
    nameZh: '精品咖啡',
    render: (p, a) => `
      <path d="M14 26 H44 V42 C44 50 38 54 29 54 C20 54 14 50 14 42 Z" fill="${p}"/>
      <path d="M44 30 H50 C54 30 56 33 56 36 C56 40 54 43 50 43 H44" fill="none" stroke="${p}" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 19 C22 14 26 14 26 10 M32 19 C32 14 36 14 36 10" fill="none" stroke="${a}" stroke-width="3.5" stroke-linecap="round"/>
    `,
  },
  {
    id: 'cube',
    category: 'geometric',
    nameEn: 'Isometric Cube',
    nameZh: '立体方块',
    render: (p, a) => `
      <polygon points="32,8 54,20 32,32 10,20" fill="${a}"/>
      <polygon points="10,20 32,32 32,56 10,44" fill="${p}"/>
      <polygon points="54,20 32,32 32,56 54,44" fill="${p}" opacity="0.72"/>
    `,
  },
  {
    id: 'crown',
    category: 'luxury',
    nameEn: 'Royal Crown',
    nameZh: '尊享皇冠',
    render: (p, a) => `
      <path d="M10 46 L14 20 L26 32 L32 14 L38 32 L50 20 L54 46 Z" fill="${p}" stroke-linejoin="round"/>
      <rect x="12" y="49" width="40" height="5" rx="2.5" fill="${a}"/>
      <circle cx="32" cy="11" r="3.5" fill="${a}"/>
    `,
  },
  {
    id: 'wave',
    category: 'nature',
    nameEn: 'Flow Wave',
    nameZh: '流光波纹',
    render: (p, a) => `
      <path d="M8 26 C18 14 28 14 36 24 C44 34 52 34 58 24" fill="none" stroke="${p}" stroke-width="6" stroke-linecap="round"/>
      <path d="M8 40 C18 28 28 28 36 38 C44 48 52 48 58 38" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round"/>
    `,
  },
  {
    id: 'compass',
    category: 'explore',
    nameEn: 'North Star',
    nameZh: '探索罗盘',
    render: (p, a) => `
      <circle cx="32" cy="32" r="24" fill="none" stroke="${p}" stroke-width="4"/>
      <polygon points="32,12 39,32 32,29 25,32" fill="${a}"/>
      <polygon points="32,52 39,32 32,35 25,32" fill="${p}"/>
      <circle cx="32" cy="32" r="3" fill="#FFFFFF"/>
    `,
  },
  {
    id: 'bolt',
    category: 'tech',
    nameEn: 'Velocity Bolt',
    nameZh: '极速闪电',
    render: (p, a) => `
      <polygon points="36,6 14,35 30,35 26,58 50,27 34,27" fill="${p}"/>
      <circle cx="48" cy="14" r="5" fill="${a}"/>
    `,
  },
  {
    id: 'arch',
    category: 'geometric',
    nameEn: 'Minimal Arch',
    nameZh: '极简拱门',
    render: (p, a) => `
      <path d="M14 54 V30 C14 19 22 11 32 11 C42 11 50 19 50 30 V54" fill="none" stroke="${p}" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M24 54 V33 C24 27 27.5 23 32 23 C36.5 23 40 27 40 33 V54" fill="${a}"/>
    `,
  },
  {
    id: 'lotus',
    category: 'nature',
    nameEn: 'Zen Lotus',
    nameZh: '禅意莲华',
    render: (p, a) => `
      <path d="M32 12 C40 22 40 38 32 48 C24 38 24 22 32 12 Z" fill="${p}"/>
      <path d="M32 48 C18 46 10 34 12 22 C22 26 28 36 32 48 Z" fill="${a}" opacity="0.9"/>
      <path d="M32 48 C46 46 54 34 52 22 C42 26 36 36 32 48 Z" fill="${a}" opacity="0.9"/>
      <rect x="20" y="52" width="24" height="3.5" rx="1.75" fill="${p}"/>
    `,
  },
  {
    id: 'shield',
    category: 'luxury',
    nameEn: 'Trust Shield',
    nameZh: '信赖盾牌',
    render: (p, a) => `
      <path d="M32 8 L52 16 V32 C52 45 43 53 32 57 C21 53 12 45 12 32 V16 Z" fill="${p}"/>
      <path d="M23 32 L29 38 L42 24" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    `,
  },
  {
    id: 'rings',
    category: 'geometric',
    nameEn: 'Interlock Rings',
    nameZh: '双环相扣',
    render: (p, a) => `
      <circle cx="24" cy="32" r="15" fill="none" stroke="${p}" stroke-width="5.5"/>
      <circle cx="40" cy="32" r="15" fill="none" stroke="${a}" stroke-width="5.5"/>
    `,
  },
  {
    id: 'sun-rise',
    category: 'food',
    nameEn: 'Morning Sun',
    nameZh: '晨曦暖阳',
    render: (p, a) => `
      <path d="M12 44 A20 20 0 0 1 52 44 Z" fill="${a}"/>
      <line x1="8" y1="48" x2="56" y2="48" stroke="${p}" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="18" y1="55" x2="46" y2="55" stroke="${p}" stroke-width="3.5" stroke-linecap="round" opacity="0.6"/>
      <line x1="32" y1="10" x2="32" y2="18" stroke="${p}" stroke-width="4" stroke-linecap="round"/>
      <line x1="14" y1="18" x2="20" y2="23" stroke="${p}" stroke-width="4" stroke-linecap="round"/>
      <line x1="50" y1="18" x2="44" y2="23" stroke="${p}" stroke-width="4" stroke-linecap="round"/>
    `,
  },
  {
    id: 'layers',
    category: 'tech',
    nameEn: 'Stack Layers',
    nameZh: '数字层叠',
    render: (p, a) => `
      <polygon points="32,10 56,22 32,34 8,22" fill="${p}"/>
      <polyline points="8,33 32,45 56,33" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="8,44 32,56 56,44" fill="none" stroke="${p}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
    `,
  },
  {
    id: 'flame',
    category: 'food',
    nameEn: 'Craft Flame',
    nameZh: '匠心焰火',
    render: (p, a) => `
      <path d="M34 8 C46 20 50 30 48 42 C46 51 39 56 32 56 C22 56 16 49 16 39 C16 30 22 23 26 19 C26 25 29 28 31 28 C29 20 31 13 34 8 Z" fill="${p}"/>
      <path d="M32 33 C37 38 39 44 36 49 C34 52 30 52 28 49 C25 45 27 38 32 33 Z" fill="${a}"/>
    `,
  },
  {
    id: 'wing',
    category: 'explore',
    nameEn: 'Aero Wing',
    nameZh: '翱翔羽翼',
    render: (p, a) => `
      <path d="M10 46 C18 20 38 12 56 14 C48 26 42 34 26 42 Z" fill="${p}"/>
      <path d="M18 52 C28 38 40 32 54 30 C46 42 36 50 18 52 Z" fill="${a}"/>
    `,
  },
];

export function getIconById(id) {
  return BRAND_ICONS.find((i) => i.id === id) || BRAND_ICONS[0];
}
