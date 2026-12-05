import type { IconType } from "react-icons";

/** Shapes shared by every destination page (Dubai, Thailand, ...). Each page's data file fills these in. */
export type Feature = { label: string; icon: IconType };
export type Cta = { label: string; to: string };

export interface DestinationHero {
  script: string;
  title: string;
  description: string;
  features: Feature[];
  primaryCta: Cta;
  secondaryCta: Cta;
  image: string;
  gallery: string[];
}

export interface DestinationAbout {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  features: Feature[];
  photos: [{ src: string; alt: string }, { src: string; alt: string }];
}

export interface DestinationListing {
  eyebrow: string;
  title: string;
  description: string;
  cta: Cta;
}

export type GuideItem = { label: string; value: string; icon: IconType };

export interface DestinationCta {
  title: string;
  text: string;
  cta: Cta;
  image: string;
}

/** Unsplash CDN URL for array-driven (dynamic) cards. */
export const unsplash = (id: string, w = 700, h = 520) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

export function destinationName(value: string): string {
  const name = value.trim();
  return name.toLowerCase() === "jaipur" ? "Rajasthan" : name;
}
