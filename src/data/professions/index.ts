// src/data/professions/index.ts
import { HUMAN_PROFESSIONS } from './human';
import { ELF_PROFESSIONS } from './elf';
import { ORC_PROFESSIONS } from './orc';
import { DARK_ELF_PROFESSIONS } from './dark_elf';
import type { Profession, RaceId, BaseClassId } from './types';

export const ALL_PROFESSIONS: Profession[] = [
  ...HUMAN_PROFESSIONS,
  ...ELF_PROFESSIONS,
  ...ORC_PROFESSIONS,
  ...DARK_ELF_PROFESSIONS,
];

export const getProfessionsByRace = (race: RaceId): Profession[] => {
  switch (race) {
    case 'human': return HUMAN_PROFESSIONS;
    case 'elf': return ELF_PROFESSIONS;
    case 'orc': return ORC_PROFESSIONS;
    case 'dark_elf': return DARK_ELF_PROFESSIONS;
    default: return [];
  }
};

export const getSecondProfessions = (race: RaceId, baseClass: BaseClassId): Profession[] => {
  return getProfessionsByRace(race).filter(p => 
    p.levelRequired === 40 && p.baseClass === baseClass
  );
};