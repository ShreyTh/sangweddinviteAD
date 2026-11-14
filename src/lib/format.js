const TZ = "Asia/Kolkata";

const fmt = (opts) => (d) => new Intl.DateTimeFormat("en-IN", { timeZone: TZ, ...opts }).format(new Date(d));

export const fmtDay = fmt({ weekday: "long", day: "numeric", month: "short" });
const fmtTimeRaw = fmt({ hour: "numeric", minute: "2-digit", hour12: true });
export const fmtTime = (d) => fmtTimeRaw(d).toUpperCase();

// "14 · 02 · 2027"
export const fmtDots = (d) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-IN", { timeZone: TZ, day: "2-digit", month: "2-digit", year: "numeric" })
      .formatToParts(new Date(d)).map(({ type, value }) => [type, value])
  );
  return `${p.day} · ${p.month} · ${p.year}`;
};

const toCal = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

export function calendarLink({ title, start, hours = 3, location = "" }) {
  const s = new Date(start);
  const e = new Date(s.getTime() + hours * 3600e3);
  return (
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" + encodeURIComponent(title) +
    "&dates=" + toCal(s) + "/" + toCal(e) +
    "&location=" + encodeURIComponent(location)
  );
}

export const mapsLink = (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
