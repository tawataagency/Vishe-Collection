import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'heart'
  | 'gift'
  | 'sun'
  | 'coffee'
  | 'flower'
  | 'palette'
  | 'ribbon';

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
    id: 'story-pinterest',
    title: 'پینترستی',
    icon: 'sparkles',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کبریتی گلدوزی‌شده در رنگ‌های پینترستی',
        caption: 'ترکیب کرم عاجی، سبز مریم‌گلی و رز دودی با بافت کشباف ظریف و راحت.',
        accentLabel: 'کالکشن منتخب',
        targetProductId: 'vishe-ribbed-botanical',
        gradientClass: 'from-[#23201e] via-[#4a3730] to-[#23201e]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب بین تک‌جفت یا پک ۳ رنگ',
        caption: 'امکان مقایسه رنگ‌بندی و مشاهده موجودی هر گزینه در صفحه محصول.',
        accentLabel: 'تنوع رنگ',
        targetProductId: 'vishe-ribbed-botanical',
        gradientClass: 'from-[#23201e] via-[#3b4a3e] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-coquette',
    title: 'توری و پاپیون',
    icon: 'ribbon',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'جوراب‌های دانتل‌دار استایل کوکت',
        caption: 'حاشیه گیپور ظریف و پاپیون ساتن در دو رنگ شیری و صورتی پاستلی.',
        accentLabel: 'استایل رمانتیک',
        targetProductId: 'vishe-coquette-lace',
        gradientClass: 'from-[#2a2122] via-[#593c3f] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-fantasy',
    title: 'طرح گیلاس',
    icon: 'heart',
    slides: [
      {
        id: 'st-3-1',
        headline: 'چهارخانه تراکوتا و گیلاس‌های ظریف',
        caption: 'طرح ژاکارد بافته داخل نخ برای استایل‌های کژوال، بهاری و شاد.',
        accentLabel: 'جوراب فانتزی',
        targetProductId: 'vishe-cherry-gingham',
        gradientClass: 'from-[#2b211e] via-[#684339] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-giftbox',
    title: 'باکس هدیه',
    icon: 'gift',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'باکس ۴ جفتی آماده هدیه',
        caption: 'چهار جفت جوراب رول‌شده با کاغذ پوستی داخل جعبه مینیمال کرم.',
        accentLabel: 'پیشنهاد هدیه',
        targetProductId: 'vishe-gift-box-curated',
        gradientClass: 'from-[#23201e] via-[#4f6d5a] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-cozy',
    title: 'بافت گرم',
    icon: 'coffee',
    slides: [
      {
        id: 'st-5-1',
        headline: 'بافت درشت و نرم پاییزی و زمستانی',
        caption: 'در رنگ‌های جو دوسر، کاراملی و اسپرسو با بسته روبان‌دار.',
        accentLabel: 'حس گرم و نرم',
        targetProductId: 'vishe-cozy-knit-set',
        gradientClass: 'from-[#23201e] via-[#5c402c] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-sport',
    title: 'اسپرت رترو',
    icon: 'sun',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ساق‌دار راه‌راه برای کتانی سفید',
        caption: 'خطوط کلاسیک موکا و سبز جنگلی با کف بافته‌شده راحت.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'vishe-retro-varsity',
        gradientClass: 'from-[#222823] via-[#3f5747] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-sheer',
    title: 'جوراب توری',
    icon: 'flower',
    slides: [
      {
        id: 'st-7-1',
        headline: 'مدل شیشه‌ای با گل‌های ظریف',
        caption: 'ترکیب تور کریستالی سبک با پنجه و پاشنه نخی بادوام.',
        accentLabel: 'ظرافت خاص',
        targetProductId: 'vishe-sheer-daisy',
        gradientClass: 'from-[#282221] via-[#5c4842] to-[#23201e]',
      },
    ],
  },
  {
    id: 'story-palette',
    title: 'پک پاستلی',
    icon: 'palette',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پک ۳ جفتی مچی رنگ‌های پاستلی',
        caption: 'کره‌ای، رز پاستلی و نعنایی برای تنوع هر روز هفته.',
        accentLabel: 'راحتی روزانه',
        targetProductId: 'vishe-pastel-ankle-pack',
        gradientClass: 'from-[#252221] via-[#594b45] to-[#23201e]',
      },
    ],
  },
];
