import Mandala from "./Mandala.jsx";
import { Flourish } from "./Ornaments.jsx";
import Washes from "./Washes.jsx";
import GoldDust from "./GoldDust.jsx";
import { wedding } from "../config.js";

export default function ScrollIntro({ opening, onOpen }) {
  const initials = `${wedding.bride[0]} & ${wedding.groom[0]}`;
  return (
    <div className={`intro${opening ? " opening" : ""}`} role="dialog" aria-label="Wedding invitation">
      <Washes className="intro-washes" spots={[["saffron", "left", -8], ["rose", "right", 30], ["gold", "left", 62]]} />
      <GoldDust />
      <div className="intro-border top" aria-hidden="true" />
      <div className="intro-border bottom" aria-hidden="true" />
      <div className="intro-arch" aria-hidden="true">
        <svg className="arch-lotus" viewBox="0 0 40 22">
          <path d="M20 2c4 4 5 10 0 18c-5-8-4-14 0-18zM20 20c-2-6-8-10-15-9c3 6 8 9 15 9zM20 20c2-6 8-10 15-9c-3 6-8 9-15 9z" />
        </svg>
      </div>

      <div className="intro-blessings">
        {wedding.doorBlessings.map((text) => (
          <div key={text}>
            <p>{text}</p>
            <Flourish />
          </div>
        ))}
      </div>

      <div className="scroll">
        <div className="rod" aria-hidden="true" />
        <div className="paper">
          <div className="paper-inner" aria-hidden={!opening}>
            <div className="paper-mandala"><Mandala /></div>
            <p className="paper-title">॥ Shubh Vivah ॥</p>
            <p className="paper-names">
              {wedding.bride}
              <span>&amp;</span>
              {wedding.groom}
            </p>
            <Flourish />
          </div>
        </div>
        <div className="rod" aria-hidden="true" />
        <span className="thread" aria-hidden="true" />
        <button className="seal" onClick={onOpen} autoFocus aria-label={`${wedding.bride} & ${wedding.groom} — tap to open`}>
          <span className="ini">{initials}</span>
        </button>
      </div>

      <p className="intro-hint">Tap the seal to unroll</p>
    </div>
  );
}
