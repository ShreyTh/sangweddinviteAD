import Mandala from "./Mandala.jsx";
import { Flourish } from "./Ornaments.jsx";
import Washes from "./Washes.jsx";
import GoldDust from "./GoldDust.jsx";
import { wedding } from "../config.js";

// Marigold toran: a row of genda flowers with mango leaves hanging between them.
function Toran() {
  const n = 13;
  const flowers = [];
  const leaves = [];
  for (let i = 0; i < n; i++) {
    const x = 8 + (i * 304) / (n - 1);
    flowers.push(
      <g key={`f${i}`} transform={`translate(${x} 10)`}>
        <circle r="7" fill={i % 2 ? "#F2B417" : "#E8892B"} />
        <circle r="4.3" fill={i % 2 ? "#E8892B" : "#F2B417"} opacity=".85" />
        <circle r="1.6" fill="#B8541A" />
      </g>,
    );
    if (i < n - 1) {
      const lx = x + 304 / (n - 1) / 2;
      const long = i % 3 === 1;
      leaves.push(
        <g key={`l${i}`} transform={`translate(${lx} 13)`}>
          <g className="toran-leaf" style={{ "--i": i }}>
          <path d={`M0 0C6 ${long ? 12 : 9} 5 ${long ? 26 : 19} 0 ${long ? 34 : 25}C-5 ${long ? 26 : 19} -6 ${long ? 12 : 9} 0 0Z`} fill="#4E7A2E" />
          <path d={`M0 2V${long ? 31 : 22}`} stroke="#A8C46A" strokeWidth=".8" />
          </g>
        </g>,
      );
    }
  }
  return (
    <svg className="toran" viewBox="0 0 320 50" aria-hidden="true">
      <path d="M0 9.5h320" stroke="#B8892F" strokeWidth="1.5" />
      {leaves}
      {flowers}
      {/* hanging marigold strings at both ends */}
      {[4, 316].map((x) => (
        <g key={x}>
          <path d={`M${x} 10v34`} stroke="#B8892F" strokeWidth=".8" />
          {[20, 29, 38, 47].map((y, k) => (
            <circle key={y} cx={x} cy={y} r={k === 3 ? 3.4 : 4} fill={k % 2 ? "#F2B417" : "#E8892B"} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Diya({ side }) {
  return (
    <div className={`diya ${side}`} aria-hidden="true">
      <span className="diya-glow" />
      <span className="diya-flame" />
      <svg viewBox="0 0 60 26">
        <path d="M2 6c6 14 50 14 56 0z" fill="#B8542A" />
        <path d="M2 6h56" stroke="#E9C46F" strokeWidth="2" strokeLinecap="round" />
        <path d="M8 10c8 8 36 8 44 0" stroke="#E9C46F" strokeWidth="1" fill="none" opacity=".7" />
        <path d="M22 20l-4 6h24l-4-6" fill="#8C3A1A" />
      </svg>
    </div>
  );
}

// Carved leaf of the mandir door: gold panels, studs and a lotus medallion.
function Leaf({ side }) {
  return (
    <div className={`leaf ${side}`} aria-hidden="true">
      <div className="leaf-panel top">
        <svg className="leaf-lotus" viewBox="0 0 40 26">
          <path d="M20 2c4 4 5 10 0 18c-5-8-4-14 0-18zM20 20c-2-6-8-10-15-9c3 6 8 9 15 9zM20 20c2-6 8-10 15-9c-3 6-8 9-15 9z" />
          <path d="M6 23h28" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>
      <div className="leaf-panel bottom" />
      <span className="leaf-ring" />
    </div>
  );
}

export default function DoorsIntro({ opening, onOpen }) {
  const initials = `${wedding.bride[0]} & ${wedding.groom[0]}`;
  return (
    <div className={`intro${opening ? " opening" : ""}`} role="dialog" aria-label="Wedding invitation">
      <Washes className="intro-washes" spots={[["saffron", "left", -8], ["rose", "right", 30], ["gold", "left", 62]]} />
      <GoldDust />
      <div className="intro-border top" aria-hidden="true" />
      <div className="intro-border bottom" aria-hidden="true" />

      <div className="intro-blessings">
        {wedding.doorBlessings.map((text) => (
          <div key={text}>
            <p>{text}</p>
            <Flourish />
          </div>
        ))}
      </div>

      <div className="portal">
        <p className="portal-title">॥ Shubh Vivah ॥</p>
        <div className="doorway">
          <Toran />
          <div className="door-frame">
            {/* the warm light waiting behind the doors */}
            <div className="door-light" aria-hidden={!opening}>
              <div className="light-mandala"><Mandala /></div>
              <p className="light-names">
                {wedding.bride}
                <span>&amp;</span>
                {wedding.groom}
              </p>
            </div>
            <div className="leaves">
              <Leaf side="left" />
              <Leaf side="right" />
            </div>
            <button className="seal" onClick={onOpen} autoFocus aria-label={`${wedding.bride} & ${wedding.groom}: tap to open the invitation`}>
              <span className="ini">{initials}</span>
            </button>
          </div>
          <div className="threshold" aria-hidden="true" />
          <Diya side="left" />
          <Diya side="right" />
        </div>
        <p className="intro-hint">Tap the seal to open the doors</p>
      </div>
    </div>
  );
}
