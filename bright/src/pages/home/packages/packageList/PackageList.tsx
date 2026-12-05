import { useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LuArrowLeft, LuArrowRight, LuChevronDown, LuX } from "react-icons/lu";

import PalmLeaf from "../../../../components/common/PalmLeaf";
import { images } from "../../../../assets/images";

import { useTours, type PackageType, type TourCard } from "../../../../services/tours";
import { destinationName } from "../../../../data/destination";
import TourListStatus from "../../destination/TourListStatus";
import PackageCard from "../../destination/featuredPackages/PackageCard";

const PER_PAGE = 6;
const days = (p: TourCard) => {
  const duration = p.duration.match(/^(\d+(?:\.\d+)?)\s*(days?|d\b|hours?|hrs?|h\b|nights?|minutes?|mins?)/i);
  if (!duration) return null;
  const amount = Number(duration[1]);
  const unit = duration[2].toLowerCase()[0];
  return unit === "h" ? amount / 24 : unit === "m" ? amount / 1440 : amount;
};
const byDuration = (direction: number) => (a: TourCard, b: TourCard) => {
  const first = days(a);
  const second = days(b);
  if (first === null || second === null) return first === second ? 0 : first === null ? 1 : -1;
  return (first - second) * direction;
};
const sorters: Record<string, { label: string; fn?: (a: TourCard, b: TourCard) => number }> = {
  popularity: { label: "Popularity" }, // data order
  short: { label: "Duration: Shortest", fn: byDuration(1) },
  long: { label: "Duration: Longest", fn: byDuration(-1) },
  name: { label: "Name: A–Z", fn: (a, b) => a.title.localeCompare(b.title) },
};

const filterLabel = "relative inline-flex items-center rounded-full border border-[#e3d6c1] bg-white text-[13px] text-ink shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-gold/60 hover:shadow-md";
const filterSelect = "min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2 pl-1.5 pr-9 font-semibold outline-none";

const pageBtn =
  "grid h-10 w-10 cursor-pointer place-items-center rounded-full text-[14px] font-semibold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-40";
const idleBtn = "bg-white text-ink shadow-[0_6px_16px_-8px_rgba(11,31,58,0.35)] hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-8px_rgba(11,31,58,0.45)] disabled:hover:translate-y-0";
const leaf = "absolute bottom-0 h-24 w-24 motion-safe:animate-sway sm:h-36 sm:w-36";
// cream-backed skyline art: feather all edges so no rectangle shows over the dunes
const art =
  "absolute bottom-5 w-44 mix-blend-multiply [mask-image:radial-gradient(ellipse_60%_70%_at_50%_65%,black_30%,transparent_95%)] sm:w-64 lg:w-72";

