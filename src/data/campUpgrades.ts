// src/data/campUpgrades.ts

export interface CampUpgrade {
  id: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  
  baseCost: number;
  costMultiplier: number;
  maxLevel: number;

  effect: {
    type: 'shardsPerClick' | 'offlineHours' | 'expBonus' | 'resourceBonus' | 'statBonus';
    valuePerLevel: number;
    statKey?: 'strength' | 'agility' | 'endurance' | 'intelligence' | 'luck';
  };

  icon: string;
  isCustomIcon?: boolean;
}

export const CAMP_UPGRADES: CampUpgrade[] = [
  {
    id: 'anvil',
    name: { ru: 'Крепкая наковальня', en: 'Reinforced Anvil' },
    description: { ru: '+1 Эмбер-осколок за клик', en: '+1 Ember Shard per click' },
    baseCost: 35,
    costMultiplier: 1.48,
    maxLevel: 25,
    effect: { type: 'shardsPerClick', valuePerLevel: 1 },
    icon: '/camp/anvil.png',
    isCustomIcon: true,
  },
  {
    id: 'tent',
    name: { ru: 'Укреплённая палатка', en: 'Fortified Tent' },
    description: { ru: '+2 часа оффлайн-прогресса', en: '+2 hours of offline progress' },
    baseCost: 60,
    costMultiplier: 1.52,
    maxLevel: 12,
    effect: { type: 'offlineHours', valuePerLevel: 2 },
    icon: '/camp/tent.png',
    isCustomIcon: true,
  },
  {
    id: 'bonfire',
    name: { ru: 'Большой костёр', en: 'Grand Bonfire' },
    description: { ru: '+0.7% опыта от всего фарма', en: '+0.7% EXP from all sources' },
    baseCost: 85,
    costMultiplier: 1.58,
    maxLevel: 15,
    effect: { type: 'expBonus', valuePerLevel: 0.7 },
    icon: '/camp/bonfire.png',
    isCustomIcon: true,
  },
  {
    id: 'warehouse',
    name: { ru: 'Просторный склад', en: 'Spacious Warehouse' },
    description: { ru: '+12% ресурсов из локаций', en: '+12% resources from locations' },
    baseCost: 75,
    costMultiplier: 1.5,
    maxLevel: 10,
    effect: { type: 'resourceBonus', valuePerLevel: 12 },
    icon: '/camp/warehouse.png',
    isCustomIcon: true,
  },
  {
    id: 'training_dummy',
    name: { ru: 'Тренировочный манекен', en: 'Training Dummy' },
    description: { ru: '+2 к Силе', en: '+2 Strength' },
    baseCost: 140,
    costMultiplier: 1.65,
    maxLevel: 10,
    effect: { type: 'statBonus', valuePerLevel: 2, statKey: 'strength' },
    icon: '/camp/dummy.png',
    isCustomIcon: true,
  },
  {
    id: 'target_range',
    name: { ru: 'Стрельбище', en: 'Archery Range' },
    description: { ru: '+2 к Ловкости', en: '+2 Agility' },
    baseCost: 145,
    costMultiplier: 1.65,
    maxLevel: 10,
    effect: { type: 'statBonus', valuePerLevel: 2, statKey: 'agility' },
    icon: '/camp/target.png',
    isCustomIcon: true,
  },
  {
    id: 'healing_spring',
    name: { ru: 'Целебный источник', en: 'Healing Spring' },
    description: { ru: '+2 к Выносливости', en: '+2 Endurance' },
    baseCost: 150,
    costMultiplier: 1.68,
    maxLevel: 9,
    effect: { type: 'statBonus', valuePerLevel: 2, statKey: 'endurance' },
    icon: '/camp/spring.png',
    isCustomIcon: true,
  },
  {
    id: 'library',
    name: { ru: 'Древняя библиотека', en: 'Ancient Library' },
    description: { ru: '+2 к Интеллекту', en: '+2 Intelligence' },
    baseCost: 160,
    costMultiplier: 1.72,
    maxLevel: 8,
    effect: { type: 'statBonus', valuePerLevel: 2, statKey: 'intelligence' },
    icon: '/camp/library.png',
    isCustomIcon: true,
  },
];

export const getUpgradeCost = (upgrade: CampUpgrade, level: number): number => {
  return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, level));
};