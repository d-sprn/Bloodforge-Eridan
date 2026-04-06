// src/hooks/useTelegramInit.ts
import { useEffect } from 'react';
import WebApp from '@twa-dev/sdk';
import { useGameStore } from '@/stores/useGameStore';
import { loginAnonymously } from '@/firebase';

export function useTelegramInit() {
  useEffect(() => {
    const init = async () => {
      try {
        WebApp.ready();
        WebApp.expand();

        const user = WebApp.initDataUnsafe?.user;
        const uid = user?.id ? user.id.toString() : 'local-test-999';

        await loginAnonymously();

        const store = useGameStore.getState();

        // 1. Быстрая загрузка из localStorage (Local-first)
        await store.loadFromLocalStorage(uid);

        // 2. Фоновая синхронизация с Firebase
        setTimeout(async () => {
          try {
            await store.loadCharacter(uid);
          } catch (fbError) {
            console.warn('Не удалось подтянуть данные из Firebase:', fbError);
          }
        }, 800);

      } catch (error) {
        console.error('Ошибка инициализации Telegram:', error);
        useGameStore.getState().setCharacter(null);
      } finally {
        useGameStore.getState().setInitialized();
      }
    };

    init();

    // Автосохранение в localStorage при любом изменении (самый надёжный способ)
    const unsubscribe = useGameStore.subscribe((state) => {
      if (state.isDirty) {
        useGameStore.getState().saveToLocalStorage();
      }
    });

    // Сохранение при сворачивании приложения
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        useGameStore.getState().saveToFirebase();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Кнопка "Назад" в Telegram
    const handleBackButton = () => {
      useGameStore.getState().saveToFirebase();
    };

    WebApp.onEvent('backButtonClicked', handleBackButton);

    // Автосохранение в Firebase каждые 60 секунд
    const autoSaveInterval = setInterval(() => {
      const state = useGameStore.getState();
      if (state.isDirty && state.character?.id) {
        state.saveToFirebase();
      }
    }, 60000);

    // Cleanup
    return () => {
      unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      WebApp.offEvent('backButtonClicked', handleBackButton);
      clearInterval(autoSaveInterval);
    };
  }, []);
}