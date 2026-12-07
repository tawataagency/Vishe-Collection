import type { CategoryId } from './categories';

import editorialHeroImg from '../assets/images/hero_vishe_editorial_1796651010964.jpg';
import ribbedPinterestImg from '../assets/images/socks_pinterest_ribbed_1796651011400.jpg';
import fantasyPatternsImg from '../assets/images/socks_fantasy_patterns_1796651010971.jpg';
import laceCoquetteImg from '../assets/images/socks_lace_coquette_1796651010682.jpg';
import cozyWinterImg from '../assets/images/socks_cozy_winter_1796651011269.jpg';
import giftBoxImg from '../assets/images/socks_gift_box_1796651011595.jpg';
import stripedSportSvg from '../assets/images/sock_striped_sport.svg';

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
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleHighlightItem {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن پینترستی ویشه',
    title: 'جزئیاتی که استایل تو را می‌سازند',
    subtitle:
      'جوراب‌های کبریتی گلدوزی‌شده با رنگ‌های نرم و خاکی؛ طراحی‌شده برای استایل روزمره و لحظه‌های خاص',
    ctaLabel: 'مشاهده کالکشن پینترستی',
    targetProductId: 'vishe-ribbed-botanical',
    image: editorialHeroImg,
    gradientBg: 'from-[#23201e] via-[#342a25] to-[#4b3b33]',
  },
  {
    id: 'slide-coquette',
    eyebrow: 'لطافت و ظرافت دخترانه',
    title: 'سری توری و پاپیون‌دار کوکت',
    subtitle:
      'دانتل موج‌دار، روبان ساتن و رنگ‌های شیری و صورتی پاستلی برای ست‌کردن با کفش‌های ظریف',
    ctaLabel: 'بررسی مدل‌های توری',
    targetProductId: 'vishe-coquette-lace',
    image: laceCoquetteImg,
    gradientBg: 'from-[#2a2221] via-[#4a3533] to-[#23201e]',
  },
  {
    id: 'slide-giftbox',
    eyebrow: 'هدیه‌های خاص و ماندگار',
    title: 'باکس‌های هدیه ۴ جفتی ویشه',
    subtitle:
      'پالت رنگی هماهنگ در جعبه مینیمال و کاغذ پوستی؛ انتخابی آماده و خوش‌ذوق برای هدیه‌دادن',
    ctaLabel: 'مشاهده پک‌های هدیه',
    targetCategory: 'giftbox',
    image: giftBoxImg,
    gradientBg: 'from-[#23201e] via-[#2e3b32] to-[#23201e]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-pinterest',
    tag: 'استایل مینیمال',
    title: 'کبریتی و پینترستی',
    subtitle: 'رنگ‌های خنثی و گلدوزی ظریف',
    categoryId: 'pinterest',
    image: ribbedPinterestImg,
    surfaceGradient: 'from-[#2b2623] via-[#3e342f] to-[#5a453c]',
  },
  {
    id: 'quad-fantasy',
    tag: 'طرح‌های خلاقانه',
    title: 'فانتزی و طرح‌دار',
    subtitle: 'چهارخانه، گیلاس و نقش‌های شاد',
    categoryId: 'fantasy',
    image: fantasyPatternsImg,
    surfaceGradient: 'from-[#332724] via-[#4f342d] to-[#684339]',
  },
  {
    id: 'quad-coquette',
    tag: 'ظرافت و دانتل',
    title: 'توری و پاپیون‌دار',
    subtitle: 'جزئیات رمانتیک و دخترانه',
    categoryId: 'coquette',
    image: laceCoquetteImg,
    surfaceGradient: 'from-[#2c2425] via-[#4b383b] to-[#664b4e]',
  },
  {
    id: 'quad-sport',
    tag: 'کژوال و روزمره',
    title: 'اسپرت و ساق‌بلند',
    subtitle: 'راه‌راه رترو مناسب کتانی',
    categoryId: 'sport',
    image: stripedSportSvg,
    surfaceGradient: 'from-[#232824] via-[#344239] to-[#4f6d5a]',
  },
];

export const STYLE_MOODS_ROW_1: StyleHighlightItem[] = [
  { id: 'm-pinterest', name: 'Pinterest Aesthetic', subtitle: 'رنگ‌های خاکی و گلدوزی ظریف' },
  { id: 'm-coquette', name: 'Coquette Lace', subtitle: 'تور، دانتل و پاپیون ساتن' },
  { id: 'm-clean', name: 'Clean Girl', subtitle: 'کبریتی سفید، شیری و کره‌ای' },
  { id: 'm-preppy', name: 'Preppy College', subtitle: 'لوزی کلاسیک و استایل کالج' },
  { id: 'm-retro', name: 'Retro Varsity', subtitle: 'راه‌راه اسپرت و کتانی‌خور' },
  { id: 'm-pastel', name: 'Soft Pastel', subtitle: 'رز دودی، نعنایی و یاسی' },
];

export const STYLE_MOODS_ROW_2: StyleHighlightItem[] = [
  { id: 'm-cozy', name: 'Cozy Knit', subtitle: 'بافت نرم پاییزی و زمستانی' },
  { id: 'm-botanical', name: 'Botanical Knit', subtitle: 'نقش برگ، گل و گیلاس' },
  { id: 'm-gift', name: 'Curated Gift Box', subtitle: 'باکس هدیه آماده و شیک' },
  { id: 'm-sheer', name: 'Sheer Tulle', subtitle: 'جوراب شیشه‌ای و مجلسی' },
  { id: 'm-daily', name: 'Daily Cotton', subtitle: 'نخ پنبه تنفس‌پذیر و راحت' },
  { id: 'm-earth', name: 'Earth Palette', subtitle: 'جو دوسر، کاراملی و موکا' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-cozy',
    title: 'بافت‌های گرم و زمستانی',
    subtitle: 'رنگ‌های کاراملی، جو دوسر و اسپرسو',
    categoryId: 'cozy',
    image: cozyWinterImg,
  },
  {
    id: 'spot-gift',
    title: 'باکس‌های هدیه ویشه',
    subtitle: 'پک‌های هماهنگ برای هدیه‌های خاص',
    categoryId: 'giftbox',
    image: giftBoxImg,
  },
];
