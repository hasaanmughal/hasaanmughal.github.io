import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

export { gsap, ScrollTrigger, ScrollSmoother };
export const SCROLL_UPDATE = 'portfolio:scroll';
export const DESKTOP_VIEWPORT_QUERY = '(min-width: 769px) and (hover: hover) and (pointer: fine)';
export const DESKTOP_SCROLL_QUERY = `${DESKTOP_VIEWPORT_QUERY} and (prefers-reduced-motion: no-preference)`;

export function registerScrollPlugins() {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
}

export function getScrollTop() {
  return ScrollSmoother.get()?.scrollTop() ?? window.scrollY;
}

export function refreshScrollLayout() {
  if (ScrollSmoother.get()) ScrollTrigger.refresh();
}

export function scrollToTarget(target = 0, smooth = true) {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (element === null) return;
  const animate = smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smoother = ScrollSmoother.get();
  if (smoother) {
    smoother.scrollTo(element, animate, 'top top');
  } else if (typeof element === 'number') {
    window.scrollTo({ top: element, behavior: animate ? 'smooth' : 'instant' });
  } else {
    element.scrollIntoView({ behavior: animate ? 'smooth' : 'instant' });
  }
}
