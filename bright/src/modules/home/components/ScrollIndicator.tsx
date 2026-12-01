import { motion } from "motion/react";
import { LuChevronDown } from "react-icons/lu";

interface ScrollIndicatorProps {
  targetId: string;
}

const ScrollIndicator = ({ targetId }: ScrollIndicatorProps) => (
  <a
    href={`#${targetId}`}
    onClick={(e) => {
      e.preventDefault();
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }}
    className="flex flex-col items-center gap-2 text-white/80 transition-colors hover:text-white"
  >
    <span className="flex h-9 w-5 justify-center rounded-full border-2 border-current pt-1.5">
      <motion.span
        className="h-2 w-1 rounded-full bg-current"
        animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </span>
    <span className="text-[10px] uppercase tracking-[0.3em]">Scroll to explore</span>
    <LuChevronDown className="-mt-1" aria-hidden />
  </a>
);

export default ScrollIndicator;
