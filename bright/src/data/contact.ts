import { images } from "../assets/images";
import type { DestinationCta } from "./destination";

const PHONE_IN = "+91 7732957732";
const PHONE_AE = "+971 526099279";
const EMAIL = "info@brightwingstravel.com";
const tel = (n: string) => `tel:${n.replace(/\s/g, "")}`;
const mapsQuery = (q: string) => encodeURIComponent(q);

export const contactHero = {
  eyebrow: "Contact Bright Wings",
  title: "Get in Touch with Us.",
  description:
    "Have a question, need a travel plan or want to discuss a corporate requirement? Our team is here to help you plan your journey to Dubai and Thailand.",
  image: images.contact.hero,
};

export const contactChannels = {
  call: { title: "Call Our Team", lines: [
    { text: PHONE_AE, href: tel(PHONE_AE) },
    { text: PHONE_IN, href: tel(PHONE_IN) }
  ] },
  email: { title: "Email Us", lines: [{ text: EMAIL, href: `mailto:${EMAIL}` }] },
  // ponytail: WhatsApp goes to the India number; swap if the team uses the UAE one for chat
  whatsapp: { title: "Chat on WhatsApp", text: "Get quick assistance from our travel team.", href: "https://wa.me/917732957732" },
};

export interface Office {
  name: string;
  city: string;
  flag: string;
  address: string[];
  phone: string;
  /** what the embedded map searches for: an address or "lat,lng" */
  mapQuery: string;
  /** exact Google Maps link for Get Directions (overrides the search-based one) */
  mapsUrl?: string;
}

const officeLinks = (o: Office) => ({
  tel: tel(o.phone),
  directions: o.mapsUrl ?? `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery(o.mapQuery)}`,
  embed: `https://www.google.com/maps?q=${mapsQuery(o.mapQuery)}&output=embed`,
});

export const offices = (
  [
    {
      name: "Dubai Office",
      city: "Al Quoz",
      flag: "🇦🇪",
      address: ["Zak Holdings Building, First Floor,", "Office #103, Al Quoz 3,", "Dubai, UAE."],
      phone: PHONE_AE,
      // pinned place: "Bright Wings Travel and Tourism L.L.C"
      mapQuery: "25.1525169,55.2448163",
      mapsUrl: "https://maps.app.goo.gl/FphqzHdQ7PhHrd5a9",
    },
    {
      name: "India Office",
      city: "Jaipur",
      flag: "🇮🇳",
      address: ["Office No. G-2, Vinayak Residency,", "Shiv Vihar, AB Lalpura, Gandhi Path West,", "Jaipur – 302021, Rajasthan, India."],
      phone: PHONE_IN,
      // pinned place: "Bright Wings Travel and Tourism" (Jaipur)
      mapQuery: "26.9214908,75.7542774",
      mapsUrl: "https://maps.app.goo.gl/2Pxt4JNhZiJEWiBv6",
    },
  ] satisfies Office[]
).map((o) => ({ ...o, links: officeLinks(o) }));

export const openingHours = { days: "Monday – Saturday", time: "8:00 AM – 9:00 PM", note: "Contact the team for availability." };

export const contactSubjects = ["General Enquiry", "Dubai Holiday", "Thailand Holiday", "Corporate Travel", "Visa Assistance", "Feedback"];

export const contactCta: DestinationCta = {
  title: "Let's Make Your Next Journey Happen.",
  text: "Plan your holiday to Dubai or Thailand with Bright Wings.",
  cta: { label: "Plan Your Trip", to: "/enquiry" },
  image: images.contact.cta,
};
