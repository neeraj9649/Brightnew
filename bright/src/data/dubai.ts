import desertDunes from "../assets/images/dubai/hero-desert-dunes.jpg";
import { LuBuilding2, LuGem, LuMountain, LuShieldCheck, LuShoppingBag, LuUsers, LuUsersRound, LuLandmark } from "react-icons/lu";
import { images } from "../assets/images";
import type { DestinationAbout, DestinationCta, DestinationHero, DestinationListing } from "./destination";

export const dubaiHero: DestinationHero = {
  script: "Discover",
  title: "Dubai",
  description: "A city of iconic landmarks, thrilling adventures, luxury experiences and world-class hospitality.",
  features: [
    { label: "Iconic Landmarks", icon: LuLandmark },
    { label: "Desert Adventures", icon: LuMountain },
    { label: "Luxury Shopping", icon: LuShoppingBag },
    { label: "Family Attractions", icon: LuUsers },
  ],
  primaryCta: { label: "Explore Dubai Experiences", to: "/experiences?destination=dubai" },
  secondaryCta: { label: "Plan Your Trip", to: "/enquiry" },
  image: images.dubai.hero,
  gallery: [images.dubai.burjAlArabBeach, desertDunes],
};

export const aboutDubai: DestinationAbout = {
  eyebrow: "About Dubai",
  titleLine1: "The City of",
  titleLine2: "Endless Possibilities.",
  description:
    "Dubai blends spectacular modern architecture, rich cultural heritage, exciting adventures and world-class hospitality, making it a perfect destination for families, couples and groups alike. The official currency is the UAE Dirham (AED), widely used for shopping, dining, transportation and unforgettable local experiences.",
  features: [
    { label: "Global City", icon: LuBuilding2 },
    { label: "Luxury Experiences", icon: LuGem },
    { label: "Family Friendly", icon: LuUsersRound },
    { label: "Safe & Well Connected", icon: LuShieldCheck },
  ],
  photos: [
    { src: images.dubai.burjAlArab, alt: "Burj Al Arab on the Dubai coast" },
    { src: images.dubai.desert, alt: "4x4 dune bashing on a Dubai desert safari" },
  ],
};

export const topExperiences: DestinationListing = {
  eyebrow: "Must-Do in Dubai",
  title: "Top Dubai Experiences",
  description: "Handpicked experiences that let you explore the best of Dubai.",
  cta: { label: "Explore All Experiences", to: "/experiences?destination=dubai" },
};

export const featuredPackages: DestinationListing = {
  eyebrow: "Curated for You",
  title: "Featured Dubai Holiday Packages",
  description: "Thoughtfully designed Dubai packages for every kind of traveller.",
  cta: { label: "View All Dubai Packages", to: "/packages?destination=dubai" },
};

export const dubaiCta: DestinationCta = {
  title: "Ready to Experience Dubai?",
  text: "Plan your dream Dubai holiday with Bright Wings today.",
  cta: { label: "Plan Your Dubai Trip", to: "/enquiry?destination=Dubai" },
  image: images.dubai.ctaSkyline,
};
