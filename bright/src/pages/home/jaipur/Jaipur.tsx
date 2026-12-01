import { Helmet } from "react-helmet-async";
import { aboutJaipur, jaipurCta, jaipurExperiences, jaipurHero, jaipurPackages } from "../../../data/jaipur";
import LocationStories from "../dashboard/stories/LocationStories";
import AboutDestination from "../destination/aboutDestination/AboutDestination";
import DestinationHeader from "../destination/destinationHeader/DestinationHeader";
import FeaturedPackages from "../destination/featuredPackages/FeaturedPackages";
import PlanTripCta from "../destination/planTripCta/PlanTripCta";
import TopExperiences from "../destination/topExperiences/TopExperiences";

export default function Jaipur() {
  return (
    <>
      <Helmet>
        <title>Jaipur Holidays — Bright Wings Travel & Tourism</title>
        <meta name="description" content="Explore Jaipur’s forts, palaces and bazaars, and find published Jaipur experiences and holiday packages from Bright Wings." />
      </Helmet>
      <DestinationHeader hero={jaipurHero} />
      <AboutDestination about={aboutJaipur} destination="Jaipur" />
      <TopExperiences data={jaipurExperiences} destination="Jaipur" />
      <FeaturedPackages data={jaipurPackages} destination="Jaipur" />
      <LocationStories location="Jaipur" />
      <PlanTripCta data={jaipurCta} />
    </>
  );
}
