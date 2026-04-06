// src/features/stats/StatsPage.tsx
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';
import { STATS } from '@/data/stats';
import { useState, useEffect } from 'react';

export default function StatsPage() {
  const navigate = useNavigate();
  const { 
    character, 
    language, 
    increaseStat,
    saveToFirebase 
  } = useGameStore();

  const currentLang = language || 'ru';

  const [pendingPoints, setPendingPoints] = useState(0);

  // Сброс pending при изменении реального количества очков
  useEffect(() => {
    setPendingPoints(0);
  }, [character?.skillPoints]);

  if (!character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Персонаж не найден' : 'Character not found'}
      </div>
    );
  }

  const availableSkillPoints = character.skillPoints || 0;
  const canIncrease = availableSkillPoints - pendingPoints > 0;

  const handleIncreaseStat = (statKey: keyof typeof character.stats) => {
    if (!canIncrease) return;
    increaseStat(statKey);
    setPendingPoints(prev => prev + 1);
  };

  const handleSave = async () => {
    await saveToFirebase();
    setPendingPoints(0);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.stats || backgrounds.default})` }}
    >
      <div className="max-w-2xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-10">
          {currentLang === 'ru' ? 'Характеристики' : 'Attributes'}
        </h1>

        <div className="bg-[#1c2538] border border-[#c9a14d]/40 rounded-3xl p-6 mb-10 text-center">
          <p className="text-[#9a8c6e] mb-2">
            {currentLang === 'ru' ? 'Свободные очки умений' : 'Available Skill Points'}
          </p>
          <p className="text-6xl font-bold text-[#c9a14d]">
            {availableSkillPoints - pendingPoints}
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {STATS.map((stat) => {
            const value = character.stats[stat.key as keyof typeof character.stats];

            return (
              <div
                key={stat.key}
                className="bg-[#1c2538]/90 border border-[#c9a14d]/30 hover:border-[#c9a14d] rounded-3xl p-6 flex items-center justify-between transition-all"
              >
                <div>
                  <div className="text-[#e8d9b8] font-medium text-xl">
                    {stat.name[currentLang as 'ru' | 'en']}
                  </div>
                  <div className="text-[#c9a14d] text-3xl font-bold">{value}</div>
                </div>

                {canIncrease && (
                  <button
                    onClick={() => handleIncreaseStat(stat.key as keyof typeof character.stats)}
                    className="px-8 py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl active:scale-95 transition-all hover:brightness-110"
                  >
                    +1
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {pendingPoints > 0 && (
          <button
            onClick={handleSave}
            className="w-full py-7 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xl rounded-3xl shadow-2xl active:scale-95 transition-all mb-8"
          >
            {currentLang === 'ru' ? 'Сохранить изменения' : 'Save Changes'}
          </button>
        )}

        <button
          onClick={() => navigate('/profile')}
          className="mt-8 w-full py-6 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-3xl transition-all"
        >
          ← {currentLang === 'ru' ? 'Вернуться в профиль' : 'Back to Profile'}
        </button>
      </div>
    </div>
 
);
}