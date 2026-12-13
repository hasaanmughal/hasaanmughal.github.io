import React from 'react';
import Stage4About from './Stage4About';
import Stage3Bio from './Stage3Bio';
import Stage6Capabilities from './Stage6Capabilities';
import Footer from './Footer';

const AboutPage = ({ stage6Ref, onNavigate }) => {
  return (
    <div className="app-container wave-container" data-cloud-state="hero">
      <main id="main-content" tabIndex={-1}>
        <Stage4About />
        <Stage3Bio />
        <div ref={stage6Ref}>
          <Stage6Capabilities />
        </div>
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default AboutPage;
