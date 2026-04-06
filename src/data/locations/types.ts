// src/data/locations/types.ts
export interface LocationConfig {
  id: string;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  background: string;           // путь к фоновому изображению
  recommendedLevel: number;
  icon: string;                 // иконка локации

  // Зоны внутри локации
  huntZone: {
    name: { ru: string; en: string };
    description: { ru: string; en: string };
    path: string;               // /forest/battle
  };
  gatheringZone: {
    name: { ru: string; en: string };
    description: { ru: string; en: string };
    path: string;               // /forest/gathering
  };
}