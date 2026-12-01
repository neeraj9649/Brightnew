import { Helmet } from "react-helmet-async";
import SkylineStrip from "../../../components/common/SkylineStrip";
import PageHero from "../../../components/common/PageHero";
import { enquiryHero } from "../../../data/enquiry";
import EnquiryForm from "./enquiryForm/EnquiryForm";
import WhyEnquire from "./enquiryForm/WhyEnquire";

/** Holiday Enquiry page: hero, then reasons + enquiry form side by side. */
const Enquiry = () => (
  <>
    <Helmet>
      <title>Holiday Enquiry — Bright Wings Travel & Tourism</title>
      <meta
        name="description"
        content="Tell us about your Dubai or Thailand travel plans and our experts will send you a personalized holiday proposal."
      />
    </Helmet>
    <PageHero hero={enquiryHero} />
    <section className="relative bg-cream pb-44 sm:pb-48">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-8">
        <div className="pt-6 lg:pt-10">
          <WhyEnquire />
        </div>
        <div className="relative lg:-mt-14">
          <EnquiryForm />
        </div>
      </div>
      <SkylineStrip />
    </section>
  </>
);

export default Enquiry;
