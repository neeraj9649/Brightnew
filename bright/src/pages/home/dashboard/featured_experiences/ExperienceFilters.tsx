import { motion } from "motion/react";
import { LuBuilding2, LuLandmark, LuLayoutGrid, LuTreePalm } from "react-icons/lu";

export type ExperienceFilter = "all" | "dubai" | "thailand" | "rajasthan";

const FILTERS = [
  { value: "all", label: "All Experiences", icon: LuLayoutGrid },
  { value: "dubai", label: "Dubai Experiences", icon: LuBuilding2 },
  { value: "thailand", label: "Thailand Experiences", icon: LuTreePalm },
  { value: "rajasthan", label: "Rajasthan Experiences", icon: LuLandmark },
] as const;

interface ExperienceFiltersProps {
  value: ExperienceFilter;
  onChange: (value: ExperienceFilter) => void;
}

/** Pill tabs; the navy fill slides between tabs (shared layoutId). */
const ExperienceFilters = ({ value, onChange }: ExperienceFiltersProps) => (
  <div role="tablist" aria-label="Filter experiences" className="flex flex-wrap gap-3">
    {FILTERS.map(({ value: v, label, icon: Icon }) => {
      const active = v === value;
      return (
        <button
          key={v}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(v)}
          className={`relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border-[1.5px] px-5 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
            active ? "border-ink text-white" : "border-[#d9d4ca] bg-white/60 text-ink hover:border-ink/50"
          }`}
        >
          {active && (
            <motion.span
              layoutId="experience-filter-pill"
              className="absolute inset-0 -z-0 rounded-full bg-ink shadow-[0_8px_18px_-8px_rgba(28,38,84,0.7)]"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          <Icon className={`relative text-[18px] ${active ? "text-white" : "text-gold"}`} strokeWidth={1.7} aria-hidden />
          <span className="relative">{label}</span>
        </button>
      );
    })}
  </div>
);

export default ExperienceFilters;
