import { LuArrowRight, LuNotebookPen, LuPhone, LuUser } from "react-icons/lu";

import EnquiryCode from "../../../../components/common/EnquiryCode";
import { useTourEnquiry } from "../../../../hooks/useTourEnquiry";

const field =
  "flex h-12 items-center gap-3 rounded-xl bg-white px-4 text-[14px] text-ink ring-gold/60 transition-shadow focus-within:ring-2";

const QuickEnquiry = ({ destination }: { destination: string }) => {
  const enquiry = useTourEnquiry(() => ({ kind: "destination", destination: destination.toLowerCase() }));

  return (
    <form
      onSubmit={enquiry.submit}
      aria-busy={enquiry.busy}
      className="mx-auto w-full max-w-[400px] rounded-[22px] border border-white/10 bg-gradient-to-b from-[#132c5c] to-[#0b1f4a] p-5 shadow-[0_24px_50px_-20px_rgba(11,31,58,0.6)] sm:p-6"
    >
      <h2 className="flex items-center gap-3 text-[20px] font-bold text-white">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#f2b84b] text-navy">
          <LuNotebookPen aria-hidden />
        </span>
        Quick Enquiry
      </h2>
      <p className="mt-2 text-[13.5px] leading-[1.5] text-white/80">
        Planning a {destination} trip? Get a personalized itinerary from our travel experts.
      </p>

      <fieldset disabled={enquiry.busy || Boolean(enquiry.phone)} className="mt-4 grid min-w-0 gap-3">
        <label className={field}>
          <LuUser className="shrink-0 text-[17px]" aria-hidden />
          <span className="sr-only">Full name</span>
          <input name="name" autoComplete="name" required maxLength={100}
            placeholder="Your Full Name" className="min-w-0 flex-1 bg-transparent outline-none" />
        </label>
        <label className={field}>
          <LuPhone className="shrink-0 text-[17px]" aria-hidden />
          <span className="sr-only">Phone number</span>
          <input name="phone" autoComplete="tel" type="tel" required maxLength={30}
            placeholder="Phone Number" className="min-w-0 flex-1 bg-transparent outline-none" />
        </label>
      </fieldset>

      {enquiry.phone && <div className="mt-3"><EnquiryCode {...enquiry} /></div>}
      <button
        type="submit"
        disabled={enquiry.busy}
        className="group mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#fbd06a] to-[#f2a634] text-[15px] font-semibold text-navy shadow-lg shadow-gold/25 transition-all duration-200 enabled:hover:-translate-y-0.5 enabled:hover:shadow-gold/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-70"
      >
        {enquiry.phone
          ? (enquiry.busy ? "Verifying…" : "Verify & Send Enquiry")
          : (enquiry.busy ? "Sending code…" : `Get a ${destination} Plan`)}
        <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
      </button>
    </form>
  );
};

export default QuickEnquiry;
