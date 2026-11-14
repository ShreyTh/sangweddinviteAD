import { wedding } from "../config.js";

export default function Share() {
  const share = async () => {
    const url = window.location.href.split("#")[0];
    const text = `You're invited to ${wedding.bride} & ${wedding.groom}'s wedding 🪔`;
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text, url }); return; } catch { /* closed */ }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener");
  };
  return (
    <section className="share">
      <div className="wrap">
        <p>Know someone who should receive this invitation?</p>
        <button className="btn" onClick={share}>Share on WhatsApp</button>
      </div>
    </section>
  );
}
