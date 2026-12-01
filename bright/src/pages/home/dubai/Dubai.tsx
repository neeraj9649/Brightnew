import { Helmet } from "react-helmet-async";

import { aboutDubai, dubaiCta, dubaiHero, featuredPackages, topExperiences } from "../../../data/dubai";
import LocationStories from "../dashboard/stories/LocationStories";
import AboutDestination from "../destination/aboutDestination/AboutDestination";
import DestinationHeader from "../destination/destinationHeader/DestinationHeader";
import FeaturedPackages from "../destination/featuredPackages/FeaturedPackages";
import PlanTripCta from "../destination/planTripCta/PlanTripCta";
import TopExperiences from "../destination/topExperiences/TopExperiences";

/** Dubai destination page: shared destination sections fed with Dubai data. */
const Dubai = () => (
  <>
    <Helmet>
      <title>Dubai Holidays — Bright Wings Travel & Tourism</title>
      <meta
        name="description"
        content="Discover Dubai with Bright Wings: iconic landmarks, desert adventures, luxury shopping and family attractions, planned around you."
      />
    </Helmet>
    <DestinationHeader hero={dubaiHero} />
    <AboutDestination about={aboutDubai} destination="Dubai" />
    <TopExperiences data={topExperiences} destination="Dubai" />
    <FeaturedPackages data={featuredPackages} destination="Dubai" />
    <LocationStories location="Dubai" />
    <PlanTripCta data={dubaiCta} />
  </>
);

export default Dubai;
