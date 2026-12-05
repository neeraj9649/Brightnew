import { destinationName } from "../../../../data/destination";
import { useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  LuBuilding2, LuLandmark, LuCalendarDays, LuChevronDown, LuClock3, LuLock, LuMail, LuMinus, LuPlane, LuPlus, LuSend, LuTreePalm, LuUser,
  LuUsers, LuWallet,
} from "react-icons/lu";

import EnquiryCode from "../../../../components/common/EnquiryCode";
import EnquiryConfirmation from "../../../../components/common/EnquiryConfirmation";
import EnquiryPhone from "../../../../components/common/EnquiryPhone";
import { useTourEnquiry } from "../../../../hooks/useTourEnquiry";
import { enquiryOptions } from "../../../../data/enquiry";

const { destinations, travellerTypes, durations, budgets } = enquiryOptions;
const destIcons = { Dubai: LuBuilding2, Thailand: LuTreePalm, Rajasthan: LuLandmark } as Record<string, typeof LuPlane>;
const MAX_NOTES = 300;

const box =
  "relative flex h-11 items-center gap-2.5 rounded-xl border border-[#e3d6c1] bg-white px-3.5 text-[14px] text-ink transition-[border-color,box-shadow] duration-200 hover:border-[#d6c3a3] focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/30";
const bare = "h-full w-full min-w-0 bg-transparent outline-none placeholder:text-[#8a8a94]";

const Field = ({ label, required, children, className = "" }: { label: string; required?: boolean; children: ReactNode; className?: string }) => (
  <div className={className}>
    <p className="mb-1.5 text-[13px] font-semibold text-ink">
      {label} {required && <span className="text-[#e5484d]">*</span>}
    </p>
    {children}
  </div>
);

const Select = ({ name, icon: Icon, options, defaultValue, placeholder }: { name: string; icon: typeof LuPlane; options: string[]; defaultValue?: string; placeholder?: string }) => (
  <label className={box}>
    <Icon className="shrink-0 text-[16px] text-ink/70" aria-hidden />
    <select name={name} required={!!placeholder} defaultValue={defaultValue ?? ""} className={`${bare} cursor-pointer appearance-none pr-6`}>
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
    <LuChevronDown className="pointer-events-none absolute right-3.5 text-[16px]" aria-hidden />
  </label>
);

/**
 * Single-page trip enquiry form.
 * Prefills from ?destination=&date=&travellers=&package= sent by Quick Enquiry / Enquire Now links.
 */
