import { useEffect, useRef, useState } from "react";

const PETAL = "M0 0C-10-14-10-36 0-54C10-36 10-14 0 0Z";
const BACK = [-68, -34, 0, 34, 68];
const FRONT = [-50, -17, 17, 50];
const HOLD_MS = 1400;
const FALL_MS = 600;

// Press and hold the bud; it blooms while held and closes again if let go early.
export default function Lotus({ done, onDone }) {
  const [p, setP] = useState(0);
  const pRef = useRef(0);
  const raf = useRef(0);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const run = (dir) => {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const step = (t) => {
      pRef.current = Math.min(1, Math.max(0, pRef.current + (dir * (t - last)) / (dir > 0 ? HOLD_MS : FALL_MS)));
      last = t;
      setP(pRef.current);
      if (pRef.current >= 1) return onDone();
      if (dir > 0 || pRef.current > 0) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const open = done ? 1 : p;
  return (
    <div className={`lotus-stage${done ? " open" : ""}`}>
      <button
        className="lotus-btn"
        onPointerDown={(e) => { if (!done) { e.currentTarget.setPointerCapture(e.pointerId); run(1); } }}
        onPointerUp={() => !done && run(-1)}
        onPointerCancel={() => !done && run(-1)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onDone()}
        onContextMenu={(e) => e.preventDefault()}
        disabled={done}
        aria-label="Press and hold the lotus to reveal the date"
      >
        <svg viewBox="-70 -78 140 96" aria-hidden="true">
          <circle className="lotus-ring" r="44" cy="-26" pathLength="1" style={{ strokeDashoffset: 1 - open }} />
          <path d="M0 6C-20 2-44 6-60 14C-40 18-18 14 0 6ZM0 6C20 2 44 6 60 14C40 18 18 14 0 6Z" className="lotus-leaf" />
          {BACK.map((a) => <path key={a} d={PETAL} className="petal back" transform={`rotate(${a * open})`} />)}
          {FRONT.map((a) => <path key={a} d={PETAL} className="petal front" transform={`rotate(${a * open}) scale(.86)`} />)}
          <circle r="6" cy="-14" className="lotus-heart" style={{ opacity: open }} />
        </svg>
      </button>
      {!done && <p className="reveal-hint">Press &amp; hold the lotus</p>}
    </div>
  );
}
