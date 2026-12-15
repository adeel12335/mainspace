"use client";

import { useEffect, useRef } from "react";

/**
 * A slow drift of specks behind the hero, with faint lines between near
 * neighbours. Deliberately quiet: this is atmosphere, not a screensaver.
 *
 * It stops when the tab is hidden, when the hero scrolls out of view and
 * under prefers-reduced-motion, so it costs nothing while nobody is looking.
 */

type Speck = { x: number; y: number; vx: number; vy: number; r: number; warm: boolean };

const DENSITY = 1 / 16000; // specks per CSS pixel of hero
const MAX = 70;
const LINK = 132; // px, distance at which two specks are joined

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let specks: Speck[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = true;
    let onScreen = true;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const box = host.getBoundingClientRect();
      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(MAX, Math.round(w * h * DENSITY));
      specks = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.13,
        vy: (Math.random() - 0.5) * 0.13,
        r: 0.7 + Math.random() * 1.5,
        warm: Math.random() < 0.38,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < specks.length; i++) {
        const a = specks[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < -20) a.x = w + 20;
        if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20;
        if (a.y > h + 20) a.y = -20;

        for (let j = i + 1; j < specks.length; j++) {
          const b = specks[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d > LINK) continue;
          ctx.globalAlpha = (1 - d / LINK) * 0.14;
          ctx.strokeStyle = a.warm || b.warm ? "#d8ab4d" : "#9fc4ff";
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        ctx.globalAlpha = a.warm ? 0.5 : 0.34;
        ctx.fillStyle = a.warm ? "#e2bb6a" : "#bcd4ff";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (frame || !visible || !onScreen) return;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    build();
    start();

    const onResize = () => {
      build();
    };
    const onVisibility = () => {
      visible = !document.hidden;
      visible ? start() : stop();
    };
    const watcher = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        onScreen ? start() : stop();
      },
      { threshold: 0 },
    );

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    watcher.observe(host);

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      watcher.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
