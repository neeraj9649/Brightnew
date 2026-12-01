import { Helmet } from "react-helmet-async";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useWebsiteServices, type WebsiteService } from "../../services/websiteServices";
import { HeroSection } from "../../modules/home";
import Ourservices from "./dashboard/ourservices/Ourservices";
import TravelersTrust from "./dashboard/travelersTrust/TravelersTrust";
import WhyChoose from "./dashboard/whyChoose/WhyChoose";
import Ourdestination from "./dashboard/our_destination/Ourdestination";
import FeaturedExperiences from "./dashboard/featured_experiences/FeaturedExperiences";
import TravellersStories from "./dashboard/stories/TravellersStories";
import NextJourney from "./dashboard/nextJourney/NextJourney";

const SERVICES_ID = "services";

/** Home page: composes the home-module sections in order. */
const Home = () => {
  const { hash } = useLocation();
  const { data: services = [] } = useWebsiteServices<WebsiteService[]>("");
  const hasServices = services.length > 0;
  const scrollTarget = hash === "#stories" ? "stories" : hash === "#services" && hasServices ? SERVICES_ID : null;

  useEffect(() => {
    if (!scrollTarget) return;
    const frame = requestAnimationFrame(() => document.getElementById(scrollTarget)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [scrollTarget]);

  return (
    <>
      <Helmet>
        <title>Bright Wings — Dubai & Thailand Holidays</title>
        <meta
          name="description"
          content="Personalized Dubai and Thailand holidays: flights, hotels, tours, airport transfers, activities and visa assistance."
        />
      </Helmet>
      <HeroSection nextSectionId={hasServices ? SERVICES_ID : "destinations"} />
      {hasServices && <Ourservices id={SERVICES_ID} services={services} />}
      <TravelersTrust />
      <WhyChoose />
      <Ourdestination />
      <FeaturedExperiences />
      <TravellersStories />
      <NextJourney />
    </>
  );
};

export default Home;
