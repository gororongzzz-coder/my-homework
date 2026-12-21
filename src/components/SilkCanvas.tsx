import { useEffect, useRef } from 'react';

export default function SilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let t = 0;
    let rafId = 0;
    let lastDrawTime = 0;

    const resize = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize, { passive: true });

    const waves = [
      { y: 0.22, amp: 44, freq: 0.002, speed: 0.011, color: 'rgba(220, 234, 246, 0.36)', thick: 115 },
      { y: 0.54, amp: 56, freq: 0.0017, speed: 0.0084, color: 'rgba(255, 255, 255, 0.62)', thick: 130 },
      { y: 0.8, amp: 38, freq: 0.0024, speed: 0.01, color: 'rgba(137, 176, 208, 0.18)', thick: 90 },
    ];

    const renderFrame = () => {
      ctx.clearRect(0, 0, w, h);
      waves.forEach((v, i) => {
        ctx.beginPath();
        const base = h * v.y;
        ctx.moveTo(0, base);
        for (let x = 0; x <= w; x += 36) {
          const y =
            base +
            Math.sin(x * v.freq + t * v.speed + i * 1.5) * v.amp +
            Math.cos(x * v.freq * 0.5 - t * v.speed * 0.7) * (v.amp * 0.4);
          ctx.lineTo(x, y);
        }
        for (let x = w; x >= 0; x -= 36) {
          const y = base + v.thick + Math.sin(x * v.freq + t * v.speed + i * 1.5 + 0.45) * (v.amp * 0.85);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = v.color;
        ctx.fill();
      });
    };

    if (prefersReducedMotion) {
      renderFrame();
    } else {
      const loop = (now: number) => {
        if (!document.hidden && now - lastDrawTime >= 32) {
          lastDrawTime = now;
          t += 1;
          renderFrame();
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-55 sm:opacity-90"
    />
  );
}
