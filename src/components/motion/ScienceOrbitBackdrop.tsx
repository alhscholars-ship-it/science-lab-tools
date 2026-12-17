"use client";

import React, { useEffect, useRef } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  hue: "cyan" | "violet" | "emerald";
}

interface PulseWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  hue: "cyan" | "violet" | "emerald";
}

export function ScienceOrbitBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let rafId = 0;
    let time = 0;

    const count = width < 768 ? 22 : 38;
    const hues: Array<"cyan" | "violet" | "emerald"> = ["cyan", "violet", "emerald"];

    const nodes: NodePoint[] = Array.from({ length: count }, (_, i) => ({
      x: ((i * 89.7 + 17) % 100) * 0.01 * width,
      y: ((i * 59.3 + 23) % 100) * 0.01 * height,
      vx: (((i % 5) - 2) * 0.18) || 0.14,
      vy: ((((i + 2) % 5) - 2) * 0.15) || -0.12,
      r: 1.7 + (i % 3) * 0.8,
      phase: i * 0.7,
      hue: hues[i % hues.length],
    }));

    const pulses: PulseWave[] = [
      { x: width * 0.78, y: height * 0.26, radius: 18, maxRadius: 210, alpha: 0.26, hue: "cyan" },
      { x: width * 0.22, y: height * 0.68, radius: 24, maxRadius: 190, alpha: 0.22, hue: "violet" },
      { x: width * 0.52, y: height * 0.45, radius: 12, maxRadius: 165, alpha: 0.18, hue: "emerald" },
    ];

    const colorFor = (hue: NodePoint["hue"], alpha: number) => {
      if (hue === "cyan") return `rgba(34, 211, 238, ${alpha})`;
      if (hue === "violet") return `rgba(192, 132, 252, ${alpha})`;
      return `rgba(52, 211, 153, ${alpha})`;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      pulses[0].x = width * 0.78;
      pulses[0].y = height * 0.26;
      pulses[1].x = width * 0.22;
      pulses[1].y = height * 0.68;
      pulses[2].x = width * 0.52;
      pulses[2].y = height * 0.45;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const render = () => {
      time += prefersReduced ? 0 : 0.011;
      ctx.clearRect(0, 0, width, height);

      // Deep dark-contrast energy glows
      const g1 = ctx.createRadialGradient(
        width * 0.78,
        height * 0.22,
        10,
        width * 0.78,
        height * 0.22,
        Math.max(width, height) * 0.48
      );
      g1.addColorStop(0, "rgba(168, 85, 247, 0.20)");
      g1.addColorStop(0.5, "rgba(34, 211, 238, 0.08)");
      g1.addColorStop(1, "rgba(4, 7, 17, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.18,
        height * 0.75,
        10,
        width * 0.18,
        height * 0.75,
        Math.max(width, height) * 0.46
      );
      g2.addColorStop(0, "rgba(34, 211, 238, 0.17)");
      g2.addColorStop(0.55, "rgba(16, 185, 129, 0.07)");
      g2.addColorStop(1, "rgba(4, 7, 17, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Expanding science wave pulses
      for (const p of pulses) {
        if (!prefersReduced) {
          p.radius += 0.55;
          if (p.radius > p.maxRadius) p.radius = 14;
        }
        const life = 1 - p.radius / p.maxRadius;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.strokeStyle = colorFor(p.hue, p.alpha * life);
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Sharp harmonic signal ribbons
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.22 + w * 0.27);
        const amp = 22 + w * 8;
        const freq = 0.0048 + w * 0.0014;
        const speed = time * (1.5 + w * 0.45);

        for (let x = 0; x <= width; x += 12) {
          const y =
            baseY +
            Math.sin(x * freq + speed + w * 1.4) * amp +
            Math.cos(x * (freq * 0.6) - speed * 0.8) * (amp * 0.45);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w === 0
            ? "rgba(34, 211, 238, 0.15)"
            : w === 1
            ? "rgba(192, 132, 252, 0.15)"
            : "rgba(52, 211, 153, 0.12)";
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }

      // Active drifting nodes & signal mesh
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReduced) {
          n.x += n.vx + Math.cos(time * 1.6 + n.phase) * 0.16;
          n.y += n.vy + Math.sin(time * 1.4 + n.phase) * 0.16;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.16;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const pulse = 0.55 + 0.35 * Math.sin(time * 2.8 + n.phase);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(n.hue, pulse);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] h-full w-full select-none"
    />
  );
}

export default ScienceOrbitBackdrop;
