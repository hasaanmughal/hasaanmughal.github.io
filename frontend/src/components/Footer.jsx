import React from 'react';
import { Link } from 'react-router-dom';
import { applySlashRule, applyGlyphInversion } from '../utils/textUtils';
import './Stage7Contact.css';
import { scrollToTarget } from '../utils/scroll';

const SOCIAL = {
  linkedin: 'https://www.linkedin.com/in/hassaan-mughal-605603249/',
};

const scrollToTop = (e) => {
  e.preventDefault();
  scrollToTarget(0);
};

const Footer = ({ onNavigate }) => {
  const handleNav = (path, hash) => (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(path, hash);
    }
  };

  return (
    <footer className="footer-fluid" style={{ position: 'relative', zIndex: 10 }}>
      <div className="footer-three-point safe-area">
        <span className="footer-copy mono-label">
          ©2026 {applyGlyphInversion('HASSAAN')}
        </span>
        <nav className="footer-nav">
          <Link to="/about/" className="footer-nav-link mono-label" aria-label="About Hassaan Mughal" onClick={handleNav('/about/')}>
            [ {applySlashRule('ABOUT ME')} ]
          </Link>
          <Link to="/#projects" className="footer-nav-link mono-label" onClick={handleNav('/', '#projects')}>
            [ {applySlashRule('ALL PROJECTS')} ]
          </Link>
          <a href={SOCIAL.linkedin} className="footer-nav-link mono-label" target="_blank" rel="noopener noreferrer">
            [ LET&apos;S CONNECT ]
          </a>
        </nav>
        <button type="button" className="footer-top mono-label" onClick={scrollToTop}>
          BACK TO TOP
        </button>
      </div>
    </footer>
  );
};

export default Footer;
