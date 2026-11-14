import { useRef, useState } from "react";
import { wedding } from "../../config.js";

const ANCHOR = { l: [50, 44], r: [270, 44] };
const START = { l: [118, 112], r: [202, 112] };
const CENTER = [160, 112];

// Gath-bandhan: drag one thread's bead to the other (or tap a bead) to tie the knot.
export default function Knot({ done, onDone }) {
  const [pos, setPos] = useState(START);
  const svg = useRef(null);
  const drag = useRef(null);

  const toSvg = (e) => {
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse());
    return [Math.max(20, Math.min(300, pt.x)), Math.max(60, Math.min(150, pt.y))];
  };
  const down = (side) => (e) => {
    if (done) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { side, moved: 0, from: [e.clientX, e.clientY] };
  };
  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    d.moved = Math.hypot(e.clientX - d.from[0], e.clientY - d.from[1]);
    const next = { ...pos, [d.side]: toSvg(e) };
    setPos(next);
    if (Math.hypot(next.l[0] - next.r[0], next.l[1] - next.r[1]) < 26) tie();
  };
  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (d && d.moved < 6) tie(); // a plain tap ties it too
  };
  const tie = () => {
    drag.current = null;
    setPos({ l: CENTER, r: CENTER });
    onDone();
  };

  const p = done ? { l: CENTER, r: CENTER } : pos;
  const thread = ([ax, ay], [bx, by]) => `M${ax} ${ay}Q${ax} ${by} ${bx} ${by}`;
  return (
    <div className={`knot-stage${done ? " open" : ""}`}>
      <svg ref={svg} viewBox="0 0 320 160" onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)}>
        <text x={ANCHOR.l[0]} y="30" className="knot-name">{wedding.bride}</text>
        <text x={ANCHOR.r[0]} y="30" className="knot-name">{wedding.groom}</text>
        <path d={thread(ANCHOR.l, p.l)} className="thread-line" />
        <path d={thread(ANCHOR.r, p.r)} className="thread-line" />
        <path
          className="knot-loop"
          pathLength="1"
          d="M160 112C150 98 128 98 128 112C128 126 150 126 160 112C170 98 192 98 192 112C192 126 170 126 160 112Z"
        />
        {["l", "r"].map((side) => (
          <circle
            key={side}
            className="bead"
            cx={p[side][0]}
            cy={p[side][1]}
            r="9"
            tabIndex={done ? -1 : 0}
            role="button"
            aria-label="Tie the knot to reveal the date"
            onPointerDown={down(side)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tie()}
          />
        ))}
      </svg>
      {!done && <p className="reveal-hint">Bring the two threads together</p>}
    </div>
  );
}
