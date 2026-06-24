'use client';

import { useRef, useEffect } from 'react';

interface FluidParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseX: number;
  baseY: number;
  opacity: number;
  targetOpacity: number;
  size: number;
}

export function WaterColorMesh() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, prevX: -1000, prevY: -1000, speed: 0 });
  const particlesRef = useRef<FluidParticle[]>([]);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particleCount = 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e: MouseEvent) => {
      const mr = mouseRef.current;
      mr.prevX = mr.x;
      mr.prevY = mr.y;
      mr.x = e.clientX;
      mr.y = e.clientY;
      const dx = mr.x - mr.prevX;
      const dy = mr.y - mr.prevY;
      mr.speed = Math.sqrt(dx * dx + dy * dy);
    };

    window.addEventListener('mousemove', handleMouse);
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.speed = 0;
    };
    window.addEventListener('mouseleave', handleMouseLeave);

    const particles: FluidParticle[] = [];
    for (let i = 0; i < particleCount; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      particles.push({
        x, y,
        vx: 0, vy: 0,
        baseX: x, baseY: y,
        opacity: 0,
        targetOpacity: 0,
        size: Math.random() * 80 + 40,
      });
    }
    particlesRef.current = particles;

    const draw = () => {
      frameRef.current++;
      const w = canvas.width;
      const h = canvas.height;
      const mr = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = p.x - mr.x;
        const dy = p.y - mr.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const maxDist = 200;

        // Mouse influence — swipe effect
        if (dist < maxDist && mr.speed > 0.5) {
          const force = (1 - dist / maxDist) * Math.min(mr.speed / 20, 1);
          const angle = Math.atan2(dy, dx);
          const pushX = Math.cos(angle) * force * 3;
          const pushY = Math.sin(angle) * force * 3;

          p.vx += pushX;
          p.vy += pushY;
          p.targetOpacity = Math.min(1, force * 1.5);
        } else if (dist < maxDist) {
          p.targetOpacity = Math.max(p.targetOpacity, (1 - dist / maxDist) * 0.4);
        } else {
          p.targetOpacity *= 0.97;
          if (p.targetOpacity < 0.01) p.targetOpacity = 0;
        }

        // Return to base position
        p.vx += (p.baseX - p.x) * 0.008;
        p.vy += (p.baseY - p.y) * 0.008;
        p.vx *= 0.92;
        p.vy *= 0.92;
        p.x += p.vx;
        p.y += p.vy;

        // Smooth opacity
        p.opacity += (p.targetOpacity - p.opacity) * 0.05;

        if (p.opacity > 0.01) {
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * p.opacity);
          gradient.addColorStop(0, `rgba(0, 255, 65, ${p.opacity * 0.15})`);
          gradient.addColorStop(0.5, `rgba(0, 255, 65, ${p.opacity * 0.06})`);
          gradient.addColorStop(1, 'rgba(0, 255, 65, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.opacity, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('mouseleave', handleMouseLeave);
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
