// src/features/locations/LocationBattlePage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { LOCATIONS } from '@/data/locations';
import { getMobsByLocation } from '@/data/mobs';
import { ALL_QUESTS } from '@/data/quests';

export default function LocationBattlePage() {
  const { locationId, mobId } = useParams<{ locationId: string; mobId: string }>();
  const navigate = useNavigate();
  
  const { 
    language, 
    character, 
    addCoins, 
    updateQuestProgress,
    playerQuests 
  } = useGameStore();

  const currentLang = language || 'ru';

  const location = locationId ? LOCATIONS[locationId] : null;
  const mobs = locationId ? getMobsByLocation(locationId) : [];
  const mob = mobs.find(m => m.id === mobId);

  const [playerHp, setPlayerHp] = useState(character?.hp.current || 100);
  const [mobHp, setMobHp] = useState(mob?.maxHp || 100);
  const [isFighting, setIsFighting] = useState(false);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [battleEnded, setBattleEnded] = useState(false);

  if (!mob || !location) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Данные не найдены' : 'Data not found'}
      </div>
    );
  }

  const addLog = (text: string) => {
    setBattleLog(prev => [...prev.slice(-8), text]); // оставляем последние 8 строк
  };

  const handleAttack = () => {
    if (isFighting || playerHp <= 0 || mobHp <= 0 || battleEnded) return;

    setIsFighting(true);

    // Урон игрока
    const playerDmg = Math.max(12, Math.floor(Math.random() * 22) + 15);
    const newMobHp = Math.max(0, mobHp - playerDmg);

    addLog(currentLang === 'ru' ? `Вы нанесли ${playerDmg} урона` : `You dealt ${playerDmg} damage`);
    setMobHp(newMobHp);

    if (newMobHp <= 0) {
      handleVictory();
      setIsFighting(false);
      return;
    }

    // Урон моба (с небольшой задержкой)
    setTimeout(() => {
      const mobDmg = Math.max(8, Math.floor(Math.random() * 16) + 10);
      const newPlayerHp = Math.max(0, playerHp - mobDmg);

      addLog(currentLang === 'ru' ? `Моб нанёс вам ${mobDmg} урона` : `Mob dealt ${mobDmg} damage to you`);
      setPlayerHp(newPlayerHp);

      if (newPlayerHp <= 0) {
        addLog(currentLang === 'ru' ? 'Вы погибли...' : 'You have died...');
        setBattleEnded(true);
      }
      setIsFighting(false);
    }, 550);
  };

  const handleVictory = () => {
    addLog(currentLang === 'ru' ? `Победа над ${mob.name[currentLang as 'ru' | 'en']}!` : `Victory over ${mob.name.en}!`);

    const goldEarned = Math.floor(Math.random() * (mob.goldDropMax - mob.goldDropMin + 1)) + mob.goldDropMin;
    addCoins(goldEarned);
    addLog(currentLang === 'ru' ? `+${goldEarned} монет` : `+${goldEarned} coins`);

    // Обновляем прогресс квестов типа "kill"
    playerQuests.forEach(pq => {
      const fullQuest = ALL_QUESTS.find(q => q.id === pq.id);
      if (fullQuest?.type === 'kill' && fullQuest.target === mob.id) {
        updateQuestProgress(pq.id, 1);
        addLog(currentLang === 'ru' ? `Прогресс квеста обновлён (+1)` : `Quest progress updated (+1)`);
      }
    });

    setBattleEnded(true);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${location.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-8">
          {mob.name[currentLang as 'ru' | 'en']} (Lv.{mob.level})
        </h1>

        {/* HP бары */}
        <div className="space-y-6 mb-10">
          <div>
            <div className="flex justify-between text-sm mb-1 text-[#e8d9b8]">
              <span>{currentLang === 'ru' ? 'Вы' : 'You'}</span>
              <span>{playerHp} / {character?.hp.max || 100}</span>
            </div>
            <div className="h-4 bg-[#1c2538] rounded-full border border-[#3a4559]">
              <div 
                className="h-full bg-gradient-to-r from-red-500 to-rose-600 transition-all" 
                style={{ width: `${(playerHp / (character?.hp.max || 100)) * 100}%` }} 
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1 text-[#e8d9b8]">
              <span>{mob.name[currentLang as 'ru' | 'en']}</span>
              <span>{mobHp} / {mob.maxHp}</span>
            </div>
            <div className="h-4 bg-[#1c2538] rounded-full border border-[#3a4559]">
              <div 
                className="h-full bg-gradient-to-r from-violet-500 to-purple-600 transition-all" 
                style={{ width: `${(mobHp / mob.maxHp) * 100}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Лог боя */}
        <div className="bg-[#0a0e17]/80 border border-[#334155] rounded-2xl p-5 h-52 overflow-y-auto mb-8 text-sm text-[#9a8c6e]">
          {battleLog.length === 0 ? (
            <p className="text-center opacity-50 pt-8">
              {currentLang === 'ru' ? 'Нажмите "Атаковать" для начала боя' : 'Press "Attack" to begin combat'}
            </p>
          ) : (
            battleLog.map((line, i) => <div key={i} className="mb-1">{line}</div>)
          )}
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleAttack}
            disabled={isFighting || playerHp <= 0 || mobHp <= 0 || battleEnded}
            className="flex-1 py-7 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-2xl rounded-3xl active:scale-95 disabled:opacity-60 transition-all"
          >
            {isFighting ? (currentLang === 'ru' ? 'Атака...' : 'Attacking...') : (currentLang === 'ru' ? 'Атаковать' : 'Attack')}
          </button>

          <button
            onClick={() => navigate(`/${locationId}`)}
            className="flex-1 py-7 bg-[#334155] text-white font-medium rounded-3xl transition-all"
          >
            {currentLang === 'ru' ? 'Сбежать' : 'Flee'}
          </button>
        </div>
      </div>
    </div>
  );
}