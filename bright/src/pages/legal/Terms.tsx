import LegalPage, { LegalEmail } from "./LegalPage";

const sections = [
  {
    id: "scope",
    title: "Using our website",
    body: <p>These terms apply to the Bright Wings Travel &amp; Tourism website and the enquiries you make through it. We help travellers plan holidays and arrange services such as tours, flights, hotels, transfers and visa assistance. Please give accurate information and use the site lawfully. If you enquire for other travellers, make sure you have permission to share their details.</p>,
  },
  {
    id: "quotes",
    title: "Enquiries, quotes and bookings",
    body: <>
      <p>Submitting a form, selecting “Book This Tour” or verifying your phone starts an enquiry. Your booking is confirmed when Bright Wings issues a written confirmation after any required payment and supplier confirmation.</p>
      <p>Website prices and itineraries are subject to availability and may change before confirmation. Review your written quote for the currency, taxes, total price, inclusions, exclusions and payment deadlines. Check the traveller names, dates and itinerary on your confirmation and tell us promptly if anything is incorrect.</p>
    </>,
  },
  {
    id: "cancellations",
    title: "Changes, cancellations and refunds",
    body: <>
      <p>Email us with your booking reference as soon as you need to change or cancel a trip. Check the conditions supplied with your quote or confirmation for deadlines, change fees and any non-refundable amounts. Missed departures and no-shows may affect refund eligibility.</p>
      <p>If a supplier changes or cancels a service, contact us to review the options for your booking. Any refund amount and timing depend on the booking terms, applicable supplier rules and your rights under applicable law.</p>
    </>,
  },
  {
    id: "documents",
    title: "Travel documents, visas and insurance",
    body: <p>Check passport validity, entry and transit requirements, visas, health requirements and any documents needed for children before departure. Bright Wings can assist with visa applications. The relevant authorities decide whether to grant a visa and whether to admit a traveller. Check whether your quote includes insurance and review the insurer’s coverage and exclusions before travelling.</p>,
  },
  {
    id: "suppliers",
    title: "Travel suppliers and disruptions",
    body: <p>Airlines, hotels, transfer operators and other suppliers may have their own conditions for the services they provide. Delays, weather, government restrictions and other disruptions can affect travel plans. Contact us if you need help with an affected booking. These terms preserve your rights and remedies under applicable consumer protection law.</p>,
  },
  {
    id: "contact",
    title: "Booking questions and complaints",
    body: <p>Email <LegalEmail /> and include your booking or enquiry reference if you have one. Bright Wings Travel &amp; Tourism can be reached through its Jaipur and Dubai offices.</p>,
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="How to use the Bright Wings Travel & Tourism website, request a quote and review the terms of your booking."
      sections={sections}
      related={{ to: "/privacy-policy", label: "Read our Privacy Policy" }}
    />
  );
}
