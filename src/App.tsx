import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { ServicesFocus } from './components/ServicesFocus.tsx';
import { HowItWorks } from './components/HowItWorks.tsx';
import { PricingPreview } from './components/PricingPreview.tsx';
import { WhyCallUs } from './components/WhyCallUs.tsx';
import { DirectContactSection } from './components/DirectContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { MobileCallBar } from './components/MobileCallBar.tsx';
import { ServiceDetailPage } from './components/ServiceDetailPage.tsx';
import { PricingPage } from './components/PricingPage.tsx';
import { AboutPage } from './components/AboutPage.tsx';
import { PrivacyPage } from './components/PrivacyPage.tsx';
import { NotFoundPage } from './components/NotFoundPage.tsx';
import { getRouteConfig, normalizePathname } from './data/routes.ts';
import { SERVICE_PAGES } from './data/servicePagesContent.ts';
import { NavigationProvider } from './utils/navigation.tsx';
import { applySeoToDocument } from './utils/seoDocument.ts';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') return normalizePathname(window.location.pathname);
    return '/';
  });

  const navigate = useCallback((to: string) => {
    const target = normalizePathname(to);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', target);
      window.scrollTo({ top: 0, behavior: 'auto' });
      applySeoToDocument(target);
    }
    setCurrentPath(target);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    applySeoToDocument(currentPath);

    const handlePopState = () => {
      const next = normalizePathname(window.location.pathname);
      setCurrentPath(next);
      applySeoToDocument(next);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentPath]);

  const route = getRouteConfig(currentPath);

  const renderMain = () => {
    if (!route) {
      return <NotFoundPage />;
    }

    if (route.id === 'home') {
      return (
        <>
          <Hero />
          <ServicesFocus />
          <HowItWorks />
          <PricingPreview />
          <WhyCallUs />
          <DirectContactSection />
        </>
      );
    }

    if (route.id in SERVICE_PAGES) {
      const data = SERVICE_PAGES[route.id as keyof typeof SERVICE_PAGES];
      return (
        <>
          <ServiceDetailPage route={route} data={data} />
          <DirectContactSection />
        </>
      );
    }

    if (route.id === 'precos-orcamento-topografia-braga') {
      return (
        <>
          <PricingPage />
          <DirectContactSection />
        </>
      );
    }

    if (route.id === 'sobre-nos') {
      return (
        <>
          <AboutPage />
          <DirectContactSection />
        </>
      );
    }

    if (route.id === 'privacidade') {
      return (
        <>
          <PrivacyPage />
          <DirectContactSection />
        </>
      );
    }

    return <NotFoundPage />;
  };

  return (
    <NavigationProvider currentPath={currentPath} navigate={navigate}>
      <div id="top" className="min-h-screen bg-white text-slate-800 flex flex-col font-sans">
        <Header />
        <main className="flex-1">{renderMain()}</main>
        <Footer />
        <MobileCallBar />
      </div>
    </NavigationProvider>
  );
}
