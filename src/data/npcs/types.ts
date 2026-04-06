// src/data/npcs/types.ts

export type NpcRole = 
  | 'keeper'      // выдаёт первую профессию
  | 'guard'       // воинская ветка
  | 'wanderer'    // магическая ветка
  | 'warden'      // для Shadowhaven
  | 'blacksmith'
  | 'alchemist'
  | 'scholar'
  | 'scout'
  | 'commander';

export interface Npc {
  id: string;
  cityId: string;           // 'eridan' | 'shadowhaven' | 'ironforge'
  role: NpcRole;
  name: { ru: string; en: string };
  avatar: string;
  backgroundStory: { ru: string; en: string };
  greeting: { ru: string; en: string };
}