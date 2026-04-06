// src/features/city/ForgePage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { FORGES } from '@/data/forges';
import type { Item, Rarity } from '@/data/items';

const RARITY_COLORS: Record<Rarity, string> = {
  common: '#9ca3af',
  uncommon: '#22c55e',
  rare: '#3b82f6',
  epic: '#a855f7',
};

export default function ForgePage() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();
  
  const { 
    language, 
    character, 
    inventory, 
    equipped, 
    spendCoins, 
    spendForgeShards, 
    upgradeItemRarity 
  } = useGameStore();

  const currentLang = language || 'ru';
  const forge = cityId ? FORGES[cityId] : null;

  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [upgradedItem, setUpgradedItem] = useState<Item | null>(null);

  if (!forge || !character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Кузница не найдена' : 'Forge not found'}
      </div>
    );
  }

  const allPlayerItems: Item[] = [
    ...inventory,
    ...Object.values(equipped).filter((i): i is Item => Boolean(i)),
  ];

  const itemGroups = allPlayerItems.reduce((acc: Record<string, Item[]>, item) => {
    if (!item?.id || item.rarity === 'epic') return acc;
    if (!acc[item.id]) acc[item.id] = [];
    acc[item.id].push(item);
    return acc;
  }, {});

  const upgradableItems = Object.entries(itemGroups)
    .filter(([, items]) => items.length >= 2)
    .map(([, items]) => ({
      ...items[0],
      count: items.length,
    }));

  const openUpgradeModal = (item: Item) => {
    setSelectedItem(item);
    setShowConfirm(true);
  };

  const confirmUpgrade = () => {
    if (!selectedItem) return;

    const baseCostCoins = 150;
    const baseCostShards = 40;
    const rarityMultiplier = selectedItem.rarity === 'common' ? 1 : 
                             selectedItem.rarity === 'uncommon' ? 1.4 : 1.8;

    const costCoins = Math.floor(baseCostCoins * rarityMultiplier);
    const costShards = Math.floor(baseCostShards * rarityMultiplier);

    if (!spendCoins(costCoins) || !spendForgeShards(costShards)) {
      // Показываем модалку недостатка ресурсов вместо alert
      alert(currentLang === 'ru' ? 'Недостаточно ресурсов для улучшения!' : 'Not enough resources for upgrade!');
      setShowConfirm(false);
      return;
    }

    upgradeItemRarity(selectedItem.id);

    // Находим улучшенный предмет
    const allItemsAfter = [...inventory, ...Object.values(equipped).filter((i): i is Item => Boolean(i))];
    const newlyUpgraded = allItemsAfter.find(i => 
      i.id === selectedItem.id && i.rarity !== selectedItem.rarity
    );

    setUpgradedItem(newlyUpgraded || selectedItem);
    setShowConfirm(false);
    setSelectedItem(null);
    setShowSuccess(true);   // ← показываем окно успеха
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${forge.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-2">
          {forge.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-center text-[#c9a14d] mb-8">
          {forge.blacksmithName[currentLang as 'ru' | 'en']}
        </p>

        <div className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl p-6 mb-8">
          <p className="text-[#9a8c6e]">{forge.description[currentLang as 'ru' | 'en']}</p>
        </div>

        <h2 className="text-[#c9a14d] text-xl mb-4">
          {currentLang === 'ru' ? 'Доступно для улучшения' : 'Available for upgrade'}
        </h2>

        {upgradableItems.length === 0 ? (
          <div className="text-center py-16 text-[#9a8c6e] bg-[#1c2538]/50 rounded-3xl">
            {currentLang === 'ru' 
              ? 'У вас нет предметов, которые можно улучшить (нужно минимум 2 одинаковых, не эпик)' 
              : 'No items available for upgrade (need at least 2 identical, not epic)'}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {upgradableItems.map((item, index) => (
              <div 
                key={item.id + index}
                onClick={() => openUpgradeModal(item)}
                className="bg-[#1c2538] border border-[#3a4559] hover:border-[#c9a14d] rounded-3xl p-5 flex items-center gap-5 cursor-pointer transition-all active:scale-[0.98]"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.name[currentLang as 'ru' | 'en']} 
                  className="w-20 h-20 object-contain flex-shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <div className="text-[#e8d9b8] font-medium text-lg truncate">
                    {item.name[currentLang as 'ru' | 'en']}
                  </div>
                  <div className="text-[#9a8c6e] text-sm mt-1">
                    {currentLang === 'ru' ? 'Количество:' : 'Count:'} {item.count} • 
                    <span style={{ color: RARITY_COLORS[item.rarity || 'common'] }}>
                      {item.rarity?.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="text-[#c9a14d] text-2xl">→</div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => navigate(`/city/${cityId}`)}
          className="w-full mt-12 py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          {currentLang === 'ru' ? 'Вернуться в город' : 'Return to City'}
        </button>
      </div>

      {/* Модальное окно подтверждения */}
      {showConfirm && selectedItem && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] border border-[#c9a14d] rounded-3xl max-w-md w-full p-6 text-[#e8d9b8]">
            <div className="text-center mb-6">
              <img src={selectedItem.imageUrl} alt="" className="w-32 h-32 mx-auto object-contain mb-4" />
              <h2 className="text-2xl font-bold text-white">{selectedItem.name[currentLang as 'ru' | 'en']}</h2>
            </div>

            <div className="bg-[#0a0e17] rounded-2xl p-5 mb-6 text-[#e8d9b8]">
              <p className="text-center text-[#c9a14d] font-medium mb-4">
                {currentLang === 'ru' ? 'Требуется для улучшения:' : 'Required for upgrade:'}
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span>2 одинаковых предмета</span><span className="text-emerald-400">✓</span></div>
                <div className="flex justify-between"><span>🪙 {currentLang === 'ru' ? 'Монеты' : 'Coins'}</span><span className="text-amber-400 font-bold">150</span></div>
                <div className="flex justify-between"><span>✧ {currentLang === 'ru' ? 'Эмбер-осколки' : 'Ember Shards'}</span><span className="text-violet-400 font-bold">40</span></div>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => { setShowConfirm(false); setSelectedItem(null); }} 
                className="flex-1 py-4 bg-[#334155] text-white rounded-2xl font-medium"
              >
                {currentLang === 'ru' ? 'Отмена' : 'Cancel'}
              </button>
              <button 
                onClick={confirmUpgrade} 
                className="flex-1 py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl"
              >
                {currentLang === 'ru' ? 'Улучшить' : 'Upgrade'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно успеха улучшения */}
      {showSuccess && upgradedItem && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] border border-emerald-400 rounded-3xl max-w-md w-full p-8 text-center">
            <div className="text-6xl mb-6">✨</div>
            <h2 className="text-3xl font-bold text-emerald-400 mb-3">
              {currentLang === 'ru' ? 'Предмет успешно улучшен!' : 'Item Successfully Upgraded!'}
            </h2>
            
            <div className="mb-8">
              <img 
                src={upgradedItem.imageUrl} 
                alt="" 
                className="w-28 h-28 mx-auto object-contain mb-4" 
              />
              <p className="text-[#e8d9b8] text-xl font-medium">
                {upgradedItem.name[currentLang as 'ru' | 'en']}
              </p>
              <p className="text-emerald-400 text-sm mt-1">
                {upgradedItem.rarity?.toUpperCase()}
              </p>
            </div>

            <button
              onClick={() => {
                setShowSuccess(false);
                setUpgradedItem(null);
              }}
              className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-black font-bold rounded-2xl text-lg"
            >
              {currentLang === 'ru' ? 'Отлично!' : 'Awesome!'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}