"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  r: number;
  delay: number;
  period: number;
  bright: boolean;
}

const CONSTELLATION_CHAINS = [
  [0, 1, 2],
  [1, 3],
  [2, 4, 5],
  [5, 6],
  [6, 7, 8],
  [3, 9],
  [9, 10],
  [10, 11],
  [11, 0],
  [7, 12],
  [12, 13],
  [14, 15, 16],
  [16, 17],
  [17, 18, 14],
  [19, 20],
  [20, 21, 22],
];

function buildStars(w: number, h: number): Star[] {
  const pts: Star[] = [];
  const margin = 30;
  for (let i = 0; i < 60; i++) {
    pts.push({
      x: margin + Math.random() * (w - margin * 2),
      y: margin + Math.random() * h * 0.85,
      r: Math.random() * 1.8 + 0.4,
      delay: Math.random() * 5000,
      period: 1800 + Math.random() * 3500,
      bright: Math.random() > 0.68,
    });
  }
  return pts;
}

export default function Star() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement!;

    function resize() {
      if (!canvas) return;
      canvas.width = parent.offsetWidth;
      canvas.height = parent.offsetHeight;
      starsRef.current = buildStars(canvas.width, canvas.height);
    }

    function draw() {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      const now = Date.now();
      const stars = starsRef.current;

      CONSTELLATION_CHAINS.forEach((chain) => {
        for (let i = 0; i < chain.length - 1; i++) {
          const a = stars[chain[i]];
          const b = stars[chain[i + 1]];
          if (!a || !b) continue;
          const pulse =
            0.07 +
            0.13 *
              Math.abs(
                Math.sin((now * 0.0004 + chain[0] * 0.3) * Math.PI * 2)
              );
          ctx.strokeStyle = `rgba(120,53,15,${pulse})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });

      stars.forEach((s) => {
        const elapsed = (now - s.delay) % s.period;
        const phase = elapsed / s.period;
        const opacity = s.bright
          ? 0.35 + 0.65 * Math.abs(Math.sin(phase * Math.PI))
          : 0.1 + 0.35 * Math.abs(Math.sin(phase * Math.PI));

        if (s.bright) {
          const grd = ctx.createRadialGradient(
            s.x, s.y, 0,
            s.x, s.y, s.r * 4
          );
          grd.addColorStop(0, `rgba(180,83,9,${opacity * 0.55})`);
          grd.addColorStop(1, "rgba(180,83,9,0)");
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.bright
          ? `rgba(180,83,9,${opacity})`
          : `rgba(146,64,14,${opacity * 0.65})`;
        ctx.fill();

        if (s.bright && opacity > 0.72) {
          ctx.strokeStyle = `rgba(217,119,6,${(opacity - 0.72) * 0.45})`;
          ctx.lineWidth = 0.5;
          const arm = s.r * 4.5;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      });

      rafRef.current = requestAnimationFrame(draw);
    }

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    return () => {
      cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}