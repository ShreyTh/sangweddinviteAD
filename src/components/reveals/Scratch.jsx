import { useEffect, useRef, useState } from "react";

// A gold-foil scratch card over the date. Scratch away ~45% of it and the rest dissolves.
export default function Scratch({ done, onDone, children }) {
  const canvas = useRef(null);
  const state = useRef({ drawing: false, last: null, moves: 0, w: 0, h: 0 });
  const [burst, setBurst] = useState(false);

  const finish = () => {
    if (done) return;
    setBurst(true);
    onDone();
  };

  useEffect(() => {
    const c = canvas.current;
    if (!c || done) return;
    const ctx = c.getContext("2d", { willReadFrequently: true });

    const paint = () => {
      const r = c.getBoundingClientRect();
      if (!r.width) return;
      const st = state.current;
      // phones fire "resize" when the address bar slides; keep the scratches if the card itself didn't change
      if (st.moves && Math.abs(r.width - st.w) < 1 && Math.abs(r.height - st.h) < 1) return;
      st.w = r.width; st.h = r.height; st.moves = 0; st.last = null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = (c.width = Math.round(r.width * dpr));
      const h = (c.height = Math.round(r.height * dpr));

      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#8C5A14");
      g.addColorStop(0.28, "#E9C46F");
      g.addColorStop(0.5, "#FBE7A8");
      g.addColorStop(0.72, "#D9A23A");
      g.addColorStop(1, "#8C5A14");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // fine foil grain
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = `rgba(${Math.random() > 0.5 ? "255,246,214" : "110,66,12"},${(Math.random() * 0.35).toFixed(2)})`;
        ctx.fillRect(Math.random() * w, Math.random() * h, dpr * 1.2, dpr * 1.2);
      }
      // double frame
      ctx.strokeStyle = "rgba(94,15,26,.55)";
      ctx.lineWidth = dpr;
      ctx.strokeRect(9 * dpr, 9 * dpr, w - 18 * dpr, h - 18 * dpr);
      ctx.strokeRect(13 * dpr, 13 * dpr, w - 26 * dpr, h - 26 * dpr);
      // little lotus-ish rosettes in the corners
      ctx.fillStyle = "rgba(94,15,26,.5)";
      [[22, 22], [w / dpr - 22, 22], [22, h / dpr - 22], [w / dpr - 22, h / dpr - 22]].forEach(([x, y]) => {
        for (let k = 0; k < 6; k++) {
          ctx.beginPath();
          const a = (k * Math.PI) / 3;
          ctx.ellipse((x + Math.cos(a) * 3.2) * dpr, (y + Math.sin(a) * 3.2) * dpr, 2.6 * dpr, 1.3 * dpr, a, 0, 7);
          ctx.fill();
        }
      });

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#5E0F1A";
      ctx.font = `400 ${13 * dpr}px Marcellus, Georgia, serif`;
      ctx.fillText("✦   S C R A T C H   T O   R E V E A L   ✦", w / 2, h / 2 - 16 * dpr);
      ctx.font = `400 ${30 * dpr}px "Great Vibes", cursive`;
      ctx.fillText("the auspicious day", w / 2, h / 2 + 14 * dpr);
    };

    const pos = (e) => {
      const r = c.getBoundingClientRect();
      const d = c.width / r.width;
      return { x: (e.clientX - r.left) * d, y: (e.clientY - r.top) * d };
    };
    const check = () => {
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 64) { total++; if (data[i] === 0) clear++; }
      if (clear / total > 0.45) finish();
    };
    const scratch = (p) => {
      const st = state.current;
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "#000"; // must be opaque, or each pass only partly clears
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = c.width * 0.12;
      ctx.beginPath();
      ctx.moveTo((st.last || p).x, (st.last || p).y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      st.last = p;
      if (++st.moves % 8 === 0) check();
    };

    const down = (e) => { state.current.drawing = true; state.current.last = null; c.setPointerCapture(e.pointerId); scratch(pos(e)); };
    const move = (e) => { if (state.current.drawing) scratch(pos(e)); };
    const up = () => { state.current.drawing = false; state.current.last = null; if (state.current.moves) check(); };

    paint();
    document.fonts?.ready.then(() => { if (!state.current.moves) { state.current.w = 0; paint(); } });
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    window.addEventListener("resize", paint);
    return () => {
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
      window.removeEventListener("resize", paint);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  return (
    <div className={`scratch-stage${done ? " open" : ""}`}>
      <div className="scratch-under">{children}</div>
      <canvas
        ref={canvas}
        className="scratch-cover"
        tabIndex={done ? -1 : 0}
        role="button"
        aria-label="Scratch card. Drag across it, or press Enter, to reveal the wedding date"
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), finish())}
      />
      {burst && (
        <div className="scratch-burst" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} style={{ "--a": `${(i * 360) / 28 + Math.random() * 8}deg`, "--r": `${70 + Math.random() * 90}px`, "--s": `${4 + Math.random() * 5}px`, "--c": ["#E2C077", "#F3D38A", "#E8892B", "#C0141C", "#F2BFC0"][i % 5] }} />
          ))}
        </div>
      )}
      {!done && <p className="reveal-hint scratch-hint">Scratch the card with your finger</p>}
    </div>
  );
}
