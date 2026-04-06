// src/data/autofarm.ts
export interface AutofarmUpgrade {
  id: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  emoji: string;
  level: number;
  maxLevel: number;
  cost: number;                    // стоимость в forgeShards
  costMultiplier: number;
  effectPerLevel: number;          // сколько ресурсов/опыта даёт за уровень
  type: 'exp' | 'resources' | 'crit' | 'speed';
}

export const AUTOFARM_UPGRADES: AutofarmUpgrade[] = [
  {
    id: 'expBoost',
    name: { ru: 'Ускорение опыта', en: 'EXP Boost' },
    description: { ru: 'Увеличивает пассивный прирост опыта', en: 'Increases passive EXP gain' },
    emoji: '📈',
    level: 0,
    maxLevel: 20,
    cost: 25,
    costMultiplier: 1.35,
    effectPerLevel: 8,
    type: 'exp',
  },
  {
    id: 'resourceGather',
    name: { ru: 'Сбор ресурсов', en: 'Resource Gathering' },
    description: { ru: 'Увеличивает добычу базовых ресурсов', en: 'Increases basic resource gain' },
    emoji: '🪓',
    level: 0,
    maxLevel: 15,
    cost: 30,
    costMultiplier: 1.4,
    effectPerLevel: 5,
    type: 'resources',
  },
  {
    id: 'critChance',
    name: { ru: 'Шанс крита', en: 'Crit Chance' },
    description: { ru: 'Повышает шанс получить больше ресурсов', en: 'Increases chance to get bonus resources' },
    emoji: '⚡',
    level: 0,
    maxLevel: 10,
    cost: 45,
    costMultiplier: 1.5,
    effectPerLevel: 3,
    type: 'crit',
  },
  {
    id: 'speed',
    name: { ru: 'Скорость прокачки', en: 'Speed' },
    description: { ru: 'Увеличивает скорость всей автопрокачки', en: 'Increases overall autofarm speed' },
    emoji: '⏱️',
    level: 0,
    maxLevel: 12,
    cost: 40,
    costMultiplier: 1.45,
    effectPerLevel: 4,
    type: 'speed',
  },
];