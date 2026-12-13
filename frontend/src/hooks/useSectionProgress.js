import { useEffect } from 'react';
import { useMotionValue } from 'framer-motion';
import { gsap, registerScrollPlugins, ScrollTrigger } from '../utils/scroll';

export function useSectionProgress(targetRef, end = 'top top') {
  const progress = useMotionValue(0);
  useEffect(() => {
    registerScrollPlugins();
    const media = gsap.matchMedia();
    media.add({ motion: '(prefers-reduced-motion: no-preference)', reduced: '(prefers-reduced-motion: reduce)' }, context => {
      if (context.conditions.reduced) {
        progress.set(1);
        return;
      }
      ScrollTrigger.create({
        trigger: targetRef.current,
        start: 'top bottom',
        end,
        onUpdate: self => progress.set(self.progress),
        onRefresh: self => progress.set(self.progress),
      });
    });
    return () => media.revert();
  }, [targetRef, end, progress]);
  return progress;
}
