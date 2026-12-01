import Reveal from "../../../../components/common/Reveal";
import type { GuideItem } from "../../../../data/destination";

interface TravelGuideProps {
  data: { title: string; text: string; items: GuideItem[] };
}

/** Quick-facts strip: intro on the left, six icon facts split by hairlines. */
const TravelGuide = ({ data }: TravelGuideProps) => (
  <section className="bg-cream pb-10 sm:pb-12">
    <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-6 rounded-2xl border border-[#efe4d2] bg-white/70 p-5 shadow-[0_14px_32px_-24px_rgba(120,85,30,0.4)] sm:p-6 lg:grid-cols-[1.4fr_6fr] lg:items-center">
        <div>
          <h2 className="font-display text-[22px] font-bold leading-tight text-ink">{data.title}</h2>
          <p className="mt-1.5 text-[13px] leading-[1.5] text-[#3f4150]">{data.text}</p>
        </div>
        <ul className="grid grid-cols-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {data.items.map(({ label, value, icon: Icon }) => (
            <li
              key={label}
              className="group flex cursor-default flex-col gap-1.5 px-3 lg:border-l lg:border-[#eadfcd]"
            >
              <Icon
                className="text-[26px] text-[#ef9a2a] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:animate-wiggle"
                strokeWidth={1.5}
                aria-hidden
              />
              <span className="text-[13px] font-bold leading-tight text-ink">{label}</span>
              <span className="text-[12px] leading-tight text-[#4d4d57]">{value}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  </section>
);

export default TravelGuide;
