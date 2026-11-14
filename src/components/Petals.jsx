import { useMemo } from "react";

const COLORS = ["#E8892B", "#F3C64B", "#E7A0A8", "#C8102E", "#F6D7A7"];

export default function Petals({ count = 42 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const sway = () => `${Math.round((Math.random() - 0.5) * 160)}px`;
        return {
          id: i,
          style: {
            left: `${Math.random() * 100}%`,
            "--s": `${10 + Math.random() * 10}px`,
            "--c": COLORS[i % COLORS.length],
            "--d": `${5 + Math.random() * 4}s`,
            "--delay": `${Math.random() * 2.5}s`,
            "--x1": sway(), "--x2": sway(), "--x3": sway(),
          },
        };
      }),
    [count]
  );
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => <span key={p.id} className="petal" style={p.style} />)}
    </div>
  );
}
