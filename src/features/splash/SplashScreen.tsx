// src/features/splash/SplashScreen.tsx
import { useState, useEffect } from 'react';
import { useGameStore } from '@/stores/useGameStore';
import { useNavigate } from 'react-router-dom';
import WebApp from '@twa-dev/sdk';

export default function SplashScreen() {
  const navigate = useNavigate();
  const { 
    language, 
    setLanguage, 
    loadCharacter,
    isInitialized,
    setInitialized,
    saveToFirebase 
  } = useGameStore();

  const [isLoading, setIsLoading] = useState(false);

  // Начальная загрузка
  useEffect(() => {
    const initApp = async () => {
      const user = WebApp.initDataUnsafe?.user;
      const uid = user?.id ? user.id.toString() : 'local-test-999';

      await loadCharacter(uid);
      setInitialized();
    };

    initApp();
  }, [loadCharacter, setInitialized]);

  const currentLang = language || 'ru';

  const handleLanguageChange = (newLang: 'ru' | 'en') => {
    setLanguage(newLang);
    
    // Сразу сохраняем язык (даже если персонажа ещё нет)
    setTimeout(() => {
      saveToFirebase();
    }, 80);
  };

  const handleStart = async () => {
    setIsLoading(true);

    const user = WebApp.initDataUnsafe?.user;
    const uid = user?.id ? user.id.toString() : 'local-test-999';

    await loadCharacter(uid);

    const currentCharacter = useGameStore.getState().character;

    if (currentCharacter) {
      navigate('/profile', { replace: true });
    } else {
      navigate('/create', { replace: true });
    }

    setIsLoading(false);
  };

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#c9a14d] border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
          <p className="text-[#e8d9b8] text-lg">
            {currentLang === 'ru' ? 'Загрузка Эридана...' : 'Loading Eridan...'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed relative flex flex-col items-center justify-center px-6"
      style={{ backgroundImage: `url(/bg/splash-bg.webp)` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/70 to-black/90" />

      <div className="relative z-10 text-center max-w-md">
        <h1 className="text-5xl md:text-5xl font-black text-[#e8d9b8] tracking-[4px] mb-3 drop-shadow-2xl">
          BloodforgE
        </h1>
        <h2 className="text-4xl md:text-5xl font-bold text-[#c9a14d] tracking-widest mb-12">
          EridaN
        </h2>

        <p className="text-[#9a8c6e] text-xl md:text-2xl mb-16 max-w-xs mx-auto">
          {currentLang === 'ru' 
            ? 'Добро пожаловать в тёмный мир Эридана' 
            : 'Welcome to the dark world of Eridan'}
        </p>

        <div className="inline-flex bg-[#1c2538]/90 backdrop-blur-md rounded-full p-1.5 border border-[#3a4559] mb-16">
          <button
            onClick={() => handleLanguageChange('ru')}
            className={`px-9 py-3 rounded-full text-sm font-semibold transition-all ${
              language === 'ru' ? 'bg-[#c9a14d] text-black shadow-md' : 'text-[#9a8c6e] hover:text-[#e8d9b8]'
            }`}
          >
            РУССКИЙ
          </button>
          <button
            onClick={() => handleLanguageChange('en')}
            className={`px-9 py-3 rounded-full text-sm font-semibold transition-all ${
              language === 'en' ? 'bg-[#c9a14d] text-black shadow-md' : 'text-[#9a8c6e] hover:text-[#e8d9b8]'
            }`}
          >
            ENGLISH
          </button>
        </div>

        {language && (
          <button
            onClick={handleStart}
            disabled={isLoading}
            className="w-full max-w-xs mx-auto py-6 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] 
                       hover:brightness-110 active:scale-95 transition-all disabled:opacity-70
                       text-black text-2xl font-bold rounded-2xl shadow-2xl border-b-4 border-[#8b5f2a]"
          >
            {isLoading 
              ? (currentLang === 'ru' ? 'Загрузка...' : 'Loading...') 
              : (currentLang === 'ru' ? 'Вступить в бой' : 'Enter the Battle')}
          </button>
        )}
      </div>

      <div className="absolute bottom-8 text-[#9a8c6e]/60 text-xs">
        v0.3 • Bloodforge: Eridan
      </div>
    </div>
  );
}