import SectionHeading from "../../../../components/common/SectionHeading";
import Reveal from "../../../../components/common/Reveal";
import PalmLeaf from "../../../../components/common/PalmLeaf";
import { ServiceCard } from "../../../../modules/home";
import { servicesContent } from "../../../../data/home";
import { type WebsiteService } from "../../../../services/websiteServices";
import { images } from "../../../../assets/images";

interface OurservicesProps {
  id?: string;
  services: WebsiteService[];
}

// Corner decor: your PNG if set in images.decor, otherwise the built-in SVG frond. Both sway gently.
const leafBase = "pointer-events-none absolute top-0 origin-top-left motion-safe:animate-sway";

const Ourservices = ({ id = "services", services }: OurservicesProps) => (
  <section id={id} className="relative scroll-mt-20 overflow-hidden bg-cream pb-14 pt-8 sm:pb-16">
    {images.decor.palmLeft ? (
      <img src={images.decor.palmLeft} alt="" aria-hidden className={`${leafBase} left-0 w-32 sm:w-44`} />
    ) : (
      <>
        {/* two overlapping fronds for a fuller cluster */}
        <PalmLeaf className={`${leafBase} -left-10 -top-6 w-26 rotate-[-18deg] opacity-40 [animation-delay:-2s] sm:w-34`} />
        <PalmLeaf className={`${leafBase} -left-6 -top-10 w-26 rotate-[8deg] opacity-90 sm:w-38`} />
      </>
    )}
    {images.decor.palmRight ? (
      <img src={images.decor.palmRight} alt="" aria-hidden className={`${leafBase} right-0 w-24 [animation-delay:-3s] sm:w-36`} />
    ) : (
      <div className="pointer-events-none absolute -right-8 -top-10 w-28 -scale-x-100 opacity-40 blur-[1.5px] sm:w-40">
        <PalmLeaf className="w-full origin-top-left motion-safe:animate-sway [animation-delay:-3s]" />
      </div>
    )}

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
      <SectionHeading {...servicesContent} />

      <div className="mt-7 grid gap-x-3.5 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={(i % 3) * 0.08} className="h-full">
            <ServiceCard service={service} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
  );

export default Ourservices;
