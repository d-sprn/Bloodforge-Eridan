// src/features/city/TavernPage.tsx
import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { TAVERNS } from '@/data/taverns';
import { TAVERN_SERVICES, type TavernService } from '@/data/tavernServices';

export default function TavernPage() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();

  const { 
    language, 
    character, 
    setCharacter, 
    updateRage, 
    addBuff, 
    removeExpiredBuffs,
    addCoins 
  } = useGameStore();

  const currentLang = language || 'ru';
  const tavern = cityId ? TAVERNS[cityId] : null;

  const [modalMessage, setModalMessage] = useState<string>('');
  const [showModal, setShowModal] = useState(false);

  // Очистка баффов при входе
  useEffect(() => {
    removeExpiredBuffs();
  }, [removeExpiredBuffs]);

  if (!tavern || !character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Таверна не найдена' : 'Tavern not found'}
      </div>
    );
  }

  const handleService = (service: TavernService) => {
    if (!character) return;

    if (service.price > 0 && character.coins < service.price) {
      setModalMessage(currentLang === 'ru' ? 'Недостаточно монет!' : 'Not enough coins!');
      setShowModal(true);
      return;
    }

    // Списание монет
    if (service.price > 0) {
      addCoins(-service.price);
    }

    // Выполнение действия
    service.action({
      setCharacter,
      updateRage,
      addBuff,
      addCoins,
      character,
    });

    // Красивое сообщение
    const successMsg = currentLang === 'ru' 
      ? `Вы воспользовались услугой "${service.name.ru}"!` 
      : `You used "${service.name.en}" service!`;

    setModalMessage(successMsg);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalMessage('');
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${tavern.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-2">
          {tavern.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-center text-[#c9a14d] mb-8">
          {tavern.innkeeperName[currentLang as 'ru' | 'en']}
        </p>

        <div className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl p-6 mb-8">
          <p className="text-[#9a8c6e] leading-relaxed">
            {tavern.description[currentLang as 'ru' | 'en']}
          </p>
        </div>

        <div className="bg-[#1c2538]/70 border border-[#c9a14d]/30 rounded-3xl p-6 mb-10 italic text-center text-lg text-[#e8d9b8]">
          "{tavern.greeting[currentLang as 'ru' | 'en']}"
        </div>

        <div className="grid grid-cols-1 gap-4">
          {TAVERN_SERVICES.map((service) => (
            <button
              key={service.id}
              onClick={() => handleService(service)}
              className="bg-[#1c2538] hover:bg-[#2a3749] border border-[#3a4559] hover:border-[#c9a14d] rounded-3xl p-6 text-left transition-all flex justify-between items-center group"
            >
              <div className="flex-1">
                <div className="text-[#e8d9b8] font-medium text-xl group-active:text-[#c9a14d]">
                  {service.name[currentLang as 'ru' | 'en']}
                </div>
                <div className="text-[#9a8c6e] text-sm mt-1">
                  {service.desc[currentLang as 'ru' | 'en']}
                </div>
              </div>
              <div className="text-right ml-4">
                {service.price > 0 ? (
                  <div className="text-[#c9a14d] font-bold">🪙 {service.price}</div>
                ) : (
                  <div className="text-emerald-400 font-medium">Бесплатно</div>
                )}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => navigate(`/city/${cityId}`)}
          className="w-full mt-12 py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          {currentLang === 'ru' ? 'Вернуться в город' : 'Return to City'}
        </button>
      </div>

      {/* Красивое модальное окно */}
      {showModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] border border-[#c9a14d]/50 rounded-3xl max-w-sm w-full p-8 text-center shadow-2xl">
            <div className="text-6xl mb-6">🍺</div>
            
            <p className="text-[#e8d9b8] text-xl leading-relaxed mb-8">
              {modalMessage}
            </p>

            <button
              onClick={closeModal}
              className="w-full py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-lg rounded-2xl active:scale-95 transition-all"
            >
              {currentLang === 'ru' ? 'Понятно' : 'Got it'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}