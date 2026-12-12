import { useLayoutEffect, useRef } from 'react';
import './hero-intro.css';

export default function HeroIntro({ children, onComplete }) {
  const introRef = useRef(null);
  const sizeRef = useRef(null);
  const markRef = useRef(null);

  useLayoutEffect(() => {
    const intro = introRef.current;
    const size = sizeRef.current;
    const mark = markRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;

    const handleMotion = () => {
      if (motion.matches) onComplete();
    };
    if (motion.matches) {
      onComplete();
      return;
    }

    function fitOpeningWordmark() {
      if (!mark.offsetWidth || !mark.offsetHeight) return;

      const scale = Math.min(
        (size.offsetWidth * 0.86) / mark.offsetWidth,
        (size.offsetHeight * 0.90) / mark.offsetHeight,
      );
      intro.style.setProperty('--intro-start-scale', String(scale));

      // Range measures the actual shaped font, including kerning and spacing.
      // Place each clip between adjacent letters rather than using equal steps.
      const text = mark.querySelector('.text-line')?.firstChild;
      if (!text || text.nodeType !== Node.TEXT_NODE) return;
      const range = document.createRange();
      range.selectNodeContents(text);
      const bounds = range.getBoundingClientRect();
      if (!bounds.width) return;

      for (let index = 1; index < text.length; index += 1) {
        range.setStart(text, index - 1);
        range.setEnd(text, index);
        const previousRight = range.getBoundingClientRect().right;
        range.setStart(text, index);
        range.setEnd(text, index + 1);
        const nextLeft = range.getBoundingClientRect().left;
        const cut = (((previousRight + nextLeft) / 2 - bounds.left) / bounds.width) * 100;
        intro.style.setProperty(`--intro-cut-${index}`, `${cut}%`);
      }
    }

    // Keep the full 4.2-second sequence after the real heading font is ready.
    intro.dataset.loading = 'true';
    fitOpeningWordmark();
    const observer = new ResizeObserver(fitOpeningWordmark);
    observer.observe(size);
    observer.observe(mark);
    document.fonts.ready.then(() => {
      if (disposed) return;
      fitOpeningWordmark();
      delete intro.dataset.loading;
    });
    motion.addEventListener('change', handleMotion);

    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener('change', handleMotion);
    };
  }, [onComplete]);

  return (
    <div
      className="hero-intro"
      ref={introRef}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName === 'intro-fade') {
          onComplete();
        }
      }}
    >
      <div className="hero-intro__size" ref={sizeRef} />
      <div className="hero-intro__frame">
        <div className="hero-intro__wordmark" ref={markRef}>
          <div className="hero-intro__typing">{children}</div>
        </div>
      </div>
    </div>
  );
}
