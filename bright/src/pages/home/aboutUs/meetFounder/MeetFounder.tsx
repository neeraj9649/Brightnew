import { LuUserRound } from "react-icons/lu";

import Reveal from "../../../../components/common/Reveal";
import { aboutFounder } from "../../../../data/about";

// Soft, slightly lopsided blob; the gold arc reuses it so the curve hugs the photo.
const BLOB = "rounded-[44%_56%_46%_54%/40%_42%_58%_60%]";

const MeetFounder = () => {
  const { title, intro, name, role, image, bio } = aboutFounder;

  return (
    <section className="relative overflow-x-clip bg-cream pb-20 pt-6 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center font-display text-[32px] font-bold tracking-[-0.01em] text-ink sm:text-[44px]">{title}</h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal delay={0.05} className="group relative mx-auto w-full max-w-[440px]">
            {/* gold arc: only the left + bottom of the shifted blob show */}
            <div
              className={`absolute -inset-3 ${BLOB} -rotate-3 border-b-[3px] border-l-[3px] border-[#f0b85a] transition-transform duration-700 ease-out group-hover:-rotate-6`}
              aria-hidden
            />
            <div className={`relative aspect-[5/6] overflow-hidden ${BLOB} bg-white shadow-[0_24px_48px_-22px_rgba(11,31,58,0.45)]`}>
              <img
                src={image}
                alt={`${name}, ${role} of Bright Wings Travel & Tourism`}
                loading="lazy"
                className="h-full w-full object-cover object-[center_18%] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="max-w-[560px] text-[15px] leading-[1.7] text-[#3f4150] sm:text-[16.5px]">{intro}</p>

            <div className="group mt-8 flex gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold/10 text-[30px] text-[#ef9a2a] transition-colors duration-300 group-hover:bg-gold/20">
                <LuUserRound strokeWidth={1.6} aria-hidden />
              </span>
              <div>
                <h3 className="text-xl font-bold tracking-[-0.01em] text-ink sm:text-2xl">{name}</h3>
                <p className="mt-0.5 font-semibold text-ink/90">{role}</p>
                <span className="mt-2 block h-0.5 w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-20" aria-hidden />
                <div className="mt-4 space-y-3.5 text-[15px] leading-[1.7] text-[#3f4150] sm:text-base">
                  {bio.map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MeetFounder;