const EnquiryForm = () => {
  const [params] = useSearchParams();
  const initialDest = destinations.find((d) => d.toLowerCase() === destinationName(params.get("destination") ?? "").toLowerCase()) ?? "Dubai";
  const pkg = params.get("package");

  const [date, setDate] = useState(params.get("date") ?? "");
  const [travellers, setTravellers] = useState(Math.min(30, Math.max(1, parseInt(params.get("travellers") ?? "", 10) || 2)));
  const [notes, setNotes] = useState(pkg ? `Interested in: ${pkg}` : "");
  const [hasChildren, setHasChildren] = useState(false);
  const today = new Date().toISOString().slice(0, 10);

  const enquiry = useTourEnquiry("trip-plan:website", (fields) => {
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const destination = value("destination");
    const childAges = hasChildren ? value("childAges").split(",").map((age) => age.trim()) : [];
    if (hasChildren && (!childAges.every((age) => /^(?:[0-9]|1[0-7])$/.test(age)) || childAges.length > travellers)) {
      toast.error("Enter one age from 0 to 17 per child, separated by commas. Include children in the traveller count.");
      return null;
    }
    const approximateBudget = value("approximateBudget");
    const message = [
      `Preferred destination: ${destination}`,
      `Traveller type: ${value("travellerType")}`,
      `Trip duration: ${value("duration")}`,
      `Preferred travel date: ${value("date")}`,
      `Number of travellers: ${value("travellers")}`,
      `Travelling with children: ${hasChildren ? "Yes" : "No"}`,
      hasChildren && `Children’s ages (years): ${childAges.join(", ")}`,
      `Budget preference: ${value("budget")}`,
      approximateBudget && `Approximate trip budget: ${approximateBudget}`,
      value("notes") && `Additional requirements: ${value("notes")}`,
    ].filter(Boolean).join("\n");

    return { kind: "trip_plan", destination: destination.toLowerCase(), email: value("email"), message };
  });

  return (
    <form
      onSubmit={enquiry.submit}
      aria-busy={enquiry.busy || enquiry.restoring}
      className="rounded-[26px] border border-[#efe4d2] bg-white p-5 shadow-[0_26px_60px_-30px_rgba(11,31,58,0.45)] sm:p-8"
    >
      <h2 className="font-display text-[24px] font-bold text-ink sm:text-[28px]">Let&apos;s Plan Your Trip</h2>
      <p className="mt-1 text-[14px] text-[#4d4d57]">Share a few details about your holiday.</p>

      {enquiry.restoring ? <p role="status" className="mt-3">Loading enquiry…</p> : enquiry.confirmedName ? (
        <div className="mt-4 rounded-xl bg-[#122941] px-4">
          <EnquiryConfirmation name={enquiry.confirmedName} topic="your trip" onNewEnquiry={enquiry.startAnother} />
        </div>
      ) : (<>
        <fieldset disabled={enquiry.busy || Boolean(enquiry.phone)} className="mt-6 grid min-w-0 gap-x-6 gap-y-5 md:grid-cols-2">
          <Field label="Preferred Destination" required>
            <div role="radiogroup" className="grid grid-cols-3 gap-2">
              {destinations.map((d) => {
                const Icon = destIcons[d];
                return (
                  <label
                    key={d}
                    className="group flex h-11 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#e3d6c1] bg-white text-[13.5px] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-gold has-[:checked]:border-transparent has-[:checked]:bg-gradient-to-b has-[:checked]:from-[#fbd06a] has-[:checked]:to-[#f2a634] has-[:checked]:shadow-md has-[:checked]:shadow-gold/30 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold/50"
                  >
                    <input type="radio" name="destination" value={d} defaultChecked={d === initialDest} className="sr-only" />
                    <Icon className="text-[15px] transition-transform duration-300 group-hover:scale-110" aria-hidden />
                    {d}
                  </label>
                );
              })}
            </div>
          </Field>

          <Field label="Traveller Type">
            <Select name="travellerType" icon={LuUsers} options={travellerTypes} defaultValue="Family" />
          </Field>

          <Field label="Trip Duration" required>
            <Select name="duration" icon={LuClock3} options={durations} placeholder="Select duration" />
          </Field>

          <Field label="Preferred Travel Date" required>
            <label className={box}>
              <LuCalendarDays className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              {!date && <span className="pointer-events-none absolute left-10 text-[#8a8a94]">Select travel date</span>}
              <input
                type="date"
                name="date"
                required
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                onClick={(e) => e.currentTarget.showPicker?.()}
                className={`${bare} [&::-webkit-calendar-picker-indicator]:opacity-0 ${date ? "" : "text-transparent"}`}
              />
            </label>
          </Field>

          <Field label="Number of Travellers" required>
            <div className="flex h-11 items-center gap-3">
              <button
                type="button"
                aria-label="Fewer travellers"
                disabled={travellers <= 1}
                onClick={() => setTravellers((n) => n - 1)}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-[#e3d6c1] bg-white text-ink transition-all duration-200 hover:border-gold hover:bg-gold/10 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <LuMinus aria-hidden />
              </button>
              <output aria-live="polite" className="w-8 text-center text-[16px] font-bold text-ink">
                {travellers}
              </output>
              <input type="hidden" name="travellers" value={travellers} />
              <button
                type="button"
                aria-label="More travellers"
                disabled={travellers >= 30}
                onClick={() => setTravellers((n) => n + 1)}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-[#e3d6c1] bg-white text-ink transition-all duration-200 hover:border-gold hover:bg-gold/10 active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <LuPlus aria-hidden />
              </button>
            </div>
          </Field>

          <Field label="Budget Preference">
            <Select name="budget" icon={LuWallet} options={budgets} defaultValue="Comfortable" />
          </Field>

          <div>
            <label className={`${box} cursor-pointer`}>
              <input
                type="checkbox"
                checked={hasChildren}
                onChange={(event) => setHasChildren(event.target.checked)}
                className="size-4 shrink-0 accent-[#f2b84b]"
              />
              Travelling with children
            </label>
            {hasChildren && (
              <div className="mt-3">
                <label htmlFor="trip-child-ages" className="mb-1.5 block text-[13px] font-semibold text-ink">Children’s ages</label>
                <div className={box}>
                  <input id="trip-child-ages" name="childAges" type="text" required maxLength={120}
                    aria-describedby="trip-child-ages-hint" placeholder="e.g. 4, 9" className={bare} />
                </div>
                <p id="trip-child-ages-hint" className="mt-1 text-xs text-ink/70">Enter each child’s age in years, separated by commas. Use 0 for infants under one year.</p>
              </div>
            )}
          </div>

          <Field label="Approximate Trip Budget (Optional)">
            <label className={box}>
              <LuWallet className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              <input name="approximateBudget" aria-label="Approximate trip budget (optional)" maxLength={80}
                placeholder="Include currency, e.g. ₹75,000 total" className={bare} />
            </label>
          </Field>

          <Field label="Full Name" required>
            <label className={box}>
              <LuUser className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              <input name="name" defaultValue={enquiry.prefill?.name} maxLength={100} required autoComplete="name" placeholder="Enter your full name" className={bare} />
            </label>
          </Field>

          <Field label="Mobile Number" required>
            <EnquiryPhone {...enquiry} className={box} />
          </Field>

          <Field label="Email Address" className="md:col-span-2">
            <label className={box}>
              <LuMail className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              <input name="email" defaultValue={enquiry.prefill?.email} type="email" maxLength={200} autoComplete="email" placeholder="Enter your email address" className={bare} />
            </label>
          </Field>

          <Field label="Additional Requirements (Optional)" className="md:col-span-2">
            <div className="relative rounded-xl border border-[#e3d6c1] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#d6c3a3] focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/30">
              <textarea
                name="notes"
                rows={4}
                maxLength={MAX_NOTES}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about your preferences, special requests, or anything else..."
                className="block w-full resize-none rounded-xl bg-transparent px-3.5 py-3 text-[14px] text-ink outline-none placeholder:text-[#8a8a94]"
              />
              <span className={`absolute bottom-2 right-3 text-[12px] ${notes.length >= MAX_NOTES ? "text-[#e5484d]" : "text-[#8a8a94]"}`}>
                {notes.length} / {MAX_NOTES}
              </span>
            </div>
          </Field>
        </fieldset>

        {enquiry.phone && <div className="mt-4 rounded-xl bg-[#122941]"><EnquiryCode {...enquiry} allowGreeting={false} /></div>}
        <button
          type="submit"
          disabled={enquiry.busy}
          className="group mx-auto mt-8 flex h-12 w-full max-w-[380px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#fbd06a] to-[#f2a634] text-[15px] font-semibold text-navy shadow-lg shadow-gold/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/40 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <LuSend className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:-rotate-12" aria-hidden />
          {enquiry.phone ? (enquiry.busy ? "Verifying…" : "Verify & Send Enquiry") : (enquiry.busy ? "Sending code…" : "Submit Enquiry")}
        </button>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#6b6b72]">
          <LuLock className="shrink-0" aria-hidden />
          Your information is safe with us. We&apos;ll use it only to assist you with your travel plan.
        </p>
      </>)}
    </form>
  );
};

export default EnquiryForm;
