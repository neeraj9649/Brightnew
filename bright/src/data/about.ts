import type { IconType } from "react-icons";
import {
  LuCalendarDays, LuHeadset, LuMessageSquare, LuPlane, LuTreePalm, LuUsers,
  LuGem, LuHeartHandshake, LuMapPinned, LuMessageCircleHeart, LuTarget, LuTrophy, LuUsersRound,
} from "react-icons/lu";
import { images } from "../assets/images";

export const aboutHero = {
  eyebrow: "About Bright Wings",
  titleLine1: "Your Travel Partner for",
  titleLine2: "Dubai, Thailand & Rajasthan",
  description:
    "At Bright Wings Travel & Tourism, we believe every great journey begins with thoughtful planning. We help travellers discover Dubai, Thailand and Rajasthan through personalized holiday experiences, carefully considered arrangements and dedicated assistance.",
  primaryCta: { label: "Plan Your Trip", to: "/enquiry" },
  secondaryCta: { label: "Explore Destinations", to: "/packages" },
  image: images.about.hero,
};

export interface AboutHighlight {
  title: string;
  subtitle: string;
  icon: IconType;
}

export const aboutHighlights: AboutHighlight[] = [
  { title: "Personalized Planning", subtitle: "Trips tailored to you", icon: LuUsersRound },
  { title: "Dubai, Thailand & Rajasthan", subtitle: "Destination expertise", icon: LuMapPinned },
  { title: "Trusted Support", subtitle: "Assistance at every step", icon: LuTrophy },
  { title: "Memorable Experiences", subtitle: "Holidays that truly count", icon: LuMessageCircleHeart },
];

export const aboutStory = {
  eyebrow: "Our Story",
  titleLine1: "Passion for Travel,",
  titleLine2: "Commitment to You.",
  description:
    "Bright Wings was built around a simple idea: make international travel planning more personal, convenient and memorable. With a focus on Dubai, Thailand and Rajasthan, we help travellers explore destinations with greater clarity, thoughtful recommendations and assistance throughout their travel-planning journey.",
  imageDubai: images.about.storyDubai,
  imageThailand: images.about.storyThailand,
};

export interface AboutPillar {
  title: string;
  text: string;
  icon: IconType;
}

export const aboutPillars: AboutPillar[] = [
  { title: "Our Mission", text: "To make international travel planning simpler, more personalized and enjoyable.", icon: LuTarget },
  { title: "Our Vision", text: "To become a trusted travel partner for memorable international holidays.", icon: LuHeartHandshake },
  { title: "Our Values", text: "Trust, transparency, customer focus and attention to detail.", icon: LuGem },
];

export const aboutFounder = {
  title: "Meet the Founder",
  intro: "The person behind Bright Wings, a passionate traveller dedicated to creating better travel experiences for you.",
  name: "Monika Nimiwal",
  role: "Founder & CEO",
  image: images.about.founder,
  bio: [
    "Monika Nimiwal is the founder of Bright Wings Travel & Tourism. She built the company to give families and travellers one trusted place to plan their whole journey, from flights, visas and hotels to airport transfers and sightseeing.",
    "With offices in Dubai (UAE) and Jaipur, Rajasthan (India), Bright Wings looks after travellers at both ends of the trip. Under Monika's leadership the team designs personalised itineraries, from Desert Safaris and the Burj Khalifa to relaxed days on Jumeirah Beach, and stays in touch from the first call until everyone is home.",
    "My vision for Bright Wings is clear: we do not simply sell travel packages; we deliver happiness, comfort, and peace of mind. Every itinerary we design reflects our commitment to personal care and attention to detail. Our goal is for every client to feel that Bright Wings is an extension of their family, not just a travel company."
  ],
};

export const aboutWhyChoose = {
  title: "Why Choose Bright Wings?",
  items: [
    { label: "Personalized holiday planning", icon: LuPlane },
    { label: "Dubai, Thailand & Rajasthan destination expertise", icon: LuTreePalm },
    { label: "Flexible travel arrangements", icon: LuCalendarDays },
    { label: "Dedicated customer assistance", icon: LuHeadset },
    { label: "Clear and timely communication", icon: LuMessageSquare },
    { label: "Experiences for families, couples and groups", icon: LuUsers },
  ] satisfies { label: string; icon: IconType }[],
};
