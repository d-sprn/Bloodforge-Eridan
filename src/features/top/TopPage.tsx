// src/features/top/TopPage.tsx
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { backgrounds } from '@/data/backgrounds';

interface TopPlayer {
  rank: number;
  username: string;
  level: number;
  race: string;
  baseClass: string;
  power: number;        // общая сила персонажа
  avatarId?: string;
}

export default function TopPage() {
  const navigate = useNavigate();
  const { language } = useGameStore();

  const currentLang = language || 'ru';

  // Заглушка топа (потом заменим на реальные данные из Firebase)
  const topPlayers: TopPlayer[] = [
    { rank: 1, username: "ShadowReaper", level: 42, race: "dark_elf", baseClass: "rogue", power: 12480, avatarId: "dark_elf_male_rogue" },
    { rank: 2, username: "DragonSlayer", level: 39, race: "human", baseClass: "warrior", power: 11850 },
    { rank: 3, username: "MoonArcher", level: 37, race: "elf", baseClass: "archer", power: 10920 },
    { rank: 4, username: "VoidMage", level: 35, race: "dark_elf", baseClass: "mage", power: 10240 },
    { rank: 5, username: "IronHammer", level: 34, race: "orc", baseClass: "warrior", power: 9870 },
    { rank: 6, username: "FrostHunter", level: 32, race: "elf", baseClass: "archer", power: 9340 },
    { rank: 7, username: "BloodKnight", level: 31, race: "human", baseClass: "warrior", power: 8910 },
    { rank: 8, username: "StormCaller", level: 30, race: "orc", baseClass: "mage", power: 8560 },
  ];

  const getRaceName = (race: string) => {
    const names: Record<string, { ru: string; en: string }> = {
      human: { ru: 'Человек', en: 'Human' },
      elf: { ru: 'Эльф', en: 'Elf' },
      orc: { ru: 'Орк', en: 'Orc' },
      dark_elf: { ru: 'Тёмный эльф', en: 'Dark Elf' },
    };
    return names[race]?.[currentLang as 'ru' | 'en'] || race;
  };

  const getClassName = (baseClass: string) => {
    const names: Record<string, { ru: string; en: string }> = {
      warrior: { ru: 'Воин', en: 'Warrior' },
      mage: { ru: 'Маг', en: 'Mage' },
      archer: { ru: 'Лучник', en: 'Archer' },
      rogue: { ru: 'Разбойник', en: 'Rogue' },
    };
    return names[baseClass]?.[currentLang as 'ru' | 'en'] || baseClass;
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed pt-20 pb-24"
      style={{ backgroundImage: `url(${backgrounds.top || backgrounds.default})` }}
    >
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-[#e8d9b8] mb-2 tracking-widest">
          {currentLang === 'ru' ? 'ТОП ИГРОКОВ' : 'TOP PLAYERS'}
        </h1>
        <p className="text-center text-[#9a8c6e] mb-10">
          {currentLang === 'ru' ? 'Лучшие воины Эридана' : 'The strongest warriors of Eridan'}
        </p>

        <div className="space-y-3">
          {topPlayers.map((player) => (
            <div
              key={player.rank}
              className="bg-[#1c2538]/90 border border-[#c9a14d]/30 rounded-3xl p-5 flex items-center gap-4 hover:border-[#c9a14d] transition-all"
            >
              {/* Ранг */}
              <div className="w-12 text-center">
                <div className="text-3xl font-bold text-[#c9a14d]">
                  {player.rank}
                </div>
              </div>

              {/* Аватар (заглушка пока) */}
              <div className="w-14 h-14 bg-[#0a0e17] rounded-2xl flex-shrink-0 border border-[#c9a14d]/40 overflow-hidden">
                {player.avatarId ? (
                  <img 
                    src={`/avatars/starter/${player.avatarId}.webp`} 
                    alt={player.username}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-violet-500 to-amber-500 flex items-center justify-center text-2xl">
                    ⚔️
                  </div>
                )}
              </div>

              {/* Информация */}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-[#e8d9b8] text-lg truncate">
                  {player.username}
                </div>
                <div className="text-sm text-[#9a8c6e]">
                  {getRaceName(player.race)} • {getClassName(player.baseClass)} • Lv.{player.level}
                </div>
              </div>

              {/* Сила */}
              <div className="text-right">
                <div className="text-[#c9a14d] font-bold text-xl">{player.power.toLocaleString()}</div>
                <div className="text-xs text-[#9a8c6e] uppercase tracking-widest">Power</div>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/map')}
          className="mt-12 w-full py-6 bg-[#334155] hover:bg-[#475569] text-white font-medium rounded-3xl transition-all"
        >
          ← {currentLang === 'ru' ? 'Вернуться на карту' : 'Back to Map'}
        </button>
      </div>
    </div>
  );
}