import { useEffect, useRef } from 'react';

interface CursorMistProps {
  shadeHex: string;
}

function hexToRgb(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '137, 176, 208';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return '137, 176, 208';
  return `${r}, ${g}, ${b}`;
}

export default function CursorMist({ shadeHex }: CursorMistProps) {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const tapLayerRef = useRef<HTMLDivElement | null>(null);
  const shadeRgbRef = useRef(hexToRgb(shadeHex));

  shadeRgbRef.current = hexToRgb(shadeHex);

  useEffect(() => {
    const ring = ringRef.current;
    const tapLayer = tapLayerRef.current;
    if (!ring || !tapLayer) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let scale = 1;
    let targetScale = 1;
    let lastInteractive: boolean | null = null;
    let active = false;
    let rafId = 0;

    const update = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      scale += (targetScale - scale) * 0.2;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${scale})`;

      const dist = Math.hypot(targetX - currentX, targetY - currentY) + Math.abs(targetScale - scale) * 10;
      if (active && dist > 0.25) {
        rafId = requestAnimationFrame(update);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="slider"], input, select'));
      if (interactive !== lastInteractive) {
        lastInteractive = interactive;
        targetScale = interactive ? 1.55 : 1;
        ring.style.background = interactive
          ? 'radial-gradient(circle, transparent 42%, rgba(125, 205, 255, 0.58) 62%, rgba(224, 244, 255, 0.85) 73%, rgba(165, 222, 255, 0.28) 86%, transparent 100%)'
          : 'radial-gradient(circle, transparent 40%, rgba(148, 214, 255, 0.44) 60%, rgba(232, 247, 255, 0.72) 72%, rgba(178, 228, 255, 0.2) 85%, transparent 100%)';
        ring.style.filter = interactive
          ? 'blur(0.5px) drop-shadow(0 0 6px rgba(148, 214, 255, 0.55))'
          : 'blur(0.6px) drop-shadow(0 0 4px rgba(148, 214, 255, 0.36))';
      }

      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) scale(${scale})`;
        ring.style.opacity = '1';
      }
      schedule();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (tapLayer.childElementCount > 6) {
        tapLayer.firstElementChild?.remove();
      }
      const rgb = shadeRgbRef.current;
      const pulse = document.createElement('span');
      pulse.className = 'fixed top-0 left-0 w-5 h-5 -ml-2.5 -mt-2.5 rounded-full pointer-events-none blur-[0.6px]';
      pulse.style.background = `radial-gradient(circle, transparent 44%, rgba(${rgb}, 0.55) 64%, rgba(148, 214, 255, 0.48) 78%, transparent 94%)`;
      pulse.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(0.75)`;
      tapLayer.appendChild(pulse);

      const anim = pulse.animate(
        [
          {
            transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(0.75)`,
            opacity: 0.82,
          },
          {
            transform: `translate3d(${e.clientX}px, ${e.clientY}px, 0) scale(2.3)`,
            opacity: 0,
          },
        ],
        {
          duration: 1350,
          easing: 'cubic-bezier(0.25, 0.8, 0.4, 1)',
          fill: 'forwards',
        },
      );
      anim.onfinish = () => pulse.remove();
    };

    const handlePointerLeave = () => {
      active = false;
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-3.5 h-3.5 -ml-[7px] -mt-[7px] rounded-full pointer-events-none z-40 opacity-0 transition-[opacity,filter] duration-200 will-change-transform"
      />
      <div
        ref={tapLayerRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
      />
    </>
  );
}
