import hawaMahal from "../assets/images/jaipur/hero-hawa-mahal.webp";
import { LuCamera, LuCastle, LuLandmark, LuPalette, LuShoppingBag, LuUsers } from "react-icons/lu";
import patrikaGate from "../assets/images/jaipur/patrika-gate.jpg";
import albertHall from "../assets/images/jaipur/albort_hall.webp";
import jhalMahal from "../assets/images/jaipur/jal_mahal.webp";
import aamerFort from "../assets/images/jaipur/aamer_fort.webp";
import type { DestinationAbout, DestinationCta, DestinationHero, DestinationListing } from "./destination";

const enquiry = { label: "Plan Your Jaipur Trip", to: "/enquiry?destination=Jaipur" };
const packages = { label: "View All Jaipur Packages", to: "/packages?destination=jaipur" };

export const jaipurHero: DestinationHero = {
  script: "Discover",
  title: "Jaipur",
  description: "Explore the Pink City through its hilltop forts, ornate palaces and colourful bazaars.",
  features: [
    { label: "Royal Forts", icon: LuCastle },
    { label: "Heritage Palaces", icon: LuLandmark },
    { label: "Local Bazaars", icon: LuShoppingBag },
    { label: "Family Friendly", icon: LuUsers },
  ],
  primaryCta: { ...packages, label: "Explore Jaipur Packages" },
  secondaryCta: enquiry,
  image: hawaMahal,
  gallery: [patrikaGate, albertHall,aamerFort, jhalMahal],
};

export const aboutJaipur: DestinationAbout = {
  eyebrow: "About Jaipur",
  titleLine1: "The Pink City",
  titleLine2: "of Rajasthan.",
  description: "Discover Jaipur’s royal heritage through Hawa Mahal’s intricately carved windows, Amber Fort’s magnificent courtyards and vibrant old-city bazaars filled with traditional textiles, exquisite jewellery and handcrafted souvenirs. The official currency is the Indian Rupee (INR), widely used for shopping, dining, transportation and local experiences.",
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

export const jaipurExperiences: DestinationListing = {
  eyebrow: "Must-Do in Jaipur",
  title: "Top Jaipur Experiences",
  description: "Explore Jaipur’s heritage sites, neighbourhoods and local crafts.",
  cta: { label: "Explore All Jaipur Experiences", to: "/experiences?destination=jaipur" },
};

export const jaipurPackages: DestinationListing = {
  eyebrow: "Curated for You",
  title: "Featured Jaipur Holiday Packages",
  description: "Plan a Jaipur getaway around the sights and experiences you want to see.",
  cta: packages,
};

export const jaipurCta: DestinationCta = {
  title: "Ready to Experience Jaipur?",
  text: "Let Bright Wings plan your Pink City getaway.",
  cta: enquiry,
  image: albertHall,
};
