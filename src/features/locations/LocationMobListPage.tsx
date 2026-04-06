// src/features/locations/LocationMobListPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { LOCATIONS } from '@/data/locations';
import { getMobsByLocation } from '@/data/mobs';
import { backgrounds } from '@/data/backgrounds';

export default function LocationMobListPage() {
  const { locationId } = useParams<{ locationId: string }>();
  const navigate = useNavigate();
  const { language } = useGameStore();

  const currentLang = language || 'ru';

  // Получаем данные локации
  const location = locationId ? LOCATIONS[locationId] : null;

  // Получаем список мобов для текущей локации
  const mobs = locationId ? getMobsByLocation(locationId) : [];

  if (!location) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8] text-xl">
        {currentLang === 'ru' 
          ? `Локация "${locationId}" не найдена` 
          : `Location "${locationId}" not found`}
      </div>
    );
  }

  if (mobs.length === 0) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8] text-xl">
        {currentLang === 'ru' 
          ? `В этой локации пока нет монстров` 
          : `No monsters in this location yet`}
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ 
        backgroundImage: `url(${location.background || backgrounds.default})` 
      }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-3">
          {location.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-center text-[#9a8c6e] mb-10 text-lg">
          {currentLang === 'ru' ? 'Выберите противника для охоты' : 'Choose your opponent'}
        </p>

        <div className="space-y-4 pb-12">
          {mobs.map((mob) => (
            <button
              key={mob.id}
              onClick={() => navigate(`/${locationId}/battle/${mob.id}`)}
              className="w-full bg-[#1c2538] hover:bg-[#2a3749] border border-[#3a4559] hover:border-[#c9a14d] rounded-3xl p-6 text-left transition-all flex items-center gap-5 group active:scale-[0.985]"
            >
              {/* Аватар моба */}
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#334155] flex-shrink-0">
                <img 
                  src={mob.imageUrl} 
                  alt={mob.name.ru} 
                  className="w-full h-full object-cover" 
                  onError={(e) => {
                    e.currentTarget.src = '/mobs/default_mob.webp';
                  }}
                />
              </div>

              {/* Информация о мобе */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <h3 className="text-[#e8d9b8] font-bold text-xl truncate">
                    {mob.name[currentLang as 'ru' | 'en']}
                  </h3>
                  <span className="text-[#c9a14d] font-mono text-lg">Lv.{mob.level}</span>
                </div>

                <p className="text-[#9a8c6e] text-sm mt-1 line-clamp-2">
                  {mob.description?.[currentLang as 'ru' | 'en'] || 'Опасный обитатель этих земель'}
                </p>

                <div className="flex gap-5 text-xs mt-3 text-[#94a3b8]">
                  <span>❤️ {mob.maxHp}</span>
                  <span>⚔️ {mob.attack}</span>
                  <span>🛡️ {mob.defense}</span>
                </div>
              </div>

              <div className="text-4xl text-[#c9a14d] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                →
              </div>
            </button>
          ))}
        </div>

        {/* Кнопка назад */}
        <button
          onClick={() => navigate(`/${locationId}`)}
          className="w-full py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          ← {currentLang === 'ru' ? 'Вернуться в локацию' : 'Back to Location'}
        </button>
      </div>
    </div>
  );
}