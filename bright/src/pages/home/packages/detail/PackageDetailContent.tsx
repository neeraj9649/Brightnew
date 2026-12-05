import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import {
  LuArrowRight, LuCalendarDays, LuCamera, LuCheck, LuCircleHelp,
  LuCompass, LuHotel, LuImage, LuMapPin, LuTag, LuUsers,
} from "react-icons/lu";
import DetailedEnquiry from "../../../../components/common/DetailedEnquiry";
import ImageGallery from "../../../../components/ImageGallery";
import SkylineStrip from "../../../../components/common/SkylineStrip";
import type { TourDetail } from "../../../../services/tours";
import LocationStories from "../../dashboard/stories/LocationStories";

// React 18 forwards the lowercase form of this HTML attribute.
const highImagePriority = { fetchpriority: "high" };
const lowImagePriority = { fetchpriority: "low" };
const tabs = [
  { id: "overview", label: "Overview", icon: LuCompass },
  { id: "hotels", label: "Hotels", icon: LuHotel },
  { id: "travel-info", label: "Travel Info", icon: LuMapPin },
  { id: "activities", label: "Activities", icon: LuCamera },
  { id: "faqs", label: "FAQs", icon: LuCircleHelp },
];

function DetailPage({ detail }: { detail: TourDetail }) {
  const { summary, hero_image, audience, hotels, activities, travel_info } = detail.presentation;
  const title = detail.headline || detail.title;
  const hero = hero_image || detail.card_image;
  const hasOverview = Boolean(detail.overview || detail.highlights.length);
  const availableTabs = tabs.filter(({ id }) => ({
    overview: hasOverview, hotels: hotels.length, "travel-info": travel_info.length,
    activities: activities.length, faqs: detail.faqs.length,
  })[id]);
  const heroPhotos = detail.slider_images.map((src, index) => ({ src, alt: `${detail.title} photo ${index + 1}` }));
  const activityPhotos = activities.filter(({ image }) => image).map(({ image, title }) => ({ src: image, alt: title, caption: title }));
  const galleryImages = [...heroPhotos, ...activityPhotos];
  const spotlight = activityPhotos[0];
  const [photo, setPhoto] = useState<number | null>(null);
  const closeGallery = useCallback(() => setPhoto(null), []);
  const [activeTab, setActiveTab] = useState(() => availableTabs.find(({ id }) => `#${id}` === window.location.hash)?.id ?? availableTabs[0]?.id);
  useEffect(() => {
    const target = tabs.find(({ id }) => `#${id}` === window.location.hash)?.id;
    if (target) document.getElementById(target)?.scrollIntoView();
  }, []);

  return (
    <div className="pd">
      <Helmet><title>{title} | Bright Wings Travel</title>{summary && <meta name="description" content={summary} />}</Helmet>
      <section className="pd-hero">
        {hero && <img className="pd-hero-image" src={hero} alt="" loading="eager" {...highImagePriority} />}
        <div className={`pd-wrap pd-hero-grid${heroPhotos.length ? "" : " pd-hero-single"}`}>
          <div>
            {detail.location && <p className="pd-location">{[detail.city, detail.location].filter(Boolean).join(", ")} <LuMapPin aria-hidden /></p>}
            <h1>{title}</h1>
            {summary && <p className="pd-intro">{summary}</p>}
            {(detail.duration || audience || detail.activity_type) && <ul className="pd-facts">
              {detail.duration && <li><LuCalendarDays aria-hidden />{detail.duration}</li>}
              {audience && <li><LuUsers aria-hidden />{audience}</li>}
              {detail.activity_type && <li><LuTag aria-hidden />{detail.activity_type}</li>}
            </ul>}
            <div className="pd-actions">
              <a className="pd-button pd-gold" href="#package-enquiry">Enquire Now <LuArrowRight aria-hidden /></a>
            </div>
          </div>
          {heroPhotos.length > 0 && <div className="pd-gallery" data-photo-count={Math.min(heroPhotos.length, 4)} aria-label="Package photos">
            {heroPhotos.slice(0, 4).map(({ src, alt }, i) => {
              const more = i === 3 && heroPhotos.length > 4;
              return (
                <button className={more ? "pd-more" : i === 0 ? "pd-cover-photo" : undefined} type="button" key={i}
                  aria-label={more ? "View more photos" : `View ${alt}`} onClick={() => setPhoto(i)}>
                  <img src={src} alt="" loading={i === 0 ? "eager" : "lazy"} decoding="async" {...(i > 0 ? lowImagePriority : {})} />
                  {more && <span><strong>+{heroPhotos.length - 3}</strong> More Photos</span>}
                </button>
              );
            })}
          </div>}
        </div>
      </section>

      {availableTabs.length > 0 && <nav className="pd-tabs" aria-label="Package sections">
        <div className="pd-wrap" style={{ gridTemplateColumns: `repeat(${availableTabs.length}, minmax(0, 1fr))` }}>{availableTabs.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#${id}`} aria-current={activeTab === id ? "location" : undefined} onClick={() => setActiveTab(id)}><Icon aria-hidden />{label}</a>
        ))}</div>
      </nav>}

      <div className="pd-wrap pd-body">
        <div className="pd-main">
          {hasOverview && <section className="pd-panel pd-overview" id="overview">
            <h2>Package Overview</h2>
            {spotlight && <div className="pd-spotlight">
              <img src={spotlight.src} alt="" loading="lazy" decoding="async" {...lowImagePriority} />
              <div><h3>{spotlight.alt}</h3><button type="button" className="pd-button pd-save" onClick={() => setPhoto(heroPhotos.length)}><LuImage aria-hidden />View Photos</button></div>
            </div>}
            {detail.overview && <p className="pd-overview-copy">{detail.overview}</p>}
            {detail.highlights.length > 0 && (
              <div className="pd-highlights">
                <h3 id="package-highlights">Highlights</h3>
                <ul aria-labelledby="package-highlights">
                  {detail.highlights.map((label, index) => (
                    <li key={index}>
                      <span className="pd-highlight-icon"><LuCheck aria-hidden /></span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>}
          {(hotels.length > 0 || travel_info.length > 0) && <div className={`pd-info-grid${hotels.length && travel_info.length ? "" : " pd-info-single"}`}>
            {hotels.length > 0 && <section id="hotels" className="pd-panel">
              <h2>Hotels <small>(Indicative)</small></h2>
              <div className="pd-hotels">{hotels.map(({ title, text, image }, index) => (
                <article key={index}>{image && <img src={image} alt="" loading="lazy" decoding="async" {...lowImagePriority} />}<h3>{title}</h3>{text && <p>{text}</p>}</article>
              ))}</div>
            </section>}
            {travel_info.length > 0 && <section id="travel-info" className="pd-panel">
              <h2>Travel Information</h2>
              <dl>{travel_info.map(({ label, value }, index) => <div key={index}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </section>}
          </div>}
          {activities.length > 0 && <section id="activities" className="pd-panel pd-activities" aria-labelledby="package-activities">
            <h2 id="package-activities">Activities</h2>
            <div className="pd-activity-cards">
              {activities.map(({ image, title, text }, index) => (
                <article key={index}>
                  {image ? (
                    <button type="button" onClick={() => setPhoto(heroPhotos.length + activityPhotos.findIndex((item) => item.src === image && item.alt === title))} aria-label={`View photos of ${title}`}>
                      <span className="pd-activity-photo">
                        <img src={image} alt="" loading="lazy" decoding="async" {...lowImagePriority} />
                        <span className="pd-activity-arrow"><LuArrowRight aria-hidden /></span>
                      </span>
                      <span className="pd-activity-copy">
                        <span className="pd-activity-title">{title}</span>
                        {text && <span>{text}</span>}
                      </span>
                    </button>
                  ) : <div className="pd-activity-copy"><h3 className="pd-activity-title">{title}</h3>{text && <p>{text}</p>}</div>}
                </article>
              ))}
            </div>
          </section>}
          {detail.faqs.length > 0 && <section id="faqs" className="pd-panel pd-faq">
            <h2>FAQs</h2>
            {detail.faqs.map(({ question, answer }, index) => (
              <details key={index}>
                <summary>{question}</summary>
                <div className="pd-faq-answer"><p>{answer}</p></div>
              </details>
            ))}
          </section>}
        </div>
        <aside className="pd-sidebar">
          <DetailedEnquiry key={detail.id} title={detail.title} subject={{ kind: "tour", tour_id: detail.id }} />
          {detail.location && <LocationStories location={detail.location} compact />}
        </aside>
      </div>

      <section className="pd-bottom">
        <div className="pd-wrap pd-banner">
          {hero && <img className="pd-banner-image" src={hero} alt="" loading="lazy" decoding="async" {...lowImagePriority} />}
          <div><h2>{detail.location ? `Ready to experience ${detail.location}?` : "Ready to plan your trip?"}</h2><p>Let our travel experts plan this package for you.</p></div>
          <a className="pd-button pd-gold" href="#package-enquiry">Enquire Now <LuArrowRight aria-hidden /></a>
        </div>
        <SkylineStrip animated />
      </section>

      <ImageGallery images={galleryImages} open={photo !== null} initialIndex={photo ?? 0} onClose={closeGallery} />
    </div>
  );
}

export default function PackageDetailContent({ detail, loadingFallback }: { detail: TourDetail | null; loadingFallback: ReactNode }) {
  return detail ? <DetailPage detail={detail} /> : loadingFallback;
}
