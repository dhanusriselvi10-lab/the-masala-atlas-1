import { useEffect, useState } from 'react';

export function useMotionPreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    const sync = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsTouchDevice(pointerQuery.matches || 'ontouchstart' in window && navigator.maxTouchPoints > 0 && window.innerWidth < 1024);
    };

    sync();
    motionQuery.addEventListener('change', sync);
    pointerQuery.addEventListener('change', sync);
    return () => {
      motionQuery.removeEventListener('change', sync);
      pointerQuery.removeEventListener('change', sync);
    };
  }, []);

  return {
    prefersReducedMotion,
    isTouchDevice,
    enablePointerEffects: !prefersReducedMotion && !isTouchDevice,
  };
}
