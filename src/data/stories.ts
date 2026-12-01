import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'lamp'
  | 'drill'
  | 'layers'
  | 'droplet'
  | 'scissors'
  | 'beaker'
  | 'gem';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-gel-polish',
    title: 'لاک ژل رنگی',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-gel-1',
        headline: 'طیف رنگ‌های پرطرفدار Velvet Shine',
        caption: 'از نود شیری و صورتی رز تا زرشکی مخملی و سبز زیتونی با پوشانندگی یکدست.',
        accentLabel: 'کالکشن لاک ژل',
        targetProductId: 'rokhsima-gel-polish-velvet',
        gradientClass: 'from-[#281620] via-[#512035] to-[#22291e]',
      },
      {
        id: 'st-gel-2',
        headline: 'انتخاب کد رنگ در صفحه محصول',
        caption: 'کد رنگ، حجم ۱۵ میل و وضعیت موجودی نمونه هر رنگ به‌صورت شفاف قابل بررسی است.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'rokhsima-gel-polish-velvet',
        gradientClass: 'from-[#22291e] via-[#344e1a] to-[#1f241d]',
      },
    ],
  },
  {
    id: 'story-uv-lamp',
    title: 'دستگاه UV/LED',
    icon: 'lamp',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-uv-1',
        headline: 'خشک‌کن دوگانه SalonPro 120W',
        caption: 'طراحی ارگونومیک با کفه‌ی مگنتی جداشونده برای خدمات دست و پا در سالن‌های زیبایی.',
        accentLabel: 'تجهیزات برقی',
        targetProductId: 'rokhsima-uv-lamp-s9',
        gradientClass: 'from-[#1f261b] via-[#334f19] to-[#22291e]',
      },
    ],
  },
  {
    id: 'story-nail-drill',
    title: 'سوهان برقی',
    icon: 'drill',
    slides: [
      {
        id: 'st-drill-1',
        headline: 'سوهان برقی ProDrill 45,000 RPM',
        caption: 'هندپیس کم‌لرزش با چرخش چپ‌گرد و راست‌گرد مناسب مانیکور روسی و فرم‌دهی کاشت.',
        accentLabel: 'تجهیز میز ناخن',
        targetProductId: 'rokhsima-nail-drill-m45',
        gradientClass: 'from-[#20271d] via-[#2d3d23] to-[#3c2732]',
      },
    ],
  },
  {
    id: 'story-polygel',
    title: 'پلی‌ژل کاشت',
    icon: 'layers',
    slides: [
      {
        id: 'st-poly-1',
        headline: 'پلی‌ژل Natural Sculpt وزن ۶۰ گرم',
        caption: 'بافت منسجم و بدون شره، مناسب کار با قالب دوال و فرمر برای ناخنکارها و هنرجوها.',
        accentLabel: 'مواد کاشت ژل',
        targetProductId: 'rokhsima-polygel-builder',
        gradientClass: 'from-[#2d2127] via-[#543242] to-[#22291e]',
      },
    ],
  },
  {
    id: 'story-base-top',
    title: 'بیس و تاپ',
    icon: 'droplet',
    badge: 'پرفروش',
    slides: [
      {
        id: 'st-base-1',
        headline: 'رابر بیس و تاپ شاین بدون نوچ',
        caption: 'ایجاد بستر منعطف روی صدف ناخن و درخشش نهایی بدون نیاز به کلینزر.',
        accentLabel: 'زیرسازی و فینیش',
        targetProductId: 'rokhsima-rubber-base-top',
        gradientClass: 'from-[#1e251a] via-[#38571a] to-[#22291e]',
      },
    ],
  },
  {
    id: 'story-manicure',
    title: 'ابزار مانیکور',
    icon: 'scissors',
    slides: [
      {
        id: 'st-tool-1',
        headline: 'نیپر استیل ضدزنگ سری ProCut',
        caption: 'تیغه‌های دقیق ۳ و ۵ میلی‌متری قابل استریل در اتوکلاو برای مانیکور تمیز و ایمن.',
        accentLabel: 'ابزار سالنی',
        targetProductId: 'rokhsima-nipper-steel',
        gradientClass: 'from-[#242922] via-[#3b4735] to-[#1e231c]',
      },
    ],
  },
  {
    id: 'story-acrylic',
    title: 'پودر و لیکوئید',
    icon: 'beaker',
    slides: [
      {
        id: 'st-acr-1',
        headline: 'پودر اکریلیک FineGrain و لیکوئید کم‌بو',
        caption: 'میکس یکنواخت بدون حباب در سه رنگ پرکاربرد شفاف، هلویی و سفید گچی.',
        accentLabel: 'متریال کاشت پودر',
        targetProductId: 'rokhsima-acrylic-powder',
        gradientClass: 'from-[#2a1f28] via-[#4a3246] to-[#22291e]',
      },
    ],
  },
  {
    id: 'story-design',
    title: 'دیزاین و کروم',
    icon: 'gem',
    slides: [
      {
        id: 'st-des-1',
        headline: 'پودر کروم آینه‌ای و باکس نگین طراحی',
        caption: 'جلوه صدفی، رزگلد و اکسسوری‌های ظریف برای دیزاین‌های مجلسی و مینیمال.',
        accentLabel: 'طراحی ناخن',
        targetProductId: 'rokhsima-chrome-design',
        gradientClass: 'from-[#2b2219] via-[#5c4318] to-[#22291e]',
      },
    ],
  },
];
