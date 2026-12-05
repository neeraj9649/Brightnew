import { Helmet } from "react-helmet-async";

import PageHero from "../../../components/common/PageHero";
import { contactCta, contactHero } from "../../../data/contact";
import PlanTripCta from "../destination/planTripCta/PlanTripCta";
import ContactCards from "./contactCards/ContactCards";
import ContactForm from "./contactForm/ContactForm";
import FindUsMap from "./findUsMap/FindUsMap";
import OurOffices from "./ourOffices/OurOffices";

/** Contact page: hero + quick channels, offices/hours beside the message form, maps, closing CTA. */
const Contact = () => (
  <>
    <Helmet>
      <title>Contact Us — Bright Wings Travel & Tourism</title>
      <meta
        name="description"
        content="Call, email or WhatsApp Bright Wings, or visit our offices in Jaipur and Dubai. We help you plan holidays to Dubai, Thailand and Rajasthan."
      />
    </Helmet>
    <PageHero hero={contactHero} className="pb-36 sm:pb-40" />
    {/* cards pull up over the hero wave; the cream section starts right at the hero's bottom */}
    <section className="bg-cream pb-10 sm:pb-12">
      <div className="relative -mt-24 mb-10 sm:-mt-20 sm:mb-12">
        <ContactCards />
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1.35fr]">
        <OurOffices />
        <ContactForm />
      </div>
    </section>
    <FindUsMap />
    <PlanTripCta data={contactCta} />
  </>
);

export default Contact;
