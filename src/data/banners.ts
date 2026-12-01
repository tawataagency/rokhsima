import type { CategoryId } from './categories';

import heroNailStudioImg from '../assets/images/hero_nail_studio.svg';
import heroGelPolishImg from '../assets/images/hero_gel_polish_collection.svg';
import heroElectricalImg from '../assets/images/hero_electrical_equipment.svg';
import uvLampWhiteImg from '../assets/images/product_uv_lamp_white.svg';
import gelPolishRedImg from '../assets/images/product_gel_polish_velvet_red.svg';
import polygelTubeImg from '../assets/images/product_polygel_tube.svg';
import nipperImg from '../assets/images/product_manicure_nipper.svg';
import acrylicPowderImg from '../assets/images/product_acrylic_powder.svg';
import chromeDesignImg from '../assets/images/product_chrome_design.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
  scrimClass: string;
  eyebrowColorClass: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
  tagColorClass: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-studio',
    eyebrow: 'تجهیز کامل میز کار ناخنکارها و سالن‌ها',
    title: 'صفر تا صد تجهیزات و متریال کاشت ناخن',
    subtitle:
      'از دستگاه UV/LED و سوهان برقی سالنی تا بیلدر ژل، پلی‌ژل و ابزار مانیکور — زیبایی حرفه‌ای در فروشگاه رخ سیما',
    ctaLabel: 'مشاهده دستگاه UV/LED',
    targetProductId: 'rokhsima-uv-lamp-s9',
    image: heroNailStudioImg,
    gradientBg: 'from-[#8a2856] via-[#bd3c74] to-[#e77da9]',
    scrimClass: 'from-[#6b1e42]/90 via-[#8d2c5a]/65 to-transparent sm:via-[#8d2c5a]/40',
    eyebrowColorClass: 'text-[#fde6f2]',
  },
  {
    id: 'slide-gelpolish',
    eyebrow: 'کالکشن رنگی Velvet Shine',
    title: 'لاک ژل‌های پرپیگمنت با جلوه یکدست',
    subtitle:
      'انتخاب کد رنگ دقیق از طیف‌های نود شیری، صورتی رز، زرشکی و سبز زیتونی همراه با نمایش تنوع در صفحه محصول',
    ctaLabel: 'انتخاب رنگ لاک ژل',
    targetProductId: 'rokhsima-gel-polish-velvet',
    image: heroGelPolishImg,
    gradientBg: 'from-[#94295b] via-[#c7427a] to-[#ec84b0]',
    scrimClass: 'from-[#6e1c43]/90 via-[#962a5d]/65 to-transparent sm:via-[#962a5d]/40',
    eyebrowColorClass: 'text-[#fff0f8]',
  },
  {
    id: 'slide-electrical',
    eyebrow: 'تجهیزات برقی سالنی و آموزشی',
    title: 'سوهان برقی ۴۵٬۰۰۰ دور بدون لرزش',
    subtitle:
      'مناسب مانیکور روسی، ریموو سریع مواد کاشت و استفاده پیوسته در سالن‌های زیبایی و دوره‌های هنرجویی',
    ctaLabel: 'مشاهده تجهیزات برقی',
    targetCategory: 'electrical',
    image: heroElectricalImg,
    gradientBg: 'from-[#6e2448] via-[#9e3768] to-[#cf6595]',
    scrimClass: 'from-[#581a38]/90 via-[#7c2751]/65 to-transparent sm:via-[#7c2751]/40',
    eyebrowColorClass: 'text-[#fde6f2]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-electrical',
    tag: 'تجهیزات سالنی',
    title: 'دستگاه و تجهیزات برقی',
    subtitle: 'سوهان برقی و خشک‌کن UV/LED',
    categoryId: 'electrical',
    image: uvLampWhiteImg,
    surfaceGradient: 'from-[#9e2f61] via-[#c4427a] to-[#e476a5]',
    tagColorClass: 'text-[#fde6f2]',
  },
  {
    id: 'quad-gelpolish',
    tag: 'تنوع کد رنگ',
    title: 'لاک ژل‌های رنگی',
    subtitle: 'طیف نود، کلاسیک و پاستلی',
    categoryId: 'gel-polish',
    image: gelPolishRedImg,
    surfaceGradient: 'from-[#a62c60] via-[#cf4880] to-[#ea7ead]',
    tagColorClass: 'text-[#fff0f8]',
  },
  {
    id: 'quad-polygel',
    tag: 'مواد کاشت و لمینت',
    title: 'ژل، پلی‌ژل و بیس',
    subtitle: 'پلی‌ژل تیوپی و بیلدر کاسه‌ای',
    categoryId: 'gel-polygel',
    image: polygelTubeImg,
    surfaceGradient: 'from-[#8c325b] via-[#b84b7c] to-[#de7ca8]',
    tagColorClass: 'text-[#fde6f2]',
  },
  {
    id: 'quad-tools',
    tag: 'دقت و ظرافت',
    title: 'ابزار مانیکور و دیزاین',
    subtitle: 'نیپر استیل، سرسوهان و کروم',
    categoryId: 'manicure-tools',
    image: nipperImg,
    surfaceGradient: 'from-[#7d2e54] via-[#a94674] to-[#d473a0]',
    tagColorClass: 'text-[#fde6f2]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'line-uv', name: 'SalonPro UV/LED', subtitle: 'دستگاه‌های خشک‌کن پرقدرت' },
  { id: 'line-drill', name: 'ProDrill 45K', subtitle: 'سوهان برقی بدون لرزش' },
  { id: 'line-velvet', name: 'Velvet Shine', subtitle: 'لاک ژل‌های پرپیگمنت' },
  { id: 'line-sculpt', name: 'Natural Sculpt', subtitle: 'پلی‌ژل کاشت تیوپی' },
  { id: 'line-silk', name: 'Silk Build', subtitle: 'بیلدر ژل خودترازکننده' },
  { id: 'line-crystal', name: 'Crystal Coat', subtitle: 'رابر بیس و تاپ کات' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'line-finegrain', name: 'FineGrain Acrylic', subtitle: 'پودر اکریلیک فوق‌ریزدانه' },
  { id: 'line-lowodor', name: 'LowOdor Monomer', subtitle: 'لیکوئید کاشت کم‌بو' },
  { id: 'line-procut', name: 'ProCut Steel', subtitle: 'نیپر و ابزار مانیکور استیل' },
  { id: 'line-russian', name: 'Russian Bits', subtitle: 'سرسوهان الماسه و سرامیکی' },
  { id: 'line-softgel', name: 'Almond SoftGel', subtitle: 'تیپ سافت ژل و فرمر' },
  { id: 'line-mirror', name: 'Mirror Chrome', subtitle: 'پودر کروم و اکسسوری دیزاین' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-acrylic',
    title: 'پودر و لیکوئید کاشت اکریلیک',
    subtitle: 'پودرهای ریزدانه شفاف، هلویی و سفید همراه با لیکوئید کم‌بو',
    categoryId: 'powder-liquid',
    image: acrylicPowderImg,
  },
  {
    id: 'spot-design',
    title: 'دیزاین، کروم آینه‌ای و اکسسوری ناخن',
    subtitle: 'پودر کروم صدفی، رزگلد و نگین‌های طراحی سالنی',
    categoryId: 'nail-design',
    image: chromeDesignImg,
  },
];
