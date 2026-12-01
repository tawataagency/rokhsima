import type { CategoryId } from './categories';

import uvLampWhiteImg from '../assets/images/product_uv_lamp_white.svg';
import uvLampRoseGoldImg from '../assets/images/product_uv_lamp_rosegold.svg';
import nailDrillImg from '../assets/images/product_nail_drill.svg';
import gelPolishNudeImg from '../assets/images/product_gel_polish_nude.svg';
import gelPolishRedImg from '../assets/images/product_gel_polish_velvet_red.svg';
import gelPolishRoseImg from '../assets/images/product_gel_polish_rose.svg';
import gelPolishOliveImg from '../assets/images/product_gel_polish_olive.svg';
import polygelTubeImg from '../assets/images/product_polygel_tube.svg';
import builderGelJarImg from '../assets/images/product_builder_gel_jar.svg';
import rubberBaseTopImg from '../assets/images/product_rubber_base_top.svg';
import acrylicPowderImg from '../assets/images/product_acrylic_powder.svg';
import monomerLiquidImg from '../assets/images/product_monomer_liquid.svg';
import manicureNipperImg from '../assets/images/product_manicure_nipper.svg';
import drillBitsSetImg from '../assets/images/product_drill_bits_set.svg';
import nailBrushImg from '../assets/images/product_nail_brush.svg';
import softgelTipsImg from '../assets/images/product_softgel_tips.svg';
import prepKitImg from '../assets/images/product_prep_kit.svg';
import chromeDesignImg from '../assets/images/product_chrome_design.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  colorCode?: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  colorSelectorLabel?: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'rokhsima-uv-lamp-s9',
    title: 'دستگاه خشک‌کن ناخن UV/LED مدل SalonPro 120W',
    englishModel: 'SalonPro UV/LED 120W',
    brandName: 'Rokhsima Studio',
    categoryId: 'electrical',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    colorSelectorLabel: 'رنگ بدنه دستگاه',
    image: uvLampWhiteImg,
    gallery: [uvLampWhiteImg, uvLampRoseGoldImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'دستگاه خشک‌کن دوگانه با نمایشگر دیجیتال، تایمر چهارزمانه و کفه مگنتی جداشونده ویژه میز ناخن.',
    fullDescription:
      'مدل نمونه SalonPro 120W برای خشک‌کردن یکنواخت لاک ژل، بیلدر ژل و پلی‌ژل در محیط سالن‌های زیبایی و دوره‌های آموزشی معرفی شده است. فضای داخلی جادار و کفه جداشونده مگنتی امکان استفاده آسان برای مانیکور و پدیکور را فراهم می‌کند. (مشخصات و قیمت این کالا جهت پیش‌نمایش فروشگاه رخ سیما نمونه هستند.)',
    variants: [
      {
        id: 'uv-s9-pearl',
        label: 'سفید صدفی و طلایی · ۱۲۰ وات',
        colorName: 'سفید صدفی',
        colorHex: '#f1ede9',
        optionGroupLabel: 'توان و نسخه',
        optionValue: '120W · نمایشگر دیجیتال',
        price: 2450000,
        originalPrice: 2850000,
        stock: 9,
        image: uvLampWhiteImg,
      },
      {
        id: 'uv-s9-rosegold',
        label: 'رزگلد متالیک · ۱۲۰ وات',
        colorName: 'رزگلد متالیک',
        colorHex: '#d998a8',
        optionGroupLabel: 'توان و نسخه',
        optionValue: '120W · نمایشگر دیجیتال',
        price: 2590000,
        originalPrice: 2850000,
        stock: 5,
        image: uvLampRoseGoldImg,
      },
    ],
    specs: [
      { label: 'مدل نمونه', value: 'SalonPro S9 (UV/LED Dual)' },
      { label: 'توان خروجی اسمی', value: '۱۲۰ وات (مشخصات نمونه)' },
      { label: 'تایمر هوشمند', value: '۱۰ / ۳۰ / ۶۰ / ۹۹ ثانیه (حالت گرمای کم)' },
      { label: 'سنسور حرکتی', value: 'روشن و خاموش خودکار با ورود دست' },
      { label: 'سینی کف', value: 'مگنتی قابل جدا شدن برای پدیکور' },
    ],
    faqs: [
      {
        question: 'آیا کفه دستگاه برای خدمات پدیکور جدا می‌شود؟',
        answer: 'بله، در این مدل نمونه سینی پایینی به‌صورت مگنتی طراحی شده و به‌سادگی جدا و تمیز می‌شود.',
      },
      {
        question: 'حالت ۹۹ ثانیه چه کاربردی دارد؟',
        answer: 'برای مواد غلیظ‌تر مانند بیلدر ژل و پلی‌ژل، توان دستگاه به‌تدریج افزایش می‌یابد تا حس حرارت روی صدف ناخن کمتر شود.',
      },
    ],
  },
  {
    id: 'rokhsima-nail-drill-m45',
    title: 'سوهان برقی سالنی مدل ProDrill 45K بدون لرزش',
    englishModel: 'ProDrill 45,000 RPM',
    brandName: 'Rokhsima Studio',
    categoryId: 'electrical',
    categoryLabel: 'دستگاه و تجهیزات برقی',
    colorSelectorLabel: 'رنگ بدنه',
    image: nailDrillImg,
    gallery: [nailDrillImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'سوهان برقی با نمایشگر دیجیتال دور موتور، هندپیس کم‌صدا و قابلیت چرخش چپ‌گرد و راست‌گرد.',
    fullDescription:
      'سوهان برقی نمونه ProDrill 45K با طراحی رومیزی جمع‌وجور و قفل سریع سرسوهان برای مانیکور روسی، زیرسازی، فرم‌دهی و ریموو مواد کاشت در نظر گرفته شده است. (اطلاعات و موجودی این محصول صرفاً نمایشی است.)',
    variants: [
      {
        id: 'drill-45k-white',
        label: 'سفید و طلایی · ۴۵٬۰۰۰ دور',
        colorName: 'سفید و طلایی',
        colorHex: '#ede8ec',
        optionGroupLabel: 'حداکثر دور موتور',
        optionValue: '45,000 RPM · با پدال',
        price: 4850000,
        originalPrice: 5400000,
        stock: 7,
        image: nailDrillImg,
      },
      {
        id: 'drill-35k-charcoal',
        label: 'زیتونی تیره · ۳۵٬۰۰۰ دور',
        colorName: 'زیتونی تیره',
        colorHex: '#33402c',
        optionGroupLabel: 'حداکثر دور موتور',
        optionValue: '35,000 RPM · آموزشی',
        price: 3950000,
        stock: 4,
        image: nailDrillImg,
      },
    ],
    specs: [
      { label: 'مدل نمونه', value: 'ProDrill M45 Digital' },
      { label: 'محدوده سرعت', value: '۰ تا ۴۵٬۰۰۰ دور در دقیقه (بسته به نسخه)' },
      { label: 'جهت چرخش', value: 'دوجهته چپ‌گرد و راست‌گرد (F/R)' },
      { label: 'اقلام همراه نمونه', value: 'کنسول رومیزی، هندپیس، پایه نگه‌دارنده و پدال پایی' },
    ],
    faqs: [
      {
        question: 'آیا سرسوهان‌های استاندارد به این هندپیس می‌خورند؟',
        answer: 'بله، دهانه هندپیس برای شفت استاندارد ۲.۳۵ میلی‌متری سرسوهان‌های مانیکور طراحی شده است.',
      },
      {
        question: 'چگونه از داغ‌شدن هندپیس جلوگیری کنیم؟',
        answer: 'قفل کردن کامل سرسوهان پیش از روشن‌کردن دستگاه و تمیز کردن دوره‌ای گرده ناخن به عملکرد روان کمک می‌کند.',
      },
    ],
  },
  {
    id: 'rokhsima-gel-polish-velvet',
    title: 'لاک ژل رنگی سری Velvet Shine حجم ۱۵ میل',
    englishModel: 'Velvet Shine Gel Polish 15ml',
    brandName: 'Rokhsima Color',
    categoryId: 'gel-polish',
    categoryLabel: 'لاک ژل',
    colorSelectorLabel: 'انتخاب کد و طیف رنگ',
    image: gelPolishRoseImg,
    gallery: [gelPolishRoseImg, gelPolishNudeImg, gelPolishRedImg, gelPolishOliveImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش',
    bestSellerRank: 3,
    shortDescription:
      'لاک ژل پرپیگمنت با قلم‌موی پهن و کاور یکدست در طیف رنگ‌های نود، صورتی رز، زرشکی و زیتونی.',
    fullDescription:
      'سری نمونه Velvet Shine با غلظت متعادل و برس استاندارد برای اجرای رنگ‌آمیزی تمیز کنار کوتیکول طراحی شده است. در بخش انتخاب تنوع می‌توانید کد رنگ، جلوه نهایی و موجودی نمایشی هر شید را مشاهده کنید.',
    variants: [
      {
        id: 'gp-vs19-rose',
        label: 'کد VS-19 · صورتی رز پاستلی (۱۵ میل)',
        colorName: 'صورتی رز (VS-19)',
        colorHex: '#e393ad',
        colorCode: 'VS-19',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '15ml · براق یکدست (کد VS-19)',
        price: 265000,
        originalPrice: 310000,
        stock: 18,
        image: gelPolishRoseImg,
      },
      {
        id: 'gp-vs04-nude',
        label: 'کد VS-04 · نود شیری طبیعی (۱۵ میل)',
        colorName: 'نود شیری (VS-04)',
        colorHex: '#e6cfc9',
        colorCode: 'VS-04',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '15ml · نیمه‌شفاف نچرال (کد VS-04)',
        price: 265000,
        originalPrice: 310000,
        stock: 14,
        image: gelPolishNudeImg,
      },
      {
        id: 'gp-vs12-crimson',
        label: 'کد VS-12 · زرشکی مخملی (۱۵ میل)',
        colorName: 'زرشکی مخملی (VS-12)',
        colorHex: '#881337',
        colorCode: 'VS-12',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '15ml · پیگمنت بالا (کد VS-12)',
        price: 275000,
        stock: 9,
        image: gelPolishRedImg,
      },
      {
        id: 'gp-vs27-olive',
        label: 'کد VS-27 · سبز زیتونی (۱۵ میل)',
        colorName: 'سبز زیتونی (VS-27)',
        colorHex: '#3d6318',
        colorCode: 'VS-27',
        optionGroupLabel: 'حجم و جلوه',
        optionValue: '15ml · براق کلاسیک (کد VS-27)',
        price: 275000,
        stock: 0,
        image: gelPolishOliveImg,
      },
    ],
    specs: [
      { label: 'کد رنگ انتخاب‌شده', value: 'سری VS (۰۴ / ۱۲ / ۱۹ / ۲۷)' },
      { label: 'طیف رنگ', value: 'نود شیری، صورتی رز، زرشکی مخملی، سبز زیتونی' },
      { label: 'حجم شیشه', value: '۱۵ میلی‌لیتر' },
      { label: 'نوع جلوه', value: 'براق یکدست با کاور دولایه' },
      { label: 'روش خشک‌شدن', value: 'نیازمند دستگاه UV/LED (حدود ۶۰ ثانیه)' },
    ],
    faqs: [
      {
        question: 'آیا برای پوشانندگی کامل نیاز به دو لایه نازک است؟',
        answer: 'بله، زدن دو لایه نازک و خشک‌کردن هر لایه زیر دستگاه UV/LED از جمع‌شدن رنگ جلوگیری می‌کند.',
      },
      {
        question: 'آیا رنگ شیدها در تصویر واقعی بسته حفظ شده است؟',
        answer: 'بله، رنگ طبیعی بطری و سواتچ هر کد رنگ در پیش‌نمایش بدون تغییر پالت حفظ شده است.',
      },
    ],
  },
  {
    id: 'rokhsima-polygel-builder',
    title: 'پلی‌ژل کاشت تیوپی مدل Natural Sculpt وزن ۶۰ گرم',
    englishModel: 'Natural Sculpt PolyGel 60g',
    brandName: 'Rokhsima Pro',
    categoryId: 'gel-polygel',
    categoryLabel: 'ژل و پلی‌ژل',
    colorSelectorLabel: 'انتخاب رنگ پلی‌ژل',
    image: polygelTubeImg,
    gallery: [polygelTubeImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'پلی‌ژل غلیظ و بدون شره با بافت سبک، مناسب کاشت با قالب دوال سیستم و فرمر.',
    fullDescription:
      'پلی‌ژل نمونه Natural Sculpt با ترکیب استحکام اکریلیک و انعطاف ژل، بدون ایجاد بوی تند، انتخابی مناسب برای ناخنکارهای حرفه‌ای و هنرجوهای در حال تمرین است.',
    variants: [
      {
        id: 'poly-peach-60',
        label: 'هلویی نچرال · ۶۰ گرم',
        colorName: 'هلویی نچرال (Cover Peach)',
        colorHex: '#f1b9c6',
        optionGroupLabel: 'وزن تیوپ',
        optionValue: '60g · تیوپی',
        price: 680000,
        originalPrice: 790000,
        stock: 12,
        image: polygelTubeImg,
      },
      {
        id: 'poly-milky-60',
        label: 'صورتی شیری · ۶۰ گرم',
        colorName: 'صورتی شیری (Milky Pink)',
        colorHex: '#f6d8e1',
        optionGroupLabel: 'وزن تیوپ',
        optionValue: '60g · تیوپی',
        price: 680000,
        stock: 8,
        image: polygelTubeImg,
      },
      {
        id: 'poly-clear-30',
        label: 'شفاف کریستالی · ۳۰ گرم',
        colorName: 'شفاف (Clear)',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'وزن تیوپ',
        optionValue: '30g · تیوپی',
        price: 410000,
        stock: 15,
        image: polygelTubeImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پلی‌ژل کاشت تیوپی (AcryGel)' },
      { label: 'تنوع رنگ', value: 'هلویی نچرال، صورتی شیری، شفاف' },
      { label: 'وزن خالص', value: '۳۰ گرم یا ۶۰ گرم (بسته به انتخاب)' },
      { label: 'ویسکوزیته', value: 'غلیظ و بدون شره در گرمای محیط' },
    ],
    faqs: [
      {
        question: 'برای فرم‌دهی این پلی‌ژل از چه محلولی استفاده می‌شود؟',
        answer: 'برای نچسبیدن قلم به پلی‌ژل می‌توان از کلینزر یا محلول اسلیپ سولوشن استاندارد استفاده کرد.',
      },
    ],
  },
  {
    id: 'rokhsima-builder-gel-jar',
    title: 'بیلدر ژل کاسه‌ای خودترازکننده مدل Silk Build حجم ۵۰ میل',
    englishModel: 'Silk Build Gel 50ml',
    brandName: 'Rokhsima Pro',
    categoryId: 'gel-polygel',
    categoryLabel: 'ژل و پلی‌ژل',
    colorSelectorLabel: 'انتخاب رنگ بیلدر',
    image: builderGelJarImg,
    gallery: [builderGelJarImg],
    hasVariants: true,
    bestSellerRank: 5,
    shortDescription:
      'بیلدر ژل کاسه‌ای با قابلیت خودترازکنندگی سریع، مناسب لمینت، کاشت فرمر و ترمیم بدون سوهان‌کشی سنگین.',
    fullDescription:
      'بیلدر ژل Silk Build با بافت نرم و خودترازکننده به ایجاد قوس طبیعی (Apex) روی ناخن کمک می‌کند و سرعت کار میز ناخن را بالا می‌برد.',
    variants: [
      {
        id: 'builder-milky-50',
        label: 'شیری ملایم · ۵۰ میل',
        colorName: 'شیری ملایم (Milky)',
        colorHex: '#f5e8ed',
        optionGroupLabel: 'حجم بسته',
        optionValue: '50ml · کاسه‌ای',
        price: 740000,
        originalPrice: 840000,
        stock: 10,
        image: builderGelJarImg,
      },
      {
        id: 'builder-beige-50',
        label: 'نود بژ · ۵۰ میل',
        colorName: 'نود بژ (Cover Beige)',
        colorHex: '#e3c3bc',
        optionGroupLabel: 'حجم بسته',
        optionValue: '50ml · کاسه‌ای',
        price: 740000,
        stock: 6,
        image: builderGelJarImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'بیلدر ژل ساختاری (Builder Gel)' },
      { label: 'رنگ‌ها', value: 'شیری ملایم / نود بژ' },
      { label: 'حجم', value: '۵۰ میلی‌لیتر' },
      { label: 'ویژگی بافت', value: 'خودترازکننده (Self-Leveling)' },
    ],
    faqs: [
      {
        question: 'آیا برای لمینت ناخن طبیعی مناسب است؟',
        answer: 'بله، پس از آماده‌سازی و زدن رابر بیس می‌توان از بیلدر ژل برای استحکام‌سازی ناخن طبیعی استفاده کرد.',
      },
    ],
  },
  {
    id: 'rokhsima-rubber-base-top',
    title: 'ست رابر بیس و تاپ کات براق بدون نوچ مدل Crystal Coat',
    englishModel: 'Crystal Coat Base & Top',
    brandName: 'Rokhsima Color',
    categoryId: 'gel-polygel',
    categoryLabel: 'ژل و پلی‌ژل',
    colorSelectorLabel: 'انتخاب نوع محصول',
    image: rubberBaseTopImg,
    gallery: [rubberBaseTopImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 6,
    shortDescription:
      'رابر بیس منعطف برای چسبندگی بالا و تاپ کات بدون لایه چسبناک (No-Wipe) با درخشش شفاف.',
    fullDescription:
      'این ست نمونه شامل رابر بیس ژله‌ای برای بستر‌سازی ایمن و تاپ شاین مقاوم در برابر کدرشدن است که به‌صورت تکی یا جفت قابل انتخاب هستند.',
    variants: [
      {
        id: 'rbt-duo-set',
        label: 'ست کامل رابر بیس + تاپ کات (۲ عدد ۱۵ میل)',
        colorName: 'ست کامل بیس و تاپ',
        colorHex: '#2d3628',
        optionGroupLabel: 'انتخاب بسته',
        optionValue: 'ست ۲ عددی · 2×15ml',
        price: 540000,
        originalPrice: 630000,
        stock: 16,
        image: rubberBaseTopImg,
      },
      {
        id: 'rbt-base-only',
        label: 'رابر بیس شفاف (۱۵ میل)',
        colorName: 'رابر بیس',
        colorHex: '#1f241d',
        optionGroupLabel: 'انتخاب بسته',
        optionValue: 'تکی · 15ml',
        price: 295000,
        stock: 11,
        image: rubberBaseTopImg,
      },
      {
        id: 'rbt-top-only',
        label: 'تاپ کات بدون نوچ (۱۵ میل)',
        colorName: 'تاپ کات براق',
        colorHex: '#d4a12a',
        optionGroupLabel: 'انتخاب بسته',
        optionValue: 'تکی · 15ml',
        price: 295000,
        stock: 14,
        image: rubberBaseTopImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رابر بیس منعطف و تاپ کات No-Wipe' },
      { label: 'حجم هر بطری', value: '۱۵ میلی‌لیتر' },
      { label: 'نیاز به کلینزر نهایی', value: 'ندارد (فاقد لایه چسبناک نوچ)' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-acrylic-powder',
    title: 'پودر کاشت اکریلیک فوق‌ریزدانه مدل FineGrain وزن ۶۰ گرم',
    englishModel: 'FineGrain Acrylic Powder 60g',
    brandName: 'Rokhsima Pro',
    categoryId: 'powder-liquid',
    categoryLabel: 'پودر و لیکوئید',
    colorSelectorLabel: 'انتخاب رنگ پودر',
    image: acrylicPowderImg,
    gallery: [acrylicPowderImg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'پودر اکریلیک با دانه‌بندی ریز و جذب یکنواخت لیکوئید، مناسب کاشت سالنی، فرنچ و تمرین.',
    fullDescription:
      'پودر کاشت نمونه FineGrain با رنگدانه طبیعی و بافت نرم، بدون ایجاد حباب روی قلم کاشت جمع می‌شود و سوهان‌کشی روانی دارد.',
    variants: [
      {
        id: 'acr-peach-60',
        label: 'هلویی طبیعی · ۶۰ گرم',
        colorName: 'هلویی (Peach)',
        colorHex: '#f1c2cb',
        optionGroupLabel: 'وزن بسته',
        optionValue: '60g',
        price: 460000,
        originalPrice: 520000,
        stock: 13,
        image: acrylicPowderImg,
      },
      {
        id: 'acr-clear-60',
        label: 'شفاف (Clear) · ۶۰ گرم',
        colorName: 'شفاف (Clear)',
        colorHex: '#e2e8f0',
        optionGroupLabel: 'وزن بسته',
        optionValue: '60g',
        price: 440000,
        stock: 17,
        image: acrylicPowderImg,
      },
      {
        id: 'acr-white-60',
        label: 'سفید فرنچ · ۶۰ گرم',
        colorName: 'سفید فرنچ (White)',
        colorHex: '#f8fafc',
        optionGroupLabel: 'وزن بسته',
        optionValue: '60g',
        price: 460000,
        stock: 6,
        image: acrylicPowderImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پودر کاشت اکریلیک' },
      { label: 'تنوع رنگ', value: 'هلویی، شفاف و سفید فرنچ' },
      { label: 'وزن', value: '۶۰ گرم' },
      { label: 'دانه‌بندی', value: 'فوق‌ریزدانه (Fine Micro-Grain)' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-monomer-liquid',
    title: 'لیکوئید کاشت اکریلیک کم‌بو مدل LowOdor حجم ۱۲۰ میل',
    englishModel: 'LowOdor Monomer 120ml',
    brandName: 'Rokhsima Pro',
    categoryId: 'powder-liquid',
    categoryLabel: 'پودر و لیکوئید',
    image: monomerLiquidImg,
    gallery: [monomerLiquidImg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'لیکوئید اکریلیک با سرعت خشک‌شدن متعادل و کاهش بوی تند، در بطری محافظ نور.',
    fullDescription:
      'لیکوئید نمونه LowOdor برای ترکیب با پودرهای کاشت اکریلیک طراحی شده و با زمان گیرش متعادل، فرصت کافی برای فرم‌دهی مواد به ناخنکار و هنرجو می‌دهد.',
    variants: [
      {
        id: 'monomer-120',
        label: 'بطری محافظ نور · ۱۲۰ میل',
        colorName: 'بنفش شفاف محافظ UV',
        colorHex: '#6b558c',
        optionGroupLabel: 'حجم',
        optionValue: '120ml',
        price: 590000,
        stock: 9,
        image: monomerLiquidImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'لیکوئید مونومر کاشت ناخن' },
      { label: 'حجم', value: '۱۲۰ میلی‌لیتر' },
      { label: 'سرعت گیرش', value: 'متوسط (مناسب سالن و هنرجو)' },
      { label: 'بسته‌بندی', value: 'بطری تیره محافظ اشعه نور' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-nipper-steel',
    title: 'نیپر مانیکور استیل ضدزنگ سری ProCut',
    englishModel: 'ProCut Stainless Nipper',
    brandName: 'Rokhsima Tools',
    categoryId: 'manicure-tools',
    categoryLabel: 'ابزار مانیکور',
    colorSelectorLabel: 'سایز دهانه تیغه',
    image: manicureNipperImg,
    gallery: [manicureNipperImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 9,
    shortDescription:
      'نیپر کوتیکول با تیغه تیز و دقیق از استیل ضدزنگ، مناسب مانیکور خشک و روسی و قابل استریل.',
    fullDescription:
      'نیپر نمونه ProCut با فنر دوتایی روان و دسته‌های خوش‌فرم، کنترل دقیقی هنگام برداشتن پوست‌های اضافی اطراف ناخن فراهم می‌کند.',
    variants: [
      {
        id: 'nipper-5mm',
        label: 'دهانه ۵ میلی‌متر (استاندارد سالنی)',
        colorName: 'دهانه ۵ میلی‌متر',
        colorHex: '#94a3b8',
        optionGroupLabel: 'اندازه تیغه',
        optionValue: '5mm · استیل مات',
        price: 620000,
        originalPrice: 710000,
        stock: 11,
        image: manicureNipperImg,
      },
      {
        id: 'nipper-3mm',
        label: 'دهانه ۳ میلی‌متر (ظریف)',
        colorName: 'دهانه ۳ میلی‌متر',
        colorHex: '#cbd5e1',
        optionGroupLabel: 'اندازه تیغه',
        optionValue: '3mm · استیل مات',
        price: 620000,
        stock: 7,
        image: manicureNipperImg,
      },
    ],
    specs: [
      { label: 'نوع ابزار', value: 'نیپر کوتیکول مانیکور' },
      { label: 'اندازه دهانه', value: '۳ میلی‌متر یا ۵ میلی‌متر' },
      { label: 'جنس بدنه', value: 'استیل ضدزنگ (Stainless Steel)' },
      { label: 'قابلیت استریل', value: 'سازگار با محلول‌های ضدعفونی، فور و اتوکلاو' },
    ],
    faqs: [
      {
        question: 'تفاوت دهانه ۳ و ۵ میلی‌متر چیست؟',
        answer: 'دهانه ۳ میلی‌متر برای دست‌های ظریف و جزئیات کنار ناخن و دهانه ۵ میلی‌متر برای سرعت عمل بالاتر در مانیکور استاندارد کاربرد دارد.',
      },
    ],
  },
  {
    id: 'rokhsima-drill-bits-set',
    title: 'پک سرسوهان الماسه و سرامیکی مانیکور روسی (۵ عددی)',
    englishModel: 'Russian Manicure Bits Set',
    brandName: 'Rokhsima Tools',
    categoryId: 'manicure-tools',
    categoryLabel: 'ابزار مانیکور',
    image: drillBitsSetImg,
    gallery: [drillBitsSetImg],
    hasVariants: false,
    shortDescription:
      'ست ۵ عددی کاربردی شامل سرسوهان سرامیکی ریموو، اشکی، توپی، استوانه و مخروطی با باکس نگه‌دارنده.',
    fullDescription:
      'این پک نمونه تمام سرسوهان‌های اصلی مورد نیاز برای پاکسازی کوتیکول، زیرسازی، فرم‌دهی سطح و ریموو مواد ژل و پودر را در یک جعبه منظم گردآوری کرده است.',
    variants: [
      {
        id: 'bits-5pcs-std',
        label: 'پک ۵ عددی با جعبه',
        colorName: 'استیل و سرامیک',
        colorHex: '#64748b',
        optionGroupLabel: 'تعداد و شفت',
        optionValue: '5 عدد · شفت 2.35mm',
        price: 530000,
        stock: 14,
        image: drillBitsSetImg,
      },
    ],
    specs: [
      { label: 'نوع ابزار', value: 'مجموعه سرسوهان مانیکور و ریموو' },
      { label: 'تعداد در بسته', value: '۵ عدد سرسوهان کاربردی + باکس' },
      { label: 'جنس سری‌ها', value: 'سرامیکی (دور آبی) و الماسه (دور قرمز و زرد)' },
      { label: 'قطر شفت', value: '۲.۳۵ میلی‌متر استاندارد' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-brush-kolinsky',
    title: 'قلم کاشت ژل و پلی‌ژل دسته فلزی سایز ۸',
    englishModel: 'Sculpting Nail Brush #8',
    brandName: 'Rokhsima Tools',
    categoryId: 'manicure-tools',
    categoryLabel: 'ابزار مانیکور',
    image: nailBrushImg,
    gallery: [nailBrushImg],
    hasVariants: false,
    shortDescription:
      'قلم کاشت با دسته فلزی متوازن، موی فشرده نرم و درپوش محافظ برای نگهداری اصولی.',
    fullDescription:
      'قلم کاشت سایز ۸ برای موادگذاری دقیق بیلدر ژل، پلی‌ژل و اصلاح لبه‌های ناخن طراحی شده است و درپوش فلزی آن از آسیب‌دیدن موی قلم جلوگیری می‌کند.',
    variants: [
      {
        id: 'brush-size-8',
        label: 'سایز ۸ · دسته طلایی',
        colorName: 'طلایی و مشکی',
        colorHex: '#d4a12a',
        optionGroupLabel: 'سایز قلم',
        optionValue: 'سایز ۸ (Oval)',
        price: 340000,
        stock: 20,
        image: nailBrushImg,
      },
    ],
    specs: [
      { label: 'نوع ابزار', value: 'قلم کاشت و موادگذاری' },
      { label: 'سایز سرقلم', value: 'شماره ۸ (سر بیضی)' },
      { label: 'متریال دسته', value: 'آلیاژ سبک با درپوش محافظ' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-softgel-tips',
    title: 'باکس تیپ سافت ژل ۵۰۰ عددی + نوار فرمر کاشت',
    englishModel: 'Soft Gel Tips 500pcs',
    brandName: 'Rokhsima Studio',
    categoryId: 'tips-formers',
    categoryLabel: 'تیپ و فرمر',
    colorSelectorLabel: 'انتخاب فرم تیپ',
    image: softgelTipsImg,
    gallery: [softgelTipsImg],
    hasVariants: true,
    shortDescription:
      'تیپ‌های تمام‌ناخن سافت ژل منعطف در ۱۲ سایز مرتب‌شده همراه با رول فرمر پروانه‌ای کاشت.',
    fullDescription:
      'مجموعه تیپ سافت ژل نمونه با قوس استاندارد C-Curve و سطح مات بخش چسبندگی، اجرای کاشت ژل‌ایکس و قددهی سریع ناخن را آسان‌تر می‌کند.',
    variants: [
      {
        id: 'tips-almond-500',
        label: 'فرم بادامی متوسط (Almond) · ۵۰۰ عدد',
        colorName: 'شفاف (بادامی)',
        colorHex: '#e2d7de',
        optionGroupLabel: 'فرم و تعداد',
        optionValue: 'Almond · 500 عدد (۱۲ سایز)',
        price: 420000,
        originalPrice: 490000,
        stock: 15,
        image: softgelTipsImg,
      },
      {
        id: 'tips-square-500',
        label: 'فرم مربع کوتاه (Square) · ۵۰۰ عدد',
        colorName: 'شفاف (مربع)',
        colorHex: '#d5c9d1',
        optionGroupLabel: 'فرم و تعداد',
        optionValue: 'Square · 500 عدد (۱۲ سایز)',
        price: 420000,
        stock: 10,
        image: softgelTipsImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'تیپ سافت ژل کاشت ناخن + فرمر' },
      { label: 'تعداد', value: '۵۰۰ عدد در باکس تفکیک‌شده (سایز ۰ تا ۱۱)' },
      { label: 'جنس', value: 'سافت ژل انعطاف‌پذیر' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-prep-kit',
    title: 'پک آماده‌سازی ناخن: دهیدراتور، پرایمر غیراسیدی و روغن کوتیکول',
    englishModel: 'Nail Prep Trio Kit',
    brandName: 'Rokhsima Care',
    categoryId: 'prep-liquids',
    categoryLabel: 'مواد آماده‌سازی ناخن',
    colorSelectorLabel: 'انتخاب محصول یا پک',
    image: prepKitImg,
    gallery: [prepKitImg],
    hasVariants: true,
    shortDescription:
      'محلول‌های پایه زیرسازی برای چربی‌زدایی، افزایش چسبندگی مواد کاشت و مراقبت از پوست اطراف ناخن.',
    fullDescription:
      'این مجموعه نمونه سه مرحله کلیدی آماده‌سازی و مراقبت پایانی میز ناخن را پوشش می‌دهد: دهیدراتور برای تبخیر رطوبت سطحی، پرایمر غیراسیدی برای پیوند مواد و روغن کوتیکول برای لطافت پوست پس از اتمام کار.',
    variants: [
      {
        id: 'prep-trio-kit',
        label: 'پک سه‌تایی کامل (۳ عدد ۱۵ میل)',
        colorName: 'پک کامل ۳ عددی',
        colorHex: '#3d6318',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'دهیدراتور + پرایمر + روغن (3×15ml)',
        price: 580000,
        originalPrice: 660000,
        stock: 12,
        image: prepKitImg,
      },
      {
        id: 'prep-primer-only',
        label: 'پرایمر غیراسیدی (۱۵ میل)',
        colorName: 'پرایمر غیراسیدی',
        colorHex: '#f4b2c4',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'تکی · 15ml',
        price: 215000,
        stock: 22,
        image: prepKitImg,
      },
      {
        id: 'prep-dehydrator-only',
        label: 'دهیدراتور تنظیم pH (۱۵ میل)',
        colorName: 'دهیدراتور',
        colorHex: '#94a3b8',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'تکی · 15ml',
        price: 195000,
        stock: 19,
        image: prepKitImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'محلول‌های آماده‌سازی و مراقبت ناخن' },
      { label: 'حجم هر شیشه', value: '۱۵ میلی‌لیتر' },
      { label: 'کاربرد', value: 'تنظیم رطوبت صدف، افزایش چسبندگی و تغذیه کوتیکول' },
    ],
    faqs: [],
  },
  {
    id: 'rokhsima-chrome-design',
    title: 'پودر کروم آینه‌ای و باکس نگین طراحی ناخن',
    englishModel: 'Mirror Chrome & Nail Gems',
    brandName: 'Rokhsima Art',
    categoryId: 'nail-design',
    categoryLabel: 'دیزاین و اکسسوری ناخن',
    colorSelectorLabel: 'انتخاب جلوه دیزاین',
    image: chromeDesignImg,
    gallery: [chromeDesignImg],
    hasVariants: true,
    isSpecialOffer: true,
    shortDescription:
      'پودر کروم ریزدانه با افکت آینه‌ای و صدفی همراه با اپلیکاتور اسفنجی و نگین‌های ظریف طراحی.',
    fullDescription:
      'پودر کروم نمونه با ذرات میکرونیزه روی تاپ کات بدون نوچ جلوه‌ای یکدست و آینه‌ای ایجاد می‌کند و برای طراحی‌های گل‌برجسته، فرنچ کروم و دیزاین عروس مناسب است.',
    variants: [
      {
        id: 'chrome-pearl',
        label: 'کروم صدفی آینه‌ای (Pearl)',
        colorName: 'صدفی آینه‌ای (Pearl)',
        colorHex: '#f5dbe8',
        optionGroupLabel: 'مدل دیزاین',
        optionValue: 'پودر کروم + ۲ اپلیکاتور',
        price: 185000,
        originalPrice: 225000,
        stock: 25,
        image: chromeDesignImg,
      },
      {
        id: 'chrome-rosegold',
        label: 'کروم رزگلد (Rose Gold)',
        colorName: 'رزگلد (Rose Gold)',
        colorHex: '#d99882',
        optionGroupLabel: 'مدل دیزاین',
        optionValue: 'پودر کروم + ۲ اپلیکاتور',
        price: 185000,
        stock: 14,
        image: chromeDesignImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'پودر کروم و اکسسوری دیزاین ناخن' },
      { label: 'جلوه نهایی', value: 'آینه‌ای صدفی / رزگلد متالیک' },
      { label: 'اقلام همراه', value: 'اپلیکاتور اسفنجی دوطرفه و بسته نگین نمونه' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
