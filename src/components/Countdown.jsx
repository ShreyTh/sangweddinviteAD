import { useEffect, useState } from "react";
import { wedding } from "../config.js";
import { calendarLink, fmtDay, fmtDots, fmtTime } from "../lib/format.js";
import { placeOf } from "../lib/venue.js";
import Curtain from "./reveals/Curtain.jsx";
import Lotus from "./reveals/Lotus.jsx";
import Knot from "./reveals/Knot.jsx";
import Mehendi from "./reveals/Mehendi.jsx";
import Scratch from "./reveals/Scratch.jsx";

const REVEALS = { scratch: Scratch, curtain: Curtain, lotus: Lotus, knot: Knot, mehendi: Mehendi };
// these hide the date behind themselves; the others reveal it beneath once done
const COVERS = new Set([Scratch, Curtain]);

function DateBlock({ event }) {
  return (
    <div className="date-block">
      <p className="reveal-day" style={{ "--d": 0 }}>{fmtDay(event.start).split(",")[0]}</p>
      <p className="dots-date">
        {fmtDots(event.start).split(" · ").map((n, i) => (
          <span key={i} style={{ "--d": i + 1 }}>{i > 0 && <em>·</em>}{n}</span>
        ))}
      </p>
      <p className="save-time" style={{ "--d": 4 }}>{fmtTime(event.start)} · {placeOf(event).name}</p>
    </div>
  );
}

export default function Countdown({ event }) {
  const type = new URLSearchParams(location.search).get("reveal") || wedding.dateReveal;
  const Reveal = REVEALS[type] || Scratch;
  const [done, setDone] = useState(false);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!done) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [done]);

  const ms = new Date(event.start) - now;
  const parts = [
    [Math.floor(ms / 864e5), "Days"],
    [Math.floor(ms / 36e5) % 24, "Hours"],
    [Math.floor(ms / 6e4) % 60, "Minutes"],
    [Math.floor(ms / 1e3) % 60, "Seconds"],
  ];
  const date = <DateBlock event={event} />;

  return (
    <section className={`save-date${done ? " revealed" : ""}`}>
      <div className="arch-card">
        <p className="eyebrow">Save the date</p>
        {/* the scratch card sits on top of the date from the start; the curtain draws it in as it parts */}
        <Reveal done={done} onDone={() => setDone(true)}>{(done || Reveal === Scratch) && date}</Reveal>
        {done && (
          <div className="reveal" aria-live="polite">
            {!COVERS.has(Reveal) && date}
            {ms > 0 ? (
              <div className="countdown" style={{ "--d": 5 }} aria-label="Time until the wedding">
                {parts.map(([n, l]) => (
                  <div key={l}><b>{String(n).padStart(2, "0")}</b><span>{l}</span></div>
                ))}
              </div>
            ) : (
              <p className="countdown-done" style={{ "--d": 5 }}>The celebrations have begun</p>
            )}
            <a
              className="btn"
              style={{ "--d": 6 }}
              href={calendarLink({ title: `${wedding.bride} & ${wedding.groom}'s Wedding`, start: event.start, hours: event.hours, location: placeOf(event).mapQuery })}
              target="_blank"
              rel="noopener"
            >
              Add to calendar
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
