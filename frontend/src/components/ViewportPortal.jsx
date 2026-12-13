import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { DESKTOP_VIEWPORT_QUERY } from '../utils/scroll';

// Mobile keeps the original hero hierarchy; only desktop needs a fixed portal.
export default function ViewportPortal({ children }) {
  const [host, setHost] = useState(null);
  useLayoutEffect(() => {
    const desktop = window.matchMedia(DESKTOP_VIEWPORT_QUERY);
    const update = () => setHost(desktop.matches ? document.getElementById('viewport-layer') : null);
    update();
    desktop.addEventListener('change', update);
    return () => desktop.removeEventListener('change', update);
  }, []);
  return host ? createPortal(children, host) : children;
}
