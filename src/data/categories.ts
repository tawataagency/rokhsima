export type CategoryId =
  | 'all'
  | 'electrical'
  | 'gel-polygel'
  | 'powder-liquid'
  | 'gel-polish'
  | 'manicure-tools'
  | 'tips-formers'
  | 'prep-liquids'
  | 'nail-design';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام تجهیزات و متریال کاشت ناخن در پیش‌نمایش فروشگاه رخ سیما',
  },
  {
    id: 'electrical',
    title: 'دستگاه و تجهیزات برقی',
    shortTitle: 'تجهیزات برقی',
    description: 'دستگاه خشک‌کن UV/LED، سوهان برقی سالنی و تجهیزات میز کار',
  },
  {
    id: 'gel-polygel',
    title: 'ژل و پلی‌ژل',
    shortTitle: 'ژل و پلی‌ژل',
    description: 'پلی‌ژل کاشت، بیلدر ژل کاسه‌ای، رابر بیس و تاپ کات بدون نوچ',
  },
  {
    id: 'powder-liquid',
    title: 'پودر و لیکوئید',
    shortTitle: 'پودر و لیکوئید',
    description: 'پودر اکریلیک فوق‌ریزدانه و لیکوئید کم‌بو برای کاشت پودر',
  },
  {
    id: 'gel-polish',
    title: 'لاک ژل',
    shortTitle: 'لاک ژل',
    description: 'لاک ژل‌های رنگی با پیگمنت بالا، طیف نود، مخملی و شاین',
  },
  {
    id: 'manicure-tools',
    title: 'ابزار مانیکور',
    shortTitle: 'ابزار مانیکور',
    description: 'نیپر استیل ضدزنگ، سرسوهان الماسه و سرامیکی و قلم کاشت',
  },
  {
    id: 'tips-formers',
    title: 'تیپ و فرمر',
    shortTitle: 'تیپ و فرمر',
    description: 'تیپ‌های سافت ژل انعطاف‌پذیر و فرمرهای پروانه‌ای کاشت',
  },
  {
    id: 'prep-liquids',
    title: 'مواد آماده‌سازی ناخن',
    shortTitle: 'آماده‌سازی',
    description: 'دهیدراتور، پرایمر غیراسیدی و روغن تقویت‌کننده کوتیکول',
  },
  {
    id: 'nail-design',
    title: 'دیزاین و اکسسوری ناخن',
    shortTitle: 'دیزاین و اکسسوری',
    description: 'پودر کروم آینه‌ای، نگین طراحی و اکسسوری‌های تزیینی ناخن',
  },
];
