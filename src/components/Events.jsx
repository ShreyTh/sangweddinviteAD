import { EventIcon, SectionTitle } from "./Ornaments.jsx";
import { wedding } from "../config.js";
import { calendarLink, fmtDay, fmtTime, mapsLink } from "../lib/format.js";
import { placeOf } from "../lib/venue.js";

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
            return (
            <li key={e.name} className={`tl-item${e.main ? " main" : ""}`}>
              <div className="tl-medallion"><EventIcon type={e.icon} /></div>
              <article className="tl-card">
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
