// src/features/character-creation/CharacterCreationPage.tsx
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import WebApp from '@twa-dev/sdk';
import { RACES, CLASSES } from '@/data/character-creation/races';
import { STARTER_AVATARS } from '@/data/character-creation/startAvatars';
import { saveUserData } from '@/firebase';
import type { RaceId, BaseClassId } from '@/data/professions/types';

export default function CharacterCreationPage() {
  const navigate = useNavigate();
  const { setCharacter, language } = useGameStore();

  const [selectedRace, setSelectedRace] = useState<RaceId>('human');
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>('male');
  const [selectedBaseClass, setSelectedBaseClass] = useState<BaseClassId>('warrior');

  const currentLang = language || 'ru';

  const telegramUser = WebApp.initDataUnsafe?.user;
  const autoName = telegramUser 
    ? `${telegramUser.first_name || ''} ${telegramUser.last_name || ''}`.trim() || telegramUser.username || 'Warrior'
    : currentLang === 'ru' ? 'Герой' : 'Hero';

  const currentAvatar = useMemo(() => {
    const avatarId = `${selectedRace}_${selectedGender}_${selectedBaseClass}`;
    return STARTER_AVATARS.find(av => av.id === avatarId) || STARTER_AVATARS[0];
  }, [selectedRace, selectedGender, selectedBaseClass]);

  const description = useMemo(() => {
    const raceDesc = RACES.find(r => r.id === selectedRace)?.description[currentLang] || '';
    const classDesc = CLASSES.find(c => c.id === selectedBaseClass)?.description[currentLang] || '';
    return `${raceDesc} ${classDesc}`.trim();
  }, [selectedRace, selectedBaseClass, currentLang]);

  const handleCreate = async () => {
    const newCharacter = {
      id: telegramUser?.id?.toString() || `player-${Date.now()}`,
      username: autoName,
      photoUrl: telegramUser?.photo_url,
      avatarId: currentAvatar.id,

      level: 1,
      race: selectedRace,
      gender: selectedGender,
      baseClass: selectedBaseClass,

      // Новые поля профессий
      firstProfession: null,
      secondProfession: null,

      hp: { current: 130, max: 130 },
      rage: { current: 80, max: 80 },
      exp: { current: 0, toNext: 120 },

      coins: 80,
      forgeShards: 30,
      stars: 0,

      stats: {
        strength: 9,
        agility: 8,
        endurance: 9,
        intelligence: 6,
        luck: 6,
      },

      skillPoints: 5,
    };

    // 1. Сохраняем в Zustand
    setCharacter(newCharacter);

    // 2. Сохраняем в Firebase
    try {
      await saveUserData(newCharacter.id, {
        character: newCharacter,
        inventory: [],
        equipped: {},
        campUpgrades: {},
        lastActiveTimestamp: Date.now(),
        language: currentLang,
      });
      console.log('✅ Персонаж успешно создан и сохранён в Firebase');
    } catch (err) {
      console.error('❌ Ошибка сохранения персонажа:', err);
    }

    navigate('/profile', { replace: true });
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed relative flex flex-col items-center justify-center px-4 py-8"
      style={{ backgroundImage: `url(/bg/creation-bg.webp)` }}
    >
      <div className="absolute inset-0 bg-black/75" />

      <div className="relative z-10 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-[#e8d9b8] mb-10 tracking-wider">
          {currentLang === 'ru' ? 'Создание героя' : 'Character Creation'}
        </h1>

        {/* Превью аватара */}
        <div className="flex justify-center mb-8">
          <div className="w-64 h-96 bg-[#1c2538] rounded-3xl overflow-hidden border-4 border-[#c9a14d]/60 shadow-2xl">
            <img
              src={currentAvatar.imageUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Имя героя */}
        <div className="mb-8 text-center">
          <p className="text-[#9a8c6e] text-sm mb-1 tracking-widest">
            {currentLang === 'ru' ? 'ИМЯ ГЕРОЯ' : 'HERO NAME'}
          </p>
          <p className="text-3xl font-semibold text-[#e8d9b8]">{autoName}</p>
        </div>

        {/* Расы */}
        <div className="mb-8">
          <h3 className="text-[#9a8c6e] mb-3 text-sm font-medium tracking-widest">
            {currentLang === 'ru' ? 'РАСА' : 'RACE'}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {RACES.map((race) => (
              <button
                key={race.id}
                onClick={() => setSelectedRace(race.id)}
                className={`p-5 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${
                  selectedRace === race.id
                    ? 'border-[#c9a14d] bg-[#c9a14d]/10'
                    : 'border-[#3a4559] hover:border-[#9a8c6e]'
                }`}
              >
                <span className="text-[#e8d9b8] font-medium">
                  {currentLang === 'ru' ? race.name.ru : race.name.en}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Пол */}
        <div className="mb-8">
          <h3 className="text-[#9a8c6e] mb-3 text-sm font-medium tracking-widest">
            {currentLang === 'ru' ? 'ПОЛ' : 'GENDER'}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedGender('male')}
              className={`text-[#e8d9b8] py-5 rounded-2xl border-2 font-medium transition-all ${
                selectedGender === 'male' ? 'border-[#c9a14d] bg-[#c9a14d]/10' : 'border-[#3a4559] hover:border-[#9a8c6e]'
              }`}
            >
              {currentLang === 'ru' ? 'Мужской' : 'Male'}
            </button>
            <button
              onClick={() => setSelectedGender('female')}
              className={`text-[#e8d9b8] py-5 rounded-2xl border-2 font-medium transition-all ${
                selectedGender === 'female' ? 'border-[#c9a14d] bg-[#c9a14d]/10' : 'border-[#3a4559] hover:border-[#9a8c6e]'
              }`}
            >
              {currentLang === 'ru' ? 'Женский' : 'Female'}
            </button>
          </div>
        </div>

        {/* Базовый класс */}
        <div className="mb-10">
          <h3 className="text-[#9a8c6e] mb-3 text-sm font-medium tracking-widest">
            {currentLang === 'ru' ? 'КЛАСС' : 'CLASS'}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {CLASSES.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setSelectedBaseClass(cls.id as BaseClassId)}
                className={`text-[#e8d9b8] py-5 rounded-2xl border-2 font-medium transition-all ${
                  selectedBaseClass === cls.id
                    ? 'border-[#c9a14d] bg-[#c9a14d]/10'
                    : 'border-[#3a4559] hover:border-[#9a8c6e]'
                }`}
              >
                {currentLang === 'ru' ? cls.name.ru : cls.name.en}
              </button>
            ))}
          </div>
        </div>

        {/* Динамическое описание */}
        <div className="mb-10 px-4 text-center">
          <p className="text-[#9a8c6e] text-sm mb-2 tracking-widest">
            {currentLang === 'ru' ? 'ОПИСАНИЕ' : 'DESCRIPTION'}
          </p>
          <p className="text-[#e8d9b8] leading-relaxed text-[15px]">
            {description}
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="w-full py-6 bg-gradient-to-r from-[#c9a14d] to-[#a67c3d] text-black font-bold text-2xl rounded-2xl shadow-2xl hover:brightness-110 active:scale-[0.97] transition-all"
        >
          {currentLang === 'ru' ? 'Создать героя' : 'Create Hero'}
        </button>
      </div>
    </div>
  );
}