// src/features/inventory/InventoryPage.tsx
import { useState, useEffect } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';
import type { Slot, Item } from '@/data/items';

const SLOT_NAMES: Record<Slot, { ru: string; en: string }> = {
  helmet:  { ru: 'ШЛЕМ',     en: 'HELMET' },
  chest:   { ru: 'НАГРУДНИК', en: 'CHEST' },
  gloves:  { ru: 'ПЕРЧАТКИ',  en: 'GLOVES' },
  boots:   { ru: 'САПОГИ',    en: 'BOOTS' },
  weapon:  { ru: 'ОРУЖИЕ',    en: 'WEAPON' },
  shield:  { ru: 'ЩИТ',       en: 'SHIELD' },
  cloak:   { ru: 'ПЛАЩ',      en: 'CLOAK' },
  ring:    { ru: 'КОЛЬЦО',    en: 'RING' },
  amulet:  { ru: 'АМУЛЕТ',    en: 'AMULET' },
};

const RARITY_COLORS: Record<string, string> = {
  common:    '#9ca3af',
  uncommon:  '#22c55e',
  rare:      '#3b82f6',
  epic:      '#a855f7',
};

const RARITY_BG: Record<string, string> = {
  common:    'bg-[#9ca3af]/10',
  uncommon:  'bg-[#22c55e]/10',
  rare:      'bg-[#3b82f6]/10',
  epic:      'bg-[#a855f7]/10',
};

