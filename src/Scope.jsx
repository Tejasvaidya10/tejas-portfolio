import React, { useEffect, useRef } from "react";
import { noise } from "./signal.js";

// Signature motion 1: oscilloscope traces behind the hero. Noise drops out under
// the "lens" (the cursor on desktop, a slow drift on phones) and the trace turns
// into a clean signal.
//
// Budget: starts after first paint; pauses offscreen and when the tab is hidden.
// Phones: DPR capped at 1.5, 30 fps, 3 traces, 4 px step, no second sine layer,
// no dashed lens line (desktop also samples every 4 px). Still frame for reduced motion, and on phones with
// Save-Data or 4 or fewer CPU cores.
export default function Scope() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext("2d");
    const coarse = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 700;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = navigator.connection || {};
    const still = reducedMotion || (coarse && (conn.saveData || (navigator.hardwareConcurrency || 8) <= 4));
    const cfg = coarse
      ? { dpr: 1.5, fps: 30, traces: 3, step: 4, second: false, dash: false }
      : { dpr: 2, fps: 60, traces: 5, step: 4, second: true, dash: true };

    let W = 0, H = 0, raf = 0, t = 0, lens = 0.7, mx = -1, last = 0;
    let visible = true, started = false;
    const perf = /[?&]perf\b/.test(location.search); // ?perf records frame cost for testing
    let colors = {};
    const grid = document.createElement("canvas");
    const gctx = grid.getContext("2d");

    const readColors = () => {
      const s = getComputedStyle(document.documentElement);
      colors = { trace: s.getPropertyValue("--trace").trim(), sig: s.getPropertyValue("--sig").trim(), grid: s.getPropertyValue("--grid").trim() };
    };
    const drawGrid = () => {
      const d = Math.min(cfg.dpr, window.devicePixelRatio || 1);
      grid.width = c.width; grid.height = c.height;
      gctx.setTransform(d, 0, 0, d, 0, 0);
      gctx.clearRect(0, 0, W, H);
      gctx.strokeStyle = colors.grid; gctx.lineWidth = 1;
      gctx.beginPath();
      for (let x = 0; x < W; x += 64) { gctx.moveTo(x + 0.5, 0); gctx.lineTo(x + 0.5, H); }
      for (let y = 0; y < H; y += 64) { gctx.moveTo(0, y + 0.5); gctx.lineTo(W, y + 0.5); }
      gctx.stroke();
    };
    const size = () => {
      const r = c.getBoundingClientRect();
      const d = Math.min(cfg.dpr, window.devicePixelRatio || 1);
      W = r.width; H = r.height;
      c.width = Math.round(W * d); c.height = Math.round(H * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      readColors(); drawGrid();
      if (!raf) frame(performance.now(), true);
    };
    const wave = (u, k) => {
      const amp = H * (0.07 + k * 0.012);
      let s = Math.sin(u * (6 + k) * Math.PI + t * (1 + k * 0.3)) * amp;
      if (cfg.second) s += Math.sin(u * 31 + t * 2) * amp * 0.25;
      return s;
    };
    const render = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(grid, 0, 0, W, H);
      const top = H * 0.24, gap = (H * 0.52) / Math.max(1, cfg.traces - 1);
      const tick = Math.floor(t * 20);
      ctx.lineWidth = 1.2; ctx.strokeStyle = colors.trace;
      for (let k = 0; k < cfg.traces; k++) {
        const base = top + k * gap;
        ctx.beginPath();
        for (let x = 0; x <= W; x += cfg.step) {
          const u = x / W, clean = Math.max(0, 1 - Math.abs(u - lens) / 0.15);
          const n = (noise(x * 0.37 + k, tick) - 0.5) * 2;
          const y = base + wave(u, k) + n * H * (0.11 - k * 0.012) * (1 - clean);
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      const x0 = Math.max(0, (lens - 0.15) * W), x1 = Math.min(W, (lens + 0.15) * W);
      const g = ctx.createLinearGradient(x0, 0, x1, 0);
      g.addColorStop(0, "rgba(255,74,28,0)"); g.addColorStop(0.5, colors.sig); g.addColorStop(1, "rgba(255,74,28,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.8;
      for (let k = 0; k < cfg.traces; k++) {
        const base = top + k * gap;
        ctx.beginPath();
        for (let x = x0; x <= x1; x += 2) {
          const y = base + wave(x / W, k);
          x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      if (cfg.dash) {
        ctx.save(); ctx.strokeStyle = colors.sig; ctx.globalAlpha = 0.45; ctx.setLineDash([3, 5]);
        ctx.beginPath(); ctx.moveTo(lens * W, 0); ctx.lineTo(lens * W, H); ctx.stroke(); ctx.restore();
      }
    };
    function frame(now, once) {
      raf = 0;
      if (!once) {
        if (now - last < 1000 / cfg.fps - 1) { schedule(); return; }
        last = now;
        t += 0.012 * (60 / cfg.fps);
        const target = mx < 0 || coarse ? 0.66 + Math.sin(t * 0.5) * 0.2 : mx;
        lens += (target - lens) * 0.07;
      }
      if (perf) { const s0 = performance.now(); render(); (window.__scopeMs ||= []).push(performance.now() - s0); } else render();
      if (!once) schedule();
    }
    function schedule() {
      if (!still && visible && !document.hidden && !raf) raf = requestAnimationFrame((n) => frame(n, false));
    }
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? schedule() : stop(); });
    const vis = () => (document.hidden ? stop() : schedule());
    const move = (e) => { const r = c.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width; };
    const leave = () => { mx = -1; };
    const themeObs = new MutationObserver(() => { readColors(); drawGrid(); if (still || !raf) frame(performance.now(), true); });

    // Start after first paint so the canvas never delays text or the portrait.
    const begin = () => {
      if (started) return; started = true;
      ro.observe(c); io.observe(c);
      document.addEventListener("visibilitychange", vis);
      if (!coarse) { window.addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", leave); }
      themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      size(); schedule();
    };
    const startId = requestAnimationFrame(() => setTimeout(begin, 0));

    return () => {
      cancelAnimationFrame(startId); stop(); ro.disconnect(); io.disconnect(); themeObs.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <canvas ref={ref} className="scope" aria-hidden="true" />;
}
