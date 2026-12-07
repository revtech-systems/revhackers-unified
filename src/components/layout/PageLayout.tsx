import { ReactNode } from 'react';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';

interface PageLayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  minimalHeader?: boolean;
}

const MinimalHeader = () => (
  <header className="w-full fixed top-0 left-0 right-0 z-[60] bg-black border-b border-zinc-800 py-3">
    <div className="container-custom flex justify-center items-center">
      <img
        src="/brand/revhackers-wordmark-white.png"
        alt="RevHackers Logo"
        className="w-44 sm:w-48 max-w-full h-auto"
      />
    </div>
  </header>
);

const PageLayout = ({ children, hideFooter = false, minimalHeader = false }: PageLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden bg-white text-zinc-900">
      {minimalHeader ? <MinimalHeader /> : <Header />}
      <main className="flex-grow w-full">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

export default PageLayout;
