// src/data/stats.ts
export const STATS = [
  {
    key: 'strength' as const,
    name: { ru: 'Сила', en: 'Strength' },
    description: {
      ru: 'Увеличивает физический урон и максимальный запас здоровья.',
      en: 'Increases physical damage and maximum health.',
    },
  },
  {
    key: 'agility' as const,
    name: { ru: 'Ловкость', en: 'Agility' },
    description: {
      ru: 'Повышает шанс уклонения и критического удара.',
      en: 'Increases dodge chance and critical strike chance.',
    },
  },
  {
    key: 'endurance' as const,
    name: { ru: 'Выносливость', en: 'Endurance' },
    description: {
      ru: 'Увеличивает максимальное здоровье и сопротивление урону.',
      en: 'Increases maximum health and damage resistance.',
    },
  },
  {
    key: 'intelligence' as const,
    name: { ru: 'Интеллект', en: 'Intelligence' },
    description: {
      ru: 'Усиливает магический урон и восстановление ярости.',
      en: 'Boosts magical damage and rage regeneration.',
    },
  },
  {
    key: 'luck' as const,
    name: { ru: 'Удача', en: 'Luck' },
    description: {
      ru: 'Повышает шанс выпадения редких предметов и критических событий.',
      en: 'Increases chance of rare drops and critical events.',
    },
  },
] as const;