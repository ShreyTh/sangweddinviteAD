import saffron from "../assets/textures/wash-saffron.webp";
import rose from "../assets/textures/wash-rose.webp";
import gold from "../assets/textures/wash-gold.webp";

const IMG = { saffron, rose, gold };

// Soft watercolour washes scattered down the page, alternating sides.
const PAGE = [
  ["saffron", "left", 2], ["rose", "right", 9], ["gold", "left", 19], ["rose", "right", 28],
  ["saffron", "left", 38], ["gold", "right", 48], ["rose", "left", 58], ["saffron", "right", 68],
  ["gold", "left", 78], ["rose", "right", 88],
];

export default function Washes({ spots = PAGE, className = "washes" }) {
  return (
    <div className={className} aria-hidden="true">
      {spots.map(([color, side, top], i) => (
        <img key={i} src={IMG[color]} alt="" className={`wash ${side}`} style={{ top: `${top}%`, "--i": i }} />
      ))}
    </div>
  );
}
