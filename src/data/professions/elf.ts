// src/data/professions/elf.ts
import type { Profession } from './types';

export const ELF_PROFESSIONS: Profession[] = [
  // 1-я профессия
  {
    id: 'elf_ranger',
    race: 'elf',
    baseClass: 'warrior',
    name: { ru: 'Следопыт', en: 'Ranger' },
    description: { ru: 'Ловкий лучник и мастер выживания в лесу', en: 'Agile archer and forest survival master' },
    levelRequired: 20,
    icon: '/professions/elf_ranger.png',
    bonuses: { agility: 7, luck: 5 },
  },
  {
    id: 'elf_mage',
    race: 'elf',
    baseClass: 'mage',
    name: { ru: 'Маг', en: 'Mage' },
    description: { ru: 'Искусный волшебник, владеющий древней магией эльфов', en: 'Skilled wizard mastering ancient elven magic' },
    levelRequired: 20,
    icon: '/professions/elf_mage.png',
    bonuses: { intelligence: 9, luck: 3 },
  },

  // 2-я профессия для Следопыта
  {
    id: 'elf_silver_ranger',
    race: 'elf',
    baseClass: 'warrior',
    name: { ru: 'Серебряный Следопыт', en: 'Silver Ranger' },
    description: { ru: 'Элитный лучник, мастер скрытности и точных выстрелов', en: 'Elite archer, master of stealth and precision shots' },
    levelRequired: 40,
    icon: '/professions/elf_silver_ranger.png',
    bonuses: { agility: 15, luck: 8 },
  },
  {
    id: 'elf_wardancer',
    race: 'elf',
    baseClass: 'warrior',
    name: { ru: 'Танцор Клинков', en: 'Wardancer' },
    description: { ru: 'Грациозный воин, сражающийся двумя клинками в танце смерти', en: 'Graceful dual-wield warrior dancing through death' },
    levelRequired: 40,
    icon: '/professions/elf_wardancer.png',
    bonuses: { agility: 14, strength: 6 },
  },

  // 2-я профессия для Мага
  {
    id: 'elf_elementalist',
    race: 'elf',
    baseClass: 'mage',
    name: { ru: 'Элементалист', en: 'Elementalist' },
    description: { ru: 'Повелитель стихий, управляющий силой природы', en: 'Master of elements, commanding the forces of nature' },
    levelRequired: 40,
    icon: '/professions/elf_elementalist.png',
    bonuses: { intelligence: 16, luck: 5 },
  },
  {
    id: 'elf_mystic',
    race: 'elf',
    baseClass: 'mage',
    name: { ru: 'Мистик', en: 'Mystic' },
    description: { ru: 'Древний хранитель эльфийской магии, целитель и маг', en: 'Ancient guardian of elven magic, healer and spellcaster' },
    levelRequired: 40,
    icon: '/professions/elf_mystic.png',
    bonuses: { intelligence: 12, endurance: 8 },
  },
];