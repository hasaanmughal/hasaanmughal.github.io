import { useEffect, useRef } from 'react';
import { getScrollTop, SCROLL_UPDATE } from '../utils/scroll';

export default function PageBackground() {
  const backgroundRef = useRef(null);
  useEffect(() => {
    const update = () => backgroundRef.current?.style.setProperty('--background-scroll', `${-getScrollTop()}px`);
    update();
    window.addEventListener(SCROLL_UPDATE, update);
    return () => window.removeEventListener(SCROLL_UPDATE, update);
  }, []);
  return (
    <div className="page-background hero-glow-mask" ref={backgroundRef} aria-hidden="true">
      <div className="hero-glow">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
    </div>
  );
}
