import hawaMahal from "../assets/images/jaipur/hero-hawa-mahal.webp";
import { LuCamera, LuCastle, LuLandmark, LuPalette, LuShoppingBag, LuUsers } from "react-icons/lu";
import patrikaGate from "../assets/images/jaipur/patrika-gate.jpg";
import CamleRide from "../assets/images/jaipur/camle_ride.webp";
import albertHall from "../assets/images/jaipur/albort_hall.webp";
import jhalMahal from "../assets/images/jaipur/jal_mahal.webp";
import aamerFort from "../assets/images/jaipur/aamer_fort.webp";
import type { DestinationAbout, DestinationCta, DestinationHero, DestinationListing } from "./destination";

const enquiry = { label: "Plan Your Rajasthan Trip", to: "/enquiry?destination=Rajasthan" };
const packages = { label: "View All Rajasthan Packages", to: "/packages?destination=rajasthan" };

export const rajasthanHero: DestinationHero = {
  script: "Discover",
  title: "Rajasthan",
  description: "Explore Rajasthan’s hilltop forts, ornate palaces and colourful bazaars, starting in Jaipur.",
  features: [
    { label: "Royal Forts", icon: LuCastle },
    { label: "Heritage Palaces", icon: LuLandmark },
    { label: "Local Bazaars", icon: LuShoppingBag },
    { label: "Family Friendly", icon: LuUsers },
  ],
  primaryCta: { label: "Explore Rajasthan Experiences", to: "/experiences?destination=rajasthan" },
  secondaryCta: enquiry,
  image: hawaMahal,
  gallery: [CamleRide, albertHall,aamerFort, jhalMahal],
};

export const aboutRajasthan: DestinationAbout = {
  eyebrow: "About Rajasthan",
  titleLine1: "Forts, palaces",
  titleLine2: "and living traditions.",
  description: "Begin in Jaipur and discover Rajasthan’s royal heritage through Hawa Mahal’s intricately carved windows, Amber Fort’s magnificent courtyards and vibrant old-city bazaars filled with traditional textiles, exquisite jewellery and handcrafted souvenirs. The official currency is the Indian Rupee (INR), widely used for shopping, dining, transportation and local experiences.",
  features: [
    { label: "Historic Forts", icon: LuCastle },
    { label: "Rajasthani Crafts", icon: LuPalette },
    { label: "Colourful Architecture", icon: LuCamera },
    { label: "Local Markets", icon: LuShoppingBag },
  ],
  photos: [
    { src: patrikaGate, alt: "Painted archways at Patrika Gate in Jaipur" },
    { src: hawaMahal, alt: "The illuminated façade of Hawa Mahal in Jaipur" },
  ],
};

export const rajasthanExperiences: DestinationListing = {
  eyebrow: "Must-Do in Rajasthan",
  title: "Top Rajasthan Experiences",
  description: "Explore Jaipur’s heritage sites, neighbourhoods and local crafts.",
  cta: { label: "Explore All Rajasthan Experiences", to: "/experiences?destination=rajasthan" },
};

export const rajasthanPackages: DestinationListing = {
  eyebrow: "Curated for You",
  title: "Featured Rajasthan Holiday Packages",
  description: "Plan a Rajasthan getaway around the sights and experiences you want to see.",
  cta: packages,
};

export const rajasthanCta: DestinationCta = {
  title: "Ready to Experience Rajasthan?",
  text: "Let Bright Wings plan your Rajasthan getaway.",
  cta: enquiry,
  image: albertHall,
};
