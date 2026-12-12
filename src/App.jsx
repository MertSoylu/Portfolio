import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from 'framer-motion';
import { DarkModeProvider, useDarkMode } from './context/DarkModeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';
import PageMeta from './components/PageMeta';
import './portfolio.css';
import { Toaster } from 'react-hot-toast';

const lazyWithRetry = (importer, cacheKey) =>
  lazy(async () => {
    try {
      const module = await importer();
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(cacheKey);
      }
      return module;
    } catch (error) {
      if (typeof window !== 'undefined') {
        const hasRetried = window.sessionStorage.getItem(cacheKey) === '1';
        if (!hasRetried) {
          window.sessionStorage.setItem(cacheKey, '1');
          window.location.reload();
          return { default: () => null };
        }
      }
      throw error;
    }
  });

const WebDevPage = lazyWithRetry(() => import('./pages/WebDevPage'), 'lazy-retry-web');
const AndroidPage = lazyWithRetry(() => import('./pages/AndroidPage'), 'lazy-retry-android');
const CyberSecurityPage = lazyWithRetry(() => import('./pages/CyberSecurityPage'), 'lazy-retry-cyber');
const DataSciencePage = lazyWithRetry(() => import('./pages/DataSciencePage'), 'lazy-retry-data');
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
    <Suspense fallback={null}>
      <About />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Certificates />
      <SectionDivider />
      <Contact />
    </Suspense>
  </>
);

const EASE = [0.22, 1, 0.36, 1];

const PageTransition = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } }}
      exit={{ opacity: 0, y: -10, transition: { duration: 0.25, ease: EASE } }}
    >
      {children}
    </motion.div>
  );
};

const getHashTargetId = (hash) => {
  if (!hash || hash === '#') return '';
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
};

const scrollToHashTarget = (hash, behavior = 'smooth', attempts = 10) => {
  const targetId = getHashTargetId(hash);
  if (!targetId) return undefined;

  let frameId = 0;
  let timeoutId = 0;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = prefersReducedMotion ? 'auto' : behavior;

  const run = (remaining) => {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });
      return;
    }

    if (remaining <= 0) return;
    timeoutId = window.setTimeout(() => {
      frameId = window.requestAnimationFrame(() => run(remaining - 1));
    }, 70);
  };

  frameId = window.requestAnimationFrame(() => run(attempts));

  return () => {
    window.cancelAnimationFrame(frameId);
    window.clearTimeout(timeoutId);
  };
};

const ScrollToTop = () => {
  const { pathname, hash, key: locationKey } = useLocation();
  const isInitialMount = React.useRef(true);

  useEffect(() => {
    const isFirstRender = isInitialMount.current;
    isInitialMount.current = false;

    if (hash) {
      return scrollToHashTarget(hash, isFirstRender ? 'auto' : 'smooth', isFirstRender ? 16 : 10);
    }

    if (isFirstRender) {
      window.scrollTo(0, 0);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash, locationKey]);
  return null;
};

const AppContent = () => {
  const { isDark } = useDarkMode();
  const location = useLocation();

  return (
    <div className={`portfolio-shell relative overflow-x-clip ${isDark ? 'dark' : ''}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white focus:shadow-lift"
      >
        Skip to main content
      </a>
      <Navbar />
      <ScrollToTop />
      <main id="main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            {LAZY_ROUTES.map(({ path, Component }) => (
              <Route
                key={path}
                path={path}
                element={
                  <Suspense fallback={<LoadingSpinner />}>
                    <PageTransition>
                      <Component />
                    </PageTransition>
                  </Suspense>
                }
              />
            ))}
          </Routes>
        </AnimatePresence>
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
      <MotionConfig reducedMotion="user">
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
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
