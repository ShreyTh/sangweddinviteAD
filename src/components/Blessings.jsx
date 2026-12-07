import { useState } from "react";
import { SectionTitle } from "./Ornaments.jsx";
import { wedding } from "../config.js";

/* global __WISHES_WA__ */
const wishesNumber = () => {
  try { return [...atob(__WISHES_WA__)].reverse().join(""); } catch { return ""; }
};

export default function Blessings() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const send = (ev) => {
    ev.preventDefault();
    const text = `🙏 Blessings for ${wedding.bride} & ${wedding.groom}\n\n${msg.trim()}\n\n— ${name.trim()}`;
    window.open(`https://wa.me/${wishesNumber()}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section className="blessings">
      <div className="wrap">
        <SectionTitle eyebrow="A few words from you">Send Your Blessings</SectionTitle>
        <form className="blessing-card" onSubmit={send}>
          <label>
            Your name
            <input value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
          </label>
          <label>
            Your blessings
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} required rows="4" placeholder={`A few words for ${wedding.bride} & ${wedding.groom}…`} />
          </label>
          <button className="btn" type="submit">Send on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
