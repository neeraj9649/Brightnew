import classNames from "classnames";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

const SectionHeading = ({ eyebrow, title, description, className }: SectionHeadingProps) => (
  <Reveal className={classNames("mx-auto max-w-4xl text-center", className)}>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 className="mt-1.5 font-display text-[28px] font-extrabold leading-tight tracking-[-0.01em] text-ink sm:text-[32px] lg:text-[37px]">
      {title}
    </h2>
    {description && <p className="mx-auto mt-2 max-w-[560px] text-[14px] leading-[1.6] text-[#3f3f46]">{description}</p>}
  </Reveal>
);

export default SectionHeading;
