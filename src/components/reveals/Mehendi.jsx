import { useRef, useState } from "react";

const SWIPE_PX = 650; // finger travel needed to finish the design

// henna strokes, drawn in this order as the guest swipes
const STROKES = [
  // wrist bands
  "M64 214h72", "M64 222l6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5 6-5 6 5", "M64 230h72",
  // palm mandala
  "M100 138a22 22 0 1 0 0.01 0", "M100 146a14 14 0 1 0 0.01 0", "M100 154a6 6 0 1 0 0.01 0",
  ...Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const [x, y] = [100 + Math.sin(a) * 22, 160 - Math.cos(a) * 22];
    const [tx, ty] = [100 + Math.sin(a) * 34, 160 - Math.cos(a) * 34];
    return `M${x.toFixed(1)} ${y.toFixed(1)}L${tx.toFixed(1)} ${ty.toFixed(1)}`;
  }),
  // fingertip caps and finger vines
  "M50 56a10 10 0 0 1 20 0", "M60 70v50",
  "M78 38a10 10 0 0 1 20 0", "M88 52v62",
  "M106 48a10 10 0 0 1 20 0", "M116 62v56",
  "M134 72a9 9 0 0 1 18 0", "M143 86v40",
  "M24 148c5-8 11-13 19-15",
];

// Swipe across the palm and the mehendi design draws itself in.
export default function Mehendi({ done, onDone }) {
  const [p, setP] = useState(0);
  const last = useRef(null);
  const travelled = useRef(0);

  const move = (e) => {
    if (done || !last.current) return;
    travelled.current += Math.hypot(e.clientX - last.current[0], e.clientY - last.current[1]);
    last.current = [e.clientX, e.clientY];
    const next = Math.min(1, travelled.current / SWIPE_PX);
    setP(next);
    if (next >= 1) onDone();
  };

  const prog = done ? 1 : p;
  const n = STROKES.length;
  return (
    <div className={`mehendi-stage${done ? " open" : ""}`}>
      <svg
        viewBox="-16 0 216 240"
        className="hand"
        tabIndex={done ? -1 : 0}
        role="button"
        aria-label="Swipe across the palm to reveal the date"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = [e.clientX, e.clientY]; }}
        onPointerMove={move}
        onPointerUp={() => (last.current = null)}
        onPointerCancel={() => (last.current = null)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onDone()}
      >
        <g className="skin">
          <rect x="46" y="40" width="24" height="98" rx="12" />
          <rect x="76" y="22" width="24" height="112" rx="12" />
          <rect x="104" y="32" width="24" height="104" rx="12" />
          <rect x="132" y="56" width="22" height="82" rx="11" />
          <rect x="34" y="122" width="24" height="76" rx="12" transform="rotate(-36 46 194)" />
          <rect x="44" y="108" width="112" height="108" rx="40" />
          <rect x="62" y="196" width="76" height="44" rx="8" />
        </g>
        <g className="henna">
          {STROKES.map((d, i) => {
            const k = Math.min(1, Math.max(0, (prog - i / n) * n));
            return <path key={i} d={d} pathLength="1" style={{ strokeDashoffset: 1 - k }} />;
          })}
        </g>
      </svg>
      {!done && <p className="reveal-hint">Swipe across the palm to apply mehendi</p>}
    </div>
  );
}
