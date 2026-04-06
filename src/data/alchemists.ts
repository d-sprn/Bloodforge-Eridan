// src/data/alchemists.ts

export interface AlchemistData {
  cityId: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  background: string;
  alchemistName: { ru: string; en: string };
  greeting: { ru: string; en: string };
}

export const ALCHEMISTS: Record<string, AlchemistData> = {
  eridan: {
    cityId: 'eridan',
    name: { ru: 'Лавка алхимика', en: 'Alchemist Shop' },
    description: {
      ru: 'Небольшая лавка, где можно купить простые зелья и ингредиенты.',
      en: 'A small shop where you can buy basic potions and ingredients.'
    },
    background: '/bg/eridan-alchemist-bg.webp',
    alchemistName: { ru: 'Алхимик Элира', en: 'Alchemist Elira' },
    greeting: {
      ru: 'Добро пожаловать! Ищешь зелья или редкие травы?',
      en: 'Welcome! Looking for potions or rare herbs?'
    }
  },
  shadowhaven: {
    cityId: 'shadowhaven',
    name: { ru: 'Алхимическая лаборатория', en: 'Alchemy Laboratory' },
    description: {
      ru: 'Тёмная лаборатория, где создают мощные магические эликсиры.',
      en: 'A dark laboratory where powerful magical elixirs are created.'
    },
    background: '/bg/shadowhaven-alchemist-bg.webp',
    alchemistName: { ru: 'Алхимик Нираэль', en: 'Alchemist Nirael' },
    greeting: {
      ru: 'Тише... Не разбуди эксперимент. Что тебе нужно?',
      en: 'Quiet... Don\'t wake the experiment. What do you need?'
    }
  },
  ironforge: {
    cityId: 'ironforge',
    name: { ru: 'Алхимическая мастерская', en: 'Alchemy Workshop' },
    description: {
      ru: 'Крепкая мастерская, где делают зелья для воинов и шахтёров.',
      en: 'A sturdy workshop that makes potions for warriors and miners.'
    },
    background: '/bg/ironforge-alchemist-bg.webp',
    alchemistName: { ru: 'Алхимик Торгар', en: 'Alchemist Torgar' },
    greeting: {
      ru: 'Ха! Нужны зелья покрепче? У меня есть то, что надо!',
      en: 'Ha! Need stronger potions? I have what you need!'
    }
  }
};