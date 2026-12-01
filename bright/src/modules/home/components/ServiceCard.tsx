import ImageWithSkeleton from "../../../components/animationWraper/ImageWithSkeleton";
import { Link } from "react-router-dom";
import { serviceIcon, servicePath, type WebsiteService } from "../../../services/websiteServices";

interface ServiceCardProps {
  service: WebsiteService;
}

/**
 * Hover micro-interactions: card lifts with a deeper warm shadow, photo slowly zooms,
 * icon wiggles, divider turns gold and a gold bar sweeps along the bottom edge.
 */
const ServiceCard = ({ service }: ServiceCardProps) => {
  const { slug, title, description, kind, image } = service;
  const Icon = serviceIcon(kind);
  return (
  <Link className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-gold" to={servicePath(slug)}>
  <article className="group relative h-full overflow-hidden rounded-[14px] bg-[#fffbf5] shadow-[0_1px_2px_rgba(120,85,30,0.06),0_6px_16px_-6px_rgba(120,85,30,0.16)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_2px_4px_rgba(120,85,30,0.08),0_18px_34px_-10px_rgba(120,85,30,0.3)] motion-reduce:hover:translate-y-0">
    {image && <ImageWithSkeleton
      src={image}
      alt={title}
      loading="lazy"
      wrapperClassName="aspect-[5/2] bg-[#efe3cf]"
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:group-hover:scale-100"
    />}
    <div className="flex items-center gap-3.5 py-4 pl-5 pr-3">
      <span className="grid w-8 shrink-0 place-items-center">
        <Icon className="text-[28px] text-[#e9a23b] group-hover:motion-safe:animate-wiggle" strokeWidth={1.6} aria-hidden />
      </span>
      <span className="h-10 w-px shrink-0 bg-[#ead9bd] transition-colors duration-300 group-hover:bg-gold" aria-hidden />
      <div className="min-w-0">
        <h3 className="text-[17.5px] font-bold leading-tight text-ink">{title}</h3>
        <p className="mt-1 text-[13px] leading-[1.5] text-[#4b4b52]">{description}</p>
      </div>
    </div>
    <span
      className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-gold to-[#f7c873] transition-transform duration-500 ease-out group-hover:scale-x-100"
      aria-hidden
    />
  </article>
  </Link>
  );
};

export default ServiceCard;
