import { motion, useReducedMotion } from "motion/react";

// Organic shapes; each gold arc reuses its photo's radius so the curve hugs the edge.
const DUBAI_SHAPE = "rounded-[48%_40%_24%_42%/42%_44%_26%_40%]";
const THAI_SHAPE = "rounded-[26%_34%_40%_22%/18%_24%_34%_26%]";

interface StoryCollageProps {
  dubai: string;
  thailand: string;
}

/** Dubai blob + tilted Thailand card, each traced by a hand-drawn-feeling gold arc. */
const StoryCollage = ({ dubai, thailand }: StoryCollageProps) => {
  const reduce = useReducedMotion();
  const enter = (delay: number, x: number, rotate: number) => ({
    initial: reduce ? false : { opacity: 0, x, rotate: rotate - 3 },
    whileInView: { opacity: 1, x: 0, rotate },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="relative mx-auto aspect-[640/470] w-full max-w-[600px]">
      {/* Dubai */}
      <motion.div {...enter(0, -30, -2)} className="group absolute left-0 top-[6%] h-[88%] w-[62%]">
        <div className={`absolute -inset-2.5 ${DUBAI_SHAPE} border-l-[3px] border-t-[3px] border-[#f0b85a]`} aria-hidden />
        <div className={`relative h-full w-full overflow-hidden ${DUBAI_SHAPE} shadow-[0_22px_40px_-18px_rgba(11,31,58,0.45)]`}>
          <img
            src={dubai}
            alt="Burj Khalifa and the Dubai skyline at sunset"
            loading="lazy"
            className="h-full w-full object-cover object-[47%_center] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
        </div>
      </motion.div>

      {/* Thailand: cream ring separates it from Dubai where they overlap */}
      <motion.div {...enter(0.15, 30, 5)} className="group absolute right-[2%] top-[4%] h-[90%] w-[44%]">
        <div className={`absolute -inset-2.5 ${THAI_SHAPE} border-b-[3px] border-r-[3px] border-[#f0b85a]`} aria-hidden />
        <div className={`relative h-full w-full overflow-hidden ${THAI_SHAPE} ring-[5px] ring-cream shadow-[0_22px_40px_-18px_rgba(11,31,58,0.45)]`}>
          <img
            src={thailand}
            alt="Golden temple spires in Bangkok, Thailand"
            loading="lazy"
            className="h-full w-full scale-110 object-cover object-[36%_center] transition-transform duration-[1.2s] ease-out group-hover:scale-[1.16]"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default StoryCollage;
