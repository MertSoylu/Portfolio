import { useEffect, useLayoutEffect, useRef, useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { DarkModeProvider, useDarkMode } from './context/DarkModeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';
import PageMeta from './components/PageMeta';
import { session } from './utils/storage';
import './portfolio.css';
import { Toaster } from 'react-hot-toast';

const lazyWithRetry = (importer, cacheKey) =>
  lazy(async () => {
    try {
      const module = await importer();
      session.remove(cacheKey);
      return module;
    } catch (error) {
      // İşaret yazılamıyorsa yenilemeyiz; her açılışta yeniden yenileyip döngüye girerdi.
      if (session.get(cacheKey) !== '1' && session.set(cacheKey, '1')) {
        window.location.reload();
        return { default: () => null };
      }
      throw error;
    }
  });

const WebDevPage = lazyWithRetry(() => import('./pages/WebDevPage'), 'lazy-retry-web');
const AndroidPage = lazyWithRetry(() => import('./pages/AndroidPage'), 'lazy-retry-android');
const CyberSecurityPage = lazyWithRetry(() => import('./pages/CyberSecurityPage'), 'lazy-retry-cyber');
const DataSciencePage = lazyWithRetry(() => import('./pages/DataSciencePage'), 'lazy-retry-data');
const OpenSource = lazyWithRetry(() => import('./components/OpenSource'), 'lazy-retry-open-source');
const About = lazyWithRetry(() => import('./components/About'), 'lazy-retry-about');
const Certificates = lazyWithRetry(() => import('./components/Certificates'), 'lazy-retry-certificates');
const Projects = lazyWithRetry(() => import('./components/Projects'), 'lazy-retry-projects');
const Contact = lazyWithRetry(() => import('./components/Contact'), 'lazy-retry-contact');
const CaseStudyPage = lazyWithRetry(() => import('./pages/CaseStudyPage'), 'lazy-retry-case-study');
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage'), 'lazy-retry-404');

// Ana sayfa dışındaki tüm sayfalar aynı Suspense + geçiş sarmalayıcısını kullanır.
const LAZY_ROUTES = [
  { path: '/web', Component: WebDevPage },
  { path: '/android', Component: AndroidPage },
  { path: '/cybersecurity', Component: CyberSecurityPage },
  { path: '/data-science', Component: DataSciencePage },
  { path: '/case-study/:id', Component: CaseStudyPage },
  { path: '*', Component: NotFoundPage },
];

const SectionDivider = ({ className = '' }) => (
  <div className={`container-wide py-2 ${className}`}>
    <div className="rule" />
  </div>
);

const HomePage = () => (
  <>
    <PageMeta route="/" />
    <Hero />
    {/* Bölümler yüklenene kadar yer ayır; yoksa footer önce görünüp aşağı itiliyor (CLS). */}
    <Suspense fallback={<div className="min-h-screen" />}>
      <Projects />
      <SectionDivider />
      <About />
      <SectionDivider />
      <OpenSource />
      <SectionDivider />
      <Certificates />
      <SectionDivider />
      <Contact />
    </Suspense>
  </>
);

const getHashTargetId = (hash) => {
  if (!hash || hash === '#') return '';
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
};

/**
 * Bölüme kaydırır. Bölümün kodu henüz inmediyse sayfaya eklenmesini bekler; ziyaretçi bu arada
 * kendisi kaydırmaya başlarsa vazgeçer. Beklemeyi iptal eden fonksiyonu döner.
 */
const scrollToHashTarget = (targetId, behavior) => {
  const scrollIfPresent = () => {
    const target = document.getElementById(targetId);
    target?.scrollIntoView({ behavior, block: 'start' });
    return Boolean(target);
  };
  if (scrollIfPresent()) return undefined;

  const userEvents = ['wheel', 'touchmove', 'keydown'];
  const observer = new MutationObserver(() => {
    if (scrollIfPresent()) stop();
  });
  const stop = () => {
    observer.disconnect();
    userEvents.forEach((type) => window.removeEventListener(type, stop));
  };
  observer.observe(document.body, { childList: true, subtree: true });
  userEvents.forEach((type) => window.addEventListener(type, stop, { passive: true }));
  return stop;
};

// Geri/ileri tuşu sayfayı bırakıldığı yerde açsın diye: geçmiş kaydı → kaydırma konumu.
// Bellekte durur; sayfa yenilenince site yine en üstten açılır (bkz. main.jsx).
const scrollPositions = new Map();

const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(null);

  useLayoutEffect(() => {
    const samePage = previousPathname.current === pathname;
    previousPathname.current = pathname;

    // Düz <a href="#..."> tıklaması da POP + "default" gelir; geri tuşundan ayırt edilemediği
    // için o kayıtlarda konum tutulmaz, bölüme gidilir.
    const entry = key === 'default' && hash ? null : key;
    const saved = navigationType === 'POP' ? scrollPositions.get(entry) : undefined;
    const savePosition = () => scrollPositions.set(entry, window.scrollY);
    if (entry) window.addEventListener('scroll', savePosition, { passive: true });

    const targetId = getHashTargetId(hash);
    let cancelScroll;
    if (saved !== undefined) {
      window.scrollTo({ top: saved, behavior: 'instant' });
    } else if (targetId) {
      const smooth = samePage && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!samePage) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        // Sayfa giriş animasyonu sürerken ölçülen bölüm konumu 14px şaşar; animasyonu bitir.
        document
          .querySelector('.page-enter')
          ?.getAnimations()
          .forEach((animation) => animation.finish());
      }
      cancelScroll = scrollToHashTarget(targetId, smooth ? 'smooth' : 'instant');
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    return () => {
      window.removeEventListener('scroll', savePosition);
      cancelScroll?.();
    };
  }, [pathname, hash, key, navigationType]);

  return null;
};

