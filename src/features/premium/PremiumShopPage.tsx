// src/features/premium/PremiumShopPage.tsx
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';

export default function PremiumShopPage() {
  const navigate = useNavigate();
  const { language } = useGameStore();

  const currentLang = language || 'ru';

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24 relative"
      style={{ backgroundImage: `url(${backgrounds.premium || backgrounds.default})` }}
    >
      {/* Затемнение для лучшей читаемости */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#c9a14d] to-amber-600 rounded-full mb-6 shadow-2xl">
            <span className="text-5xl">⭐</span>
          </div>
          <h1 className="text-4xl font-bold text-[#e8d9b8] tracking-widest mb-2">
            {currentLang === 'ru' ? 'МАГАЗИН' : 'PREMIUM SHOP'}
          </h1>
          <p className="text-[#c9a14d] text-xl font-medium">
            {currentLang === 'ru' ? 'Telegram Stars' : 'Telegram Stars'}
          </p>
        </div>

        <div className="bg-[#1c2538]/95 border border-[#c9a14d]/40 rounded-3xl p-8 mb-10">
          <h2 className="text-2xl font-bold text-[#e8d9b8] mb-6">
            {currentLang === 'ru' ? 'Что можно купить?' : 'What can you buy?'}
          </h2>

          <div className="space-y-6 text-left">
            <div className="flex gap-4">
              <div className="text-4xl">⚡</div>
              <div>
                <div className="font-semibold text-[#c9a14d] text-lg">
                  {currentLang === 'ru' ? 'Пакеты Ярости' : 'Rage Packages'}
                </div>
                <div className="text-[#9a8c6e]">
                  {currentLang === 'ru' 
                    ? 'Мгновенное восстановление энергии для боёв' 
                    : 'Instant rage restoration for battles'}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-4xl">🛡️</div>
              <div>
                <div className="font-semibold text-[#c9a14d] text-lg">
                  {currentLang === 'ru' ? 'Премиум скины и аватары' : 'Premium Skins & Avatars'}
                </div>
                <div className="text-[#9a8c6e]">
                  {currentLang === 'ru' 
                    ? 'Эксклюзивные облики персонажей и оружия' 
                    : 'Exclusive character and weapon skins'}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-4xl">📦</div>
              <div>
                <div className="font-semibold text-[#c9a14d] text-lg">
                  {currentLang === 'ru' ? 'Стартовые наборы' : 'Starter Bundles'}
                </div>
                <div className="text-[#9a8c6e]">
                  {currentLang === 'ru' 
                    ? 'Ресурсы, свитки улучшения и золото' 
                    : 'Resources, upgrade scrolls and gold'}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-4xl">👑</div>
              <div>
                <div className="font-semibold text-[#c9a14d] text-lg">
                  {currentLang === 'ru' ? 'VIP статус' : 'VIP Status'}
                </div>
                <div className="text-[#9a8c6e]">
                  {currentLang === 'ru' 
                    ? 'Ежедневные бонусы и повышенный дроп' 
                    : 'Daily bonuses and increased drop rate'}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-[#9a8c6e] text-sm mb-8">
          {currentLang === 'ru' 
            ? 'Покупки совершаются через Telegram Stars' 
            : 'Purchases are made via Telegram Stars'}
        </div>

        {/* Кнопка-заглушка */}
        <button
          onClick={() => alert(currentLang === 'ru' 
            ? 'Магазин Telegram Stars скоро будет доступен!' 
            : 'Telegram Stars shop coming soon!')}
          className="w-full py-7 bg-gradient-to-r from-[#c9a14d] via-amber-500 to-[#a67c3d] text-black font-bold text-2xl rounded-3xl active:scale-95 shadow-2xl hover:brightness-110 transition-all mb-6"
        >
          {currentLang === 'ru' ? 'Открыть магазин Stars' : 'Open Stars Shop'}
        </button>

        <button
          onClick={() => navigate('/profile')}
          className="w-full py-5 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-3xl transition-all"
        >
          ← {currentLang === 'ru' ? 'Вернуться в профиль' : 'Back to Profile'}
        </button>
      </div>
    </div>
  );
}