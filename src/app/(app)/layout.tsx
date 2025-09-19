import { BottomNavigation } from '@/components/bottom-navigation';
import { ReactNode } from 'react';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen flex-col">
      <main className="flex-1 overflow-y-auto pb-20">{children}</main>
      <BottomNavigation />
    </div>
  );
}
