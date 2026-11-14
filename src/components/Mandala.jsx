import { useMemo } from "react";

const RINGS = [
  { n: 8, r: 30, len: 28, w: 12 },
  { n: 16, r: 62, len: 34, w: 12 },
  { n: 24, r: 100, len: 40, w: 11 },
  { n: 32, r: 145, len: 44, w: 10 },
  { n: 48, r: 185, len: 16, w: 6 },
];

export default function Mandala({ className }) {
  const shapes = useMemo(() => {
    const out = [];
    RINGS.forEach(({ n, r, len, w }, ri) => {
      const d = `M0 ${-r} C ${w} ${-r - len * 0.35}, ${w * 0.6} ${-r - len * 0.8}, 0 ${-r - len} C ${-w * 0.6} ${-r - len * 0.8}, ${-w} ${-r - len * 0.35}, 0 ${-r}Z`;
      for (let i = 0; i < n; i++) out.push(<path key={`p${ri}-${i}`} d={d} transform={`rotate(${(i * 360) / n})`} />);
      out.push(<circle key={`c${ri}`} r={r} />);
    });
    for (let i = 0; i < 48; i++)
      out.push(<circle key={`d${i}`} cy={-196} r={2.2} fill="currentColor" transform={`rotate(${i * 7.5 + 3.75})`} />);
    return out;
  }, []);

  return (
    <svg className={className} viewBox="-200 -200 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4">{shapes}</g>
    </svg>
  );
}
