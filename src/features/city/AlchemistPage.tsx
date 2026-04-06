// src/features/city/AlchemistPage.tsx
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { ALCHEMISTS } from '@/data/alchemists';
import { ALCHEMY_ITEMS } from '@/data/alchemy';

export default function AlchemistPage() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();
  const { language, character } = useGameStore();

  const currentLang = language || 'ru';

  const alchemist = cityId ? ALCHEMISTS[cityId] : null;

  const [selectedItem, setSelectedItem] = useState<any>(null);

  if (!alchemist || !character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Алхимик не найден' : 'Alchemist not found'}
      </div>
    );
  }

  const handleBuy = (item: any) => {
    if (character.coins < item.price) {
      alert(currentLang === 'ru' ? 'Недостаточно монет!' : 'Not enough coins!');
      return;
    }

    alert(currentLang === 'ru' 
      ? `Вы купили ${item.name.ru} за ${item.price} монет` 
      : `You bought ${item.name.en} for ${item.price} coins`);
    
    setSelectedItem(null);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${alchemist.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-2">
          {alchemist.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-center text-[#c9a14d] mb-8">
          {alchemist.alchemistName[currentLang as 'ru' | 'en']}
        </p>

        <div className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl p-6 mb-8">
          <p className="text-[#9a8c6e]">
            {alchemist.description[currentLang as 'ru' | 'en']}
          </p>
        </div>

        {/* Приветствие алхимика */}
        <div className="bg-[#1c2538]/70 border border-[#c9a14d]/30 rounded-3xl p-6 mb-10 italic text-center text-lg text-[#e8d9b8]">
          "{alchemist.greeting[currentLang as 'ru' | 'en']}"
        </div>

        {/* Товары алхимика */}
        <div className="grid grid-cols-2 gap-4">
          {ALCHEMY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-[#1c2538]/90 border border-[#c9a14d]/30 hover:border-[#c9a14d] rounded-3xl p-4 cursor-pointer transition-all"
            >
              <div className="aspect-square bg-[#0a0e17] rounded-2xl mb-3 overflow-hidden">
                <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="text-[#e8d9b8] font-medium text-sm">
                {item.name[currentLang as 'ru' | 'en']}
              </div>
              <div className="text-[#c9a14d] font-bold mt-1">🪙 {item.price}</div>
            </div>
          ))}
        </div>

        {/* Кнопка возврата */}
        <button
          onClick={() => navigate(`/city/${cityId}`)}
          className="w-full mt-10 py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-2xl transition-all"
        >
          {currentLang === 'ru' ? 'Вернуться в город' : 'Return to City'}
        </button>
      </div>

      {/* Модальное окно покупки */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] rounded-3xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <img src={selectedItem.imageUrl} alt="" className="w-40 h-40 mx-auto object-contain mb-4" />
              <h2 className="text-2xl font-bold text-[#e8d9b8]">
                {selectedItem.name[currentLang as 'ru' | 'en']}
              </h2>
            </div>

            <div className="text-[#9a8c6e] text-sm mb-6">
              {selectedItem.description?.[currentLang as 'ru' | 'en'] || 'Описание будет здесь'}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedItem(null)}
                className="flex-1 py-4 bg-[#334155] text-white rounded-2xl"
              >
                {currentLang === 'ru' ? 'Закрыть' : 'Close'}
              </button>

              <button
                onClick={() => handleBuy(selectedItem)}
                className="flex-1 py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl"
              >
                Купить за {selectedItem.price} 🪙
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}