/** Count + sort bar, package grid, pagination. State lives in the URL (?destination=&sort=&page=) so home links and back/forward work. */
const PackageList = ({ type = "holiday" }: { type?: PackageType }) => {
  const top = useRef<HTMLDivElement>(null);
  const [params, setParams] = useSearchParams();

  const destination = destinationName(params.get("destination") ?? "");
  const dest = destination.toLowerCase();
  const showLocations = type === "individual";
  const sortKey = params.get("sort") ?? "popularity";
  const sort = sorters[sortKey] ?? sorters.popularity;

  const { result, retry } = useTours(type, { location: showLocations ? undefined : dest });
  const catalogue = result.status === "ready" ? result.data : [];
  const locations = new Map<string, string>();
  if (showLocations) {
    for (const tour of catalogue) {
      const name = tour.location.trim();
      if (name) locations.set(name.toLowerCase(), name);
    }
    if (dest && !locations.has(dest)) locations.set(dest, destination);
  }
  const filtered = showLocations && dest
    ? catalogue.filter((tour) => tour.location.trim().toLowerCase() === dest)
    : catalogue;
  const label = type === "holiday" ? "Holiday Packages" : "Experiences";
  const basePath = type === "holiday" ? "/packages" : "/experiences";
  const list = sort.fn ? [...filtered].sort(sort.fn) : filtered;
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(params.get("page")) || 1));
  const shown = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next, { preventScrollReset: true });
  };
  const goTo = (n: number) => {
    update({ page: n > 1 ? String(n) : null });
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative isolate overflow-hidden bg-cream pb-40 pt-10 sm:pb-48 sm:pt-12">
      <div ref={top} className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="flex flex-wrap items-center gap-2 text-[15px] font-bold text-ink sm:text-[17px]">
            {result.status === "ready" ? `${list.length} ${label} Found` : label}
            {dest && !showLocations && (
              <Link
                to={basePath}
                className="group inline-flex items-center gap-1 rounded-full bg-navy px-3 py-1 text-[12px] font-semibold capitalize text-white transition-colors hover:bg-ink"
              >
                {dest}
                <LuX className="transition-transform duration-200 group-hover:rotate-90" aria-hidden />
                <span className="sr-only">(clear filter)</span>
              </Link>
            )}
          </p>
          <div className="ml-auto flex min-w-0 flex-wrap items-center justify-end gap-3">
            {showLocations && (
              <label className={filterLabel + " max-w-full"}>
                <span className="pl-4 text-[#4d4d57]">Location:</span>
                <select
                  value={dest || ""}
                  onChange={(e) => update({ destination: e.target.value || null, page: null })}
                  className={filterSelect}
                  disabled={result.status !== "ready"}
                >
                  <option value="">All Locations</option>
                  {[...locations.entries()].sort((a, b) => a[1].localeCompare(b[1])).map(([key, name]) => (
                    <option key={key} value={key}>{name}</option>
                  ))}
                </select>
                <LuChevronDown className="pointer-events-none absolute right-3.5" aria-hidden />
              </label>
            )}
            <label className={filterLabel}>
              <span className="pl-4 text-[#4d4d57]">Sort By:</span>
              <select
                value={sortKey in sorters ? sortKey : "popularity"}
                onChange={(e) => update({ sort: e.target.value === "popularity" ? null : e.target.value, page: null })}
                className={filterSelect}
              >
                {Object.entries(sorters).map(([k, { label }]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
              <LuChevronDown className="pointer-events-none absolute right-3.5" aria-hidden />
            </label>
          </div>
        </div>

        {/* key re-mounts the grid so cards re-animate on sort/page change */}
        {shown.length > 0 ? <ul key={`${dest}-${sortKey}-${page}`} className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} showBadge />
          ))}
        </ul> : <TourListStatus status={result.status} retry={retry} empty={showLocations && dest ? "No experiences are available for this location." : `No ${label.toLowerCase()} are currently available.`} />}

        {pages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
            <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => goTo(page - 1)} className={`${pageBtn} ${idleBtn} group/arrow`}>
              <LuArrowLeft className="transition-transform duration-200 group-hover/arrow:-translate-x-0.5" aria-hidden />
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === page ? "page" : undefined}
                onClick={() => goTo(n)}
                className={`${pageBtn} ${n === page ? "scale-105 bg-[#e8761e] text-white shadow-[0_8px_18px_-6px_rgba(232,118,30,0.6)]" : idleBtn}`}
              >
                {n}
              </button>
            ))}
            <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => goTo(page + 1)} className={`${pageBtn} ${idleBtn} group/arrow`}>
              <LuArrowRight className="transition-transform duration-200 group-hover/arrow:translate-x-0.5" aria-hidden />
            </button>
          </nav>
        )}
      </div>

      {/* Bottom scenery: sand dunes, Dubai skyline left, Thai temple right, palms at both corners */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 sm:h-48" aria-hidden>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-24 w-full sm:h-28">
          <path d="M0 70 C 240 30, 420 30, 640 62 S 1040 96, 1440 50 V120 H0 Z" fill="#f6e9d3" />
          <path d="M0 96 C 300 70, 560 76, 820 92 S 1220 110, 1440 84 V120 H0 Z" fill="#f1dfc2" />
        </svg>
        <img src={images.decor.storiesDubai} alt="" className={`${art} left-[6%] sm:left-[9%]`} />
        <img src={images.decor.storiesThailand} alt="" className={`${art} right-[6%] sm:right-[9%]`} />
        {/* one frond per corner; sway lives on the wrapper so it doesn't override the flip, mask fades the tip out */}
        <div className={`${leaf} left-0 origin-bottom-left [mask-image:linear-gradient(to_top_right,black_45%,transparent_92%)]`}>
          <PalmLeaf className="absolute bottom-0 left-0 w-full" style={{ transform: "scaleY(-1) rotate(-4deg)" }} />
        </div>
        <div className={`${leaf} right-0 origin-bottom-right opacity-50 [animation-delay:-3s] [mask-image:linear-gradient(to_top_left,black_45%,transparent_92%)]`}>
          <PalmLeaf className="absolute bottom-0 right-0 w-full" style={{ transform: "scale(-1,-1) rotate(-4deg)" }} />
        </div>
      </div>
    </section>
  );
};

export default PackageList;
