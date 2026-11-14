import { useEffect, useRef } from "react";

// Slowly rising, twinkling gold specks drawn on a canvas.
export default function GoldDust({ count = 46 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const specks = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.8,
      vy: 0.08 + Math.random() * 0.22,
      sway: Math.random() * Math.PI * 2,
      tw: Math.random() * Math.PI * 2,
    }));

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of specks) {
        if (!still) {
          s.y -= s.vy;
          s.sway += 0.01;
          if (s.y < -6) { s.y = h + 6; s.x = Math.random() * w; }
        }
        const alpha = 0.35 + 0.45 * Math.sin(t / 900 + s.tw) ** 2;
        const x = s.x + Math.sin(s.sway) * 6;
        const g = ctx.createRadialGradient(x, s.y, 0, x, s.y, s.r * 3);
        g.addColorStop(0, `rgba(226, 182, 92, ${alpha})`);
        g.addColorStop(1, "rgba(226, 182, 92, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, s.y, s.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [count]);

  return <canvas ref={ref} className="gold-dust" aria-hidden="true" />;
}
