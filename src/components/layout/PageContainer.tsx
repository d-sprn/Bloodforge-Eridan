// src/components/layout/PageContainer.tsx
import type { ReactNode } from 'react';
import TopBar from './TopBar';
import BottomNav from './BottomNav';

interface PageContainerProps {
  children: ReactNode;
}

export default function PageContainer({ children }: PageContainerProps) {
  return (
    <div className="min-h-screen bg-[#0a0e17] flex flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}