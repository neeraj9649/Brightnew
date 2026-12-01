import Eyebrow from "../../../../components/common/Eyebrow";
import Reveal from "../../../../components/common/Reveal";
import DestinationCard from "./DestinationCard";
import DestinationPerks from "./DestinationPerks";
import { destinations, destinationsContent } from "../../../../data/home";

const Ourdestination = () => (
  <section id="destinations" className="scroll-mt-20 bg-[#fcf8f2] py-14 sm:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <Reveal className="text-center">
        <Eyebrow>{destinationsContent.eyebrow}</Eyebrow>
        <h2 className="mt-2 font-heading text-[28px] leading-tight text-ink sm:text-[34px] lg:text-[38px]">
          {destinationsContent.title}
        </h2>
        <p className="mx-auto mt-3 max-w-[780px] text-[14.5px] leading-[1.6] text-[#55555c]">{destinationsContent.description}</p>
      </Reveal>

      <div className="mt-9 grid gap-4 lg:grid-cols-3">
        {destinations.map((d, i) => (
          <Reveal key={d.id} className="flex" delay={i * 0.1}>
            <DestinationCard destination={d} />
          </Reveal>
        ))}
      </div>

      <DestinationPerks />
    </div>
  </section>
);

export default Ourdestination;
