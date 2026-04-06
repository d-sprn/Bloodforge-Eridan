// src/stores/useGameStore.ts
import { create } from 'zustand';
import { loadUserData, saveUserData } from '@/firebase';
import type { Slot, Item } from '@/data/items';
import { CAMP_UPGRADES, getUpgradeCost } from '@/data/campUpgrades';
import type { RaceId, BaseClassId } from '@/data/professions/types';

interface Character {
  id: string;
  username: string;
  photoUrl?: string;
  avatarId?: string;

  level: number;
  race: RaceId;
  gender: 'male' | 'female';
  baseClass: BaseClassId;

  firstProfession: string | null;
  secondProfession: string | null;

  hp: { current: number; max: number };
  rage: { current: number; max: number };
  exp: { current: number; toNext: number };

  coins: number;
  forgeShards: number;
  stars: number;

  stats: {
    strength: number;
    agility: number;
    endurance: number;
    intelligence: number;
    luck: number;
  };

  skillPoints: number;
}

interface PlayerQuest {
  id: string;
  progress: number;
  completed: boolean;
}
export interface GameState {
  language: 'ru' | 'en' | null;
  setLanguage: (lang: 'ru' | 'en') => void;

  character: Character | null;
  setCharacter: (char: Character | null) => void;

  isInitialized: boolean;
  setInitialized: () => void;

  // Квесты
  playerQuests: PlayerQuest[];
  acceptQuest: (questId: string) => void;
  updateQuestProgress: (questId: string, amount: number) => void;
  completeQuest: (questId: string) => void;

  // Инвентарь и экипировка
  inventory: Item[];
  equipped: Partial<Record<Slot, Item>>;

  addToInventory: (item: Item) => void;
  equipItem: (item: Item) => void;
  unequipItem: (slot: Slot) => void;

  // Прогресс
  increaseStat: (statKey: keyof Character['stats']) => void;
  levelUp: () => void;

  // Профессии
  setFirstProfession: (professionId: string) => void;
  setSecondProfession: (professionId: string) => void;

  saveToLocalStorage: () => void;
  loadFromLocalStorage: (uid: string) => Promise<void>;

  spendCoins: (amount: number) => boolean;
  spendForgeShards: (amount: number) => boolean;
  upgradeItemRarity: (itemId: string) => void;

  // Баффы
  activeBuffs: Array<{
    id: string;
    name: { ru: string; en: string };
    effect: Partial<Record<string, number>>;
    durationMinutes: number;
    startTime: number;
  }>;

  addBuff: (buff: any) => void;
  removeExpiredBuffs: () => void;

  // Лагерь
  campUpgrades: Record<string, { level: number }>;
  lastActiveTimestamp: number | null;
  recalculateStatsFromCamp: () => void;

  addForgeShards: (amount: number) => void;
  buyCampUpgrade: (upgradeId: string) => boolean;
  claimOfflineIncome: () => number;

  // Оптимизация сохранения
  isDirty: boolean;
  lastSavedTimestamp: number;
  saveToFirebase: () => Promise<void>;
  loadCharacter: (uid: string) => Promise<void>;

  addCoins: (amount: number) => void;
  updateRage: (delta: number) => void;
}

