export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'vishe_collection',
  persianName: 'ویشه کالکشن',
  latinName: 'VISHE COLLECTION',
  domainTitle: 'جوراب‌های خاص، فانتزی و پینترستی',
  slogan: 'استایل، از جزئیات شروع می‌شود',
  description:
    'پیش‌نمایش فروشگاه اینترنتی ویشه کالکشن برای نمایش انواع جوراب‌های خاص، فانتزی، پینترستی و ترند با تمرکز بر طرح‌های خلاقانه، رنگ‌بندی متنوع، راحتی و تکمیل استایل روزمره و هدیه‌های جذاب.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/844148927_18123851986807757_2136121085540069104_n_901ccfbd.jpg`,
  palette: {
    primary: '#7f5549',
    primaryHover: '#684339',
    primarySoft: 'rgba(127, 85, 73, 0.1)',
    secondary: '#4f6d5a',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f2ede7',
    text: '#1f1d1b',
    muted: '#6e6760',
    border: '#e5ddd5',
    dark: '#23201e',
    darkElevated: '#2f2b28',
  },
  searchKeywords: [
    'جوراب پینترستی',
    'توری و گیپور',
    'جوراب فانتزی',
    'بافت زمستانی',
    'پک هدیه',
    'اسپرت راه‌راه',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
