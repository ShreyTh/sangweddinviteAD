import { useEffect, useRef, useState } from "react";
import { SectionTitle } from "./Ornaments.jsx";
import p1 from "../assets/story/story-dipen-anjali-1.webp";
import p3 from "../assets/story/story-dipen-anjali-3.webp";
import p4 from "../assets/story/story-dipen-anjali-4.webp";

// `pos` is the CSS object-position: which part of the portrait stays in view.
const PHOTOS = [
  { src: p1, pos: "50% 30%" },
  { src: p3, pos: "50% 30%" },
  { src: p4, pos: "50% 40%" },
];

export default function Memories() {
  const track = useRef(null);
  const [cur, setCur] = useState(0);
  const pauseUntil = useRef(0);
  const inView = useRef(false);

  const go = (i) => {
    const t = track.current;
    const n = (i + PHOTOS.length) % PHOTOS.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: t.clientWidth * n, behavior: reduce ? "auto" : "smooth" });
  };
  const touched = () => { pauseUntil.current = Date.now() + 9000; };

  useEffect(() => {
    const t = track.current;
    let timer;
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setCur(Math.round(t.scrollLeft / Math.max(1, t.clientWidth))), 80);
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(t);
    return () => { t.removeEventListener("scroll", onScroll); io.disconnect(); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (inView.current && !document.hidden && Date.now() > pauseUntil.current) go(cur + 1);
    }, 4800);
    return () => clearInterval(id);
  }, [cur]);

  return (
    <section className="memories">
      <div className="wrap">
        <SectionTitle eyebrow="Two hearts, one journey">Little Memories</SectionTitle>
        <div className="carousel">
          <button className="car-btn prev" onClick={() => { go(cur - 1); touched(); }} aria-label="Previous photo">‹</button>
          <div
            className="track" ref={track} tabIndex={0} aria-roledescription="carousel" aria-label="Photos of Anjali and Dipen"
            onPointerDown={touched} onWheel={touched}
            onKeyDown={(e) => { if (e.key === "ArrowRight") { go(cur + 1); touched(); } if (e.key === "ArrowLeft") { go(cur - 1); touched(); } }}
          >
            {PHOTOS.map((p, i) => (
              <figure key={i} className={`slide${i === cur ? " active" : ""}`} aria-label={`${i + 1} of ${PHOTOS.length}`}>
                <div className="photo">
                  <img src={p.src} alt={`Anjali and Dipen, memory ${i + 1}`} style={{ objectPosition: p.pos }} loading={i ? "lazy" : "eager"} decoding="async" />
                </div>
              </figure>
            ))}
          </div>
          <button className="car-btn next" onClick={() => { go(cur + 1); touched(); }} aria-label="Next photo">›</button>
        </div>
        <div className="car-dots">
          {PHOTOS.map((_, i) => (
            <button key={i} aria-label={`Photo ${i + 1}`} aria-current={i === cur} onClick={() => { go(i); touched(); }} />
          ))}
        </div>
      </div>
    </section>
  );
}
