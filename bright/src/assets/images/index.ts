/**
 * Central image registry for the marketing site.
 *
 * To use your own images, drop the files into `src/assets/images/` and swap the URL
 * for an import, e.g.:
 *
 *   import heroBg from "./hero-bg.jpg";
 *   export const images = { hero: heroBg, ... };
 *
 * Every component reads from here, so nothing else needs to change.
 */
import heroPoster from "./home/hero-poster.webp";
import experiencesHeader from "./experiences-header.png";
import storiesDubai from "./stories-dubai.png";
import storiesThailand from "./stories-thailand.png";
import aboutHero from "./about/hero-dubai-thailand.jpg"; // Dubai + Thailand pre-blended (scratch: combine.py)
import aboutStoryDubai from "./about/story-dubai.jpg";
import aboutStoryThailand from "./about/story-thailand.jpg";
import founderPortrait from "../ceo.webp";
import dubaiHero from "./dubai/hero-skyline.webp";
import dubaiBurjAlArabBeach from "./dubai/jumara_beach.jpg";
import dubaiBurjAlArab from "./dubai/burj-al-arab.jpg";
import dubaiDesert from "./dubai/desert-safari.jpg";
import dubaiExpBurjKhalifa from "./dubai/exp-burj-khalifa.jpg";
import dubaiCtaSkyline from "./dubai/cta-skyline.webp";
import thailandHero from "./thailand/hero-railay.webp";
import thailandTemple from "./thailand/temple.jpg";
import thailandLongtails from "./thailand/longtail-boats.jpg";
import thailandCtaBeach from "./thailand/cta-beach.webp";
import packagesHero from "./packages/hero-dubai-thailand.jpg";
import contactHero from "./contact/hero-dubai-dusk.webp";
import contactCta from "./contact/cta-longtail-beach.webp";

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  logo: null as string | null, // set to your logo file to replace the built-in wordmark
  hero: heroPoster,

  // Palm-leaf corner decorations for the services section (transparent PNGs work best)
  decor: {
    palmLeft: null as string | null,
    palmRight: null as string | null,
    skyline: null as string | null, // faint Dubai/Thailand skyline strip under "Why Choose"
    // Featured Experiences header art (Dubai skyline + Thai temple on cream)
    experiencesHeader,
    // Traveller Stories side art (gold skyline / temple on cream)
    storiesDubai,
    storiesThailand,
  },


  avatars: [
    unsplash("photo-1494790108377-be9c29b29330", 96),
    unsplash("photo-1507003211169-0a1dd7228f2d", 96),
    unsplash("photo-1438761681033-6461ffad8d80", 96),
    unsplash("photo-1500648767791-00dcc994a43e", 96),
  ],
 
  experiences: {
    desertSafari: unsplash("photo-1473580044384-7ba9967e16a0", 700),
    burjKhalifa: unsplash("photo-1582672060674-bc2bd808a8b5", 700),
    marinaCruise: unsplash("photo-1526495124232-a04e1849168c", 700),
    phiPhi: unsplash("photo-1537956965359-7573183d1f57", 700),
    krabi: unsplash("photo-1519451241324-20b4ea2c4220", 700),
  },

  // About page (static, bundled)
  about: {
    hero: aboutHero,
    storyDubai: aboutStoryDubai,
    storyThailand: aboutStoryThailand,
    founder: founderPortrait,
  },

  // Dubai destination page (static, bundled)
  dubai: {
    hero: dubaiHero,
    burjAlArabBeach: dubaiBurjAlArabBeach,
    burjAlArab: dubaiBurjAlArab,
    desert: dubaiDesert,
    expBurjKhalifa: dubaiExpBurjKhalifa,
    ctaSkyline: dubaiCtaSkyline,
  },

  // Thailand destination page: hero, about collage and CTA are bundled; card images come from Unsplash (see data/thailand.ts)
  thailand: {
    hero: thailandHero,
    temple: thailandTemple,
    longtails: thailandLongtails,
    ctaBeach: thailandCtaBeach,
  },

  // /packages hero: Dubai skyline + Thailand longtail pre-blended
  packages: { hero: packagesHero },

  // /contact page (static, bundled)
  contact: { hero: contactHero, cta: contactCta },
};
