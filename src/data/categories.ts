export type CategoryId =
  | 'all'
  | 'pinterest'
  | 'fantasy'
  | 'coquette'
  | 'cozy'
  | 'sport'
  | 'giftbox';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه جوراب‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های جوراب فانتزی، پینترستی و هدیه در فروشگاه نمونه ویشه کالکشن',
  },
  {
    id: 'pinterest',
    title: 'پینترستی و مینیمال',
    shortTitle: 'پینترستی',
    description: 'جوراب‌های کبریتی، نخی گلدوزی‌شده و رنگ‌های خنثی و پاستلی',
  },
  {
    id: 'fantasy',
    title: 'فانتزی و طرح‌دار',
    shortTitle: 'فانتزی',
    description: 'طرح‌های خلاقانه میوه‌ای، چهارخانه، لوزی و استایل کالج',
  },
  {
    id: 'coquette',
    title: 'توری و کوکت',
    shortTitle: 'توری',
    description: 'جوراب‌های گیپوری، پاپیون‌دار و حاشیه دانتل لطیف',
  },
  {
    id: 'cozy',
    title: 'بافت و زمستانی',
    shortTitle: 'بافت',
    description: 'مدل‌های ضخیم و نرم مناسب روزهای خنک و استایل خانگی',
  },
  {
    id: 'sport',
    title: 'اسپرت و ساق‌بلند',
    shortTitle: 'اسپرت',
    description: 'ساق‌دارهای راه‌راه رترو و ساق‌بلند مناسب کتانی و لوفر',
  },
  {
    id: 'giftbox',
    title: 'پک و باکس هدیه',
    shortTitle: 'هدیه',
    description: 'ست‌های چندجفتی بسته‌بندی‌شده برای هدیه دادن به عزیزان',
  },
];
