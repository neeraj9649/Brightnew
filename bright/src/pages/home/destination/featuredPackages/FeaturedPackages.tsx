import type { DestinationListing } from "../../../../data/destination";
import { useTours } from "../../../../services/tours";
import SectionHead from "../SectionHead";
import PackageCard from "./PackageCard";

const FeaturedPackages = ({ data, destination }: { data: DestinationListing; destination: string }) => {
  const { result } = useTours("holiday", { location: destination });
  if (result.status !== "ready" || !result.data.length) return null;

  const items = [...result.data]
    .sort((first, second) => Number(!!second.is_featured) - Number(!!first.is_featured))
    .slice(0, 3);
  return (
    <section className="bg-cream pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead {...data} />
        <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((pkg, i) => <PackageCard key={pkg.id} pkg={pkg} index={i} showBadge />)}
        </ul>
      </div>
    </section>
  );
};

export default FeaturedPackages;
