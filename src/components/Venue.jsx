import { SectionTitle } from "./Ornaments.jsx";
import { wedding } from "../config.js";
import { mapsLink } from "../lib/format.js";

export default function Venue() {
  const venues = Object.entries(wedding.venues);
  return (
    <section className="venue">
      <div className="wrap">
        <SectionTitle eyebrow="Where we celebrate">{venues.length > 1 ? "The Venues" : "The Venue"}</SectionTitle>
        {venues.map(([key, v]) => {
          const events = wedding.events.filter((e) => e.venue === key).map((e) => e.name);
          return (
            <div key={key} className="venue-item">
              {events.length > 0 && <p className="eyebrow">{events.join(" · ")}</p>}
              <p className="venue-name">{v.name}</p>
              <address>{v.address}</address>
              <div className="map-frame">
                <iframe
                  title={`Map to ${v.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a className="btn" href={mapsLink(v.mapQuery)} target="_blank" rel="noopener">Get directions</a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
