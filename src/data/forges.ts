// src/data/forges.ts

export interface ForgeData {
  cityId: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  background: string;
  blacksmithName: { ru: string; en: string };
}

export const FORGES: Record<string, ForgeData> = {
  eridan: {
    cityId: 'eridan',
    name: { ru: 'Кузница Эридана', en: 'Eridan Forge' },
    description: {
      ru: 'Простая кузница, где можно улучшать базовую экипировку.',
      en: 'A simple forge where you can upgrade basic equipment.'
    },
    background: '/bg/eridan-forge-bg.webp',
    blacksmithName: { ru: 'Кузнец Торвальд', en: 'Blacksmith Torvald' }
  },
  shadowhaven: {
    cityId: 'shadowhaven',
    name: { ru: 'Тёмная кузница', en: 'Shadow Forge' },
    description: {
      ru: 'Кузница, работающая с магическими и тёмными материалами.',
      en: 'A forge working with magical and dark materials.'
    },
    background: '/bg/shadowhaven-forge-bg.webp',
    blacksmithName: { ru: 'Кузнец Веларис', en: 'Blacksmith Velaris' }
  },
  ironforge: {
    cityId: 'ironforge',
    name: { ru: 'Великая кузница Айронфорджа', en: 'Grand Forge of Ironforge' },
    description: {
      ru: 'Лучшая кузница во всём Эридане. Здесь куют легендарное оружие и броню.',
      en: 'The best forge in all of Eridan. Legendary weapons and armor are forged here.'
    },
    background: '/bg/ironforge-forge-bg.webp',
    blacksmithName: { ru: 'Мастер Громм', en: 'Master Gromm' }
  },
};