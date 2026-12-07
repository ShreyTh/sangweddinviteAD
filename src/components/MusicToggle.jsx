import { useEffect, useRef, useState } from "react";

const KEY = "music-btn-pos";
const MARGIN = 12; // keep this far from the screen edges
const DRAG_START = 6; // px of movement before a press counts as a drag instead of a tap

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

// Floating play/pause button. Tap to toggle; press and drag to move it anywhere.
// On release it settles against the nearest side, and the spot is remembered for the next visit.
export default function MusicToggle({ playing, onToggle }) {
  const btn = useRef(null);
  const drag = useRef(null);
  const [pos, setPos] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; }
  });
  const [dragging, setDragging] = useState(false);

  // keep it on screen when the window is resized or the phone is rotated
  useEffect(() => {
    if (!pos) return;
    const fit = () => {
      const b = btn.current?.getBoundingClientRect();
      if (!b) return;
      setPos((p) => p && ({
        x: clamp(p.x, MARGIN, window.innerWidth - b.width - MARGIN),
        y: clamp(p.y, MARGIN, window.innerHeight - b.height - MARGIN),
      }));
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(pos)]);

  const down = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    const b = btn.current.getBoundingClientRect();
    drag.current = { sx: e.clientX, sy: e.clientY, dx: e.clientX - b.left, dy: e.clientY - b.top, w: b.width, h: b.height, moved: false };
    btn.current.setPointerCapture(e.pointerId);
  };

  const move = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < DRAG_START) return;
    if (!d.moved) { d.moved = true; setDragging(true); }
    setPos({
      x: clamp(e.clientX - d.dx, MARGIN, window.innerWidth - d.w - MARGIN),
      y: clamp(e.clientY - d.dy, MARGIN, window.innerHeight - d.h - MARGIN),
    });
  };

  const up = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (!d.moved) { onToggle(); return; }
    setDragging(false);
    // settle against the nearer side
    setPos((p) => {
      const x = p.x + d.w / 2 < window.innerWidth / 2 ? MARGIN : window.innerWidth - d.w - MARGIN;
      const next = { x, y: p.y };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
      return next;
    });
  };

  const cancel = () => {
    drag.current = null;
    setDragging(false);
  };

  return (
    <button
      ref={btn}
      className={`music${playing ? " on" : ""}${dragging ? " dragging" : ""}`}
      style={pos ? { left: pos.x, top: pos.y, right: "auto", bottom: "auto" } : undefined}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={cancel}
      onClick={(e) => { if (e.detail === 0) onToggle(); }} /* keyboard Enter/Space */
      aria-pressed={playing}
      aria-label={playing ? "Pause music (drag to move)" : "Play music (drag to move)"}
      title={playing ? "Pause music · drag to move" : "Play music · drag to move"}
    >
      {playing ? (
        <span className="bars" aria-hidden="true"><i /><i /><i /></span>
      ) : (
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
        </svg>
      )}
    </button>
  );
}
