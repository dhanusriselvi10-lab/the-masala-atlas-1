import { useEffect, useRef } from 'react';
import { useMotionPreferences } from '../hooks/useMotionPreferences';

export function AmbientGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const { enablePointerEffects } = useMotionPreferences();

  useEffect(() => {
    if (!enablePointerEffects) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.25;
    let currentX = targetX;
    let currentY = targetY;
    let frameId = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      }
      frameId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(frameId);
    };
  }, [enablePointerEffects]);

  if (!enablePointerEffects) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-0 opacity-35 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(213,172,98,0.18) 0%, rgba(120,134,107,0.08) 45%, rgba(245,240,229,0) 72%)',
      }}
    />
  );
}
