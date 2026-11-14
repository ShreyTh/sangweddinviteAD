// Small decorative pieces shared across sections.

export function Flourish({ className = "flourish" }) {
  return (
    <svg className={className} viewBox="0 0 120 16" aria-hidden="true">
      <path d="M2 8h40M78 8h40" stroke="currentColor" strokeWidth="1" />
      <circle cx="46" cy="8" r="1.6" fill="currentColor" />
      <circle cx="74" cy="8" r="1.6" fill="currentColor" />
      <path d="M60 1c4 4 4 10 0 14c-4-4-4-10 0-14zM52 8c4-3 8-2 8 0c0 2-4 3-8 0zM68 8c-4-3-8-2-8 0c0 2 4 3 8 0z" fill="currentColor" />
    </svg>
  );
}

export function SectionTitle({ eyebrow, children }) {
  return (
    <div className="section-title">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{children}</h2>
      <Flourish />
    </div>
  );
}

// "*word*" → highlighted word
export function Emph({ text }) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

const ICONS = {
  // paisley with henna dots
  mehendi: (
    <>
      <path d="M26 8c9 1 15 9 14 18-1 10-10 16-19 14-6-1-10-6-9-11 1-5 5-8 10-7 4 1 6 4 5 7" />
      <path d="M26 8c-3 3-4 7-2 10" />
      <circle cx="24" cy="29" r="2.2" />
      <path d="M30 19c2 2 3 5 2 8M33 33c-2 2-5 3-8 3" />
      <g fill="currentColor" stroke="none"><circle cx="16" cy="18" r="1" /><circle cx="13" cy="24" r="1" /><circle cx="20" cy="13" r="1" /></g>
    </>
  ),
  // urli bowl of turmeric with leaves
  haldi: (
    <>
      <path d="M8 26h32c0 8-7 13-16 13S8 34 8 26z" />
      <path d="M16 39l-2 4h20l-2-4" />
      <path d="M13 26c2-5 7-8 11-8s9 3 11 8" fill="currentColor" fillOpacity=".25" />
      <path d="M24 18c-1-5 1-9 6-11 0 5-2 9-6 11zM24 18c-3-4-7-5-11-4 2 4 6 5 11 4z" />
    </>
  ),
  // dholak with rope lacing
  sangeet: (
    <>
      <path d="M9 17c0-3 2-4 4-4h22c2 0 4 1 4 4v14c0 3-2 4-4 4H13c-2 0-4-1-4-4z" />
      <ellipse cx="9" cy="24" rx="3" ry="8" />
      <ellipse cx="39" cy="24" rx="3" ry="8" />
      <path d="M12 14l6 20 6-20 6 20 6-20" />
    </>
  ),
  // mandap with kalash and sacred fire
  wedding: (
    <>
      <path d="M6 18c6-8 30-8 36 0" />
      <path d="M6 18h36M10 18v24M38 18v24M6 42h36" />
      <path d="M24 10V5M22 7h4" />
      <path d="M19 42v-3h10v3M24 39c-3-3-2-7 0-9 2 2 3 6 0 9z" fill="currentColor" fillOpacity=".25" />
      <path d="M14 22c3 3 7 4 10 4s7-1 10-4" />
    </>
  ),
  // hanging chandelier of diyas
  reception: (
    <>
      <path d="M24 4v8M12 12h24" />
      <path d="M12 12c0 8 5 12 12 12s12-4 12-12" />
      <path d="M10 30h8l-1 3h-6zM20 34h8l-1 3h-6zM30 30h8l-1 3h-6z" />
      <path d="M14 24v6M24 24v10M34 24v6" />
      <path d="M14 30c-1-2 0-4 0-4 1 1 1 3 0 4zM24 34c-1-2 0-4 0-4 1 1 1 3 0 4zM34 30c-1-2 0-4 0-4 1 1 1 3 0 4z" fill="currentColor" />
    </>
  ),
  // diya
  puja: (
    <>
      <path d="M8 28c4 7 28 7 32 0z" />
      <path d="M8 28h32M24 26c-4-4-3-10 0-14 3 4 4 10 0 14z" fill="currentColor" fillOpacity=".25" />
      <path d="M18 37l-2 4h16l-2-4" />
    </>
  ),
};

export function EventIcon({ type }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {ICONS[type] || ICONS.puja}
    </svg>
  );
}
