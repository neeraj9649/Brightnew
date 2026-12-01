import { LuArrowRight } from "react-icons/lu";

import LinkButton from "../../../components/common/LinkButton";
import Reveal from "../../../components/common/Reveal";

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  description: string;
  cta: { label: string; to: string };
}

/** "—— EYEBROW / Title / blurb" on the left, outline pill CTA on the right. Shared by the destination listing sections. */
const SectionHead = ({ eyebrow, title, description, cta }: SectionHeadProps) => (
  <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#e9962a]">
        <span className="h-[2px] w-6 rounded-full bg-[#f0b85a]" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-1 font-display text-[28px] font-bold leading-tight tracking-[-0.01em] text-ink sm:text-[34px]">{title}</h2>
      <p className="mt-1 text-[14px] text-[#3f4150]">{description}</p>
    </div>
    <LinkButton
      to={cta.to}
      variant="glass"
      className="group shrink-0 self-start !border-ink/80 !bg-white/70 px-5 py-2.5 text-[13.5px] font-semibold !text-ink hover:!bg-ink hover:!text-white sm:self-auto sm:text-sm"
    >
      {cta.label}
      <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
    </LinkButton>
  </Reveal>
);

export default SectionHead;
