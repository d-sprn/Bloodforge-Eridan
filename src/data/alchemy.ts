// src/data/alchemy.ts
import type { Item } from '@/data/items';

export const ALCHEMY_ITEMS: Item[] = [
  {
    id: "health_potion_small",
    name: { ru: "Малое зелье здоровья", en: "Small Health Potion" },
    description: { 
      ru: "Восстанавливает 50 единиц здоровья.", 
      en: "Restores 50 health points." 
    },
    slot: undefined, // расходник
    imageUrl: "/items/alchemy/health_potion_small.webp",
    prompt: "modern lineage 2 small health potion, red liquid in glass vial with cork, glowing softly, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6",
    price: 80,

    sellPrice: 32,
    levelRequired: 1,
    rarity: "common",
    stackable: true,
    maxStack: 20,
    bonuses: { hp: 50 }
  },
  {
    id: "rage_potion",
    name: { ru: "Зелье ярости", en: "Rage Potion" },
    description: { 
      ru: "Восстанавливает 60 единиц ярости.", 
      en: "Restores 60 rage points." 
    },
    slot: undefined,
    imageUrl: "/items/alchemy/rage_potion.webp",
    prompt: "modern lineage 2 rage potion, red-orange bubbling liquid in vial with flame aura, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6",
    price: 120,
    sellPrice: 48,
    levelRequired: 5,
    rarity: "uncommon",
    stackable: true,
    maxStack: 15,
    bonuses: { rage: 60 }
  },
  {
    id: "strength_potion",
    name: { ru: "Зелье силы", en: "Strength Potion" },
    description: { 
      ru: "Увеличивает силу на 5 на 30 минут.", 
      en: "Increases strength by 5 for 30 minutes." 
    },
    slot: undefined,
    imageUrl: "/items/alchemy/strength_potion.webp",
    prompt: "modern lineage 2 strength potion, deep red liquid with fiery glow in glass vial, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6",
    price: 180,
    sellPrice: 72,
    levelRequired: 8,
    rarity: "uncommon",
    stackable: true,
    maxStack: 10,
    bonuses: { strength: 5 }
  },
  {
    id: "healing_herb",
    name: { ru: "Целебная трава", en: "Healing Herb" },
    description: { 
      ru: "Редкая трава, используемая для зелий.", 
      en: "Rare herb used for potions." 
    },
    slot: undefined,
    imageUrl: "/items/alchemy/healing_herb.webp",
    prompt: "modern lineage 2 healing herb bundle, green leaves with glowing veins, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6",
    price: 25,
    sellPrice: 10,
    levelRequired: 1,
    rarity: "common",
    stackable: true,
    maxStack: 99
  },
  {
    id: "mana_potion",
    name: { ru: "Зелье маны", en: "Mana Potion" },
    description: { 
      ru: "Восстанавливает 40 единиц интеллекта (маны).", 
      en: "Restores 40 intelligence (mana) points." 
    },
    slot: undefined,
    imageUrl: "/items/alchemy/mana_potion.webp",
    prompt: "modern lineage 2 mana potion, blue glowing liquid in elegant vial, fantasy style, thick black outlines, white background --ar 1:1 --stylize 150 --v 6",
    price: 110,
    sellPrice: 44,
    levelRequired: 7,
    rarity: "uncommon",
    stackable: true,
    maxStack: 15,
    bonuses: { intelligence: 40 }
  }
];