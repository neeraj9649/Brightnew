import PalmLeaf from "./PalmLeaf";

export const SAND = "#e9cf9f";

// Dubai: towers, Burj Khalifa, Burj Al Arab. viewBox 0 0 560 160, ground at y=160.
export const DUBAI = [
  "M150 160V118h16v42z", "M170 160V96h12l2-8 2 8h8v64z", "M198 160V108h18v52z",
  "M220 160V74h6V62h4v12h6v86z", "M240 160V112h20v48z",
  // Burj Khalifa (stepped spire)
  "M268 160l3-42h6l2-34h4l2-30h3l2-46 2 46h3l2 30h4l2 34h6l3 42z",
  "M318 160V100h14v60z", "M336 160V84l8-10 8 10v76z", "M356 160V114h22v46z",
  "M382 160V92h10v-8h4v8h10v68z", "M410 160V122h18v38z",
  // Burj Al Arab sail
  "M450 160l2-96h4c22 22 34 58 34 96z", "M448 66h4v-14h-4z",
  "M498 160V126h16v34z",
].join("");

// Thailand: chedis (bell stupas) and a tiered temple. viewBox 0 0 560 160.
const chedi = (x: number, s: number) => {
  const b = (n: number) => (x + n * s).toFixed(1);
  const y = (n: number) => (160 - n * s).toFixed(1);
  return `M${b(-26)} 160V${y(14)}H${b(26)}V160Z M${b(-22)} ${y(14)}Q${b(0)} ${y(70)} ${b(22)} ${y(14)}Z M${b(-5)} ${y(48)}L${b(0)} ${y(120)}L${b(5)} ${y(48)}Z`;
};
export const THAI = [
  chedi(90, 0.7), chedi(170, 0.9),
  // tiered temple roof
  "M210 160v-32h110v32z", "M200 130l65-34 65 34z", "M222 104l43-24 43 24z", "M261 82l4-36 4 36z",
  chedi(370, 1.25), chedi(455, 0.85), chedi(520, 0.6),
].join("");

/** Palm crown silhouette: fronds fanned from one point, on a short curved trunk. */
const PalmCrown = ({ className }: { className: string }) => (
  <div className={`pointer-events-none absolute ${className}`} aria-hidden>
    <svg viewBox="0 0 40 120" className="absolute left-[-6px] top-0 h-[150%] w-10">
      <path d="M20 0C14 40 26 80 18 120h8C34 80 22 40 26 0z" fill={SAND} />
    </svg>
    {[-170, -130, -95, -55, -20, 15].map((r) => (
      <PalmLeaf key={r} color={SAND} className="absolute left-0 top-0 w-32 origin-top-left" style={{ transform: `rotate(${r}deg)` }} />
    ))}
  </div>
);

/**
 * Full-width decorative footer for a section: sand dunes, Dubai skyline (left),
 * Thai temples (right) and palm crowns at both edges, fading up into the background.
 */
const SkylineStrip = ({ animated = false }: { animated?: boolean }) => (
  <div
    className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] overflow-x-clip opacity-65 [mask-image:linear-gradient(to_top,black_45%,transparent)]"
    aria-hidden
  >
    <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <path d="M0 150V138C240 132 420 142 720 136S1200 130 1440 136V150z" fill="#f3e1bf" />
    </svg>
    <svg viewBox="0 0 560 160" className="absolute bottom-0 left-[4%] h-[120px] w-auto" fill={SAND}>
      <path d={DUBAI} />
    </svg>
    <svg viewBox="0 0 560 160" className="absolute bottom-0 right-[6%] h-[110px] w-auto" fill={SAND}>
      <path d={THAI} />
    </svg>
    <PalmCrown className={`bottom-6 left-6 ${animated ? "motion-safe:animate-sway" : ""}`} />
    <PalmCrown className={`bottom-4 right-10 scale-x-[-1] ${animated ? "motion-safe:animate-sway [animation-delay:-3s]" : ""}`} />
  </div>
);

export default SkylineStrip;
