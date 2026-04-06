// src/data/professions/professionSystem.ts
import { getProfessionsByRace } from './index';
import type { RaceId, BaseClassId } from './types';

// Связь между NPC → Квест → Профессия
export interface ProfessionQuestLink {
  npcId: string;
  questId: string;
  nextNpcId: string;           // к кому возвращаться после выполнения квеста
  professionId: string;        // какую профессию выдать после успешного выполнения
  requiredBaseClass?: BaseClassId;
}

// Связи для получения профессий
export const PROFESSION_QUEST_LINKS: ProfessionQuestLink[] = [
  // ====================== ПЕРВАЯ ПРОФЕССИЯ (Эридан) ======================
  {
    npcId: 'keeper',
    questId: 'profession_first_warrior',
    nextNpcId: 'guard',
    professionId: '',                    // будет определяться динамически
    requiredBaseClass: 'warrior',
  },
  {
    npcId: 'keeper',
    questId: 'profession_first_mage',
    nextNpcId: 'wanderer',
    professionId: '',
    requiredBaseClass: 'mage',
  },

  // ====================== ВТОРАЯ ПРОФЕССИЯ (Shadowhaven) ======================
  {
    npcId: 'shadow_keeper',
    questId: 'profession_second_warrior',
    nextNpcId: 'shadow_warden',
    professionId: '',
    requiredBaseClass: 'warrior',
  },
  {
    npcId: 'shadow_keeper',
    questId: 'profession_second_mage',
    nextNpcId: 'shadow_mage',
    professionId: '',
    requiredBaseClass: 'mage',
  },
];

/**
 * Возвращает id профессии, которую должен получить игрок после выполнения квеста
 */
export const getProfessionForQuest = (
  questId: string, 
  race: RaceId, 
  baseClass: BaseClassId
): string | null => {
  const link = PROFESSION_QUEST_LINKS.find(l => l.questId === questId);
  if (!link) return null;

  const allProfessions = getProfessionsByRace(race);
  
  // Ищем профессию по baseClass и уровню (20 = первая, 40 = вторая)
  const levelRequired = link.questId.includes('second') ? 40 : 20;

  const profession = allProfessions.find(p => 
    p.baseClass === baseClass && p.levelRequired === levelRequired
  );

  return profession?.id || null;
};

/**
 * Проверяет, может ли игрок взять этот квест у данного NPC
 */
export const canTakeProfessionQuest = (
  npcId: string, 
  questId: string, 
  character: any
): boolean => {
  const link = PROFESSION_QUEST_LINKS.find(l => l.questId === questId);
  if (!link) return false;

  if (link.npcId !== npcId) return false;

  // Проверка базового класса
  if (link.requiredBaseClass && character.baseClass !== link.requiredBaseClass) {
    return false;
  }

  // Проверка уровня
  const minLevel = link.questId.includes('second') ? 38 : 18;
  if (character.level < minLevel) return false;

  return true;
};