// src/features/camp/CampPage.tsx
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { CAMP_UPGRADES, getUpgradeCost } from '@/data/campUpgrades';
import { backgrounds } from '@/data/backgrounds';

export default function CampPage() {
  const navigate = useNavigate();
  
  const { 
    language, 
    character,
    addForgeShards, 
    claimOfflineIncome,
    buyCampUpgrade,
    campUpgrades,
    saveToFirebase 
  } = useGameStore();

  const currentLang = language || 'ru';

  const [offlineShards, setOfflineShards] = useState(0);
  const [showOfflineModal, setShowOfflineModal] = useState(false);
  const [showNoMoneyModal, setShowNoMoneyModal] = useState(false);   // новое модальное окно

  useEffect(() => {
    const earned = claimOfflineIncome();
    if (earned > 0) {
      setOfflineShards(earned);
      setShowOfflineModal(true);
    }
  }, [claimOfflineIncome]);

  const handleClick = () => {
    const base = 2 + Math.floor(Math.random() * 3);
    addForgeShards(base);
  };

  const handleBuyUpgrade = async (upgradeId: string) => {
    const upgrade = CAMP_UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return;

    const currentLevel = campUpgrades[upgrade.id]?.level || 0;
    if (currentLevel >= upgrade.maxLevel) return;

    const cost = getUpgradeCost(upgrade, currentLevel);

    if ((character?.forgeShards || 0) < cost) {
      setShowNoMoneyModal(true);
      return;
    }

    const success = buyCampUpgrade(upgradeId);
    if (success) {
      await saveToFirebase();
  // Принудительно пересчитываем статы
      useGameStore.getState().recalculateStatsFromCamp();
    }
  };

  const currentForgeShards = character?.forgeShards || 0;

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.camp || backgrounds.profile})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-[#e8d9b8] text-center mb-2 tracking-widest">
          {currentLang === 'ru' ? 'ЛАГЕРЬ' : 'CAMP'}
        </h1>
        <p className="text-center text-[#c9a14d] mb-8">
          {currentLang === 'ru' ? 'Эриданские холмы' : 'Eridan Hills'}
        </p>

        {/* Баланс */}
        <div className="text-center mb-10">
          <div className="text-4xl font-bold text-[#fbbf24]">
            {currentForgeShards} <span className="text-2xl">✧</span>
          </div>
          <p className="text-[#9a8c6e]">
            {currentLang === 'ru' ? 'Эмбер-осколки' : 'Ember Shards'}
          </p>
        </div>

        {/* Кликер */}
        <div className="flex justify-center mb-12">
          <button
            onClick={handleClick}
            className="w-64 h-64 p-0 rounded-full shadow-2xl active:scale-95 transition-all hover:border-[#fbbf24] focus:outline-none overflow-hidden"
            style={{
              backgroundImage: `url('/camp/forge-button.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </div>

        {/* Улучшения */}
        <div className="space-y-4">
          {CAMP_UPGRADES.map((upgrade) => {
            const currentLevel = campUpgrades[upgrade.id]?.level || 0;
            const cost = getUpgradeCost(upgrade, currentLevel);
            const isMaxLevel = currentLevel >= upgrade.maxLevel;

            return (
              <div 
                key={upgrade.id} 
                className="bg-[#1c2538]/90 border border-[#3a4559] rounded-3xl p-6 hover:border-[#c9a14d]/50 transition-all"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    {upgrade.isCustomIcon ? (
                      <img 
                        src={upgrade.icon} 
                        alt={upgrade.name.ru}
                        className="w-12 h-12 object-contain flex-shrink-0" 
                      />
                    ) : (
                      <div className="text-4xl flex-shrink-0">{upgrade.icon}</div>
                    )}

                    <div className="flex-1">
                      <h3 className="text-[#e8d9b8] font-medium text-lg">
                        {upgrade.name[currentLang as 'ru' | 'en']}
                      </h3>
                      <p className="text-sm text-[#9a8c6e] mt-1">
                        {upgrade.description[currentLang as 'ru' | 'en']}
                      </p>
                      <p className="text-xs text-[#c9a14d] mt-2">
                        {currentLang === 'ru' ? 'Уровень' : 'Level'} {currentLevel} / {upgrade.maxLevel}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBuyUpgrade(upgrade.id)}
                    disabled={isMaxLevel}
                    className={`px-7 py-3 text-sm font-bold rounded-2xl transition-all whitespace-nowrap ${
                      isMaxLevel 
                        ? 'bg-[#334155] text-[#9a8c6e] cursor-not-allowed' 
                        : 'bg-[#c9a14d] text-black hover:brightness-110 active:scale-95'
                    }`}
                  >
                    {isMaxLevel 
                      ? (currentLang === 'ru' ? 'МАКСИМУМ' : 'MAX') 
                      : `${cost} ✧`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => navigate('/profile')}
          className="w-full mt-12 py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          {currentLang === 'ru' ? 'Вернуться в профиль' : 'Return to Profile'}
        </button>
      </div>

      {/* Оффлайн модалка */}
      {showOfflineModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] border border-[#c9a14d] rounded-3xl max-w-sm w-full p-8 text-center">
            <div className="text-5xl mb-6">✧</div>
            <h2 className="text-2xl font-bold text-[#fbbf24] mb-4">
              {currentLang === 'ru' ? 'Вы были в оффлайне!' : 'You were offline!'}
            </h2>
            <p className="text-[#e8d9b8] text-lg mb-6">
              {currentLang === 'ru' ? 'За время отсутствия вы получили' : 'You earned'} 
              <span className="text-[#fbbf24] font-bold">{offlineShards}</span> 
              {currentLang === 'ru' ? 'эмбер-осколков' : 'Ember Shards'}
            </p>
            <button
              onClick={() => setShowOfflineModal(false)}
              className="w-full py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl"
            >
              {currentLang === 'ru' ? 'Забрать' : 'Claim'}
            </button>
          </div>
        </div>
      )}

      {/* Новое модальное окно — Недостаточно осколков */}
      {showNoMoneyModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] border border-red-500/50 rounded-3xl max-w-sm w-full p-8 text-center">
            <div className="text-5xl mb-6">⚠️</div>
            <h2 className="text-2xl font-bold text-red-400 mb-4">
              {currentLang === 'ru' ? 'Недостаточно ресурсов!' : 'Not enough resources!'}
            </h2>
            <p className="text-[#e8d9b8] text-lg mb-8">
              {currentLang === 'ru' 
                ? 'У вас недостаточно эмбер-осколков для этого улучшения.' 
                : 'You don\'t have enough Ember Shards for this upgrade.'}
            </p>
            <button
              onClick={() => setShowNoMoneyModal(false)}
              className="w-full py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl"
            >
              {currentLang === 'ru' ? 'Понятно' : 'OK'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}