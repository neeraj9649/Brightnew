import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { LuCalendarDays, LuCheck, LuCompass, LuHeadset, LuStar } from "react-icons/lu";

import DetailedEnquiry from "../../../components/common/DetailedEnquiry";
import { serviceIcon, useWebsiteServices, type WebsiteService } from "../../../services/websiteServices";

const offerIcons = [LuCompass, LuStar, LuCalendarDays, LuHeadset];

function ServicePage({ service }: { service: WebsiteService }) {
  const Icon = serviceIcon(service.kind);
  const { image: background, secondary_image: secondary } = service;

  return (
    <div className="bg-cream text-ink">
      <Helmet><title>{service.title} | Bright Wings Travel</title><meta name="description" content={service.description} /></Helmet>
      <section className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-navy text-white sm:min-h-[370px]">
        {background && <>
        <img src={background} alt="" {...{ fetchpriority: "high" }} className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-[#081e35]/98 via-[#081e35]/80 to-[#081e35]/15" />
        </>}
        <div className="mx-auto w-full max-w-7xl px-4 pb-12 pt-32 sm:px-6 lg:px-8">
          <h1 className="flex items-center gap-3 font-heading text-4xl leading-tight sm:text-5xl"><Icon className="shrink-0 text-gold" aria-hidden />{service.title}</h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/95 sm:text-lg">{service.description}</p>
        </div>
      </section>
      <div className="relative mx-auto grid max-w-7xl gap-7 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(270px,325px)] lg:px-8">
        <div className="grid content-start gap-7">
          {service.offers.length > 0 && <section>
            <h2 className="mb-4 text-xl font-bold">{service.kind === "activities" ? "Popular Activities" : "What We Offer"}</h2>
            <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 xl:grid-cols-4">
              {service.offers.map(({ title, description, image }, index) => {
                const OfferIcon = offerIcons[index % offerIcons.length];
                return <li key={index} className="overflow-hidden rounded-xl border border-[#eadbc6] bg-white shadow-sm transition-shadow hover:shadow-md">
                  {image && <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />}
                  <div className="p-4">
                    {!image && <OfferIcon aria-hidden className="mb-3 text-xl text-[#b47615]" />}
                    <h3 className="text-sm font-bold">{title}</h3>
                    {description && <p className="mt-2 text-sm leading-relaxed text-ink/80">{description}</p>}
                  </div>
                </li>;
              })}
            </ul>
          </section>}
          {service.benefits.length > 0 && <section className="relative isolate min-h-56 overflow-hidden rounded-2xl border border-[#eadbc6] bg-white px-5 py-6 sm:px-7">
            {secondary && <>
            <img src={secondary} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover object-right" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-white via-white/95 to-white/40" />
            </>}
            <h2 className="text-xl font-bold">Why Choose Bright Wings?</h2>
            <ul className="mt-4 grid max-w-[36rem] gap-3">
              {service.benefits.map((benefit, index) => <li key={index} className="flex gap-2 text-sm">
                <LuCheck aria-hidden className="mt-0.5 shrink-0 text-[#a86d12]" />{benefit}
              </li>)}
            </ul>
          </section>}
        </div>
        <aside className="self-start"><DetailedEnquiry key={service.slug} title={service.title} subject={{ kind: "service", service_slug: service.slug }} /></aside>
      </div>
    </div>
  );
}

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const { data, error } = useWebsiteServices<WebsiteService>(`/${encodeURIComponent(slug)}`);
  if (data) return <ServicePage key={slug} service={data} />;
  return <section className="min-h-[55vh] bg-navy text-white">
    <div className="mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 lg:px-8">
      <h1 className="font-heading text-2xl" role="status">{error ?? "Loading service…"}</h1>
      {error && <Link to="/#services" className="mt-4 inline-block underline">Back to services</Link>}
    </div>
  </section>;
}
