import { useId, type CSSProperties } from "react";

// Frond geometry is computed once: leaflets laid along a quadratic stem curve.
const P0 = [8, 6];
const C = [190, 20];
const P1 = [300, 250];

const bezier = (t: number) => [
  (1 - t) ** 2 * P0[0] + 2 * (1 - t) * t * C[0] + t * t * P1[0],
  (1 - t) ** 2 * P0[1] + 2 * (1 - t) * t * C[1] + t * t * P1[1],
];
const tangentAngle = (t: number) =>
  Math.atan2(2 * (1 - t) * (C[1] - P0[1]) + 2 * t * (P1[1] - C[1]), 2 * (1 - t) * (C[0] - P0[0]) + 2 * t * (P1[0] - C[0]));

const leaflet = ([bx, by]: number[], angle: number, len: number) => {
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const w = len * 0.13;
  const tip = [bx + dx * len, by + dy * len];
  const mid = [bx + dx * len * 0.45, by + dy * len * 0.45];
  const f = (n: number) => n.toFixed(1);
  return `M${f(bx)} ${f(by)}Q${f(mid[0] - dy * w)} ${f(mid[1] + dx * w)} ${f(tip[0])} ${f(tip[1])}Q${f(mid[0] + dy * w)} ${f(mid[1] - dx * w)} ${f(bx)} ${f(by)}Z`;
};

const LEAFLETS = (() => {
  const paths: string[] = [];
  for (let t = 0.06; t <= 0.97; t += 0.045) {
    const base = bezier(t);
    const a = tangentAngle(t);
    const len = 22 + 95 * Math.sin(Math.PI * Math.min(t * 1.15, 1));
    paths.push(leaflet(base, a + 1.05, len)); // drooping (lower) side
    paths.push(leaflet(base, a - 0.85, len * 0.85)); // upper side
  }
  return paths.join("");
})();
const STEM = `M${P0.join(" ")}Q${C.join(" ")} ${P1.join(" ")}`;

interface PalmLeafProps {
  className?: string;
  /** Solid fill (e.g. sand silhouette). Omit for the natural green gradient. */
  color?: string;
  style?: CSSProperties;
}

/** Decorative palm frond (inline SVG) for section corners. */
const PalmLeaf = ({ className, color, style }: PalmLeafProps) => {
  const id = useId();
  return (
    <svg viewBox="0 0 340 330" overflow="visible" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d6b1f" />
          <stop offset="1" stopColor="#8db246" />
        </linearGradient>
      </defs>
      <path d={LEAFLETS} fill={color ?? `url(#${id})`} />
      <path d={STEM} fill="none" stroke={color ?? "#5a7d2a"} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export default PalmLeaf;
