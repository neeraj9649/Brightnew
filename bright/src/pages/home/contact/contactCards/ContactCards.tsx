import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuArrowUpRight, LuMail, LuPhoneCall } from "react-icons/lu";

import { contactChannels } from "../../../../data/contact";

const card =
  "group relative flex h-full items-start gap-4 rounded-2xl border border-[#efe4d2] bg-white p-5 shadow-[0_18px_40px_-24px_rgba(11,31,58,0.45)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-22px_rgba(11,31,58,0.5)]";
const iconWrap = "grid h-12 w-12 shrink-0 place-items-center rounded-xl text-[24px] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6";

/** Three quick contact cards overlapping the bottom of the hero. */
const ContactCards = () => {
  const reduce = useReducedMotion();
  const { call, email, whatsapp } = contactChannels;
  const enter = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay: 0.5 + 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  });
  const lines = (items: { text: string; href: string }[]): ReactNode =>
    items.map(({ text, href }) => (
      <a key={href} href={href} className="block text-[14.5px] font-medium text-[#3f4150] transition-colors hover:text-[#e9962a]">
        {text}
      </a>
    ));

  return (
    <ul className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-3">
      <motion.li {...enter(0)}>
        <div className={card}>
          <span className={`${iconWrap} bg-gold/12 text-[#ef9a2a]`}>
            <LuPhoneCall aria-hidden />
          </span>
          <div>
            <h2 className="text-[17px] font-bold text-ink">{call.title}</h2>
            <div className="mt-1">{lines(call.lines)}</div>
          </div>
        </div>
      </motion.li>
      <motion.li {...enter(1)}>
        <div className={card}>
          <span className={`${iconWrap} bg-gold/12 text-[#ef9a2a]`}>
            <LuMail aria-hidden />
          </span>
          <div className="min-w-0">
            <h2 className="text-[17px] font-bold text-ink">{email.title}</h2>
            <div className="mt-1 break-all">{lines(email.lines)}</div>
          </div>
        </div>
      </motion.li>
      <motion.li {...enter(2)}>
        <a href={whatsapp.href} target="_blank" rel="noreferrer" className={card}>
          <span className={`${iconWrap} bg-[#25d366]/12 text-[#1fa855]`}>
            <FaWhatsapp aria-hidden />
          </span>
          <div className="flex-1">
            <h2 className="text-[17px] font-bold text-ink">{whatsapp.title}</h2>
            <p className="mt-1 text-[14.5px] text-[#3f4150]">{whatsapp.text}</p>
          </div>
          <LuArrowUpRight className="shrink-0 text-[18px] text-ink/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1fa855]" aria-hidden />
        </a>
      </motion.li>
    </ul>
  );
};

export default ContactCards;
