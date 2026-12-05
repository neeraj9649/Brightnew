import watArun from "../assets/images/thailand/hero-wat-arun.webp";
import thaiHouse from "../assets/images/thailand/hero-green-house.webp";
import thaiSea from "../assets/images/thailand/thai_sea.webp";
import {
  LuCalendarDays, LuCarTaxiFront, LuCoins, LuInfo, LuLandmark, LuLanguages, LuSailboat, LuShoppingBag, LuSoup, LuStamp, LuTreePalm,
} from "react-icons/lu";
import { images } from "../assets/images";
import {
  type DestinationAbout, type DestinationCta, type DestinationHero, type DestinationListing, type GuideItem,
} from "./destination";

export const thailandHero: DestinationHero = {
  script: "Explore",
  title: "Thailand",
  description: "Tropical beaches, vibrant cities, rich culture, and unforgettable island experiences.",
  features: [
    { label: "Stunning Beaches", icon: LuTreePalm },
    { label: "Rich Culture", icon: LuLandmark },
    { label: "Island Hopping", icon: LuSailboat },
    { label: "Food & Wellness", icon: LuSoup },
  ],
  primaryCta: { label: "Explore Thailand Experiences", to: "/experiences?destination=thailand" },
  secondaryCta: { label: "Plan Your Thailand Trip", to: "/enquiry" },
  image: images.thailand.hero,
  gallery: [ watArun,thaiHouse, thaiSea ],
};

export const aboutThailand: DestinationAbout = {
  eyebrow: "About Thailand",
  titleLine1: "A Tropical Paradise",
  titleLine2: "for Every Traveller.",
  description:
    "Thailand is a perfect blend of natural beauty, vibrant cities, rich cultural traditions and warm hospitality, offering unforgettable holidays for couples, families and groups. The official currency is the Thai Baht (THB), widely used for shopping, dining, transportation and local experiences.",
  features: [
    { label: "Beaches & Islands", icon: LuTreePalm },
    { label: "Culture & Heritage", icon: LuLandmark },
    { label: "Shopping & Nightlife", icon: LuShoppingBag },
    { label: "Food & Wellness", icon: LuSoup },
  ],
  photos: [
    { src: images.thailand.temple, alt: "Golden Buddhist temple in Thailand" },
    { src: images.thailand.longtails, alt: "Longtail boats beneath limestone cliffs in Krabi" },
  ],
};

export const thailandExperiences: DestinationListing = {
  eyebrow: "Must-Do in Thailand",
  title: "Top Thailand Experiences",
  description: "Handpicked experiences that showcase the best of Thailand.",
  cta: { label: "Explore All Experiences", to: "/experiences?destination=thailand" },
};

export const thailandPackages: DestinationListing = {
  eyebrow: "Curated for You",
  title: "Featured Thailand Holiday Packages",
  description: "Thoughtfully designed Thailand packages for every kind of traveller.",
  cta: { label: "View All Thailand Packages", to: "/packages?destination=thailand" },
};

export const thailandGuide = {
  title: "Thailand Travel Guide",
  text: "Everything you need to plan a smooth and memorable trip to Thailand.",
  items: [
    { label: "Best Time to Visit", value: "Nov – Apr", icon: LuCalendarDays },
    { label: "Visa Information", value: "For Indian Travellers", icon: LuStamp },
    { label: "Currency", value: "Thai Baht (THB)", icon: LuCoins },
    { label: "Getting Around", value: "Taxis, Grab & More", icon: LuCarTaxiFront },
    { label: "Language", value: "Thai (English widely spoken)", icon: LuLanguages },
    { label: "Travel Tips", value: "Essential things to know", icon: LuInfo },
  ] satisfies GuideItem[],
};

export const thailandCta: DestinationCta = {
  title: "Ready to Explore Thailand?",
  text: "Let our travel experts plan the perfect Thailand holiday for you.",
  cta: { label: "Plan Your Thailand Trip", to: "/enquiry?destination=Thailand" },
  image: images.thailand.ctaBeach,
};
