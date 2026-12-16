"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Every scroll effect on the site, driven by one rAF-throttled sweep.
 *
 * IntersectionObserver is deliberately not used: it samples only when the
 * browser delivers a callback, so an element that scrolls past between two
 * deliveries (a flick on a phone, a jump to an anchor) never fires and stays
 * invisible for good. A sweep cannot miss one.
 *
 * Everything here is transform and opacity only, and all of it switches off
 * under prefers-reduced-motion.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    /* ---------------- scroll progress ---------------- */
    const bar = document.querySelector<HTMLElement>(".progress span");
    if (bar && !reduced) {
      const tick = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      };
      tick();
      window.addEventListener("scroll", tick, { passive: true });
      window.addEventListener("resize", tick);
      cleanups.push(() => {
        window.removeEventListener("scroll", tick);
        window.removeEventListener("resize", tick);
      });
    }

    /* ---------------- in-view sweep ---------------- */
    type Job = { el: Element; run: (el: Element) => void };
    let pending: Job[] = [];
    let queued = false;
    const MARGIN = 72;

    const sweep = () => {
      queued = false;
      const limit = window.innerHeight - MARGIN;
      pending = pending.filter((job) => {
        if (job.el.getBoundingClientRect().top > limit) return true;
        job.run(job.el);
        return false;
      });
      if (!pending.length) stopSweeping();
    };
    const request = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(sweep);
    };
    const stopSweeping = () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };

    const when = (el: Element, run: (el: Element) => void) => {
      if (reduced) run(el);
      else pending.push({ el, run });
    };

    const markIn = (el: Element) => el.classList.add("is-in");
    document.querySelectorAll(".reveal, .rt").forEach((el) => when(el, markIn));

    document.querySelectorAll<HTMLElement>(".weight-bar b, .odds-bar b").forEach((el) =>
      when(el, (node) => {
        (node as HTMLElement).style.width = `${(node as HTMLElement).dataset.w ?? 0}%`;
      }),
    );

    document.querySelectorAll<SVGCircleElement>(".gauge .bar").forEach((el) =>
      when(el, (node) => {
        const value = Number((node as SVGElement).dataset.v ?? 0);
        (node as SVGElement).style.strokeDashoffset = String(264 - (264 * value) / 100);
      }),
    );

    document.querySelectorAll<HTMLElement>(".weight-num, .gauge-num").forEach((el) =>
      when(el, (node) => {
        const target = Number((node as HTMLElement).dataset.n ?? 0);
        if (reduced) {
          node.textContent = String(target);
          return;
        }
        let started: number | null = null;
        const step = (now: number) => {
          if (started === null) started = now;
          const t = Math.min((now - started) / 1100, 1);
          node.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    );

    if (pending.length) {
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      sweep();
      // fonts and lazy images move things, so sweep again once settled
      const settle = window.setTimeout(request, 400);
      cleanups.push(() => {
        window.clearTimeout(settle);
        stopSweeping();
      });
    }

    /* ---------------- hero parallax ---------------- */
    const heroBg = document.querySelector<HTMLElement>(".hero-bg");
    const hero = document.querySelector<HTMLElement>(".hero");
    if (heroBg && hero && !reduced) {
      heroBg.style.willChange = "transform";
      let heroQueued = false;
      const move = () => {
        heroQueued = false;
        if (window.scrollY > hero.offsetHeight) return;
        const shift = Math.min(window.scrollY * 0.14, 70);
        heroBg.style.transform = `translate3d(0,${shift}px,0) scale(1.14)`;
      };
      const onScroll = () => {
        if (heroQueued) return;
        heroQueued = true;
        requestAnimationFrame(move);
      };
      move();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    /* ---------------- pointer flourishes ---------------- */
    if (fine && !reduced) {
      document.querySelectorAll<HTMLElement>(".card").forEach((card) => {
        const onMove = (e: MouseEvent) => {
          const box = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - box.left}px`);
          card.style.setProperty("--my", `${e.clientY - box.top}px`);
        };
        card.addEventListener("mousemove", onMove);
        cleanups.push(() => card.removeEventListener("mousemove", onMove));
      });

      document.querySelectorAll<HTMLElement>(".btn").forEach((btn) => {
        const onMove = (e: MouseEvent) => {
          const box = btn.getBoundingClientRect();
          const dx = (e.clientX - (box.left + box.width / 2)) / box.width;
          const dy = (e.clientY - (box.top + box.height / 2)) / box.height;
          btn.style.transform = `translate(${(dx * 7).toFixed(2)}px,${(dy * 5 - 2).toFixed(2)}px)`;
        };
        const onLeave = () => {
          btn.style.transform = "";
        };
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          btn.removeEventListener("mousemove", onMove);
          btn.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
