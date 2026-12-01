import { useState, type MouseEvent, type ReactNode } from "react";
import classNames from "classnames";
import { v4 as uuid } from "uuid";

interface Wave { id: string; x: number; y: number; size: number }

const ClickWave = ({ children, className }: { children: ReactNode; className?: string }) => {
  const [waves, setWaves] = useState<Wave[]>([]);

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const wave = { id: uuid(), x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2, size };
    setWaves((prev) => [...prev, wave]);
    setTimeout(() => setWaves((prev) => prev.filter((w) => w.id !== wave.id)), 600);
  };

  return (
    <div className={classNames("relative overflow-hidden", className)} onClick={handleClick}>
      {children}
      {waves.map((w) => (
        <span
          key={w.id}
          className="pointer-events-none absolute animate-ping rounded-full bg-white/40"
          style={{ left: w.x, top: w.y, width: w.size, height: w.size, animationIterationCount: 1 }}
        />
      ))}
    </div>
  );
};

export default ClickWave;
