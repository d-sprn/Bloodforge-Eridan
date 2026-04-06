// src/data/quests/professionQuests.ts
import type { Quest } from './types';

export const PROFESSION_QUESTS: Quest[] = [
  // ====================== ПЕРВАЯ ПРОФЕССИЯ ======================
  {
    id: 'profession_first_warrior',
    type: 'kill',
    title: { ru: 'Испытание воина', en: 'Warrior Trial' },
    description: { 
      ru: 'По заданию Стражника убейте 20 лесных крыс и 10 диких кабанов, чтобы доказать свою силу.', 
      en: 'By order of the Guard, kill 20 Forest Rats and 10 Wild Boars to prove your strength.' 
    },
    target: 'forest_rat', // будет проверяться несколько целей позже
    requiredAmount: 30,   // суммарно
    recommendedLevel: 18,
    reward: { 
      coins: 250, 
      exp: 450, 
      forgeShards: 25 
    },
    npcId: 'guard',
  },
  {
    id: 'profession_first_mage',
    type: 'collect',
    title: { ru: 'Испытание мага', en: 'Mage Trial' },
    description: { 
      ru: 'По заданию Скитальца соберите 15 целебных трав и 8 пещерных кристаллов.', 
      en: 'By order of the Wanderer, collect 15 Healing Herbs and 8 Cave Crystals.' 
    },
    target: 'healing_herb',
    requiredAmount: 23,
    recommendedLevel: 18,
    reward: { 
      coins: 220, 
      exp: 420, 
      forgeShards: 30 
    },
    npcId: 'wanderer',
  },

  // ====================== ВТОРАЯ ПРОФЕССИЯ (Shadowhaven) ======================
  {
    id: 'profession_second_warrior',
    type: 'kill',
    title: { ru: 'Путь воина', en: 'Path of the Warrior' },
    description: { 
      ru: 'Докажите свою силу, убив 15 гигантских пещерных пауков и 8 каменных големов.', 
      en: 'Prove your strength by killing 15 Giant Cave Spiders and 8 Stone Golems.' 
    },
    target: 'giant_cave_spider',
    requiredAmount: 23,
    recommendedLevel: 38,
    reward: { 
      coins: 450, 
      exp: 850, 
      forgeShards: 45 
    },
    npcId: 'shadow_warden',
  },
  {
    id: 'profession_second_mage',
    type: 'collect',
    title: { ru: 'Путь мага', en: 'Path of the Mage' },
    description: { 
      ru: 'Соберите 12 Эссенций Бездны и 10 Теневых кристаллов для Тёмного мага.', 
      en: 'Collect 12 Void Essences and 10 Shadow Crystals for the Dark Mage.' 
    },
    target: 'void_essence',
    requiredAmount: 22,
    recommendedLevel: 38,
    reward: { 
      coins: 420, 
      exp: 820, 
      forgeShards: 50 
    },
    npcId: 'shadow_mage',
  },
];