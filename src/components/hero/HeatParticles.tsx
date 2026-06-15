"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  speed: number;
}

export default function HeatParticles({ phase = 0 }: { phase?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 60;
    const ptcls: Particle[] = [];
    for (let i = 0; i < count; i++) {
      ptcls.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6 - 0.2,
        r: Math.random() * 3 + 1.5,
        alpha: Math.random() * 0.3 + 0.1,
        speed: Math.random() * 0.3 + 0.1,
      });
    }
    particlesRef.current = ptcls;

    const animate = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ptcls.forEach((p) => {
        p.x += p.vx * p.speed;
        p.y += p.vy * p.speed;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) { p.y = h; p.vy = -Math.abs(p.vy); }
        if (p.y > h) p.y = h;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, `rgba(255,122,69,${p.alpha * 0.6})`);
        grad.addColorStop(0.4, `rgba(255,122,69,${p.alpha * 0.2})`);
        grad.addColorStop(1, "rgba(255,122,69,0)");
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,215,0,${p.alpha * 0.5})`;
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const p = Math.max(0, Math.min(1, phase));
  const opacity = Math.max(0, Math.min(1, (p - 0.05) / 0.3));

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 32, opacity, transition: "opacity 0.5s ease" }}
    />
  );
}
