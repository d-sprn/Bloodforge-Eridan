// src/features/locations/LocationGatheringPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { LOCATIONS } from '@/data/locations';
import { getResourcesByLocation } from '@/data/resources';
import { ALL_QUESTS } from '@/data/quests';
import type { Item } from '@/data/items';

export default function LocationGatheringPage() {
  const { locationId } = useParams<{ locationId: string }>();
  const navigate = useNavigate();
  
  const { 
    language, 
    addToInventory, 
    updateQuestProgress,
    playerQuests 
  } = useGameStore();

  const currentLang = language || 'ru';
  const location = locationId ? LOCATIONS[locationId] : null;

  const [isGathering, setIsGathering] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [progress, setProgress] = useState(0);
  const [collectedThisSession, setCollectedThisSession] = useState<string[]>([]);

  const intervalRef = useRef<number | null>(null);
  const directionRef = useRef(1);

  const resources = locationId ? getResourcesByLocation(locationId) : [];

  // Анимация бегущей полосы
  useEffect(() => {
    if (!isGathering) return;

    intervalRef.current = window.setInterval(() => {
      setProgress(prev => {
        let next = prev + 3.2 * directionRef.current;

        if (next >= 100) {
          next = 100;
          directionRef.current = -1;
        } else if (next <= 0) {
          next = 0;
          directionRef.current = 1;
        }
        return next;
      });
    }, 28);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isGathering]);

  const handleTap = () => {
    if (!isGathering) return;

    const hitZones = [24, 47, 71];
    const zoneSize = 13;

    const isHit = hitZones.some(center => Math.abs(progress - center) <= zoneSize);

    if (isHit) {
      const randomResource = resources[Math.floor(Math.random() * resources.length)];

      const itemToAdd: Item = {
        ...randomResource,
        count: 1,
        price: randomResource.sellPrice ? randomResource.sellPrice * 2 : 10,
        levelRequired: 1,
      };

      addToInventory(itemToAdd);
      setCollectedThisSession(prev => [...prev, randomResource.name[currentLang as 'ru' | 'en']]);

      // === ОБНОВЛЯЕМ ПРОГРЕСС КВЕСТОВ ТИПА "collect" ===
      playerQuests.forEach(pq => {
        const fullQuest = ALL_QUESTS.find(q => q.id === pq.id);
        if (fullQuest?.type === 'collect' && fullQuest.target === randomResource.id) {
          updateQuestProgress(pq.id, 1);
        }
      });

      // Успех — небольшая пауза и сброс
      setIsGathering(false);
      setTimeout(() => {
        setProgress(0);
        setCollectedThisSession([]);
        setAttemptsLeft(3);
      }, 1400);
    } else {
      // Промах
      const newAttempts = attemptsLeft - 1;
      setAttemptsLeft(newAttempts);

      if (newAttempts <= 0) {
        setTimeout(() => {
          setIsGathering(false);
          setProgress(0);
          setAttemptsLeft(3);
          setCollectedThisSession([]);
        }, 900);
      }
    }
  };

  const startGathering = () => {
    setIsGathering(true);
    setProgress(0);
    setCollectedThisSession([]);
    setAttemptsLeft(3);
    directionRef.current = 1;
  };

  if (!location) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        Локация не найдена
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${location.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-[#e8d9b8] mb-2">
          {location.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-center text-[#9a8c6e] mb-10">
          {currentLang === 'ru' ? 'Сбор ресурсов' : 'Resource Gathering'}
        </p>

        {!isGathering ? (
          <div className="text-center">
            <button
              onClick={startGathering}
              className="w-full py-8 bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110 text-white font-bold text-2xl rounded-3xl active:scale-95 shadow-xl transition-all"
            >
              {currentLang === 'ru' ? 'Начать сбор' : 'Start Gathering'}
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Бегущая полоса */}
            <div className="relative h-14 bg-[#1c2538] border-4 border-[#3a4559] rounded-2xl overflow-hidden">
              <div
                className="absolute top-1/2 -translate-y-1/2 w-6 h-10 bg-white rounded-full shadow-[0_0_25px_#fff] transition-all duration-75"
                style={{ left: `${progress}%` }}
              />

              {/* Зоны попадания */}
              {[24, 47, 71].map((pos, i) => (
                <div
                  key={i}
                  className="absolute top-0 bottom-0 w-[15%] bg-emerald-500/50 border border-emerald-400 rounded"
                  style={{ left: `${pos - 7.5}%` }}
                />
              ))}
            </div>

            <button
              onClick={handleTap}
              className="w-full py-20 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-black text-4xl rounded-3xl active:scale-95 shadow-2xl transition-all"
            >
              TAP!
            </button>

            <div className="flex justify-between items-center text-sm">
              <div className="text-[#9a8c6e]">
                Попытки: <span className="text-white font-bold">{attemptsLeft}</span>
              </div>
              <button
                onClick={() => setIsGathering(false)}
                className="text-[#9a8c6e] hover:text-white transition-colors"
              >
                {currentLang === 'ru' ? 'Отмена' : 'Cancel'}
              </button>
            </div>
          </div>
        )}

        {/* Что собрали за сессию */}
        {collectedThisSession.length > 0 && (
          <div className="mt-10 bg-[#1c2538]/90 border border-emerald-500/30 rounded-3xl p-6">
            <p className="text-emerald-400 font-medium mb-3">
              {currentLang === 'ru' ? 'Собрано в этот раз:' : 'Collected this time:'}
            </p>
            <div className="flex flex-wrap gap-3">
              {collectedThisSession.map((name, i) => (
                <div key={i} className="bg-emerald-900/60 px-5 py-2.5 rounded-2xl text-emerald-300 text-sm">
                  + {name}
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => navigate(`/${locationId}`)}
          className="mt-12 w-full py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          ← {currentLang === 'ru' ? 'Вернуться в локацию' : 'Back to Location'}
        </button>
      </div>
    </div>
  );
}