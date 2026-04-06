// src/data/shops.ts
import type { Item } from './items';

export interface ShopData {
  cityId: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  background: string;
  categories: {
    id: 'equipment' | 'weapons' | 'consumables';
    name: { ru: string; en: string };
    items: Item[];
  }[];
}

export const SHOPS: Record<string, ShopData> = {
  eridan: {
    cityId: 'eridan',
    name: { ru: 'Торговая лавка Эридана', en: 'Eridan Trading Shop' },
    description: {
      ru: 'Здесь можно купить базовую экипировку и расходники для новичков.',
      en: 'You can buy basic equipment and consumables for beginners here.'
    },
    background: '/bg/eridan-shop-bg.webp',
    categories: [
      {
        id: 'equipment',
        name: { ru: 'Экипировка', en: 'Equipment' },
        items: [], // будем заполнять из data/items позже
      },
      {
        id: 'weapons',
        name: { ru: 'Оружие', en: 'Weapons' },
        items: [],
      },
      {
        id: 'consumables',
        name: { ru: 'Расходники', en: 'Consumables' },
        items: [],
      },
    ],
  },

  shadowhaven: {
    cityId: 'shadowhaven',
    name: { ru: 'Магическая лавка', en: 'Arcane Shop' },
    description: {
      ru: 'Здесь продают магические предметы и экипировку среднего уровня.',
      en: 'They sell magical items and mid-level equipment here.'
    },
    background: '/bg/shadowhaven-shop-bg.webp',
    categories: [
      { id: 'equipment', name: { ru: 'Экипировка', en: 'Equipment' }, items: [] },
      { id: 'weapons', name: { ru: 'Оружие', en: 'Weapons' }, items: [] },
      { id: 'consumables', name: { ru: 'Расходники', en: 'Consumables' }, items: [] },
    ],
  },

  ironforge: {
    cityId: 'ironforge',
    name: { ru: 'Большая торговая площадь', en: 'Grand Trade Square' },
    description: {
      ru: 'Лучшие товары и оружие высокого уровня от мастеров Айронфорджа.',
      en: 'The best goods and high-level weapons from Ironforge masters.'
    },
    background: '/bg/ironforge-shop-bg.webp',
    categories: [
      { id: 'equipment', name: { ru: 'Экипировка', en: 'Equipment' }, items: [] },
      { id: 'weapons', name: { ru: 'Оружие', en: 'Weapons' }, items: [] },
      { id: 'consumables', name: { ru: 'Расходники', en: 'Consumables' }, items: [] },
    ],
  },
};