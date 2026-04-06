// src/data/professions/orc.ts
import type { Profession } from './types';

export const ORC_PROFESSIONS: Profession[] = [
  // 1-я профессия
  {
    id: 'orc_berserker',
    race: 'orc',
    baseClass: 'warrior',
    name: { ru: 'Берсерк', en: 'Berserker' },
    description: { ru: 'Яростный воин, впадающий в боевой транс', en: 'Furious warrior entering battle rage' },
    levelRequired: 20,
    icon: '/professions/orc_berserker.png',
    bonuses: { strength: 9, endurance: 4 },
  },
  {
    id: 'orc_shaman',
    race: 'orc',
    baseClass: 'mage',
    name: { ru: 'Шаман', en: 'Shaman' },
    description: { ru: 'Духовный лидер орков, владеющий тотемной магией', en: 'Spiritual leader of orcs, master of totem magic' },
    levelRequired: 20,
    icon: '/professions/orc_shaman.png',
    bonuses: { intelligence: 6, endurance: 7 },
  },

  // 2-я профессия для Берсерка
  {
    id: 'orc_destroyer',
    race: 'orc',
    baseClass: 'warrior',
    name: { ru: 'Разрушитель', en: 'Destroyer' },
    description: { ru: 'Непобедимый воин, сеющий хаос на поле боя', en: 'Unstoppable warrior sowing chaos on the battlefield' },
    levelRequired: 40,
    icon: '/professions/orc_destroyer.png',
    bonuses: { strength: 18, endurance: 10 },
  },
  {
    id: 'orc_warlord',
    race: 'orc',
    baseClass: 'warrior',
    name: { ru: 'Воевода', en: 'Warlord' },
    description: { ru: 'Командир орков, мастер тяжёлой брони и тактики', en: 'Orc commander, master of heavy armor and tactics' },
    levelRequired: 40,
    icon: '/professions/orc_warlord.png',
    bonuses: { strength: 13, endurance: 14 },
  },

  // 2-я профессия для Шамана
  {
    id: 'orc_spirit_caller',
    race: 'orc',
    baseClass: 'mage',
    name: { ru: 'Призыватель Духов', en: 'Spirit Caller' },
    description: { ru: 'Могущественный шаман, призывающий духов предков', en: 'Powerful shaman summoning ancestral spirits' },
    levelRequired: 40,
    icon: '/professions/orc_spirit_caller.png',
    bonuses: { intelligence: 15, endurance: 9 },
  },
  {
    id: 'orc_blood_mage',
    race: 'orc',
    baseClass: 'mage',
    name: { ru: 'Маг Крови', en: 'Blood Mage' },
    description: { ru: 'Тёмный шаман, использующий силу крови для магии', en: 'Dark shaman using blood power for magic' },
    levelRequired: 40,
    icon: '/professions/orc_blood_mage.png',
    bonuses: { intelligence: 14, strength: 7 },
  },
];