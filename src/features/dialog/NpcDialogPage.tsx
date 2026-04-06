// src/features/dialog/NpcDialogPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { NPCS } from '@/data/npcs';
import { 
  PROFESSION_QUEST_LINKS, 
  getProfessionForQuest, 
  canTakeProfessionQuest 
} from '@/data/professions/professionSystem';
import { backgrounds } from '@/data/backgrounds';

export default function NpcDialogPage() {
  const { npcId, cityId } = useParams<{ npcId: string; cityId?: string }>();
  const navigate = useNavigate();
  
  const { 
    language, 
    character, 
    playerQuests,
    acceptQuest,
    setFirstProfession, 
    setSecondProfession 
  } = useGameStore();

  const currentLang = language || 'ru';
  const npc = NPCS.find(n => n.id === npcId);

  const [dialogStep, setDialogStep] = useState<'greeting' | 'quest' | 'complete'>('greeting');

  if (!npc || !character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'NPC не найден' : 'NPC not found'}
      </div>
    );
  }

  const linkedQuest = PROFESSION_QUEST_LINKS.find(link => link.npcId === npc.id);
  const alreadyAccepted = playerQuests.some(q => q.id === linkedQuest?.questId);
  const canTakeQuest = linkedQuest && !alreadyAccepted 
    ? canTakeProfessionQuest(npc.id, linkedQuest.questId, character) 
    : false;

  const handleTakeQuest = () => {
    if (!linkedQuest || alreadyAccepted) return;

    acceptQuest(linkedQuest.questId);

    alert(currentLang === 'ru' 
      ? `Квест принят! Перейдите в "Мои квесты", чтобы следить за прогрессом.` 
      : `Quest accepted! Go to "My Quests" to track progress.`);

    setDialogStep('quest');
  };

  const handleCompleteProfession = () => {
    if (!linkedQuest) return;

    const professionId = getProfessionForQuest(linkedQuest.questId, character.race, character.baseClass);

    if (!professionId) {
      alert(currentLang === 'ru' ? 'Не удалось определить профессию' : 'Could not determine profession');
      return;
    }

    if (linkedQuest.questId.includes('first')) {
      setFirstProfession(professionId);
    } else {
      setSecondProfession(professionId);
    }

    alert(currentLang === 'ru' 
      ? `Поздравляем! Вы получили профессию: ${professionId}` 
      : `Congratulations! You received the profession: ${professionId}`);

    setDialogStep('complete');
  };

  const goToMyQuests = () => {
    navigate('/quests/progress');
  };

  const returnToCity = () => {
    navigate(`/city/${cityId || 'eridan'}`);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.dialog})` }}
    >
      <div className="max-w-2xl mx-auto px-4">

        {/* Аватар NPC */}
        <div className="flex justify-center mb-8">
          <div className="w-60 aspect-[2/3] rounded-3xl overflow-hidden border-4 border-[#c9a14d] shadow-2xl">
            <img 
              src={npc.avatar} 
              alt={npc.name[currentLang as 'ru' | 'en']} 
              className="w-full h-full object-cover" 
            />
          </div>
        </div>

        {/* Имя */}
        <h1 className="text-3xl font-bold text-[#e8d9b8] text-center mb-2">
          {npc.name[currentLang as 'ru' | 'en']}
        </h1>

        {/* Описание */}
        <div className="bg-[#1c2538]/90 border border-[#3a4559] rounded-3xl p-6 mb-8">
          <p className="text-[#9a8c6e] leading-relaxed">
            {npc.backgroundStory[currentLang as 'ru' | 'en']}
          </p>
        </div>

        {/* Приветствие */}
        <div className="bg-[#1c2538]/70 border border-[#c9a14d]/30 rounded-3xl p-6 mb-10">
          <p className="text-[#e8d9b8] italic text-center text-lg leading-relaxed">
            "{npc.greeting[currentLang as 'ru' | 'en']}"
          </p>
        </div>

        {/* Действия */}
        <div className="space-y-3">
          {linkedQuest && dialogStep === 'greeting' && (
            <button
              onClick={handleTakeQuest}
              disabled={!canTakeQuest || alreadyAccepted}
              className={`w-full py-5 rounded-2xl font-bold text-lg transition-all ${
                canTakeQuest && !alreadyAccepted
                  ? 'bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black' 
                  : 'bg-[#334155] text-gray-500 cursor-not-allowed'
              }`}
            >
              {alreadyAccepted 
                ? (currentLang === 'ru' ? 'Квест уже принят' : 'Quest already accepted')
                : (currentLang === 'ru' ? 'Принять задание на профессию' : 'Accept Profession Quest')}
            </button>
          )}

          {dialogStep === 'quest' && (
            <>
              <button
                onClick={goToMyQuests}
                className="w-full py-5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-2xl transition-all"
              >
                {currentLang === 'ru' ? 'Перейти к моим квестам' : 'Go to My Quests'}
              </button>

              <button
                onClick={handleCompleteProfession}
                className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all"
              >
                {currentLang === 'ru' ? 'Завершить квест и получить профессию' : 'Complete Quest & Receive Profession'}
              </button>
            </>
          )}

          <button
            onClick={returnToCity}
            className="w-full py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
          >
            {currentLang === 'ru' ? 'Вернуться в город' : 'Return to City'}
          </button>
        </div>
      </div>
    </div>
  );
}