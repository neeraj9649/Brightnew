import { LuArrowRight, LuCalendarDays, LuChevronDown, LuMail, LuMessageCircle, LuUser, LuUsers } from "react-icons/lu";
import EnquiryCode from "./EnquiryCode";
import { useTourEnquiry } from "../../hooks/useTourEnquiry";
import "./detailedEnquiry.css";

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

type Subject = { kind: "tour"; tour_id: string } | { kind: "service"; service_slug: string };

export default function DetailedEnquiry({ subject }: { subject: Subject }) {
  const enquiry = useTourEnquiry((values) => ({
    ...subject,
    email: String(values.get("email") ?? ""),
    date: String(values.get("date") ?? "") || null,
    travellers: String(values.get("travellers") ?? ""),
    whatsapp_opt_in: true,
  }));

  return (
    <form id={subject.kind === "tour" ? "package-enquiry" : "service-enquiry"} className="pd-enquiry" onSubmit={enquiry.submit} aria-busy={enquiry.busy}>
      <h2><LuCalendarDays aria-hidden /> Enquire About This {subject.kind === "tour" ? "Package" : "Service"}</h2>
      <p>Share your details with our travel team for a customised plan.</p>
      <fieldset disabled={enquiry.busy || Boolean(enquiry.phone)}>
        <label><LuUser aria-hidden /><input aria-label="Full name" placeholder="Your Full Name" name="name" autoComplete="name" required maxLength={100} /></label>
        <label><LuMail aria-hidden /><input aria-label="Email address" placeholder="Email Address" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
        <label><LuMessageCircle aria-hidden /><input aria-label="WhatsApp number" placeholder="WhatsApp Number" name="phone" type="tel" autoComplete="tel" maxLength={30} required /></label>
        <label>
          <LuCalendarDays aria-hidden />
          <input aria-label="Preferred travel date (optional)" name="date" type="date" min={today()} />
          <span className="pd-date-optional" aria-hidden="true">Optional</span>
        </label>
        <label className="pd-travellers">
          <LuUsers aria-hidden />
          <select aria-label="Number of travellers" name="travellers" defaultValue="" required>
            <option value="" disabled>Select group size</option>
            <option value="1">1 traveller</option>
            <option value="2">2 travellers</option>
            <option value="3–5">3–5 travellers</option>
            <option value="6+">6 or more travellers</option>
          </select>
          <LuChevronDown className="pd-travellers-chevron" aria-hidden />
        </label>
      </fieldset>
      {enquiry.phone && <EnquiryCode {...enquiry} greeting />}
      <button className="pd-button pd-gold" type="submit" disabled={enquiry.busy}>
        {enquiry.phone
          ? (enquiry.busy ? "Verifying…" : "Verify & Send Enquiry")
          : (enquiry.busy ? "Sending code…" : "Submit Enquiry")}
        <LuArrowRight aria-hidden />
      </button>
    </form>
  );
}

