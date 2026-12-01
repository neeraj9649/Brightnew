import { LuCalendarDays, LuHeadset, LuShieldCheck, LuSlidersHorizontal } from "react-icons/lu";
import { images } from "../assets/images";

export const enquiryHero = {
  eyebrow: "Plan Your Holiday",
  title: "Holiday Enquiry",
  description:
    "Tell us about your travel plans and our travel experts will get in touch with a personalized holiday proposal.",
  image: images.packages.hero,
};

export const whyEnquire = {
  title: "Why Enquire with Bright Wings?",
  items: [
    { title: "Personalized Itineraries", text: "Get a trip plan tailored to your needs.", icon: LuCalendarDays },
    { title: "Expert Assistance", text: "Our travel experts guide you at every step.", icon: LuHeadset },
    { title: "Flexible Options", text: "Customize destinations, duration and travel style.", icon: LuSlidersHorizontal },
    { title: "Trusted & Reliable", text: "Safe, seamless and hassle-free travel.", icon: LuShieldCheck },
  ],
  photos: [
    { src: images.dubai.expBurjKhalifa, alt: "Burj Khalifa at dusk" },
    { src: images.thailand.longtails, alt: "Longtail boats in Krabi, Thailand" },
  ],
};

export const enquiryOptions = {
  destinations: ["Dubai", "Thailand", "Jaipur"],
  travellerTypes: ["Family", "Couple", "Solo", "Friends", "Business"],
  durations: ["3 – 4 Days", "5 – 7 Days", "8 – 10 Days", "10+ Days"],
  budgets: ["Budget", "Comfortable", "Premium", "Luxury"],
  countryCodes: [
    { code: "+91", flag: "🇮🇳" },
    { code: "+971", flag: "🇦🇪" },
    { code: "+66", flag: "🇹🇭" },
    { code: "+44", flag: "🇬🇧" },
    { code: "+1", flag: "🇺🇸" },
  ],
};
