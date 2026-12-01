import { Helmet } from "react-helmet-async";

import {
  aboutThailand, thailandCta, thailandExperiences, thailandGuide, thailandHero, thailandPackages,
} from "../../../data/thailand";
import LocationStories from "../dashboard/stories/LocationStories";
import AboutDestination from "../destination/aboutDestination/AboutDestination";
import DestinationHeader from "../destination/destinationHeader/DestinationHeader";
import FeaturedPackages from "../destination/featuredPackages/FeaturedPackages";
import PlanTripCta from "../destination/planTripCta/PlanTripCta";
import TopExperiences from "../destination/topExperiences/TopExperiences";
import TravelGuide from "../destination/travelGuide/TravelGuide";

/** Thailand destination page: shared destination sections fed with Thailand data. */
const Thailand = () => (
  <>
    <Helmet>
      <title>Thailand Holidays — Bright Wings Travel & Tourism</title>
      <meta
        name="description"
        content="Explore Thailand with Bright Wings: island hopping in Phuket, Krabi and Phi Phi, Bangkok city life, Thai culture and wellness."
      />
    </Helmet>
    <DestinationHeader hero={thailandHero} />
    <AboutDestination about={aboutThailand} destination="Thailand" />
    <TopExperiences data={thailandExperiences} destination="Thailand" />
    <FeaturedPackages data={thailandPackages} destination="Thailand" />
    <TravelGuide data={thailandGuide} />
    <LocationStories location="Thailand" />
    <PlanTripCta data={thailandCta} />
  </>
);

export default Thailand;
