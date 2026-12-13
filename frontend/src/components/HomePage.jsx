import React from 'react';
import Stage1Hero from './Stage1Hero';
import Stage2Intro from './Stage2Intro';
import Stage5Projects from './Stage5Projects';
import Stage7Contact from './Stage7Contact';

const HomePage = ({ heroRef, stage2Ref, cloudState, heroReveal, onNavigate }) => {
  return (
    <main id="main-content" tabIndex={-1} className="app-container wave-container" data-cloud-state={cloudState}>
      <div ref={heroRef} id="hero">
        <Stage1Hero heroReveal={heroReveal} />
      </div>

      <div ref={stage2Ref}>
        <Stage2Intro />
      </div>

      <Stage5Projects />

      <Stage7Contact onNavigate={onNavigate} />
    </main>
  );
};

export default HomePage;
