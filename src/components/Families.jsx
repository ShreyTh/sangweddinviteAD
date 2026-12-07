import Mandala from "./Mandala.jsx";
import { SectionTitle } from "./Ornaments.jsx";
import { wedding } from "../config.js";

export default function Families() {
  return (
    <section className="families">
      <div className="wrap">
        <SectionTitle eyebrow="Two families, one celebration">Our Families</SectionTitle>
        <div className="family-grid">
          {wedding.families.map((f) => (
            <article key={f.name} className="family arch-card">
              <div className="family-medallion" aria-hidden="true"><Mandala /></div>
              <p className="eyebrow">{f.side}</p>
              <h3>{f.name}</h3>
              <p className="rel">{f.relation}</p>
              <p className="who">{f.parents}</p>
              {f.grandparents && (
                <>
                  <p className="rel">{f.grandRelation}</p>
                  <p className="who">{f.grandparents}</p>
                </>
              )}
              {f.city && <p className="family-city">{f.city}</p>}
            </article>
          ))}
        </div>
        <p className="families-message">{wedding.message}</p>
      </div>
    </section>
  );
}
