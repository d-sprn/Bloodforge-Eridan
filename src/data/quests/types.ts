// src/data/quests/types.ts

export type QuestType = 'kill' | 'collect' | 'talk' | 'daily';

export interface Quest {
  id: string;
  type: QuestType;
  title: { ru: string; en: string };
  description: { ru: string; en: string };
  
  target?: string;                    // id моба или ресурса
  requiredAmount: number;
  
  recommendedLevel: number;           // с какого уровня квест становится доступен
  
  reward: {
    coins?: number;
    forgeShards?: number;
    exp?: number;
    items?: Array<{ itemId: string; count: number }>;
  };
  
  isDaily?: boolean;
  npcId?: string;                     // от какого NPC выдаётся (для городских квестов)
}