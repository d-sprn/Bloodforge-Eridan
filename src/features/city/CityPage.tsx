// src/features/city/CityPage.tsx
import { useState } from 'react';                    // ← Добавили этот импорт
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { CITIES } from '@/data/cities';

export default function CityPage() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();
  const { language } = useGameStore();

  const currentLang = language || 'ru';

  const city = cityId ? CITIES[cityId as keyof typeof CITIES] : null;

  if (!city) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Город не найден' : 'City not found'}
      </div>
    );
  }

  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${city.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-10 tracking-widest">
          {city.name[currentLang as 'ru' | 'en']}
        </h1>

        <div className="space-y-6">
          {city.sections.map((section) => {
            const isExpanded = expandedSection === section.id;

            return (
              <div
                key={section.id}
                className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl overflow-hidden shadow-xl"
              >
                {/* Главная карточка секции */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center p-5 hover:bg-[#1c2538] transition-colors"
                >
                  <div className="w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden border border-[#c9a14d]/50">
                    <img 
                      src={section.imageUrl} 
                      alt={section.name.ru} 
                      className="w-full h-full object-cover" 
                    />
                  </div>

                  <div className="flex-1 ml-5 text-left">
                    <h3 className="text-2xl font-bold text-[#e8d9b8]">
                      {section.name[currentLang as 'ru' | 'en']}
                    </h3>
                    <p className="text-[#9a8c6e] text-sm mt-1">
                      {section.description[currentLang as 'ru' | 'en']}
                    </p>
                  </div>

                  <span className="text-3xl text-[#c9a14d]">
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>

                {/* Раскрывающийся список */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-[#3a4559] space-y-3 pt-3">
                    {section.items.map((item, index) => (
                      <button
                        key={index}
                        onClick={() => navigate(item.path)}
                        className="w-full text-left bg-[#0a0e17] hover:bg-[#1c2538] border border-[#3a4559] hover:border-[#c9a14d] rounded-2xl p-5 transition-all flex justify-between items-center"
                      >
                        <div>
                          <div className="text-[#e8d9b8] font-medium text-lg">
                            {item.name[currentLang as 'ru' | 'en']}
                          </div>
                          <div className="text-[#9a8c6e] text-sm mt-1">
                            {item.desc[currentLang as 'ru' | 'en']}
                          </div>
                        </div>
                        <span className="text-[#c9a14d] text-2xl">→</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}