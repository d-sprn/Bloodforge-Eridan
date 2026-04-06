// src/data/items/index.ts
import type { Item } from './types';
import type { Slot } from './types';
import type { Rarity } from './types';
// ====================== ТИПЫ ======================
export type { Rarity, Slot, Item } from './types';

// ====================== КОЛЛЕКЦИИ ПО СЛОТАМ ======================
export * from './/helmets';
export * from './/chests';
export * from './/gloves';
export * from './/boots';
export * from './/weapons';
export * from './/shields';
export * from './/cloaks';
export * from './/rings';
export * from './/amulets';

// ====================== ОБЩИЙ МАССИВ ВСЕЙ ЭКИПИРОВКИ ======================
import { helmets } from './/helmets';
import { chests } from './/chests';
import { gloves } from './/gloves';
import { boots } from './/boots';
import { weapons } from './/weapons';
import { shields } from './/shields';
import { cloaks } from './/cloaks';
import { rings } from './/rings';
import { amulets } from './/amulets';

export const ALL_EQUIPMENT: Item[] = [
  ...helmets,
  ...chests,
  ...gloves,
  ...boots,
  ...weapons,
  ...shields,
  ...cloaks,
  ...rings,
  ...amulets,
];

// ====================== УДОБНЫЕ ФИЛЬТРЫ ======================

/** Получить все предметы определённого слота */
export const getItemsBySlot = (slot: Slot): Item[] => {
  return ALL_EQUIPMENT.filter(item => item.slot === slot);
};

/** Получить все предметы определённой редкости */
export const getItemsByRarity = (rarity: Rarity): Item[] => {
  return ALL_EQUIPMENT.filter(item => item.rarity === rarity);
};

/** Получить предметы в диапазоне уровней */
export const getItemsByLevel = (minLevel: number, maxLevel?: number): Item[] => {
  return ALL_EQUIPMENT.filter(item => {
    if (maxLevel !== undefined) {
      return item.levelRequired >= minLevel && item.levelRequired <= maxLevel;
    }
    return item.levelRequired >= minLevel;
  });
};

/** Получить все предметы определённого сета (по префиксу названия) */
export const getItemsBySet = (setName: string): Item[] => {
  const prefix = setName.toLowerCase();
  return ALL_EQUIPMENT.filter(item => 
    item.id.toLowerCase().startsWith(prefix) || 
    item.name.ru.toLowerCase().includes(prefix) ||
    item.name.en.toLowerCase().includes(prefix)
  );
};

/** Найти предмет по ID */
export const getItemById = (id: string): Item | undefined => {
  return ALL_EQUIPMENT.find(item => item.id === id);
};

export default {
  ALL_EQUIPMENT,
  getItemsBySlot,
  getItemsByRarity,
  getItemsByLevel,
  getItemsBySet,
  getItemById,
};