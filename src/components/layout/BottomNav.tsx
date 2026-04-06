// src/components/layout/BottomNav.tsx
import { useLocation, useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { NAV_ICONS } from '@/data/navIcons';

export default function BottomNav() {
  const { language } = useGameStore();
  const navigate = useNavigate();
  const location = useLocation();

  const currentLang = language || 'ru';

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#1c2538]/75 backdrop-blur-md border-t border-[#3a4559] px-2 py-1">
      <div className="max-w-2xl mx-auto flex items-center justify-around">
        {NAV_ICONS.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center py-2 px-5 transition-all ${
                isActive 
                  ? 'text-[#c9a14d] scale-110' 
                  : 'text-[#9a8c6e] hover:text-[#e8d9b8]'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={item.label[currentLang as 'ru' | 'en']}
                className="w-9 h-9 object-contain mb-1"
                onError={(e) => {
                  e.currentTarget.src = '/icons/nav-default.webp';
                }}
              />
              <span className="text-xs font-medium tracking-widest">
                {item.label[currentLang as 'ru' | 'en']}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}