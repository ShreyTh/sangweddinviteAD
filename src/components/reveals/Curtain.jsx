import { useRef, useState } from "react";

// Silk parda over the date; pull (drag down) or tap the gold tassel to part it.
export default function Curtain({ done, onDone, children }) {
  const [pull, setPull] = useState(0);
  const startY = useRef(null);

  const down = (e) => {
    if (done) return;
    startY.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (startY.current == null) return;
    setPull(Math.max(0, Math.min(60, e.clientY - startY.current)));
  };
  const up = () => {
    if (startY.current == null) return;
    startY.current = null;
    setPull(0);
    onDone();
  };

  return (
    <div className={`curtain-stage${done ? " open" : ""}`}>
      <div className="curtain-window">{children}</div>
      <div className="curtain-panel left" aria-hidden="true" />
      <div className="curtain-panel right" aria-hidden="true" />
      <div className="curtain-valance" aria-hidden="true" />
      <button
        className="tassel"
        style={{ "--pull": `${pull}px` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={() => { startY.current = null; setPull(0); }}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onDone()}
        disabled={done}
        aria-label="Pull the tassel to reveal the date"
      >
        <span className="cord" />
        <span className="tassel-head" />
      </button>
      {!done && <p className="reveal-hint tassel-hint">Pull the tassel</p>}
    </div>
  );
}
