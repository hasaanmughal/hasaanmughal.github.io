import React from 'react';
import './Stage1Hero.css';
import ViewportPortal from './ViewportPortal';

const Stage1Hero = ({ heroReveal = 0 }) => {
  return (
    <section className="stage-1-hero" aria-labelledby="hero-heading">
      <div className="hero-content">
        <ViewportPortal>
          <h1 aria-label="Hassaan Mughal, AI Engineer and Full-Stack Developer" id="hero-heading" className={`hero-name${heroReveal > 0.01 ? ' hero-name--collapsed' : ''}`}>
            <span className="text-line" aria-hidden="true">HASSAAN</span>
            <span className="text-line text-line-mobile" aria-hidden="true">MUGHAL</span>
          </h1>
        </ViewportPortal>
      </div>
      <p
        className={`hero-role mono-label${heroReveal > 0.01 ? ' hero-role--hidden' : ''}`}
        aria-hidden={heroReveal > 0.01}
      >
        AI Engineer &amp; Full-Stack Developer
      </p>
    </section>
  );
};

export default Stage1Hero;
