import { useEffect, useState } from 'react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';
import { BrandMark } from './BrandMark';

export function IntroLoader() {
  const { prefersReducedMotion } = useMotionPreferences();
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.sessionStorage.getItem('masala_atlas_intro_seen') === '1') {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (prefersReducedMotion || phase === 'done') {
      setPhase('done');
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setPhase('fading');
      window.sessionStorage.setItem('masala_atlas_intro_seen', '1');
    }, 450);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 820);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReducedMotion, phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#193B2B] text-[#F7F1E5] transition-opacity duration-300 pointer-events-none ${
        phase === 'fading' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <BrandMark variant="light" className="w-12 h-12 animate-spin-slow" />
        <div className="text-center">
          <p className="font-serif-display text-2xl tracking-[0.14em] text-[#F7F1E5]">
            THE MASALA ATLAS
          </p>
          <p className="mt-1.5 text-xs tracking-[0.2em] uppercase text-[#C49A45]">
            Discover India, One Spice at a Time
          </p>
        </div>
      </div>
    </div>
  );
}
