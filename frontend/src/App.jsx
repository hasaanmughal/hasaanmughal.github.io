import React, { useRef, useState, useEffect, useLayoutEffect, useMemo, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import AboutPage from './components/AboutPage';
import HeroIntro from './components/HeroIntro';
import PageBackground from './components/PageBackground';
import { SITE_URL, routeMeta, canonicalPath, structuredData } from './data/seo';
import { useNavTheme } from './hooks/useNavTheme';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { getScrollTop, scrollToTarget, refreshScrollLayout, SCROLL_UPDATE } from './utils/scroll';
import './index.css';
import './components/PageTransition.css';


function App() {
  const heroRef = useRef(null);
  const stage2Ref = useRef(null);
  const stage6Ref = useRef(null);
  const smoothWrapperRef = useRef(null);
  const smoothContentRef = useRef(null);
  const pendingScroll = useRef(null);
  const [cloudState, setCloudState] = useState('hero');
  const [heroReveal, setHeroReveal] = useState(0);
  const { mode } = useNavTheme({ hero: heroRef, stage6: stage6Ref });
  const navigate = useNavigate();
  const location = useLocation();
  const [transitionPhase, setTransitionPhase] = useState('idle');
  const pendingNavigation = useRef(null);
  const normalizedPath = useMemo(
    () => canonicalPath(location.pathname),
    [location.pathname],
  );
  useSmoothScroll(smoothWrapperRef, smoothContentRef, normalizedPath);
  const initialLocationKey = useRef(location.key);
  const [showHeroIntro, setShowHeroIntro] = useState(() => location.pathname === '/');
  const finishHeroIntro = useCallback(() => setShowHeroIntro(false), []);

  useEffect(() => {
    if (location.key !== initialLocationKey.current) finishHeroIntro();
  }, [location.key, finishHeroIntro]);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = maxScroll > 0 ? getScrollTop() / maxScroll : 0;
      setCloudState(nextProgress < 0.3 ? 'hero' : nextProgress < 0.7 ? 'canvas' : 'contact');

      const hero = heroRef.current;
      const stage2 = stage2Ref.current;
      if (!hero || !stage2) {
        setHeroReveal(0);
        return;
      }

      const stage2Rect = stage2.getBoundingClientRect();
      const stage2Starts = stage2Rect.top <= window.innerHeight * 0.95;

      setHeroReveal(stage2Starts ? 1 : 0);
    };

    handleScroll();
    window.addEventListener(SCROLL_UPDATE, handleScroll);
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener(SCROLL_UPDATE, handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [normalizedPath]);

  useEffect(() => {
    const route = routeMeta[normalizedPath] || routeMeta['/'];
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    document.title = route.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute('content', route.description);
    }

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    if (canonicalTag) {
      canonicalTag.setAttribute('href', canonicalUrl);
    }

    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', route.title);
    }

    const ogDescriptionTag = document.querySelector('meta[property="og:description"]');
    if (ogDescriptionTag) {
      ogDescriptionTag.setAttribute('content', route.description);
    }

    const ogUrlTag = document.querySelector('meta[property="og:url"]');
    if (ogUrlTag) {
      ogUrlTag.setAttribute('content', canonicalUrl);
    }

    const twitterTitleTag = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleTag) {
      twitterTitleTag.setAttribute('content', route.title);
    }

    const twitterDescriptionTag = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescriptionTag) {
      twitterDescriptionTag.setAttribute('content', route.description);
    }

    const structuredDataTag = document.getElementById('structured-data');
    if (structuredDataTag) {
      structuredDataTag.textContent = JSON.stringify(structuredData(normalizedPath));
    }
  }, [normalizedPath]);

  useLayoutEffect(() => {
    if (transitionPhase === 'revealing') {
      scrollToTarget(0, false);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [transitionPhase]);

  useLayoutEffect(() => {
    const request = pendingScroll.current;
    pendingScroll.current = null;
    if (request !== null || location.hash) {
      refreshScrollLayout();
      scrollToTarget(request ?? location.hash, Boolean(request));
    }
  }, [location.key, location.hash]);

  // Cancel a pending sweep if browser history changes the route underneath it.
  useEffect(() => {
    if (pendingNavigation.current) {
      pendingNavigation.current = null;
      setTransitionPhase('idle');
    }
  }, [location.key]);

  const handleNavigation = (path, hash) => {
    if (pendingNavigation.current || transitionPhase !== 'idle') return;

    const isEnteringAbout = path && canonicalPath(path) === '/about/' && normalizedPath !== '/about/';
    const isReturningToHero = normalizedPath === '/about/' && path === '/' && (!hash || hash === '#hero');

    if (
      (isEnteringAbout || isReturningToHero) &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      pendingNavigation.current = path;
      setTransitionPhase('covering');
      return;
    }

    if (path && canonicalPath(path) !== normalizedPath) {
      pendingScroll.current = hash || 0;
      navigate(path);
    } else {
      scrollToTarget(hash || 0);
    }
  };

  const handleSweepEnd = (event) => {
    if (event.target !== event.currentTarget) return;

    if (transitionPhase === 'covering' && pendingNavigation.current) {
      const path = pendingNavigation.current;
      pendingNavigation.current = null;
      navigate(path);
      setHeroReveal(0);
      setCloudState('hero');
      setTransitionPhase('revealing');
    } else if (transitionPhase === 'revealing') {
      setTransitionPhase('idle');
    }
  };

  return (
    <>
      {showHeroIntro && normalizedPath === '/' && (
        <HeroIntro onComplete={finishHeroIntro}>
          <div className="hero-name">
            <span className="text-line">HASSAAN</span>
          </div>
        </HeroIntro>
      )}
      <div className={`page-transition-content page-transition-content--${transitionPhase}`} inert={transitionPhase === 'covering'}>
        <PageBackground />
        <div id="viewport-layer" />
        <a className="skip-link" href="#main-content" onClick={event => {
          event.preventDefault();
          scrollToTarget('#main-content');
          document.getElementById('main-content')?.focus({ preventScroll: true });
        }}>Skip to main content</a>
        <Navigation
          navMode={mode}
          route="/"
          heroReveal={heroReveal}
          onNavigate={handleNavigation}
        />

        <div id="smooth-wrapper" ref={smoothWrapperRef}>
          <div id="smooth-content" ref={smoothContentRef}>
            <Routes>
              <Route
                path="/"
                element={
                  <HomePage heroRef={heroRef} stage2Ref={stage2Ref} stage6Ref={stage6Ref} cloudState={cloudState} heroReveal={heroReveal} onNavigate={handleNavigation} />
                }
              />
              <Route
                path="/about"
                element={<AboutPage stage6Ref={stage6Ref} onNavigate={handleNavigation} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </div>
      {transitionPhase !== 'idle' && (
        <div
          className={`page-transition-sweep page-transition-sweep--${transitionPhase}`}
          aria-hidden="true"
          onAnimationEnd={handleSweepEnd}
        />
      )}
    </>
  );
}

export default App;
