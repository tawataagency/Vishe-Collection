import type { CategoryId } from './categories';

import ribbedPinterestImg from '../assets/images/socks_pinterest_ribbed_1796651011400.jpg';
import fantasyPatternsImg from '../assets/images/socks_fantasy_patterns_1796651010971.jpg';
import laceCoquetteImg from '../assets/images/socks_lace_coquette_1796651010682.jpg';
import cozyWinterImg from '../assets/images/socks_cozy_winter_1796651011269.jpg';
import giftBoxImg from '../assets/images/socks_gift_box_1796651011595.jpg';
import editorialHeroImg from '../assets/images/hero_vishe_editorial_1796651010964.jpg';

import stripedSportSvg from '../assets/images/sock_striped_sport.svg';
import argylePreppySvg from '../assets/images/sock_argyle_preppy.svg';
import sheerTulleSvg from '../assets/images/sock_sheer_tulle.svg';
import anklePastelSvg from '../assets/images/sock_ankle_pastel.svg';
import kneeHighSvg from '../assets/images/sock_knee_high.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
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
    id: 'vishe-ribbed-botanical',
    title: 'جوراب کبریتی پینترستی ویشه طرح گلدوزی ظریف',
    englishModel: 'Vishe Botanical Ribbed Crew',
    brandName: 'Vishe Collection',
    categoryId: 'pinterest',
    categoryLabel: 'پینترستی و مینیمال',
    image: ribbedPinterestImg,
    gallery: [ribbedPinterestImg, editorialHeroImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'جوراب نخی کبریتی با گلدوزی مینیمال برگ، گل و هلال ماه؛ سبک، نرم و ایده‌آل برای تکمیل استایل روزمره.',
    fullDescription:
      'مدل نمونه Botanical Ribbed برای نمایش تجربه انتخاب رنگ و بسته‌بندی در فروشگاه ویشه کالکشن طراحی شده است. بافت کبریتی منظم و کش ظریف در قسمت ساق باعث می‌شود جوراب روی پا بایستد بدون آنکه مچ پا را تحت فشار قرار دهد.',
    variants: [
      {
        id: 'botanical-sage-single',
        label: 'سبز مریم‌گلی · تک جفت',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#8da08e',
        optionGroupLabel: 'نوع بسته و سایز',
        optionValue: 'تک جفت · سایز ۳۶ تا ۴۱',
        price: 165000,
        originalPrice: 195000,
        stock: 14,
        image: ribbedPinterestImg,
      },
      {
        id: 'botanical-rose-single',
        label: 'رز دودی · تک جفت',
        colorName: 'رز دودی',
        colorHex: '#c68b8b',
        optionGroupLabel: 'نوع بسته و سایز',
        optionValue: 'تک جفت · سایز ۳۶ تا ۴۱',
        price: 165000,
        originalPrice: 195000,
        stock: 9,
        image: ribbedPinterestImg,
      },
      {
        id: 'botanical-cream-trio',
        label: 'کرم عاجی · پک ۳ رنگ پینترستی',
        colorName: 'کرم عاجی',
        colorHex: '#efe6d8',
        optionGroupLabel: 'نوع بسته و سایز',
        optionValue: 'پک ۳ جفتی · سایز ۳۶ تا ۴۱',
        price: 445000,
        originalPrice: 510000,
        stock: 6,
        image: ribbedPinterestImg,
      },
      {
        id: 'botanical-mocha-single',
        label: 'موکا گرم · تک جفت',
        colorName: 'موکا گرم',
        colorHex: '#8f6b58',
        optionGroupLabel: 'نوع بسته و سایز',
        optionValue: 'تک جفت · سایز ۳۶ تا ۴۱',
        price: 165000,
        stock: 0,
        image: editorialHeroImg,
      },
    ],
    specs: [
      { label: 'ترکیب الیاف (نمونه)', value: '۸۲٪ نخ پنبه شانه‌شده · ۱۵٪ پلی‌آمید · ۳٪ الاستین' },
      { label: 'ارتفاع ساق', value: 'ساق متوسط (حدود ۱۶ سانتی‌متر)' },
      { label: 'محدوده سایز', value: 'فری‌سایز بانوان ۳۶ تا ۴۱' },
      { label: 'نوع پنجه و پاشنه', value: 'دوخت نرم بدون درز آزاردهنده روی انگشتان' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشو با آب سرد ۳۰ درجه و خشک‌کردن در سایه' },
    ],
    faqs: [
      {
        question: 'آیا این مدل پس از شست‌وشو تغییر سایز یا پرزدهی دارد؟',
        answer: 'برای حفظ لطافت بافت کبریتی و جلوگیری از آب‌رفت، شست‌وشو با آب سرد و بدون خشک‌کن حرارتی توصیه می‌شود.',
      },
      {
        question: 'پک ۳ جفتی شامل کدام رنگ‌هاست؟',
        answer: 'در این پیش‌نمایش، پک ۳ جفتی شامل سه رنگ کرم عاجی، سبز مریم‌گلی و رز دودی با طرح گلدوزی هماهنگ است.',
      },
    ],
  },
  {
    id: 'vishe-cherry-gingham',
    title: 'جوراب فانتزی چهارخانه و گیلاس ویشه مدل Cherry',
    englishModel: 'Vishe Cherry Gingham',
    brandName: 'Vishe Collection',
    categoryId: 'fantasy',
    categoryLabel: 'فانتزی و طرح‌دار',
    image: fantasyPatternsImg,
    gallery: [fantasyPatternsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'طرح فانتزی چهارخانه تراکوتا و گیلاس‌های ظریف روی زمینه کرم؛ انتخابی شاد و متفاوت برای استایل کژوال.',
    fullDescription:
      'مدل Cherry Gingham با ترکیب پالت گرم کرم، کره‌ای و تراکوتا، حال‌وهوایی صمیمی و پینترستی به کتانی‌های سفید، مری‌جین و لوفرهای روزمره می‌بخشد.',
    variants: [
      {
        id: 'cherry-gingham-terracotta',
        label: 'چهارخانه تراکوتا و گیلاس',
        colorName: 'تراکوتا کرم',
        colorHex: '#c87761',
        optionGroupLabel: 'نوع طرح',
        optionValue: 'چهارخانه درشت · ۳۶ تا ۴۱',
        price: 158000,
        originalPrice: 185000,
        stock: 18,
        image: fantasyPatternsImg,
      },
      {
        id: 'cherry-cream-dots',
        label: 'گیلاس پراکنده روی کرم کره‌ای',
        colorName: 'کرم کره‌ای',
        colorHex: '#f3e7c9',
        optionGroupLabel: 'نوع طرح',
        optionValue: 'طرح ریز · ۳۶ تا ۴۱',
        price: 158000,
        stock: 11,
        image: fantasyPatternsImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'نخ پنبه لطیف با الیاف تنفس‌پذیر' },
      { label: 'ارتفاع ساق', value: 'ساق متوسط مناسب کتانی و لوفر' },
      { label: 'مناسبت استایل', value: 'کژوال روزانه، دانشگاه و استایل بهاره' },
    ],
    faqs: [
      {
        question: 'آیا طرح گیلاس به‌صورت چاپی است یا بافت داخل جوراب؟',
        answer: 'نقش‌ها به‌صورت ژاکارد داخل تاروپود جوراب بافته می‌شوند تا در شست‌وشو کمرنگ نشوند.',
      },
    ],
  },
  {
    id: 'vishe-coquette-lace',
    title: 'جوراب توری و پاپیون کوکت ویشه مدل Lace Bow',
    englishModel: 'Vishe Coquette Lace Bow',
    brandName: 'Vishe Collection',
    categoryId: 'coquette',
    categoryLabel: 'توری و کوکت',
    image: laceCoquetteImg,
    gallery: [laceCoquetteImg, sheerTulleSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'جوراب لطیف با حاشیه دانتل موج‌دار، پاپیون ساتن و جزئیات مرواریدی برای استایل‌های دخترانه و رمانتیک.',
    fullDescription:
      'اگر به استایل کوکت (Coquette) و ترکیب جوراب‌های توری با کفش باله، مری‌جین یا لوفر علاقه دارید، مدل Lace Bow با لبه توری ظریف و نوار ساتن هماهنگ طراحی شده است.',
    variants: [
      {
        id: 'lace-milk-white',
        label: 'سفید شیری · دانتل هم‌رنگ',
        colorName: 'سفید شیری',
        colorHex: '#f6f2ea',
        optionGroupLabel: 'مدل مچ',
        optionValue: 'ساق کوتاه دانتل‌دار · ۳۵ تا ۴۰',
        price: 189000,
        originalPrice: 225000,
        stock: 10,
        image: laceCoquetteImg,
      },
      {
        id: 'lace-blush-pink',
        label: 'صورتی پاستلی · پاپیون ساتن',
        colorName: 'صورتی پاستلی',
        colorHex: '#e7c4c6',
        optionGroupLabel: 'مدل مچ',
        optionValue: 'ساق کوتاه دانتل‌دار · ۳۵ تا ۴۰',
        price: 189000,
        stock: 7,
        image: laceCoquetteImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'پنبه کتان ظریف + حاشیه گیپور نرم' },
      { label: 'جزئیات تزیینی', value: 'پاپیون روبانی دوخته‌شده روی کش ساق' },
      { label: 'محدوده سایز', value: '۳۵ تا ۴۰' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری جوراب پاپیون‌دار چیست؟',
        answer: 'برای حفظ فرم پاپیون و گیپور، شست‌وشوی دستی ملایم با آب سرد یا قراردادن در کیسه شست‌وشوی لباس زیر پیشنهاد می‌شود.',
      },
    ],
  },
  {
    id: 'vishe-cozy-knit-set',
    title: 'جوراب بافت درشت زمستانی ویشه مدل Warm Oat',
    englishModel: 'Vishe Warm Oat Knit',
    brandName: 'Vishe Collection',
    categoryId: 'cozy',
    categoryLabel: 'بافت و زمستانی',
    image: cozyWinterImg,
    gallery: [cozyWinterImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'بافت نرم و حجیم با حس گرم خانگی در رنگ‌های جو دوسر، کاراملی و قهوه‌ای تیره؛ مناسب پاییز و زمستان.',
    fullDescription:
      'Warm Oat Knit برای روزهای سرد سال، همراهی با نیم‌بوت یا استراحت در خانه با یک فنجان نوشیدنی گرم طراحی شده است. بافت متراکم آن گرمای مطبوعی ایجاد می‌کند و ظاهر کلاسیک آن برای هدیه‌دادن نیز چشم‌نواز است.',
    variants: [
      {
        id: 'cozy-oat-single',
        label: 'کرم جو دوسر · تک جفت',
        colorName: 'کرم جو دوسر',
        colorHex: '#d5cbbd',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'تک جفت بافت ضخیم · ۳۶ تا ۴۲',
        price: 215000,
        originalPrice: 250000,
        stock: 15,
        image: cozyWinterImg,
      },
      {
        id: 'cozy-caramel-single',
        label: 'کاراملی · تک جفت',
        colorName: 'کاراملی',
        colorHex: '#a56b38',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'تک جفت بافت ضخیم · ۳۶ تا ۴۲',
        price: 215000,
        stock: 8,
        image: cozyWinterImg,
      },
      {
        id: 'cozy-espresso-trio',
        label: 'پک ۳ جفتی خاکی، کارامل و اسپرسو',
        colorName: 'ست خاکی و اسپرسو',
        colorHex: '#4b3b33',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: 'بسته روبان‌دار ۳ جفتی · ۳۶ تا ۴۲',
        price: 590000,
        originalPrice: 660000,
        stock: 5,
        image: cozyWinterImg,
      },
    ],
    specs: [
      { label: 'نوع بافت (نمونه)', value: 'بافت ضخیم پشمی-پنبه‌ای نرم بدون خارش' },
      { label: 'فصل مناسب', value: 'پاییز و زمستان (داخل بوت یا استفاده خانگی)' },
      { label: 'محدوده سایز', value: 'فری‌سایز ۳۶ تا ۴۲' },
    ],
    faqs: [
      {
        question: 'آیا این جوراب داخل نیم‌بوت جا می‌شود؟',
        answer: 'بافت آن ضخامت متوسط رو به گرم دارد و با نیم‌بوت‌های کژوال و چکمه‌های روزمره به‌راحتی هماهنگ می‌شود.',
      },
    ],
  },
  {
    id: 'vishe-gift-box-curated',
    title: 'باکس هدیه ۴ جفتی پینترستی ویشه مدل Pastel Mood',
    englishModel: 'Vishe Pastel Gift Box',
    brandName: 'Vishe Collection',
    categoryId: 'giftbox',
    categoryLabel: 'پک و باکس هدیه',
    image: giftBoxImg,
    gallery: [giftBoxImg, editorialHeroImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'چهار جفت جوراب رول‌شده در طیف پاستلی و خاکی همراه با جعبه مینیمال و کاغذ پوستی آماده هدیه.',
    fullDescription:
      'باکس Pastel Mood یک انتخاب آماده برای تولد، سالگرد یا هدیه‌های صمیمی است. ترکیب چهار رنگ هماهنگ سبز نعنایی، رز، تراکوتا و شنی در یک جعبه مقوایی مینیمال چیده شده است.',
    variants: [
      {
        id: 'giftbox-pastel-4',
        label: 'چیدمان پاستلی و خاکی · ۴ جفت',
        colorName: 'پاستلی و خاکی',
        colorHex: '#c88d8a',
        optionGroupLabel: 'محتویات باکس',
        optionValue: '۴ جفت ساق متوسط + جعبه هدیه',
        price: 595000,
        originalPrice: 680000,
        stock: 11,
        image: giftBoxImg,
      },
      {
        id: 'giftbox-neutral-4',
        label: 'چیدمان کرم و موکا · ۴ جفت',
        colorName: 'کرم و موکا',
        colorHex: '#9e7d6c',
        optionGroupLabel: 'محتویات باکس',
        optionValue: '۴ جفت کبریتی + جعبه هدیه',
        price: 595000,
        stock: 6,
        image: editorialHeroImg,
      },
    ],
    specs: [
      { label: 'اقلام داخل باکس (نمونه)', value: '۴ جفت جوراب نخی سایز ۳۶ تا ۴۱' },
      { label: 'نوع بسته‌بندی', value: 'جعبه سخت بافت‌دار کرم با کاغذ پوستی' },
      { label: 'مناسب برای', value: 'هدیه تولد، ست دوستانه و مناسبت‌های خاص' },
    ],
    faqs: [
      {
        question: 'آیا جعبه به‌صورت آماده هدیه ارسال می‌شود؟',
        answer: 'در این ساختار نمونه، محصولات داخل جعبه بافت‌دار و همراه با کاغذ پوستی چیدمان شده‌اند.',
      },
    ],
  },
  {
    id: 'vishe-retro-varsity',
    title: 'جوراب اسپرت راه‌راه رترو ویشه مدل Varsity Stripe',
    englishModel: 'Vishe Varsity Stripe',
    brandName: 'Vishe Collection',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و ساق‌بلند',
    image: stripedSportSvg,
    gallery: [stripedSportSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ساق‌دار راه‌راه با نوارهای رنگی موکا و سبز جنگلی روی زمینه سفید شیری؛ استایل محبوب کتانی و شلوار بگ.',
    fullDescription:
      'مدل Varsity Stripe با خطوط موازی کلاسیک روی ساق کشی و کف کمی ضخیم‌تر، راحتی پیاده‌روی روزانه را با ظاهر کالج و اسپرت ترکیب می‌کند.',
    variants: [
      {
        id: 'varsity-mocha-sage',
        label: 'سفید شیری · خط موکا و سبز',
        colorName: 'موکا و سبز',
        colorHex: '#7f5549',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز ۳۶ تا ۴۲',
        price: 145000,
        originalPrice: 170000,
        stock: 20,
        image: stripedSportSvg,
      },
      {
        id: 'varsity-sage-terracotta',
        label: 'جو دوسر · خط سبز و آجری',
        colorName: 'سبز و آجری',
        colorHex: '#4f6d5a',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز ۳۶ تا ۴۲',
        price: 145000,
        stock: 13,
        image: stripedSportSvg,
      },
    ],
    specs: [
      { label: 'جنس کف جوراب (نمونه)', value: 'بافت حوله‌ای لطیف در ناحیه کف پا' },
      { label: 'ارتفاع ساق', value: 'حدود ۱۸ سانتی‌متر' },
      { label: 'استایل پیشنهادی', value: 'ست با کتانی رترو، لگ و استایل خیابانی' },
    ],
    faqs: [
      {
        question: 'آیا کش ساق در پیاده‌روی طولانی شل می‌شود؟',
        answer: 'ساق کبریتی با الیاف کشسان متعادل بافته شده تا در طول روز فرم خود را حفظ کند.',
      },
    ],
  },
  {
    id: 'vishe-argyle-preppy',
    title: 'جوراب فانتزی طرح لوزی کلاسیک ویشه مدل Preppy',
    englishModel: 'Vishe Preppy Argyle',
    brandName: 'Vishe Collection',
    categoryId: 'fantasy',
    categoryLabel: 'فانتزی و طرح‌دار',
    image: argylePreppySvg,
    gallery: [argylePreppySvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'طرح لوزی کلاسیک (Argyle) با ترکیب رنگ مریم‌گلی و موکا؛ مکمل شیک لوفر و استایل دانشجویی.',
    fullDescription:
      'طرح کلاسیک لوزی یکی از ترندهای ماندگار استایل آکادمیک و پینترستی است که با دامن پلیسه، شلوار پارچه‌ای و کفش لوفر جلوه خاصی پیدا می‌کند.',
    variants: [
      {
        id: 'argyle-oat-mocha',
        label: 'کرم جو دوسر و موکا',
        colorName: 'کرم و موکا',
        colorHex: '#7f5549',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز ۳۶ تا ۴۱',
        price: 152000,
        originalPrice: 178000,
        stock: 16,
        image: argylePreppySvg,
      },
      {
        id: 'argyle-sage-cream',
        label: 'سبز مریم‌گلی و عاجی',
        colorName: 'سبز مریم‌گلی',
        colorHex: '#4f6d5a',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز ۳۶ تا ۴۱',
        price: 152000,
        stock: 9,
        image: argylePreppySvg,
      },
    ],
    specs: [
      { label: 'بافت طرح (نمونه)', value: 'ژاکارد نرم با خط‌کشی ظریف' },
      { label: 'ضخامت', value: 'متوسط · چهارفصل' },
      { label: 'محدوده سایز', value: '۳۶ تا ۴۱' },
    ],
    faqs: [],
  },
  {
    id: 'vishe-sheer-daisy',
    title: 'جوراب شیشه‌ای توری ویشه طرح گل‌های ظریف',
    englishModel: 'Vishe Sheer Daisy Tulle',
    brandName: 'Vishe Collection',
    categoryId: 'coquette',
    categoryLabel: 'توری و کوکت',
    image: sheerTulleSvg,
    gallery: [sheerTulleSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'بافت نیمه‌شفاف توری با گل‌های بافته ظریف و پنجه نخی مقاوم برای استایل‌های مجلسی و لطیف.',
    fullDescription:
      'مدل Sheer Daisy ترکیب ظرافت بافت شیشه‌ای با پنجه و پاشنه نخی نرم است تا در کنار ظاهر شفاف و هنری، دوام و راحتی لازم را در کفش داشته باشد.',
    variants: [
      {
        id: 'sheer-daisy-cream',
        label: 'کرم شفاف · گل رزگلد',
        colorName: 'کرم شفاف',
        colorHex: '#e6d8cc',
        optionGroupLabel: 'سایز',
        optionValue: 'تک سایز ۳۵ تا ۴۰',
        price: 138000,
        stock: 12,
        image: sheerTulleSvg,
      },
    ],
    specs: [
      { label: 'بدنه (نمونه)', value: 'تور کریستالی ظریف + پنجه و پاشنه نخی' },
      { label: 'ارتفاع ساق', value: 'ساق متوسط' },
      { label: 'شست‌وشو', value: 'شست‌وشوی ملایم دستی با آب سرد' },
    ],
    faqs: [],
  },
  {
    id: 'vishe-pastel-ankle-pack',
    title: 'پک ۳ جفتی جوراب مچی پاستلی ویشه مدل Daily Soft',
    englishModel: 'Vishe Pastel Ankle Trio',
    brandName: 'Vishe Collection',
    categoryId: 'pinterest',
    categoryLabel: 'پینترستی و مینیمال',
    image: anklePastelSvg,
    gallery: [anklePastelSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'سه جفت جوراب مچی نخی در رنگ‌های کره‌ای، صورتی رز و نعنایی ملایم با گلدوزی قلب کوچک.',
    fullDescription:
      'مجموعه Daily Soft برای استفاده روزانه با کتانی و کفش‌های تابستانی طراحی شده است و تنوع رنگی ملایمی را در یک بسته مقرون‌به‌صرفه ارائه می‌دهد.',
    variants: [
      {
        id: 'ankle-trio-pastel',
        label: 'ست ۳ رنگ پاستلی (کره‌ای، رز، نعنایی)',
        colorName: 'پاستلی سه‌رنگ',
        colorHex: '#e8cbc6',
        optionGroupLabel: 'تعداد در پک',
        optionValue: '۳ جفت مچی · ۳۶ تا ۴۱',
        price: 365000,
        originalPrice: 420000,
        stock: 17,
        image: anklePastelSvg,
      },
    ],
    specs: [
      { label: 'تعداد در بسته', value: '۳ جفت هم‌سایز' },
      { label: 'مدل ساق', value: 'مچی (بالای قوزک)' },
      { label: 'الیاف (نمونه)', value: 'نخ پنبه نرم و ضدتعریق' },
    ],
    faqs: [],
  },
  {
    id: 'vishe-knee-high-ribbed',
    title: 'جوراب ساق‌بلند کبریتی ویشه مدل Classic Line',
    englishModel: 'Vishe Knee-High Ribbed',
    brandName: 'Vishe Collection',
    categoryId: 'sport',
    categoryLabel: 'اسپرت و ساق‌بلند',
    image: kneeHighSvg,
    gallery: [kneeHighSvg],
    hasVariants: true,
    shortDescription:
      'جوراب ساق‌بلند کشباف ظریف با نوار بالای ساق در رنگ‌های شیری و خاکی؛ مناسب بوت بلند و دامن.',
    fullDescription:
      'Classic Line با ارتفاع تا زیر زانو و بافت کشباف یکدست، انتخابی کاربردی برای ست‌کردن با بوت‌های بلند، کت‌های پاییزی و استایل‌های لایه‌لایه است.',
    variants: [
      {
        id: 'knee-cream-mocha',
        label: 'شیری گرم · نوار موکا',
        colorName: 'شیری گرم',
        colorHex: '#f5efe6',
        optionGroupLabel: 'ارتفاع',
        optionValue: 'ساق بلند زیر زانو · ۳۶ تا ۴۱',
        price: 225000,
        stock: 9,
        image: kneeHighSvg,
      },
      {
        id: 'knee-taupe-mocha',
        label: 'خاکی ملایم · نوار قهوه‌ای',
        colorName: 'خاکی ملایم',
        colorHex: '#d9cfc3',
        optionGroupLabel: 'ارتفاع',
        optionValue: 'ساق بلند زیر زانو · ۳۶ تا ۴۱',
        price: 225000,
        stock: 6,
        image: kneeHighSvg,
      },
    ],
    specs: [
      { label: 'ارتفاع ساق', value: 'ساق بلند (تا زیر زانو)' },
      { label: 'بافت', value: 'کبریتی نرم با کش نگهداشته بدون لغزش' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و اوایل بهار' },
    ],
    faqs: [],
  },
  {
    id: 'vishe-editorial-capsule',
    title: 'کالکشن ۴ رنگ امضای ویشه مدل Signature Capsule',
    englishModel: 'Vishe Signature 4-Pack',
    brandName: 'Vishe Collection',
    categoryId: 'giftbox',
    categoryLabel: 'پک و باکس هدیه',
    image: editorialHeroImg,
    gallery: [editorialHeroImg, giftBoxImg],
    hasVariants: false,
    shortDescription:
      'ست ۴ جفتی کبریتی در رنگ‌های امضای برند: عاجی، رز دودی، مریم‌گلی و موکا با گلدوزی‌های اختصاصی.',
    fullDescription:
      'کپسول امضای ویشه چهار رنگ پرطرفدار برند را در یک مجموعه یکجا جمع کرده است تا برای هر استایل روزمره یا هدیه‌ای شیک همیشه گزینه آماده داشته باشید.',
    variants: [
      {
        id: 'capsule-4-pack',
        label: 'ست ۴ رنگ امضای ویشه',
        colorName: 'چهار رنگ خاکی و پاستل',
        colorHex: '#9c7868',
        optionGroupLabel: 'بسته‌بندی',
        optionValue: '۴ جفت کبریتی · ۳۶ تا ۴۱',
        price: 560000,
        originalPrice: 640000,
        stock: 8,
        image: editorialHeroImg,
      },
    ],
    specs: [
      { label: 'شامل رنگ‌های', value: 'عاجی، رز دودی، سبز مریم‌گلی و موکا' },
      { label: 'طرح هر جفت', value: 'گلدوزی مینیمال ماه، گل، برگ و ستاره' },
      { label: 'سایز', value: 'فری‌سایز ۳۶ تا ۴۱' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
