// src/data/mobs/index.ts
import { forestMobs } from './forest';
import { easternFieldsMobs } from './eastern-fields';
import { forgottenTempleMobs } from './forgotten-temple';
import { ancientMinesMobs } from './ancient-mines';
import { shadowcaveMobs } from './shadowcave';
import { ironpeaksMobs } from './ironpeaks';

export const ALL_MOBS = {
  // Эридан
  forest: forestMobs,
  fields: easternFieldsMobs,        // Восточные поля

  // Шэдоухейвен
  shadowcave: shadowcaveMobs,
  temple: forgottenTempleMobs,      // Забытый храм

  // Айронфордж
  ironpeaks: ironpeaksMobs,
  mines: ancientMinesMobs,          // Древние рудники
};

export const getMobsByLocation = (locationId: string) => {
  return ALL_MOBS[locationId as keyof typeof ALL_MOBS] || [];
};