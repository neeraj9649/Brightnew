import LegalPage, { LegalEmail } from "./LegalPage";

const sections = [
  {
    id: "information",
    title: "Information we collect",
    body: <>
      <p>Bright Wings Travel &amp; Tourism handles the information you share when you contact us or request a trip. Depending on the form, this can include your name, phone number, email address, destination, travel dates, group size, preferences and the message you send. We may record the source of your enquiry and technical information such as your IP address.</p>
      <p>To arrange a booking or assist with a visa, our team may request additional information such as traveller names and passport details. Ask our team how to share these securely. Keep passport copies and payment card details out of general enquiry forms.</p>
    </>,
  },
  {
    id: "use",
    title: "How we use your information",
    body: <>
      <p>We use your information to answer enquiries, prepare quotes, arrange travel services and keep a record of our communications. Website enquiries can be saved in our enquiry system and emailed to our team.</p>
      <p>Some trip enquiries use an SMS code to verify your phone number and help prevent abuse. If you select the optional WhatsApp confirmation, we may also send a message about that enquiry through WhatsApp.</p>
    </>,
  },
  {
    id: "sharing",
    title: "Who receives your information",
    body: <>
      <p>Our team and service providers may handle information to operate the website, deliver email or SMS, or send the WhatsApp confirmation you request. To quote or arrange travel, we may share relevant details with airlines, hotels, local travel operators or visa authorities as needed. We may also disclose information where required by law.</p>
      <p>Our offices in India and the UAE and suppliers in your destination may need to handle your information. This means your information may be processed outside your country, subject to applicable data protection requirements.</p>
    </>,
  },
  {
    id: "cookies",
    title: "Cookies and external services",
    body: <>
      <p>The website can use an enquiry session cookie to recognise a browser after phone verification and help you submit another enquiry during that session. You can clear or block cookies in your browser settings. Doing so may require you to verify your phone again.</p>
      <p>The Contact page embeds Google Maps. Google may receive technical information and use cookies when the map loads. If you use links to WhatsApp, Facebook, Instagram or the separate member portal, check the privacy information for the service you visit.</p>
    </>,
  },
  {
    id: "retention",
    title: "How long we keep information",
    body: <p>Retention depends on the type of information and why it was collected. We may need to keep records to follow up on enquiries, support bookings, comply with accounting or legal obligations and resolve disputes.</p>,
  },
  {
    id: "rights",
    title: "Your privacy choices and requests",
    body: <>
      <p>Email <LegalEmail /> about how we handle your information or to request access, correction or deletion. You can use the same address to withdraw consent for optional communications or raise a privacy complaint. We may ask for enough information to verify your identity and locate your enquiry or booking.</p>
      <p>Your rights depend on applicable law. Where available, you may also raise a complaint with the relevant data protection authority.</p>
    </>,
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="How Bright Wings Travel & Tourism handles your information when you use our website, contact our team or ask us to arrange travel."
      sections={sections}
      related={{ to: "/terms", label: "Read our Terms & Conditions" }}
    />
  );
}
