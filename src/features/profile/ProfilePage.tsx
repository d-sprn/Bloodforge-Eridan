// src/features/profile/ProfilePage.tsx
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';
import { RACES, CLASSES } from '@/data/character-creation/races';
import { STARTER_AVATARS } from '@/data/character-creation/startAvatars';
import { useEffect } from 'react';

export default function ProfilePage() {
  const navigate = useNavigate();
  const { 
    character, 
    language, 
    activeBuffs, 
    removeExpiredBuffs,
    levelUp,
    equipped 
  } = useGameStore();

  const currentLang = language || 'ru';

  useEffect(() => {
    removeExpiredBuffs();
  }, [removeExpiredBuffs]);

  if (!character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Персонаж не найден' : 'Character not found'}
      </div>
    );
  }

  const raceData = RACES.find(r => r.id === character.race);
  const classData = CLASSES.find(c => c.id === character.baseClass);

  const raceName = raceData 
    ? (currentLang === 'ru' ? raceData.name.ru : raceData.name.en) 
    : character.race;

  const className = classData 
    ? (currentLang === 'ru' ? classData.name.ru : classData.name.en) 
    : character.baseClass;

  const avatarData = STARTER_AVATARS.find(av => av.id === character.avatarId);
  const avatarUrl = avatarData?.imageUrl || '/avatars/starter/default.webp';

  const canLevelUp = character.exp.current >= character.exp.toNext;

  // Суммарные бонусы от экипировки
  const equippedBonuses = Object.values(equipped || {}).reduce((acc, item) => {
    if (!item?.bonuses) return acc;
    Object.entries(item.bonuses).forEach(([key, val]) => {
      const k = key as keyof typeof acc;
      acc[k] = (acc[k] || 0) + (Number(val) || 0);
    });
    return acc;
  }, {} as Partial<Record<string, number>>);

  const totalStrength = character.stats.strength + (equippedBonuses.strength || 0);
  const totalAgility = character.stats.agility + (equippedBonuses.agility || 0);
  const totalEndurance = character.stats.endurance + (equippedBonuses.endurance || 0);
  const totalIntelligence = character.stats.intelligence + (equippedBonuses.intelligence || 0);

  const totalDamage = Math.floor(totalStrength * 1.8 + totalAgility * 0.6);
  const totalDefense = Math.floor(totalEndurance * 1.4 + totalStrength * 0.5);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.profile})` }}
    >
      <div className="max-w-2xl mx-auto px-4">

        {/* Бары */}
        <div className="space-y-5 mb-8">
          <div>
            <div className="flex justify-between text-sm text-[#e8d9b8] mb-1">
              <span>HP</span>
              <span>{character.hp.current}/{character.hp.max}</span>
            </div>
            <div className="h-3 bg-[#1c2538] rounded-full overflow-hidden border border-[#3a4559]">
              <div 
                className="h-full bg-gradient-to-r from-red-500 to-rose-600 transition-all" 
                style={{ width: `${(character.hp.current / character.hp.max) * 100}%` }} 
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-[#e8d9b8] mb-1">
              <span>{currentLang === 'ru' ? 'Ярость' : 'Rage'}</span>
              <span>{character.rage.current}/{character.rage.max}</span>
            </div>
            <div className="h-3 bg-[#1c2538] rounded-full overflow-hidden border border-[#3a4559]">
              <div 
                className="h-full bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] transition-all" 
                style={{ width: `${(character.rage.current / character.rage.max) * 100}%` }} 
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm text-[#e8d9b8] mb-1">
              <span>{currentLang === 'ru' ? 'Опыт' : 'EXP'}</span>
              <span>{character.exp.current}/{character.exp.toNext}</span>
            </div>
            <div className="h-3 bg-[#1c2538] rounded-full overflow-hidden border border-[#3a4559]">
              <div 
                className="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all" 
                style={{ width: `${(character.exp.current / character.exp.toNext) * 100}%` }} 
              />
            </div>

            {canLevelUp && (
              <button
                onClick={levelUp}
                className="mt-4 w-full py-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-500 
                           text-black font-bold text-xl rounded-2xl shadow-xl active:scale-95 
                           transition-all flex items-center justify-center gap-3 hover:brightness-110"
              >
                ⚡ {currentLang === 'ru' ? 'ПОВЫСИТЬ УРОВЕНЬ' : 'LEVEL UP'}
              </button>
            )}
          </div>
        </div>

        {/* Аватар + Инфо */}
        <div className="flex justify-center mb-8">
          <div className="relative w-52 aspect-[2/3] rounded-3xl overflow-hidden border-4 border-[#c9a14d] shadow-2xl">
            <img
              src={avatarUrl}
              alt={character.username}
              className="w-full h-full object-cover"
              onError={(e) => e.currentTarget.src = '/avatars/starter/default.webp'}
            />
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#e8d9b8] mb-1">{character.username}</h1>
          <p className="text-[#c9a14d] text-xl">
            {currentLang === 'ru' ? 'Уровень' : 'Level'} {character.level}
          </p>
          <p className="text-[#9a8c6e] mt-1">
            {raceName} • {className}
          </p>

          {/* Отображение текущих профессий */}
          {(character.firstProfession || character.secondProfession) && (
            <div className="mt-4 text-sm text-emerald-400 font-medium">
              {character.firstProfession && (
                <div>{currentLang === 'ru' ? '1-я профессия' : '1st Profession'}: <span className="text-white">{character.firstProfession}</span></div>
              )}
              {character.secondProfession && (
                <div>{currentLang === 'ru' ? '2-я профессия' : '2nd Profession'}: <span className="text-white">{character.secondProfession}</span></div>
              )}
            </div>
          )}
        </div>

        {/* Суммарные показатели */}
        <div className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl p-6 mb-10">
          <h3 className="text-[#c9a14d] font-medium mb-4 text-center">
            {currentLang === 'ru' ? 'Итоговые показатели' : 'Total Stats'}
          </h3>
          <div className="grid grid-cols-2 gap-y-6 text-center">
            <div>
              <div className="text-[#9a8c6e] text-sm">{currentLang === 'ru' ? 'Сила' : 'Strength'}</div>
              <div className="text-3xl font-bold text-[#e8d9b8]">{totalStrength}</div>
            </div>
            <div>
              <div className="text-[#9a8c6e] text-sm">{currentLang === 'ru' ? 'Ловкость' : 'Agility'}</div>
              <div className="text-3xl font-bold text-[#e8d9b8]">{totalAgility}</div>
            </div>
            <div>
              <div className="text-[#9a8c6e] text-sm">{currentLang === 'ru' ? 'Выносливость' : 'Endurance'}</div>
              <div className="text-3xl font-bold text-[#e8d9b8]">{totalEndurance}</div>
            </div>
            <div>
              <div className="text-[#9a8c6e] text-sm">{currentLang === 'ru' ? 'Интеллект' : 'Intelligence'}</div>
              <div className="text-3xl font-bold text-[#e8d9b8]">{totalIntelligence}</div>
            </div>

            <div className="col-span-2 pt-4 border-t border-[#3a4559]">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-[#9a8c6e]">{currentLang === 'ru' ? 'Урон' : 'Damage'}</span>
                <span className="text-amber-400 font-bold text-xl">{totalDamage}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#9a8c6e]">{currentLang === 'ru' ? 'Защита' : 'Defense'}</span>
                <span className="text-emerald-400 font-bold text-xl">{totalDefense}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Активные баффы */}
        {activeBuffs.length > 0 && (
          <div className="mb-10">
            <h3 className="text-[#c9a14d] text-lg font-medium mb-3 text-center">
              {currentLang === 'ru' ? 'Активные эффекты' : 'Active Buffs'}
            </h3>
            <div className="space-y-3">
              {activeBuffs.map((buff, index) => {
                const elapsed = (Date.now() - buff.startTime) / 1000 / 60;
                const remaining = Math.max(0, Math.ceil(buff.durationMinutes - elapsed));

                return (
                  <div key={index} className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-2xl p-4">
                    <div className="flex justify-between items-center">
                      <div className="text-[#e8d9b8] font-medium">
                        {buff.name[currentLang as 'ru' | 'en']}
                      </div>
                      <div className="text-xs text-emerald-400 font-medium">
                        {remaining} {currentLang === 'ru' ? 'мин' : 'min'}
                      </div>
                    </div>
                    <div className="text-[#9a8c6e] text-sm mt-1">
                      {Object.entries(buff.effect).map(([key, value]) => (
                        <span key={key}>+{value} {currentLang === 'ru' ? 'к' : 'to'} {key} • </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Кнопки навигации — 3 кнопки */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/quests/progress')}
            className="py-7 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-2xl rounded-3xl shadow-2xl active:scale-95 transition-all col-span-2"
          >
            {currentLang === 'ru' ? 'Квесты' : 'Quests'}
          </button>

          <button
            onClick={() => navigate('/inventory')}
            className="py-7 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-2xl rounded-3xl shadow-2xl active:scale-95 transition-all"
          >
            {currentLang === 'ru' ? 'Инвентарь' : 'Inventory'}
          </button>

          <button
            onClick={() => navigate('/stats')}
            className="py-7 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-2xl rounded-3xl shadow-2xl active:scale-95 transition-all"
          >
            {currentLang === 'ru' ? 'Характеристики' : 'Stats'}
          </button>
        </div>
      </div>
    </div>
  );
}