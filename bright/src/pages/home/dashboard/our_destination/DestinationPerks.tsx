import { destinationPerks } from "../../../../data/home";

/** Row of 4 gold-icon perks separated by thin vertical rules. */
const DestinationPerks = () => (
  <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
    {destinationPerks.map(({ title, description, icon: Icon }, i) => (
      <li key={title} className={`flex items-center gap-3.5 lg:justify-center lg:px-4 ${i ? "lg:border-l lg:border-[#e6dccb]" : ""}`}>
        <Icon className="shrink-0 text-[30px] text-[#e9a23b]" strokeWidth={1.6} aria-hidden />
        <div>
          <h3 className="text-[14px] font-semibold text-ink">{title}</h3>
          <p className="mt-0.5 text-[12px] text-[#5f5f66]">{description}</p>
        </div>
      </li>
    ))}
  </ul>
);

export default DestinationPerks;
