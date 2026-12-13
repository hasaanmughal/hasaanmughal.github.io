import { useLayoutEffect } from 'react';
import { gsap, registerScrollPlugins, ScrollSmoother, ScrollTrigger, SCROLL_UPDATE } from '../utils/scroll';

export function useSmoothScroll(wrapperRef, contentRef, route) {
  useLayoutEffect(() => {
    registerScrollPlugins();
    const media = gsap.matchMedia();
    let disposed = false;
    let refreshTimeout;
    const publish = () => window.dispatchEvent(new Event(SCROLL_UPDATE));

    // Keep phones and tablets on native scrolling, with no transformed wrapper
    // or delay between a finger gesture and the content moving.
    media.add('(min-width: 769px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapperRef.current,
        content: contentRef.current,
        smooth: 0.9,
        smoothTouch: false,
        effects: false,
        onUpdate: publish,
        onStop: publish,
        // Focusing the main landmark after a transition must not start a scroll.
        onFocusIn: (_self, event) => event.target.id !== 'main-content',
      });
      document.documentElement.classList.add('has-scroll-smoother');
      return () => {
        smoother.kill();
        document.documentElement.classList.remove('has-scroll-smoother');
      };
    });

    const refresh = () => {
      clearTimeout(refreshTimeout);
      refreshTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
        publish();
      }, 150);
    };
    // Covers project filtering, fetched content, and lazy image layout changes.
    const observer = new ResizeObserver(refresh);
    observer.observe(contentRef.current);
    document.fonts.ready.then(() => { if (!disposed) refresh(); });
    window.addEventListener('scroll', publish, { passive: true });
    window.addEventListener('resize', publish);
    refresh();

    return () => {
      disposed = true;
      clearTimeout(refreshTimeout);
      observer.disconnect();
      window.removeEventListener('scroll', publish);
      window.removeEventListener('resize', publish);
      media.revert();
    };
  }, [wrapperRef, contentRef, route]);
}
