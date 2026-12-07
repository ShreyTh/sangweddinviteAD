import { EventIcon, SectionTitle } from "./Ornaments.jsx";
import { wedding } from "../config.js";
import { calendarLink, fmtDay, fmtTime, mapsLink } from "../lib/format.js";
import { placeOf } from "../lib/venue.js";
import mandvo from "../assets/events/event-mandvo.webp";
import haldi from "../assets/events/event-haldi.webp";
import sangeet from "../assets/events/event-sangeet.webp";
import weddingArt from "../assets/events/event-wedding.webp";
import sage from "../assets/events/wash-sage.webp";
import peach from "../assets/events/wash-peach.webp";
import lavender from "../assets/events/wash-lavender.webp";
import blush from "../assets/events/wash-blush2.webp";

// watercolour illustration + the soft wash behind it, picked by an event's `art`
const ART = {
  mandvo: { img: mandvo, wash: sage, alt: "Watercolour of a decorated mandap with Ganesh sthapan and the sacred fire" },
  haldi: { img: haldi, wash: peach, alt: "Watercolour of the couple at a brass urli with haldi, parasols and marigolds" },
  sangeet: { img: sangeet, wash: lavender, alt: "Watercolour of the couple dancing under chandeliers framed by wisteria" },
  wedding: { img: weddingArt, wash: blush, alt: "Watercolour of the couple before a red floral mandap with brass lamps" },
};

export default function Events() {
  // a single event is already covered by "Save the date" and the venue section
  if (wedding.events.length < 2) return null;
  return (
    <section className="events-section">
      <div className="wrap wide">
        <SectionTitle eyebrow={`${wedding.events.length} celebrations`}>Schedule of Events</SectionTitle>
        <ol className="timeline">
          {wedding.events.map((e) => {
            const place = placeOf(e);
            const art = ART[e.art];
            return (
            <li key={e.name} className={`tl-item${e.main ? " main" : ""}`}>
              <div className="tl-medallion"><EventIcon type={e.icon} /></div>
              <article className="tl-card">
                {art && (
                  <div className="tl-art">
                    <img className="tl-wash" src={art.wash} alt="" />
                    <img className="tl-img" src={art.img} alt={art.alt} loading="lazy" decoding="async" />
                  </div>
                )}
                <p className="tl-date">{fmtDay(e.start)}</p>
                <h3>{e.name}</h3>
                <p className="tl-time">{fmtTime(e.start)}</p>
                <p className="tl-place">{place.name}</p>
                {e.dress && (
                  <p className="tl-dress">
                    Dress code: {e.dress}
                    {e.swatches?.map((c) => <i key={c} style={{ background: c }} />)}
                  </p>
                )}
                {e.note && <p className="tl-note">{e.note}</p>}
                <div className="tl-actions">
                  <a href={mapsLink(place.mapQuery)} target="_blank" rel="noopener">Directions</a>
                  <a
                    href={calendarLink({ title: `${e.name} · ${wedding.bride} & ${wedding.groom}`, start: e.start, hours: e.hours, location: place.mapQuery })}
                    target="_blank"
                    rel="noopener"
                  >
                    Calendar
                  </a>
                </div>
              </article>
            </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
