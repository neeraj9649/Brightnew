import { Helmet } from "react-helmet-async";
import AboutHeader from "./aboutHeader/AboutHeader";
import OurStory from "./ourStory/OurStory";
import MeetFounder from "./meetFounder/MeetFounder";
import WhyChooseUs from "./whyChooseUs/WhyChooseUs";


/** About page: composes the about sections in order. Add new sections here. */
const AboutUs = () => (
  <>
    <Helmet>
      <title>About Us — Bright Wings Travel & Tourism</title>
      <meta
        name="description"
        content="Bright Wings Travel & Tourism plans personalized Dubai and Thailand holidays with dedicated support at every step."
      />
    </Helmet>
    <AboutHeader />
    <OurStory />
    <MeetFounder />
    <WhyChooseUs />

  </>
);

export default AboutUs;
