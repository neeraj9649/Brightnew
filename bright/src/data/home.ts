import type { IconType } from "react-icons";
import {
  LuCalendarDays, LuHeadset, LuShieldCheck, LuUsers,
} from "react-icons/lu";
import {
  LuBuilding2, LuCarFront, LuLandmark, LuMountain, LuRoute, LuSailboat, LuShoppingBag, LuTreePalm, LuUmbrella,
} from "react-icons/lu";
import { images } from "../assets/images";
import Burj_Al_Arab from "../assets/images/home/burj_al_arab.avif";
import DubaiImg from "../assets/images/about/hero-dubai.jpg";
import { rajasthanHero } from "./rajasthan";
import ThailandImg from "../assets/images/about/hero-thailand.webp";
import homeHeroVideo from "../assets/videos/home-hero.mp4";
import DubaiRoadImg from "../assets/images/home/dubai_road.avif";
import ThailandViewImg from "../assets/images/home/thailand_view.avif";



export interface NavLinkItem {
  label: string;
  to: string;
}

export const navLinks: NavLinkItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Dubai", to: "/dubai" },
  { label: "Thailand", to: "/thailand" },
  { label: "Rajasthan", to: "/rajasthan" },
  { label: "Holiday Packages", to: "/packages" },
  { label: "Services", to: "/#services" },
  // { label: "Corporate Travel", to: "/corporate-travel" },
  { label: "Contact", to: "/contact" },
];

export const heroContent = {
  eyebrow: "Explore Dubai, Thailand & Rajasthan",
  titleLine1: "Three Iconic Destinations.",
  titleLine2Prefix: "One Extraordinary ",
  titleHighlight: "Experience.",
  description:
    "From Dubai's modern marvels and Thailand's tropical escapes to the royal heritage of Rajasthan, we craft personalized holidays that match your travel style.",
  primaryCta: { label: "Plan Your Trip", to: "/enquiry" },
  secondaryCta: { label: "Explore Destinations", to: "/packages" },
  backgroundImage: images.hero,
  backgroundVideo: homeHeroVideo,
};

export const reviewSummary = {
  source: "Google",
  rating: 4.8,
  outOf: 5,
  count: "1,200+",
};

export const servicesContent = {
  eyebrow: "Our Services",
  title: "Complete Travel Solutions for Your Journey",
  description:
    "From flights and stays to tours, activities and visas, we take care of every detail of your Dubai and Thailand holiday.",
};

export interface StoryItem {
  id: string;
  poster: string;
  /** Video URL (files in public/videos/ are served from "/videos/..."). null = poster only, play is inert. */
  video: string | null;
  quote: string;
}

export const trustContent = {
  eyebrow: "Travellers' Trust",
  title: ["Real Experiences,", "Real Travellers."],
  description: "Hear from our happy travellers who explored Dubai and Thailand with Bright Wings.",
  cta: { label: "Watch Traveller Stories", to: "/stories" },
  reviewsLink: { label: "Happy Travellers", to: "/reviews" },
};

export const stories: StoryItem[] = [
  {
    id: "dubai",
    poster: DubaiRoadImg,
    video: `${import.meta.env.BASE_URL}videos/DUBAI%20_%20Travel.mp4`,
    quote: "Our Dubai trip was perfectly planned!",
  },
  {
    id: "thailand",
    poster: ThailandViewImg,
    video: `${import.meta.env.BASE_URL}videos/thailand_full_video.mp4`,
    quote: "Thailand was a dream come true!",
  },
];

export const whyChooseContent = {
  eyebrow: "Why Choose Bright Wings",
  title: ["More Than a Trip,", "It’s a Personal Journey."],
  description:
    "Thoughtfully planned Dubai and Thailand holidays, with the right guidance, trusted support and a focus on your preferences.",
  cta: { label: "Know More About Us", to: "/about" },
  image: Burj_Al_Arab,
};

export const whyChooseFeatures = [
  { title: "Personalized Itineraries", description: "Trips designed around your travel style and interests.", icon: LuCalendarDays },
  { title: "Dedicated Travel Support", description: "Assistance throughout your journey, from planning to travel.", icon: LuHeadset },
  { title: "Trusted & Reliable", description: "A travel partner focused on safety, clarity and a smooth experience.", icon: LuShieldCheck },
  { title: "For Every Traveller", description: "Holiday options for couples, families, groups and corporate travellers.", icon: LuUsers },
];

export interface DestinationItem {
  id: string;
  label: string;
  title: string[]; // one entry per line, as in the design
  description: string;
  image: string;
  highlights: { label: string; icon: IconType }[];
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
}

export const destinationsContent = {
  eyebrow: "Discover Our Destinations",
  title: "Three Iconic Destinations. Endless Experiences.",
  description:
    "Explore Dubai’s skyline, Thailand’s tropical islands and Rajasthan’s royal architecture with handpicked experiences and curated holidays.",
};

export const destinations: DestinationItem[] = [
  {
    id: "dubai",
    label: "Dubai",
    title: ["Experience", "the Extraordinary", "Dubai"],
    description: "Iconic landmarks, thrilling adventures, world-class shopping and modern experiences \u2013 all in one city.",
    image: DubaiImg,
    highlights: [
      { label: "Burj Khalifa", icon: LuBuilding2 },
      { label: "Desert Safari", icon: LuCarFront },
      { label: "Shopping", icon: LuShoppingBag },
      { label: "Marina Cruise", icon: LuSailboat },
    ],
    primaryCta: { label: "Explore Dubai", to: "/dubai" },
    secondaryCta: { label: "View Dubai Experiences", to: "/experiences?destination=dubai" },
  },
  {
    id: "thailand",
    label: "Thailand",
    title: ["Discover", "the Tropical Charm", "of Thailand"],
    description: "Stunning beaches, vibrant cities, rich culture and island escapes that create lasting memories.",
    image: ThailandImg,
    highlights: [
      { label: "Phuket", icon: LuTreePalm },
      { label: "Krabi", icon: LuMountain },
      { label: "Bangkok", icon: LuLandmark },
      { label: "Island Hopping", icon: LuUmbrella },
    ],
    primaryCta: { label: "Explore Thailand", to: "/thailand" },
    secondaryCta: { label: "View Thailand Experiences", to: "/experiences?destination=thailand" },
  },
  {
    id: "rajasthan",
    label: "Rajasthan",
    title: ["Explore", "the Royal Heritage", "of Rajasthan"],
    description: "Discover Jaipur’s forts, palaces, painted gates and old-city bazaars, then sample Rajasthani dishes.",
    image: rajasthanHero.image,
    highlights: rajasthanHero.features,
    primaryCta: { label: "Explore Rajasthan", to: "/rajasthan" },
    secondaryCta: { label: "View Rajasthan Experiences", to: "/experiences?destination=rajasthan" },
  },
];

export const destinationPerks = [
  { title: "Handpicked Experiences", description: "Popular and unique things to do", icon: LuRoute },
  { title: "Custom Holiday Packages", description: "Tailored for your travel style", icon: LuCalendarDays },
  { title: "End-to-End Support", description: "From planning to your return", icon: LuHeadset },
  { title: "Trusted Travel Partner", description: "For a smooth and worry-free journey", icon: LuShieldCheck },
];
