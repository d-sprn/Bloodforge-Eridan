// src/components/layout/TopBar.tsx
import { useGameStore } from '@/stores/useGameStore';
import { useNavigate } from 'react-router-dom';

export default function TopBar() {
  const { character, language } = useGameStore();
  const navigate = useNavigate();
  const t = language === 'ru' 
    ? { rage: 'Ярость', level: 'Уровень' } 
    : { rage: 'Rage', level: 'Level' };

  if (!character) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#1c2538]/75 backdrop-blur-md border-b border-[#3a4559] px-4 py-2.5 flex items-center shadow-lg">
      {/* Аватар + Ник + Уровень */}
      <div className="flex items-center gap-3 flex-1">
        <div 
          onClick={() => navigate('/profile')}
          className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-[#c9a14d] cursor-pointer active:scale-95 transition-transform"
        >
          <img 
            src={character.photoUrl || `/avatars/${character.avatarId || 'default'}.png`} 
            alt="Avatar"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <div className="text-[#e8d9b8] font-bold text-lg leading-none">
            {character.username}
          </div>
          <div className="text-[#9a8c6e] text-sm flex items-center gap-1">
            <span>{t.level}</span>
            <span className="text-[#c9a14d] font-semibold">{character.level}</span>
          </div>
        </div>
      </div>

      {/* Ярость */}
      <div className="flex flex-col items-center px-4 border-l border-r border-[#3a4559]">
        <span className="text-[#9a8c6e] text-xs tracking-widest">{t.rage}</span>
        <span className="text-[#c9a14d] font-bold text-xl leading-none">
          {character.rage.current}<span className="text-[#9a8c6e]/70 text-base">/{character.rage.max}</span>
        </span>
      </div>

      {/* Валюта */}
      <div className="flex flex-col items-end pl-4">
        {/* Монеты */}
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-[#c9a14d] text-xl">🪙</span>
          <span className="text-[#e8d9b8] font-medium">{character.coins}</span>
        </div>

        {/* Звёзды Telegram */}
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-[#8b5cf6] text-xl">⭐</span>
          <span className="text-[#e8d9b8] font-medium">{character.stars}</span>
        </div>
      </div>
    </div>
  );
}