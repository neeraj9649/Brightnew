import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import {
  LuBuilding2, LuLandmark, LuCalendarDays, LuChevronDown, LuClock3, LuLock, LuMail, LuMinus, LuPlane, LuPlus, LuSend, LuTreePalm, LuUser,
  LuUsers, LuWallet,
} from "react-icons/lu";

import { enquiryOptions } from "../../../../data/enquiry";

const { destinations, travellerTypes, durations, budgets, countryCodes } = enquiryOptions;
const destIcons = { Dubai: LuBuilding2, Thailand: LuTreePalm, Jaipur: LuLandmark } as Record<string, typeof LuPlane>;
const apiBase = (import.meta.env.VITE_PUBLIC_API_URL || import.meta.env.VITE_TOURS_API_URL || "https://bp.nsiif.in").replace(/\/+$/, "");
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
  const initialDest = destinations.find((d) => d.toLowerCase() === params.get("destination")?.toLowerCase()) ?? "Dubai";
  const pkg = params.get("package");

  const [date, setDate] = useState(params.get("date") ?? "");
  const [travellers, setTravellers] = useState(Math.min(30, Math.max(1, parseInt(params.get("travellers") ?? "", 10) || 2)));
  const [notes, setNotes] = useState(pkg ? `Interested in: ${pkg}` : "");
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);
  const today = new Date().toISOString().slice(0, 10);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const destination = value("destination");
    const message = [
      `Preferred destination: ${destination}`,
      `Traveller type: ${value("travellerType")}`,
      `Trip duration: ${value("duration")}`,
      `Preferred travel date: ${value("date")}`,
      `Number of travellers: ${value("travellers")}`,
      `Budget preference: ${value("budget")}`,
      value("notes") && `Additional requirements: ${value("notes")}`,
    ].filter(Boolean).join("\n");

    inFlight.current = true;
    setSending(true);
    try {
      const response = await fetch(`${apiBase}/public/enquiries`, {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "trip-plan",
          subject: `Trip enquiry for ${destination}`,
          name: value("name"),
          phone: `${value("countryCode")} ${value("phone")}`,
          email: value("email"),
          message,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        toast.error(result?.msg || "We couldn’t submit your enquiry. Please try again.");
        return;
      }

      if (result.data?.email_sent === true) toast.success("Your enquiry was sent to our travel team.");
      else toast.warning("Your enquiry was saved, but we couldn’t email our team. Please call us if you need help.");
      form.reset();
      setDate("");
      setTravellers(2);
      setNotes("");
    } catch {
      toast.error("We couldn’t submit your enquiry. Please try again.");
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-busy={sending}
      className="rounded-[26px] border border-[#efe4d2] bg-white p-5 shadow-[0_26px_60px_-30px_rgba(11,31,58,0.45)] sm:p-8"
    >
      <h2 className="font-display text-[24px] font-bold text-ink sm:text-[28px]">Let&apos;s Plan Your Trip</h2>
      <p className="mt-1 text-[14px] text-[#4d4d57]">Share a few details about your holiday.</p>

      <div className="mt-6 grid gap-x-6 gap-y-5 md:grid-cols-2">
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

        <Field label="Full Name" required>
          <label className={box}>
            <LuUser className="shrink-0 text-[16px] text-ink/70" aria-hidden />
            <input name="name" maxLength={100} required autoComplete="name" placeholder="Enter your full name" className={bare} />
          </label>
        </Field>

        <Field label="WhatsApp Number" required>
          <div className="flex gap-2">
            <label className={`${box} w-[104px] shrink-0`}>
              <select name="countryCode" aria-label="Country code" defaultValue="+91" className={`${bare} cursor-pointer appearance-none pr-5`}>
                {countryCodes.map(({ code, flag }) => (
                  <option key={code} value={code}>
                    {flag} {code}
                  </option>
                ))}
              </select>
              <LuChevronDown className="pointer-events-none absolute right-2.5 text-[14px]" aria-hidden />
            </label>
            <label className={`${box} flex-1`}>
              <input
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel-national"
                pattern="[0-9 ]{6,15}"
                title="Digits only, 6–15 numbers"
                placeholder="98765 43210"
                className={bare}
              />
            </label>
          </div>
        </Field>

        <Field label="Email Address" className="md:col-span-2">
          <label className={box}>
            <LuMail className="shrink-0 text-[16px] text-ink/70" aria-hidden />
            <input name="email" type="email" maxLength={200} autoComplete="email" placeholder="Enter your email address" className={bare} />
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
      </div>

      <button
        type="submit"
        disabled={sending}
        className="group mx-auto mt-8 flex h-12 w-full max-w-[380px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#fbd06a] to-[#f2a634] text-[15px] font-semibold text-navy shadow-lg shadow-gold/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-gold/40 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        <LuSend className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:-rotate-12" aria-hidden />
        {sending ? "Sending…" : "Submit Enquiry"}
      </button>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[12px] text-[#6b6b72]">
        <LuLock className="shrink-0" aria-hidden />
        Your information is safe with us. We&apos;ll use it only to assist you with your travel plan.
      </p>
    </form>
  );
};

export default EnquiryForm;