const AppContent = () => {
  const { isDark } = useDarkMode();
  const { isTurkish } = useLanguage();
  const location = useLocation();

  return (
    <div className={`portfolio-shell relative overflow-x-clip ${isDark ? 'dark' : ''}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white focus:shadow-lift"
      >
        {isTurkish ? 'Ana içeriğe geç' : 'Skip to main content'}
      </a>
      <Navbar />
      <ScrollManager />
      <main id="main">
        <div key={location.pathname} className="page-enter">
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            {LAZY_ROUTES.map(({ path, Component }) => (
              <Route
                key={path}
                path={path}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <Component />
                  </Suspense>
                }
              />
            ))}
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  );
};

const scheduleNonCriticalTask = (callback) => {
  let idleId = 0;
  const timeoutId = window.setTimeout(() => {
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(callback, { timeout: 2000 });
      return;
    }
    callback();
  }, 2200);

  return () => {
    window.clearTimeout(timeoutId);
    if (idleId) window.cancelIdleCallback(idleId);
  };
};

const shouldLoadVercelInsights = () => !['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);

// Vercel Analytics / Speed Insights'ı sayfa yüklendikten ve tarayıcı boşa çıktıktan sonra getirir.
const DeferredVercelComponent = ({ load, label }) => {
  const [LoadedComponent, setLoadedComponent] = useState(null);

  useEffect(() => {
    if (!shouldLoadVercelInsights()) return undefined;

    let cancelled = false;
    let cancelScheduledLoad = null;

    const scheduleLoad = () => {
      cancelScheduledLoad = scheduleNonCriticalTask(() => {
        load()
          .then((Component) => {
            if (!cancelled) setLoadedComponent(() => Component);
          })
          .catch((error) => {
            console.error(`Failed to load ${label}:`, error);
          });
      });
    };

    if (document.readyState === 'complete') {
      scheduleLoad();
      return () => {
        cancelled = true;
        if (cancelScheduledLoad) cancelScheduledLoad();
      };
    }

    window.addEventListener('load', scheduleLoad, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleLoad);
      if (cancelScheduledLoad) cancelScheduledLoad();
    };
  }, [load, label]);

  if (!LoadedComponent) return null;
  return <LoadedComponent />;
};

const loadAnalytics = () => import('@vercel/analytics/react').then((module) => module.Analytics);
const loadSpeedInsights = () => import('@vercel/speed-insights/react').then((module) => module.SpeedInsights);

function App() {
  return (
    <ErrorBoundary>
      <DarkModeProvider>
        <LanguageProvider>
          <AppContent />
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3000,
              style: {
                background: 'rgb(var(--surface))',
                color: 'rgb(var(--fg))',
                border: '1px solid rgb(var(--line) / 0.16)',
                borderRadius: '0.85rem',
                fontSize: '0.875rem',
                boxShadow: '0 18px 48px -22px rgba(20,16,12,0.28)',
              },
            }}
          />
          <DeferredVercelComponent load={loadAnalytics} label="Vercel Analytics" />
          <DeferredVercelComponent load={loadSpeedInsights} label="Vercel Speed Insights" />
        </LanguageProvider>
      </DarkModeProvider>
    </ErrorBoundary>
  );
}

export default App;
