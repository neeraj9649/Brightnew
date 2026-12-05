import { LuHeadset, LuMap, LuSlidersHorizontal, LuUsers } from "react-icons/lu";
import { images } from "../assets/images";

export const packagesHero = {
  eyebrow: "Holiday Packages",
  title: "Find Your Perfect Escape.",
  description: "Curated holidays in Dubai, Thailand and Rajasthan for families, couples, groups and business travellers.",
  image: images.packages.hero,
};

export const packagesHighlights = [
  { title: "Handpicked Itineraries", subtitle: "Expertly planned trips", icon: LuMap },
  { title: "Customizable Options", subtitle: "Tailor your holiday your way", icon: LuSlidersHorizontal },
  { title: "For Every Traveller", subtitle: "Couples, families, groups & business", icon: LuUsers },
  { title: "Dedicated Support", subtitle: "Personal assistance at every step", icon: LuHeadset },
];
