import { useState, useEffect } from 'react';

/**
 * Returns true only if device supports hover (pointer: fine).
 * SSR-safe, listens for changes (e.g. external mouse plugged in).
 */
export default function useIsHoverable() {
  const [isHoverable, setIsHoverable] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover)');
    const handler = (e) => setIsHoverable(e.matches);
    // Modern browsers
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    // Legacy fallback
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  return isHoverable;
}
