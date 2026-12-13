import { useEffect } from 'react';
import { useMotionValue } from 'framer-motion';
import { gsap, registerScrollPlugins, ScrollTrigger, DESKTOP_SCROLL_QUERY } from '../utils/scroll';

export function useSectionProgress(targetRef, end = 'top top') {
  const progress = useMotionValue(0);
  useEffect(() => {
    const media = gsap.matchMedia();
    const desktop = window.matchMedia(DESKTOP_SCROLL_QUERY);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateNative = () => {
      if (desktop.matches) return;
      if (reduced.matches) {
        progress.set(1);
        return;
      }
      const top = targetRef.current?.getBoundingClientRect().top;
      if (top === undefined) return;
      const viewport = window.innerHeight;
      const distance = end === 'top center' ? viewport / 2 : viewport;
      progress.set(Math.max(0, Math.min(1, (viewport - top) / distance)));
    };
    media.add(DESKTOP_SCROLL_QUERY, () => {
      registerScrollPlugins();
      ScrollTrigger.create({
        trigger: targetRef.current,
        start: 'top bottom',
        end,
        onUpdate: self => progress.set(self.progress),
        onRefresh: self => progress.set(self.progress),
      });
    });
    updateNative();
    window.addEventListener('scroll', updateNative, { passive: true });
    window.addEventListener('resize', updateNative);
    desktop.addEventListener('change', updateNative);
    reduced.addEventListener('change', updateNative);
    return () => {
      window.removeEventListener('scroll', updateNative);
      window.removeEventListener('resize', updateNative);
      desktop.removeEventListener('change', updateNative);
      reduced.removeEventListener('change', updateNative);
      media.revert();
    };
  }, [targetRef, end, progress]);
  return progress;
}
