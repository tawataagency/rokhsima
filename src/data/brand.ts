export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentPink: string;
  accentGold: string;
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
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'rokhsima',
  persianName: 'رخ سیما',
  latinName: 'Rokhsima',
  domainTitle: 'لوازم آرایشی، تجهیزات و متریال کاشت ناخن',
  slogan: 'زیبایی حرفه‌ای، از صفر تا صد میز ناخن',
  description:
    'پیش‌نمایش فروشگاه اینترنتی رخ سیما برای معرفی تجهیزات برقی سالنی، لاک ژل، ژل و پلی‌ژل، پودر و لیکوئید، ابزار مانیکور و مواد آماده‌سازی و طراحی ناخن ویژه ناخنکارها، سالن‌های زیبایی و هنرجوها.',
  previewNotice: 'پیشنمایش طراحی؛ محصولات، قیمتها، موجودی و مشخصات نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/723613176_17975527386020248_8957504603781295668_n_03ca2a3b.jpg`,
  palette: {
    primary: '#c83b75',
    primaryHover: '#b02f65',
    primarySoft: 'rgba(200, 59, 117, 0.12)',
    secondary: '#3d6318',
    accentPink: '#fbd2e9',
    accentGold: '#d4a12a',
    background: '#fff7fb',
    surface: '#ffffff',
    surfaceAlt: '#fdebf4',
    text: '#281922',
    muted: '#755868',
    border: '#f3cfe2',
    dark: '#852b56',
    darkElevated: '#c83b75',
  },
  searchKeywords: [
    'دستگاه UV/LED',
    'سوهان برقی',
    'لاک ژل',
    'پلی‌ژل',
    'رابر بیس',
    'نیپر مانیکور',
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
  root.style.setProperty('--brand-accent-pink', palette.accentPink);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
