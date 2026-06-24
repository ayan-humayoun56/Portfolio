'use client';

import { useRef, useEffect } from 'react';

export function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.003;
      const w = canvas.width;
      const h = canvas.height;

      ctx.clearRect(0, 0, w, h);

      const spacing = 50;
      const pulse = Math.sin(time * 2) * 0.15 + 0.85;

      ctx.beginPath();
      ctx.strokeStyle = `rgba(0, 255, 65, ${0.04 * pulse})`;
      ctx.lineWidth = 0.5;

      for (let x = 0; x <= w; x += spacing) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 0; y <= h; y += spacing) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      const glowCount = 3;
      for (let i = 0; i < glowCount; i++) {
        const gx = (Math.sin(time * 0.4 + i * 2.1) * 0.5 + 0.5) * w;
        const gy = (Math.cos(time * 0.3 + i * 1.7) * 0.5 + 0.5) * h;
        const gradient = ctx.createRadialGradient(gx, gy, 0, gx, gy, 120);
        gradient.addColorStop(0, `rgba(0, 255, 65, ${0.06 * pulse})`);
        gradient.addColorStop(1, 'rgba(0, 255, 65, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
