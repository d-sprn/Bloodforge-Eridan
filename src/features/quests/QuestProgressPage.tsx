// src/features/quests/QuestProgressPage.tsx
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';
import { ALL_QUESTS } from '@/data/quests';

export default function QuestProgressPage() {
  const navigate = useNavigate();
  const { 
    language, 
    character, 
    playerQuests, 
    completeQuest,
    addCoins,
    addForgeShards
  } = useGameStore();

  const currentLang = language || 'ru';

  // Активные квесты
  const activeQuests = playerQuests
    .filter(pq => !pq.completed)
    .map(pq => {
      const full = ALL_QUESTS.find(q => q.id === pq.id);
      if (!full) return null;
      return {
        ...pq,
        title: full.title,
        description: full.description,
        required: full.requiredAmount,
        reward: full.reward,
      };
    })
    .filter((q): q is NonNullable<typeof q> => q !== null);

  // Завершённые квесты
  const completedQuests = playerQuests
    .filter(pq => pq.completed)
    .map(pq => {
      const full = ALL_QUESTS.find(q => q.id === pq.id);
      if (!full) return null;
      return { ...pq, title: full.title };
    })
    .filter((q): q is NonNullable<typeof q> => q !== null);

  const handleClaimReward = (questId: string) => {
    const quest = activeQuests.find(q => q.id === questId);
    if (!quest) return;

    if (quest.reward.coins) addCoins(quest.reward.coins);
    if (quest.reward.forgeShards) addForgeShards(quest.reward.forgeShards);
    if (quest.reward.exp) {
      alert(currentLang === 'ru' ? `+${quest.reward.exp} опыта` : `+${quest.reward.exp} EXP`);
    }

    completeQuest(questId);
  };

  if (!character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Персонаж не найден' : 'Character not found'}
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.quests || backgrounds.default})` }}
    >
      <div className="max-w-2xl mx-auto px-4">

        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-10 tracking-widest">
          {currentLang === 'ru' ? 'МОИ КВЕСТЫ' : 'MY QUESTS'}
        </h1>

        {/* Активные квесты */}
        {activeQuests.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-[#c9a14d] mb-6">
              {currentLang === 'ru' ? 'Активные' : 'Active'}
            </h2>
            <div className="space-y-6">
              {activeQuests.map((quest) => {
                const progressPercent = Math.min(100, Math.floor((quest.progress / quest.required) * 100));
                const isCompleted = quest.progress >= quest.required;

                return (
                  <div
                    key={quest.id}
                    className="bg-[#1c2538]/90 border border-[#3a4559] rounded-3xl p-6"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-[#e8d9b8]">
                        {quest.title[currentLang as 'ru' | 'en']}
                      </h3>
                      {isCompleted && (
                        <span className="px-4 py-1 bg-emerald-600 text-white text-sm font-bold rounded-full">
                          {currentLang === 'ru' ? 'ГОТОВО ✓' : 'COMPLETED ✓'}
                        </span>
                      )}
                    </div>

                    <p className="text-[#9a8c6e] mb-5 text-sm">
                      {quest.description[currentLang as 'ru' | 'en']}
                    </p>

                    <div className="mb-5">
                      <div className="flex justify-between text-xs text-[#9a8c6e] mb-1.5">
                        <span>{quest.progress} / {quest.required}</span>
                        <span>{progressPercent}%</span>
                      </div>
                      <div className="h-2.5 bg-[#0a0e17] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                    </div>

                    <button
                      onClick={() => handleClaimReward(quest.id)}
                      disabled={!isCompleted}
                      className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
                        isCompleted 
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white' 
                          : 'bg-[#334155] text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {isCompleted 
                        ? (currentLang === 'ru' ? 'Забрать награду' : 'Claim Reward') 
                        : (currentLang === 'ru' ? 'Ещё не выполнено' : 'Not completed yet')}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Завершённые квесты */}
        {completedQuests.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-emerald-400 mb-6">
              {currentLang === 'ru' ? 'Завершённые' : 'Completed'}
            </h2>
            <div className="space-y-4 opacity-75">
              {completedQuests.map((quest) => (
                <div key={quest.id} className="bg-[#1c2538]/70 border border-emerald-500/30 rounded-2xl p-5 flex items-center gap-4">
                  <span className="text-3xl">✅</span>
                  <div>
                    <div className="font-medium text-[#e8d9b8]">{quest.title[currentLang as 'ru' | 'en']}</div>
                    <div className="text-xs text-emerald-400">Награда получена</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeQuests.length === 0 && completedQuests.length === 0 && (
          <div className="text-center py-20 text-[#9a8c6e] text-lg">
            {currentLang === 'ru' ? 'У вас пока нет квестов' : 'No quests yet'}
          </div>
        )}

        <button
          onClick={() => navigate('/profile')}
          className="mt-12 w-full py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          {currentLang === 'ru' ? 'Вернуться в профиль' : 'Back to Profile'}
        </button>
      </div>
    </div>
  );
}