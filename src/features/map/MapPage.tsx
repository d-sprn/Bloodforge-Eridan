// src/features/map/MapPage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';

const MAP_ITEMS = [
  // Города
  {
    id: 'eridan',
    type: 'city',
    name: { ru: 'Эридан', en: 'Eridan' },
    description: { ru: 'Столица королевства. Здесь всё начинается.', en: 'The capital where everything begins.' },
    levelRange: '1–10',
    imageUrl: '/locations/eridan-city.png',
    path: '/city/eridan',
    territories: [
      { name: { ru: 'Лес Эридана', en: 'Eridan Forest' }, path: '/forest' },
      { name: { ru: 'Восточные поля', en: 'Eastern Fields' }, path: '/fields' },
    ],
  },
  {
    id: 'shadowhaven',
    type: 'city',
    name: { ru: 'Шэдоухейвен', en: 'Shadowhaven' },
    description: { ru: 'Город теней и древней магии.', en: 'City of shadows and ancient magic.' },
    levelRange: '11–25',
    imageUrl: '/locations/shadowhaven.png',
    path: '/city/shadowhaven',
    territories: [
      { name: { ru: 'Пещера Теней', en: 'Shadow Cave' }, path: '/cave' },
      { name: { ru: 'Забытый храм', en: 'Forgotten Temple' }, path: '/temple' },
    ],
  },
  {
    id: 'ironforge',
    type: 'city',
    name: { ru: 'Айронфордж', en: 'Ironforge' },
    description: { ru: 'Горная крепость кузнецов и воинов.', en: 'Mountain fortress of smiths and warriors.' },
    levelRange: '26+',
    imageUrl: '/locations/ironforge.png',
    path: '/city/ironforge',
    territories: [
      { name: { ru: 'Горные пики', en: 'Mountain Peaks' }, path: '/ironpeaks' },
      { name: { ru: 'Древние рудники', en: 'Ancient Mines' }, path: '/mines' },
    ],
  },
  // Топ игроков
  {
    id: 'top',
    type: 'top',
    name: { ru: 'Топ игроков', en: 'Top Players' },
    description: { ru: 'Лучшие бойцы Эридана', en: 'The strongest warriors of Eridan' },
    imageUrl: '/locations/top.png',           // ← твоя новая картинка
    path: '/top',
  },
];

export default function MapPage() {
  const navigate = useNavigate();
  const { language } = useGameStore();
  const currentLang = language || 'ru';

  const [expandedCities, setExpandedCities] = useState<Set<string>>(new Set());

  const toggleCity = (id: string) => {
    const newSet = new Set(expandedCities);
    newSet.has(id) ? newSet.delete(id) : newSet.add(id);
    setExpandedCities(newSet);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.map})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-8 tracking-widest">
          {currentLang === 'ru' ? 'Карта мира' : 'World Map'}
        </h1>

        <div className="space-y-6">
          {MAP_ITEMS.map((item) => {
            const isCity = item.type === 'city';
            const isExpanded = isCity && expandedCities.has(item.id);

            return (
              <div
                key={item.id}
                className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl overflow-hidden shadow-xl"
              >
                <button
                  onClick={() => (isCity ? toggleCity(item.id) : navigate(item.path))}
                  className="w-full flex items-center p-5 hover:bg-[#1c2538] transition-colors"
                >
                  <div className="w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border border-[#c9a14d]/50">
                    <img
                      src={item.imageUrl}
                      alt={item.name[currentLang as 'ru' | 'en']}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 ml-5 text-left">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold text-[#e8d9b8]">
                        {item.name[currentLang as 'ru' | 'en']}
                      </h3>
                      {isCity && (
                        <span className="text-xs bg-[#c9a14d]/10 text-[#c9a14d] px-3 py-1 rounded-2xl">
                          {item.levelRange}
                        </span>
                      )}
                    </div>
                    <p className="text-[#9a8c6e] text-sm mt-1">
                      {item.description[currentLang as 'ru' | 'en']}
                    </p>
                  </div>
                </button>

                {/* Раскрывающийся список локаций (только для городов) */}
                {isCity && isExpanded && (
                  <div className="px-5 pb-5 border-t border-[#3a4559]">
                    <button
                      onClick={() => navigate(item.path)}
                      className="w-full mt-4 py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-xl rounded-2xl active:scale-95 transition-all"
                    >
                      {currentLang === 'ru' ? 'Войти в город →' : 'Enter the city →'}
                    </button>

                    <div className="mt-6">
                      <p className="text-[#9a8c6e] text-sm mb-3 font-medium">
                        {currentLang === 'ru' ? 'Локации для прокачки' : 'Training locations'}
                      </p>
                      <div className="space-y-2">
                        {item.territories?.map((territory, i) => (
                          <button
                            key={i}
                            onClick={() => navigate(territory.path)}
                            className="w-full text-left bg-[#0a0e17] hover:bg-[#1c2538] px-5 py-4 rounded-2xl text-[#e8d9b8] transition-colors flex justify-between items-center"
                          >
                            <span>{territory.name[currentLang as 'ru' | 'en']}</span>
                            <span className="text-[#c9a14d] text-xl">→</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                
              </div>
            );
          })}
        </div>
        <div className="mt-12 bg-[#1c2538]/70 border border-[#3a4559] rounded-3xl p-6 text-center">
          <div className="flex justify-center gap-8 text-sm">
            <div>
              <span className="text-[#9a8c6e]">Онлайн:</span>
              <span className="text-[#c9a14d] font-bold ml-2">142</span>
            </div>
            <div>
              <span className="text-[#9a8c6e]">Всего игроков:</span>
              <span className="text-[#c9a14d] font-bold ml-2">3 847</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}