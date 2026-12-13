import { useLayoutEffect, useState } from 'react';
import { createPortal } from 'react-dom';

// Keep the server-rendered heading, then lift it out of the transformed content.
export default function ViewportPortal({ children }) {
  const [host, setHost] = useState(null);
  useLayoutEffect(() => setHost(document.getElementById('viewport-layer')), []);
  return host ? createPortal(children, host) : children;
}
