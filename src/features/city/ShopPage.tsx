// src/features/city/ShopPage.tsx
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { SHOPS } from '@/data/shops';
import { ALL_EQUIPMENT } from '@/data/items';
import type { Item } from '@/data/items';

export default function ShopPage() {
  const { cityId } = useParams<{ cityId: string }>();
  const navigate = useNavigate();
  
  const { 
    language, 
    character, 
    addToInventory, 
    spendCoins,
    saveToFirebase   // для сохранения в Firebase
  } = useGameStore();

  const currentLang = language || 'ru';

  const shop = cityId ? SHOPS[cityId] : null;

  const [activeCategory, setActiveCategory] = useState<'equipment' | 'weapons' | 'consumables'>('equipment');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [isBuying, setIsBuying] = useState(false);

  if (!shop || !character) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center text-[#e8d9b8]">
        {currentLang === 'ru' ? 'Магазин не найден' : 'Shop not found'}
      </div>
    );
  }

  const getLevelRange = () => {
    if (cityId === 'eridan') return { min: 1, max: 10 };
    if (cityId === 'shadowhaven') return { min: 11, max: 25 };
    return { min: 26, max: 99 };
  };

  const { min, max } = getLevelRange();

  const filteredItems = ALL_EQUIPMENT.filter(item => 
    item.levelRequired >= min && item.levelRequired <= max
  );

  const currentCategoryItems = filteredItems.filter(item => {
    if (activeCategory === 'equipment') 
      return ['helmet','chest','gloves','boots','cloak','ring','amulet'].includes(item.slot || '');
    if (activeCategory === 'weapons') 
      return item.slot === 'weapon' || item.slot === 'shield';
    return activeCategory === 'consumables';
  });

  const handleBuy = async (item: Item) => {
    if (!character || character.coins < item.price) {
      setModalMessage(currentLang === 'ru' ? 'Недостаточно монет!' : 'Not enough coins!');
      setShowSuccessModal(true);
      return;
    }

    setIsBuying(true);

    const success = spendCoins(item.price);
    if (!success) {
      setModalMessage(currentLang === 'ru' ? 'Ошибка списания монет!' : 'Failed to spend coins!');
      setShowSuccessModal(true);
      setIsBuying(false);
      return;
    }

    addToInventory(item);
    await saveToFirebase();   // сохраняем в Firebase

    setModalMessage(currentLang === 'ru' 
      ? `Вы купили ${item.name.ru} за ${item.price} монет!` 
      : `You bought ${item.name.en} for ${item.price} coins!`);

    setShowSuccessModal(true);
    setSelectedItem(null);
    setIsBuying(false);
  };

  const closeModal = () => {
    setShowSuccessModal(false);
    setModalMessage('');
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${shop.background})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-[#e8d9b8] text-center mb-2">
          {shop.name[currentLang as 'ru' | 'en']}
        </h1>
        <p className="text-[#9a8c6e] text-center mb-8">
          {shop.description[currentLang as 'ru' | 'en']}
        </p>

        {/* Вкладки категорий */}
        <div className="flex bg-[#1c2538] rounded-2xl p-1 mb-6">
          {[
            { key: 'equipment', label: currentLang === 'ru' ? 'Экипировка' : 'Equipment' },
            { key: 'weapons', label: currentLang === 'ru' ? 'Оружие' : 'Weapons' },
            { key: 'consumables', label: currentLang === 'ru' ? 'Расходники' : 'Consumables' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key as any)}
              className={`flex-1 py-3 text-sm font-medium rounded-xl transition-all ${
                activeCategory === tab.key
                  ? 'bg-[#c9a14d] text-black'
                  : 'text-[#9a8c6e] hover:text-[#e8d9b8]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Список товаров */}
        <div className="grid grid-cols-2 gap-4">
          {currentCategoryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-[#1c2538]/90 border border-[#c9a14d]/30 hover:border-[#c9a14d] rounded-3xl p-4 cursor-pointer transition-all active:scale-95"
            >
              <div className="aspect-square bg-[#0a0e17] rounded-2xl mb-3 overflow-hidden">
                <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="text-[#e8d9b8] font-medium text-sm line-clamp-2 mb-1">
                {item.name[currentLang as 'ru' | 'en']}
              </div>
              <div className="text-[#c9a14d] font-bold">🪙 {item.price}</div>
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

      {/* Модальное окно покупки / успеха */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] border border-[#c9a14d]/50 rounded-3xl max-w-sm w-full p-8 text-center shadow-2xl">
            <div className="text-6xl mb-6">🛒</div>
            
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

      {/* Модальное окно детальной информации о предмете */}
      {selectedItem && !showSuccessModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1c2538] rounded-3xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <img 
                src={selectedItem.imageUrl} 
                alt="" 
                className="w-40 h-40 mx-auto object-contain mb-4" 
              />
              <h2 className="text-2xl font-bold text-[#e8d9b8]">
                {selectedItem.name[currentLang as 'ru' | 'en']}
              </h2>
            </div>

            <div className="text-[#9a8c6e] text-sm mb-6">
              {selectedItem.description?.[currentLang as 'ru' | 'en'] || 'Описание предмета будет здесь'}
            </div>

            {selectedItem.bonuses && Object.keys(selectedItem.bonuses).length > 0 && (
              <div className="mb-6">
                <p className="text-[#c9a14d] font-medium mb-2">
                  {currentLang === 'ru' ? 'Бонусы:' : 'Bonuses:'}
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {Object.entries(selectedItem.bonuses).map(([key, val]) => {
                    const value = Number(val);
                    return <li key={key}>+{value} к {key}</li>;
                  })}
                </ul>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setSelectedItem(null)}
                className="flex-1 py-4 bg-[#334155] text-white rounded-2xl font-medium"
              >
                {currentLang === 'ru' ? 'Закрыть' : 'Close'}
              </button>

              <button
                onClick={() => handleBuy(selectedItem)}
                disabled={isBuying}
                className="flex-1 py-4 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold rounded-2xl disabled:opacity-70"
              >
                {isBuying 
                  ? (currentLang === 'ru' ? 'Покупка...' : 'Buying...') 
                  : `${currentLang === 'ru' ? 'Купить' : 'Buy'} за ${selectedItem.price} 🪙`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}