export const useGameStore = create<GameState>((set, get) => ({
language: null,
  setLanguage: (lang) => set({ language: lang }),

  character: null,
  setCharacter: (char) => set({ character: char }),

  isInitialized: false,
  setInitialized: () => set({ isInitialized: true }),

  // Квесты
  playerQuests: [],
  acceptQuest: (questId) => set((state) => ({
    playerQuests: [...state.playerQuests, { id: questId, progress: 0, completed: false }],
    isDirty: true,
  })),

  updateQuestProgress: (questId, amount) => set((state) => ({
    playerQuests: state.playerQuests.map(q =>
      q.id === questId ? { ...q, progress: Math.min(q.progress + amount, 999) } : q
    ),
    isDirty: true,
  })),

  completeQuest: (questId) => set((state) => ({
    playerQuests: state.playerQuests.map(q =>
      q.id === questId ? { ...q, completed: true } : q
    ),
    isDirty: true,
  })),

  inventory: [],
  equipped: {},

  addToInventory: (item) => set((state) => ({
    inventory: [...state.inventory, { ...item, instanceId: `inst_${Date.now()}_${Math.floor(Math.random() * 999999)}` }],
    isDirty: true,
  })),
  equipItem: (item: Item) =>
    set((state) => {
      if (!state.character || !item.slot) return state;

      const newEquipped = { ...state.equipped };
      const oldItem = newEquipped[item.slot];

      let newInventory = [...state.inventory];
      if (oldItem) newInventory.push(oldItem);

      newInventory = newInventory.filter(i => 
        !(i.id === item.id && (i.instanceId === item.instanceId || !i.instanceId))
      );

      newEquipped[item.slot] = item;

      let newMaxHp = 80 + (state.character.stats.endurance * 8) + (state.character.stats.strength * 3);
      const newStats = { ...state.character.stats };

      if (item.bonuses) {
        Object.entries(item.bonuses).forEach(([key, val]) => {
          const bonus = val || 0;
          if (key === 'hp') {
            newMaxHp += bonus;
          } else {
            const statKey = key as keyof Character['stats'];
            newStats[statKey] = (newStats[statKey] || 0) + bonus;
          }
        });
      }

      return {
        equipped: newEquipped,
        inventory: newInventory,
        character: {
          ...state.character,
          stats: newStats,
          hp: {
            current: Math.min(state.character.hp.current, newMaxHp),
            max: Math.max(50, newMaxHp),
          },
        },
        isDirty: true,
      };
    }),

  unequipItem: (slot: Slot) =>
    set((state) => {
      if (!state.character || !state.equipped[slot]) return state;

      const itemToUnequip = state.equipped[slot]!;
      const newEquipped = { ...state.equipped };
      delete newEquipped[slot];

      const newInventory = [...state.inventory, itemToUnequip];

      let newMaxHp = 80 + (state.character.stats.endurance * 8) + (state.character.stats.strength * 3);
      const newStats = { ...state.character.stats };

      if (itemToUnequip.bonuses) {
        Object.entries(itemToUnequip.bonuses).forEach(([key, val]) => {
          const bonus = val || 0;
          if (key === 'hp') {
            newMaxHp -= bonus;
          } else {
            const statKey = key as keyof Character['stats'];
            newStats[statKey] = Math.max(0, (newStats[statKey] || 0) - bonus);
          }
        });
      }

      return {
        equipped: newEquipped,
        inventory: newInventory,
        character: {
          ...state.character,
          stats: newStats,
          hp: {
            current: Math.min(state.character.hp.current, newMaxHp),
            max: Math.max(50, newMaxHp),
          },
        },
        isDirty: true,
      };
    }),

increaseStat: (statKey) => set((state) => {
    if (!state.character || state.character.skillPoints <= 0) return state;
    const newStats = { ...state.character.stats };
    newStats[statKey] = (newStats[statKey] || 0) + 1;
    const newMaxHp = 80 + (newStats.endurance * 8) + (newStats.strength * 3);

    return {
      character: {
        ...state.character,
        stats: newStats,
        hp: { current: state.character.hp.current, max: newMaxHp },
        skillPoints: state.character.skillPoints - 1,
      },
      isDirty: true,
    };
  }),

  levelUp: () => set((state) => {
    if (!state.character || state.character.exp.current < state.character.exp.toNext) return state;
    const newLevel = state.character.level + 1;
    const newToNext = Math.floor(state.character.exp.toNext * 1.35);

    return {
      character: {
        ...state.character,
        level: newLevel,
        exp: { current: 0, toNext: newToNext },
        skillPoints: state.character.skillPoints + 3,
        hp: { current: state.character.hp.max + 25, max: state.character.hp.max + 25 },
        rage: { current: state.character.rage.max + 12, max: state.character.rage.max + 12 },
      },
      isDirty: true,
    };
  }),

  setFirstProfession: (professionId) => set((state) => ({
    character: state.character ? { ...state.character, firstProfession: professionId } : null,
    isDirty: true,
  })),

  setSecondProfession: (professionId) => set((state) => ({
    character: state.character ? { ...state.character, secondProfession: professionId } : null,
    isDirty: true,
  })),

  spendCoins: (amount) => {
    const state = get();
    if (!state.character || state.character.coins < amount) return false;
    set((s) => ({
      character: s.character ? { ...s.character, coins: s.character.coins - amount } : null,
      isDirty: true,
    }));
    return true;
  },

  spendForgeShards: (amount) => {
    const state = get();
    if (!state.character || state.character.forgeShards < amount) return false;
    set((s) => ({
      character: s.character ? { ...s.character, forgeShards: s.character.forgeShards - amount } : null,
      isDirty: true,
    }));
    return true;
  },
  upgradeItemRarity: (itemId: string) =>
    set((state) => {
      if (!state.character) return state;

      const allItems: Item[] = [
        ...state.inventory,
        ...Object.values(state.equipped).filter((i): i is Item => Boolean(i)),
      ];

      const matchingItems = allItems.filter(i => i.id === itemId);
      if (matchingItems.length < 2) return state;

      const baseItem = matchingItems[0];
      if (!baseItem.rarity || baseItem.rarity === 'epic') return state;

      const rarityOrder: Record<string, number> = { common: 0, uncommon: 1, rare: 2, epic: 3 };
      const currentRarityLevel = rarityOrder[baseItem.rarity];
      const newRarityKey = Object.keys(rarityOrder)[currentRarityLevel + 1] as 'common' | 'uncommon' | 'rare' | 'epic';

      let removed = 0;
      let newInventory = state.inventory.filter(item => {
        if (item.id === itemId && removed < 2) {
          removed++;
          return false;
        }
        return true;
      });

      const newEquipped = { ...state.equipped };
      Object.keys(newEquipped).forEach((slotKey) => {
        const slot = slotKey as Slot;
        const eqItem = newEquipped[slot];
        if (eqItem && eqItem.id === itemId && removed < 2) {
          delete newEquipped[slot];
          removed++;
        }
      });

      const multiplier = 1.35;

      const upgradedItem: Item = {
        ...baseItem,
        rarity: newRarityKey,
        sellPrice: Math.floor(baseItem.sellPrice * 1.8),
        price: Math.floor(baseItem.price * 2.2),
        bonuses: baseItem.bonuses 
          ? Object.fromEntries(
              Object.entries(baseItem.bonuses).map(([key, value]) => [
                key, 
                Math.floor((value || 0) * multiplier)
              ])
            ) as any 
          : undefined,
      };

      return {
        inventory: [...newInventory, upgradedItem],
        equipped: newEquipped,
        isDirty: true,
      };
    }),

  activeBuffs: [],
  addBuff: (buff) => set((state) => ({ 
    activeBuffs: [...state.activeBuffs, { ...buff, startTime: Date.now() }], 
    isDirty: true 
  })),
  removeExpiredBuffs: () => set((state) => ({
    activeBuffs: state.activeBuffs.filter(b => (Date.now() - b.startTime) / 60000 < b.durationMinutes)
  })),

  campUpgrades: {},
  lastActiveTimestamp: null,

  addForgeShards: (amount) => set((state) => ({
    character: state.character 
      ? { ...state.character, forgeShards: Math.max(0, (state.character.forgeShards || 0) + amount) } 
      : null,
    isDirty: true,
  })),

  buyCampUpgrade: (upgradeId) => {
    const state = get();
    if (!state.character) return false;

    const upgrade = CAMP_UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return false;

    const currentLevel = state.campUpgrades[upgradeId]?.level || 0;
    if (currentLevel >= upgrade.maxLevel) return false;

    const cost = getUpgradeCost(upgrade, currentLevel);
    if (state.character.forgeShards < cost) return false;

    set((s) => ({
      character: s.character ? { ...s.character, forgeShards: s.character.forgeShards - cost } : null,
      campUpgrades: {
        ...s.campUpgrades,
        [upgradeId]: { level: currentLevel + 1 }
      },
      isDirty: true,
    }));

    get().recalculateStatsFromCamp();
    return true;
  },
  recalculateStatsFromCamp: () =>
    set((state) => {
      if (!state.character) return state;

      let bonusStrength = 0, bonusAgility = 0, bonusEndurance = 0, bonusIntelligence = 0, bonusLuck = 0;

      Object.entries(state.campUpgrades).forEach(([id, data]) => {
        const upgrade = CAMP_UPGRADES.find(u => u.id === id);
        if (!upgrade || upgrade.effect.type !== 'statBonus' || !upgrade.effect.statKey) return;

        const level = data.level || 0;
        const bonusPerLevel = upgrade.effect.valuePerLevel;

        switch (upgrade.effect.statKey) {
          case 'strength': bonusStrength += level * bonusPerLevel; break;
          case 'agility': bonusAgility += level * bonusPerLevel; break;
          case 'endurance': bonusEndurance += level * bonusPerLevel; break;
          case 'intelligence': bonusIntelligence += level * bonusPerLevel; break;
          case 'luck': bonusLuck += level * bonusPerLevel; break;
        }
      });

      const newStats = {
        strength: (state.character.stats.strength || 8) + bonusStrength,
        agility: (state.character.stats.agility || 8) + bonusAgility,
        endurance: (state.character.stats.endurance || 8) + bonusEndurance,
        intelligence: (state.character.stats.intelligence || 5) + bonusIntelligence,
        luck: (state.character.stats.luck || 5) + bonusLuck,
      };

      const newMaxHp = 80 + (newStats.endurance * 8) + (newStats.strength * 3);

      return {
        character: {
          ...state.character,
          stats: newStats,
          hp: { current: state.character.hp.current, max: newMaxHp },
        },
        isDirty: true,
      };
    }),

claimOfflineIncome: () => {
    const state = get();
    if (!state.character) return 0;

    const lastActive = state.lastActiveTimestamp || Date.now();
    const hoursOffline = Math.min(12, (Date.now() - lastActive) / (1000 * 3600));
    const shardsEarned = Math.floor(hoursOffline * 12);

    set((s) => ({
      character: s.character 
        ? { ...s.character, forgeShards: (s.character.forgeShards || 0) + shardsEarned } 
        : null,
      lastActiveTimestamp: Date.now(),
      isDirty: true,
    }));

    return shardsEarned;
  },
    // === LOCAL-FIRST + ОПТИМИЗАЦИЯ ===
  isDirty: false,
  lastSavedTimestamp: 0,

  // Сохранение в localStorage (мгновенное)
  saveToLocalStorage: () => {
    const state = get();
    if (!state.character?.id) return;

    const STORAGE_KEY = 'fightclub_game_state';   // ← добавили сюда

    const dataToSave = {
      character: state.character,
      inventory: state.inventory,
      equipped: state.equipped,
      playerQuests: state.playerQuests,
      campUpgrades: state.campUpgrades,
      lastActiveTimestamp: Date.now(),
      language: state.language,
    };

    try {
      localStorage.setItem(`${STORAGE_KEY}_${state.character.id}`, JSON.stringify(dataToSave));
    } catch (e) {
      console.error('Ошибка сохранения в localStorage:', e);
    }
  },

  // Загрузка из localStorage
  loadFromLocalStorage: async (uid: string) => {
    const STORAGE_KEY = 'fightclub_game_state';   // ← добавили сюда

    try {
      const saved = localStorage.getItem(`${STORAGE_KEY}_${uid}`);
      if (!saved) return;

      const parsed = JSON.parse(saved);

      set({
        character: parsed.character || null,
        inventory: parsed.inventory || [],
        equipped: parsed.equipped || {},
        playerQuests: parsed.playerQuests || [],
        campUpgrades: parsed.campUpgrades || {},
        lastActiveTimestamp: parsed.lastActiveTimestamp || Date.now(),
        language: parsed.language || null,
        isDirty: false,
        isInitialized: true,
      });
    } catch (e) {
      console.error('Ошибка загрузки из localStorage:', e);
    }
  },

  saveToFirebase: async () => {
    const state = get();
    if (!state.character?.id || !state.isDirty) return;

    const now = Date.now();
    if (now - state.lastSavedTimestamp < 60000) return; // защита от частых сохранений

    try {
      await saveUserData(state.character.id, {
        character: state.character,
        inventory: state.inventory,
        equipped: state.equipped,
        playerQuests: state.playerQuests,
        campUpgrades: state.campUpgrades,
        lastActiveTimestamp: Date.now(),
        language: state.language,
      });

      set({ isDirty: false, lastSavedTimestamp: now });
      console.log('✅ Сохранено в Firebase');
    } catch (err) {
      console.error('❌ Ошибка сохранения в Firebase:', err);
    }
  },

  loadCharacter: async (uid: string) => {
    // Эта функция теперь используется только для фоновой синхронизации
    try {
      const savedData = await loadUserData(uid);
      if (savedData && savedData.character) {
        set({
          character: savedData.character,
          inventory: savedData.inventory || [],
          equipped: savedData.equipped || {},
          playerQuests: savedData.playerQuests || [],
          campUpgrades: savedData.campUpgrades || {},
          lastActiveTimestamp: savedData.lastActiveTimestamp || Date.now(),
          language: savedData.language || null,
          isDirty: false,
        });
        get().saveToLocalStorage(); // обновляем localStorage свежими данными
      }
    } catch (error) {
      console.warn('Не удалось загрузить из Firebase, используем localStorage');
    }
  },

  addCoins: (amount) => set((state) => ({
    character: state.character ? { ...state.character, coins: Math.max(0, state.character.coins + amount) } : null,
    isDirty: true,
  })),

  

  updateRage: (delta) => set((state) => {
    if (!state.character) return state;
    const { current, max } = state.character.rage;
    const newCurrent = Math.max(0, Math.min(max, current + delta));
    return {
      character: {
        ...state.character,
        rage: { ...state.character.rage, current: newCurrent },
      },
      isDirty: true,
    };
  }),

  

  
}));


