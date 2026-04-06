// src/data/cities/types.ts

export interface CitySectionItem {
  name: { ru: string; en: string };
  path: string;
  desc: { ru: string; en: string };
}

export interface CitySection {
  id: string;
  type: 'locations' | 'npcs' | 'quests';
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  imageUrl: string;
  items: CitySectionItem[];
}

export interface CityData {
  id: string;
  name: { ru: string; en: string };
  background: string;
  sections: CitySection[];
}