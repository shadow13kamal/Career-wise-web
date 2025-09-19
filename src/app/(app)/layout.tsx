import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ReactNode } from 'react';

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex size-full min-h-screen flex-col overflow-x-hidden bg-[#f0f9ff]">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
