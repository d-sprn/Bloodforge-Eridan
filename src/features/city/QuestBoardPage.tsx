// src/features/city/QuestBoardPage.tsx
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';

const QUESTS = [
  {
    id: 'quest1',
    title: { ru: 'Патруль восточных полей', en: 'Eastern Fields Patrol' },
    description: { 
      ru: 'Стража просит помочь очистить восточные поля от диких зверей.', 
      en: 'The guard asks for help clearing the eastern fields of wild beasts.' 
    },
    level: 3,
    reward: { coins: 120, exp: 80 },
    status: 'available' as const,
  },
  {
    id: 'quest2',
    title: { ru: 'Потерянный караван', en: 'Lost Caravan' },
    description: { 
      ru: 'Найти и вернуть груз пропавшего торгового каравана.', 
      en: 'Find and return the cargo of the missing merchant caravan.' 
    },
    level: 7,
    reward: { coins: 250, exp: 180 },
    status: 'available' as const,
  },
  {
    id: 'quest3',
    title: { ru: 'Охота на теневого волка', en: 'Shadow Wolf Hunt' },
    description: { 
      ru: 'Убить опасного теневого волка, который терроризирует окрестности.', 
      en: 'Kill the dangerous shadow wolf terrorizing the area.' 
    },
    level: 12,
    reward: { coins: 450, exp: 320 },
    status: 'available' as const,
  },
  {
    id: 'quest4',
    title: { ru: 'Сбор редких трав', en: 'Rare Herbs Collection' },
    description: { 
      ru: 'Собрать 8 целебных трав для алхимика.', 
      en: 'Collect 8 healing herbs for the alchemist.' 
    },
    level: 5,
    reward: { coins: 90, exp: 110 },
    status: 'available' as const,
  },
];

export default function QuestBoardPage() {
  const navigate = useNavigate();
  const { language } = useGameStore();
  const currentLang = language || 'ru';

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.quests || backgrounds.eridan})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-10 tracking-widest">
          {currentLang === 'ru' ? 'Доска заданий' : 'Quest Board'}
        </h1>

        <div className="space-y-5">
          {QUESTS.map((quest) => (
            <div
              key={quest.id}
              className="bg-[#1c2538]/90 border border-[#c9a14d]/30 hover:border-[#c9a14d] rounded-3xl p-6 transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-[#e8d9b8]">
                  {quest.title[currentLang as 'ru' | 'en']}
                </h3>
                <span className="text-xs bg-[#c9a14d]/10 text-[#c9a14d] px-3 py-1 rounded-2xl">
                  Lv.{quest.level}
                </span>
              </div>

              <p className="text-[#9a8c6e] text-sm leading-relaxed mb-5">
                {quest.description[currentLang as 'ru' | 'en']}
              </p>

              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[#9a8c6e] text-xs">Награда:</span>
                  <div className="flex gap-4 mt-1">
                    <span className="text-[#c9a14d] font-medium">🪙 {quest.reward.coins}</span>
                    <span className="text-violet-400 font-medium">📈 {quest.reward.exp} EXP</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    alert('Принятие квеста будет реализовано позже');
                    // navigate(`/quest/${quest.id}`);
                  }}
                  className="px-8 py-3 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl active:scale-95 transition-all"
                >
                  {currentLang === 'ru' ? 'Взять задание' : 'Accept Quest'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Кнопка возврата */}
        <button
          onClick={() => navigate('/city/eridan')}
          className="w-full mt-10 py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          {currentLang === 'ru' ? 'Вернуться в город' : 'Return to City'}
        </button>
      </div>
    </div>
  );
}