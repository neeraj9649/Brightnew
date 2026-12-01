import Reveal from "../../../../components/common/Reveal";
import { aboutPillars, aboutStory } from "../../../../data/about";
import StoryCollage from "./StoryCollage";

const OurStory = () => {
  const { eyebrow, titleLine1, titleLine2, description, imageDubai, imageThailand } = aboutStory;

  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-20">
      {/* warm light from the top-right, like late-afternoon sun on paper */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(242,166,52,0.08),transparent_55%)]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <StoryCollage dubai={imageDubai} thailand={imageThailand} />

          <Reveal delay={0.1}>
            <p className="flex items-center gap-3 text-[15px] font-semibold text-[#e9962a] sm:text-lg">
              <span className="h-[2px] w-7 rounded-full bg-[#f0b85a]" aria-hidden />
              {eyebrow}
              <span className="h-[2px] w-7 rounded-full bg-[#f0b85a]" aria-hidden />
            </p>
            <h2 className="mt-3 font-display text-[32px] font-bold leading-[1.15] tracking-[-0.01em] text-ink sm:text-[44px]">
              {titleLine1}
              <br />
              {titleLine2}
            </h2>
            <p className="mt-6 max-w-[590px] text-[15px] leading-[1.75] text-[#3f4150] sm:text-[16.5px]">{description}</p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-14 sm:mt-16">
          <ul className="grid gap-8 rounded-[22px] border border-[#efe4d2] bg-white/60 px-6 py-8 shadow-[0_18px_40px_-24px_rgba(120,85,30,0.35)] backdrop-blur-sm sm:px-10 md:grid-cols-3 md:gap-0">
            {aboutPillars.map(({ title, text, icon: Icon }) => (
              <li
                key={title}
                className="group flex cursor-default gap-5 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-[#e8dcc8]"
              >
                <Icon
                  className="mt-1 shrink-0 text-[42px] text-[#ef9a2a] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  strokeWidth={1.6}
                  aria-hidden
                />
                <div>
                  <h3 className="text-lg font-bold tracking-[-0.01em] text-ink sm:text-[20px]">
                    <span className="bg-[linear-gradient(#f2a634,#f2a634)] bg-[length:0%_2px] bg-bottom-left bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">
                      {title}
                    </span>
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-[#3f4150] sm:text-base">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default OurStory;
