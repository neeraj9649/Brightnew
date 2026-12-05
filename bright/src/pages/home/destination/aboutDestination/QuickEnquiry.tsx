import { LuArrowRight, LuNotebookPen, LuUser } from "react-icons/lu";

import EnquiryConfirmation from "../../../../components/common/EnquiryConfirmation";
import EnquiryCode, { EnquiryWhatsAppConsent } from "../../../../components/common/EnquiryCode";
import EnquiryPhone from "../../../../components/common/EnquiryPhone";
import { useTourEnquiry } from "../../../../hooks/useTourEnquiry";

const field =
  "flex h-12 items-center gap-3 rounded-xl bg-white px-4 text-[14px] text-ink ring-gold/60 transition-shadow focus-within:ring-2";

const QuickEnquiry = ({ destination }: { destination: string }) => {
  const slug = destination.toLowerCase();
  const enquiry = useTourEnquiry(`destination:${slug}`, () => ({ kind: "destination", destination: slug }));

  return (
    <form
      onSubmit={enquiry.submit}
      aria-busy={enquiry.busy || enquiry.restoring}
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

      {enquiry.restoring ? (
        <p role="status" className="mt-3 text-sm text-white/80">Loading enquiry…</p>
      ) : enquiry.confirmedName ? (
        <EnquiryConfirmation name={enquiry.confirmedName} topic={destination} onNewEnquiry={enquiry.startAnother} />
      ) : (<>
        <fieldset disabled={enquiry.busy || Boolean(enquiry.phone)} className="mt-4 grid min-w-0 gap-3">
          <label className={field}>
            <LuUser className="shrink-0 text-[17px]" aria-hidden />
            <span className="sr-only">Full name</span>
            <input name="name" defaultValue={enquiry.prefill?.name} autoComplete="name" required maxLength={100}
              placeholder="Your Full Name" className="min-w-0 flex-1 bg-transparent outline-none" />
          </label>
          <EnquiryPhone {...enquiry} className={field} />
        </fieldset>

        {enquiry.phone && <div className="mt-3"><EnquiryCode {...enquiry} /></div>}
        {!enquiry.phone && enquiry.canSubmitWithoutCode && <div className="mt-3"><EnquiryWhatsAppConsent {...enquiry} /></div>}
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
      </>)}
    </form>
  );
};

export default QuickEnquiry;
