// src/features/locations/LocationActivityPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { LOCATIONS } from '@/data/locations';

export default function LocationActivityPage() {
  const { locationId } = useParams<{ locationId: string }>();
  const navigate = useNavigate();
  const { language } = useGameStore();

  const currentLang = language || 'ru';

  // Получаем конфиг локации
  const location = locationId ? LOCATIONS[locationId] : null;

  if (!location) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8] text-xl">
        {currentLang === 'ru' 
          ? `Локация "${locationId}" не найдена` 
          : `Location "${locationId}" not found`}
      </div>
    );
  }

  const handleHunt = () => navigate(`/${locationId}/battle`);
  const handleGathering = () => navigate(`/${locationId}/gathering`);

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${location.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold text-[#e8d9b8] mb-3 tracking-wide">
          {location.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-[#9a8c6e] text-lg mb-12">
          {location.description[currentLang as 'ru' | 'en']}
        </p>

        <div className="grid grid-cols-1 gap-6 max-w-md mx-auto">
          {/* Кнопка Охота / Бой */}
          <button
            onClick={handleHunt}
            className="py-8 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-2xl rounded-3xl active:scale-95 shadow-2xl hover:brightness-110 transition-all flex flex-col items-center gap-3"
          >
            ⚔️ {currentLang === 'ru' ? 'Пойти на охоту' : 'Go Hunting'}
            <span className="text-sm opacity-80 font-normal">
              {currentLang === 'ru' ? 'Сразиться с монстрами' : 'Fight monsters'}
            </span>
          </button>

          {/* Кнопка Сбор ресурсов */}
          <button
            onClick={handleGathering}
            className="py-8 bg-[#1c2538] border-2 border-[#3a4559] hover:border-[#c9a14d] text-[#e8d9b8] font-bold text-2xl rounded-3xl active:scale-95 transition-all flex flex-col items-center gap-3"
          >
            🌿 {currentLang === 'ru' ? 'Собирать ресурсы' : 'Gather Resources'}
            <span className="text-sm opacity-80 font-normal">
              {currentLang === 'ru' ? 'Травы, руда, кристаллы' : 'Herbs, ore, crystals'}
            </span>
          </button>
        </div>

        <button
          onClick={() => navigate('/map')}
          className="mt-12 text-[#9a8c6e] hover:text-[#e8d9b8] transition-colors"
        >
          ← {currentLang === 'ru' ? 'Вернуться на карту' : 'Back to Map'}
        </button>
      </div>
    </div>
  );
}