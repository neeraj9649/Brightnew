import { Helmet } from "react-helmet-async";
import { aboutRajasthan, rajasthanCta, rajasthanExperiences, rajasthanHero, rajasthanPackages } from "../../../data/rajasthan";
import LocationStories from "../dashboard/stories/LocationStories";
import AboutDestination from "../destination/aboutDestination/AboutDestination";
import DestinationHeader from "../destination/destinationHeader/DestinationHeader";
import FeaturedPackages from "../destination/featuredPackages/FeaturedPackages";
import PlanTripCta from "../destination/planTripCta/PlanTripCta";
import TopExperiences from "../destination/topExperiences/TopExperiences";

export default function Rajasthan() {
  return (
    <>
      <Helmet>
        <title>Rajasthan Holidays — Bright Wings Travel & Tourism</title>
        <meta name="description" content="Explore Rajasthan’s forts, palaces and bazaars, and find experiences and holiday packages from Bright Wings." />
      </Helmet>
      <DestinationHeader hero={rajasthanHero} />
      <AboutDestination about={aboutRajasthan} destination="Rajasthan" />
      <TopExperiences data={rajasthanExperiences} destination="Rajasthan" />
      <FeaturedPackages data={rajasthanPackages} destination="Rajasthan" />
      <LocationStories location="Rajasthan" />
      <PlanTripCta data={rajasthanCta} />
    </>
  );
}
