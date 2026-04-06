// src/data/tavernServices.ts
import type { GameState } from '@/stores/useGameStore';

export interface TavernService {
  id: string;
  name: { ru: string; en: string };
  price: number;
  desc: { ru: string; en: string };
  action: (actions: {
    setCharacter: GameState['setCharacter'];
    updateRage: GameState['updateRage'];
    addBuff: GameState['addBuff'];
    addCoins: GameState['addCoins'];
    character: GameState['character'];   // ← добавили character
  }) => void;
}

export const TAVERN_SERVICES: TavernService[] = [
  {
    id: 'rest',
    name: { ru: 'Отдохнуть', en: 'Rest' },
    price: 0,
    desc: { ru: 'Полностью восстановить HP и Ярость', en: 'Fully restore HP and Rage' },
    action: ({ setCharacter, character }) => {
      if (!character) return;
      setCharacter({
        ...character,
        hp: { ...character.hp, current: character.hp.max },
        rage: { ...character.rage, current: character.rage.max },
      });
    },
  },
  {
    id: 'meal',
    name: { ru: 'Плотный обед', en: 'Hearty Meal' },
    price: 45,
    desc: { ru: '+15% опыта на 1 час', en: '+15% EXP for 1 hour' },
    action: ({ addBuff }) => {
      addBuff({
        id: 'meal_buff',
        name: { ru: 'Сытый обед', en: 'Hearty Meal' },
        effect: { expMultiplier: 1.15 },
        durationMinutes: 60,
      });
    },
  },
  {
    id: 'beer',
    name: { ru: 'Крепкое пиво', en: 'Strong Ale' },
    price: 35,
    desc: { ru: '+30 Ярости и +10% к силе на 30 мин', en: '+30 Rage and +10% Strength for 30 min' },
    action: ({ updateRage, addBuff }) => {
      updateRage(30);
      addBuff({
        id: 'beer_buff',
        name: { ru: 'Эффект пива', en: 'Ale Effect' },
        effect: { strength: 10 },
        durationMinutes: 30,
      });
    },
  },
  {
    id: 'room',
    name: { ru: 'Снять комнату', en: 'Rent a Room' },
    price: 80,
    desc: { ru: 'Пассивный доход ~50 монет в час пока вы оффлайн', en: 'Passive ~50 coins per hour while offline' },
    action: ({ addCoins }) => {
      addCoins(50);
    },
  },
];