export default function InventoryPage() {
  const { 
    language, 
    inventory, 
    equipped,
    equipItem,
    unequipItem,
    removeExpiredBuffs 
  } = useGameStore();

  const [activeTab, setActiveTab] = useState<'equipment' | 'resources' | 'potions'>('equipment');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const currentLang = language || 'ru';

  useEffect(() => {
    removeExpiredBuffs();
  }, [removeExpiredBuffs]);

  // Суммарные бонусы от экипировки
  const totalBonuses = Object.values(equipped || {}).reduce((acc, item) => {
    if (!item?.bonuses) return acc;
    Object.entries(item.bonuses).forEach(([key, val]) => {
      const k = key as keyof typeof acc;
      acc[k] = (acc[k] || 0) + (Number(val) || 0);
    });
    return acc;
  }, {} as Partial<Record<string, number>>);

  // Фильтрация сумки
  const filteredBagItems = inventory.filter((item: Item) => {
    if (activeTab === 'equipment') {
      return ['helmet','chest','gloves','boots','cloak','ring','amulet','weapon','shield'].includes(item.slot || '');
    }
    if (activeTab === 'resources') return item.type === 'resource' || item.type === 'material';
    if (activeTab === 'potions') return item.type === 'consumable';
    return false;
  });

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.inventory || backgrounds.profile})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-8">
          {currentLang === 'ru' ? 'Инвентарь' : 'Inventory'}
        </h1>

        {/* Суммарные бонусы */}
        {Object.keys(totalBonuses).length > 0 && (
          <div className="mb-8 bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl p-5">
            <h3 className="text-[#c9a14d] font-medium mb-3 text-center">
              {currentLang === 'ru' ? 'Бонусы от экипировки' : 'Equipped Bonuses'}
            </h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {Object.entries(totalBonuses).map(([key, value]) => (
                <div key={key} className="bg-[#0a0e17] p-3 rounded-2xl text-center">
                  <div className="text-[#9a8c6e] capitalize">
                    {key === 'strength' ? (currentLang === 'ru' ? 'Сила' : 'Strength') :
                     key === 'agility' ? (currentLang === 'ru' ? 'Ловкость' : 'Agility') :
                     key === 'endurance' ? (currentLang === 'ru' ? 'Выносливость' : 'Endurance') :
                     key === 'intelligence' ? (currentLang === 'ru' ? 'Интеллект' : 'Intelligence') :
                     key === 'luck' ? (currentLang === 'ru' ? 'Удача' : 'Luck') : key}
                  </div>
                  <div className="text-[#c9a14d] text-xl font-bold">+{value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Экипированные слоты (9 штук) — с фоном по редкости */}
        <div className="mb-12">
          <h2 className="text-[#c9a14d] text-xl font-medium mb-4 text-center">
            {currentLang === 'ru' ? 'Надето' : 'Equipped'}
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(SLOT_NAMES) as Slot[]).map((slot) => {
              const equippedItem = equipped[slot];
              const rarity = equippedItem?.rarity || 'common';
              const bgClass = RARITY_BG[rarity];

              return (
                <div
                  key={slot}
                  onClick={() => equippedItem && setSelectedItem(equippedItem)}
                  className={`aspect-square ${bgClass} border-2 rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all p-3 relative overflow-hidden`}
                  style={{ borderColor: RARITY_COLORS[rarity] }}
                >
                  {equippedItem ? (
                    <>
                      <img 
                        src={equippedItem.imageUrl} 
                        alt={equippedItem.name[currentLang as 'ru' | 'en']} 
                        className="w-16 h-16 object-contain mb-2" 
                      />
                      <div className="text-xs text-center text-[#e8d9b8] px-1 line-clamp-2 font-medium">
                        {equippedItem.name[currentLang as 'ru' | 'en']}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-5xl mb-3 opacity-30">🛡️</div>
                      <div className="text-xs text-center text-[#9a8c6e] font-medium tracking-widest">
                        {SLOT_NAMES[slot][currentLang as 'ru' | 'en']}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Сумка */}
        <div>
          <h2 className="text-[#c9a14d] text-xl font-medium mb-4 text-center">
            {currentLang === 'ru' ? 'Сумка' : 'Bag'}
          </h2>

          <div className="flex bg-[#1c2538] rounded-2xl p-1 mb-6">
            {[
              { key: 'equipment', label: currentLang === 'ru' ? 'Экипировка' : 'Equipment' },
              { key: 'resources', label: currentLang === 'ru' ? 'Ресурсы' : 'Resources' },
              { key: 'potions',   label: currentLang === 'ru' ? 'Зелья' : 'Potions' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`flex-1 py-3 text-sm font-medium rounded-xl transition-all ${
                  activeTab === tab.key ? 'bg-[#c9a14d] text-black shadow-md' : 'text-[#9a8c6e] hover:text-[#e8d9b8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-4 gap-3">
            {filteredBagItems.length === 0 ? (
              <div className="col-span-4 text-center py-16 text-[#9a8c6e]">
                {currentLang === 'ru' ? 'Сумка пуста' : 'Bag is empty'}
              </div>
            ) : (
              filteredBagItems.map((item, index) => {
                const borderColor = RARITY_COLORS[item.rarity || 'common'];

                return (
                  <div
                    key={item.instanceId || index}
                    onClick={() => setSelectedItem(item)}
                    className="aspect-square bg-[#1c2538]/90 rounded-2xl flex flex-col items-center justify-center cursor-pointer relative overflow-hidden transition-all border-2"
                    style={{ borderColor }}
                  >
                    <img 
                      src={item.imageUrl} 
                      alt={item.name[currentLang as 'ru' | 'en']} 
                      className="w-14 h-14 object-contain mb-2" 
                    />
                    <div className="text-xs text-center text-[#e8d9b8] px-1 line-clamp-2">
                      {item.name[currentLang as 'ru' | 'en']}
                    </div>

                    {item.stackable && item.count && item.count > 1 && (
                      <div className="absolute bottom-1 right-1 bg-black/80 text-[#c9a14d] text-xs px-1.5 py-0.5 rounded font-medium">
                        ×{item.count}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* МОДАЛЬНОЕ ОКНО */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] rounded-3xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <img 
                src={selectedItem.imageUrl} 
                alt="" 
                className="w-40 h-40 mx-auto object-contain mb-4" 
              />
              <h2 className="text-2xl font-bold text-[#e8d9b8]">
                {selectedItem.name?.[currentLang as 'ru' | 'en']}
              </h2>
              {selectedItem.rarity && (
                <p className="text-xs uppercase tracking-widest mt-1" 
                   style={{ color: RARITY_COLORS[selectedItem.rarity] }}>
                  {selectedItem.rarity.toUpperCase()}
                </p>
              )}
            </div>

            <div className="space-y-4 text-sm text-[#9a8c6e]">
              <p>{selectedItem.description?.[currentLang as 'ru' | 'en'] || (currentLang === 'ru' ? 'Описание предмета будет здесь' : 'Item description will be here')}</p>

              {selectedItem.bonuses && Object.keys(selectedItem.bonuses).length > 0 && (
                <div>
                  <p className="text-[#c9a14d] font-medium mb-2">
                    {currentLang === 'ru' ? 'Бонусы:' : 'Bonuses:'}
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    {Object.entries(selectedItem.bonuses).map(([key, val]) => (
                      <li key={key}>+{Number(val)} к {key}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedItem.levelRequired && (
                <p className="text-amber-400">
                  {currentLang === 'ru' ? 'Требуемый уровень:' : 'Required Level:'} {selectedItem.levelRequired}
                </p>
              )}
            </div>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setSelectedItem(null)}
                className="flex-1 py-4 bg-[#334155] text-white rounded-2xl font-medium"
              >
                {currentLang === 'ru' ? 'Закрыть' : 'Close'}
              </button>

              {selectedItem.slot && (
                <button
                  onClick={() => {
                    if (equipped[selectedItem.slot!]) {
                      unequipItem(selectedItem.slot!);
                    } else {
                      equipItem(selectedItem);
                    }
                    useGameStore.getState().saveToFirebase();
                    setSelectedItem(null);
                  }}
                  className="flex-1 py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl"
                >
                  {equipped[selectedItem.slot!] 
                    ? (currentLang === 'ru' ? 'Снять' : 'Unequip') 
                    : (currentLang === 'ru' ? 'Надеть' : 'Equip')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}