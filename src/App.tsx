// src/App.tsx
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { useGameStore } from '@/stores/useGameStore';
import { useEffect } from 'react';

import SplashScreen from '@/features/splash/SplashScreen';
import CharacterCreationPage from '@/features/character-creation/CharacterCreationPage';
import PageContainer from '@/components/layout/PageContainer';

import ProfilePage from '@/features/profile/ProfilePage';
import MapPage from './features/map/MapPage';
import StatsPage from './features/stats/StatsPage';
import InventoryPage from './features/inventory/InventoryPage';
import CampPage from './features/camp/CampPage';

import CityPage from './features/city/CityPage';
import TavernPage from './features/city/TavernPage';
import ShopPage from './features/city/ShopPage';
import ForgePage from './features/city/ForgePage';
import AlchemistPage from './features/city/AlchemistPage';
import QuestBoardPage from './features/city/QuestBoardPage';
import NpcDialogPage from './features/dialog/NpcDialogPage';

import LocationActivityPage from './features/locations/LocationActivityPage';
import LocationGatheringPage from './features/locations/LocationGatheringPage';
import LocationMobListPage from './features/locations/LocationMobListPage';
import LocationBattlePage from './features/locations/LocationBattlePage';
import TopPage from './features/top/TopPage';
import PremiumShopPage from './features/premium/PremiumShopPage';
import QuestProgressPage from './features/quests/QuestProgressPage';

function MainLayout() {
  return (
    <PageContainer>
      <Outlet />
    </PageContainer>
  );
}

export default function App() {
  const isInitialized = useGameStore((state) => state.isInitialized);
  const language = useGameStore((state) => state.language);

  useEffect(() => {
    useGameStore.getState().setInitialized();
  }, []);

  if (!isInitialized) {
    return (
      <div className="min-h-screen bg-[#0a0e17] flex items-center justify-center">
        <p className="text-white">Инициализация...</p>
      </div>
    );
  }

  return (
    <div data-lang={language || 'en'} className="min-h-screen">
      <BrowserRouter>
        <Routes>
          {/* Splash + Creation */}
          <Route path="/" element={<SplashScreen />} />
          <Route path="/create" element={<CharacterCreationPage />} />

          {/* Основная игра */}
          <Route element={<MainLayout />}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/quests/progress" element={<QuestProgressPage />} />
            <Route path="/camp" element={<CampPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/premium" element={<PremiumShopPage />} />

            {/* Города */}
            <Route path="/city/:cityId" element={<CityPage />} />
            <Route path="/city/:cityId/tavern" element={<TavernPage />} />
            <Route path="/city/:cityId/shop" element={<ShopPage />} />
            <Route path="/city/:cityId/forge" element={<ForgePage />} />
            <Route path="/city/:cityId/alchemist" element={<AlchemistPage />} />
            <Route path="/city/:cityId/quests" element={<QuestBoardPage />} />

            <Route path="/top" element={<TopPage />} />
            {/* Диалоги с NPC */}
            <Route path="/dialog/:npcId" element={<NpcDialogPage />} />

            {/* Универсальные локации (охота + сбор) */}
            <Route path="/:locationId" element={<LocationActivityPage />} />
            <Route path="/:locationId/gathering" element={<LocationGatheringPage />} />
            <Route path="/:locationId/battle" element={<LocationMobListPage />} />
            <Route path="/:locationId/battle/:mobId" element={<LocationBattlePage />} />

            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen bg-black flex items-center justify-center text-white text-2xl">
                404 — Страница не найдена
              </div>
            } />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}