import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { LuChevronDown, LuMail, LuMessageSquareText, LuSend, LuUser } from "react-icons/lu";

import Reveal from "../../../../components/common/Reveal";
import { contactSubjects } from "../../../../data/contact";
import { enquiryOptions } from "../../../../data/enquiry";

const MAX = 500;
const API_URL = (import.meta.env.VITE_PUBLIC_API_URL || import.meta.env.VITE_TOURS_API_URL || "https://bp.nsiif.in").replace(/\/+$/, "");
const SEND_ERROR = "We couldn’t send your message. Please try again or contact us by phone or WhatsApp.";
const box =
  "relative flex h-11 items-center gap-2.5 rounded-xl border border-[#e3d6c1] bg-white px-3.5 text-[14px] text-ink transition-[border-color,box-shadow] duration-200 hover:border-[#d6c3a3] focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/30";
const bare = "h-full w-full min-w-0 bg-transparent outline-none placeholder:text-[#8a8a94]";

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <p className="mb-1.5 text-[13px] font-semibold text-ink">
      {label} <span className="text-[#e5484d]">*</span>
    </p>
    {children}
  </div>
);

/** "How Can We Help You?" message form. */
const ContactForm = () => {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const requestPending = useRef(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (requestPending.current) return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    requestPending.current = true;
    setSending(true);
    try {
      const response = await fetch(`${API_URL}/public/enquiries`, {
        method: "POST",
        credentials: "omit",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: field("name"),
          email: field("email"),
          phone: `${field("countryCode")} ${field("phone")}`,
          subject: field("subject"),
          message: field("message"),
          source: "contact",
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        toast.error(typeof result?.msg === "string" && result.msg ? result.msg : SEND_ERROR);
        return;
      }
      if (result.data?.email_sent !== true) {
        toast.warning("Your enquiry was saved, but we couldn’t email our team. Please call or WhatsApp us if you need help.");
        return;
      }
      toast.success("Message sent! Our team will get back to you shortly.");
      form.reset();
      setMessage("");
    } catch {
      toast.error(SEND_ERROR);
    } finally {
      requestPending.current = false;
      setSending(false);
    }
  };

  return (
    <Reveal delay={0.1} className="h-full">
      <form
        onSubmit={onSubmit}
        aria-busy={sending}
        className="h-full rounded-[24px] border border-[#efe4d2] bg-white p-5 shadow-[0_24px_56px_-30px_rgba(11,31,58,0.45)] sm:p-7"
      >
        <h2 className="font-display text-[26px] font-bold text-ink sm:text-[30px]">How Can We Help You?</h2>
        <p className="mt-1 text-[14px] text-[#4d4d57]">Tell us what you are looking for and our team will get back to you.</p>

        <fieldset disabled={sending} className="mt-6 min-w-0 space-y-4">
          <Field label="Full Name">
            <label className={box}>
              <LuUser className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              <input name="name" required aria-label="Full Name" autoComplete="name" placeholder="Enter your full name" className={bare} />
            </label>
          </Field>

          <Field label="Email Address">
            <label className={box}>
              <LuMail className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              <input name="email" type="email" required aria-label="Email Address" autoComplete="email" placeholder="Enter your email address" className={bare} />
            </label>
          </Field>

          <Field label="WhatsApp / Phone Number">
            <div className="flex gap-2">
              <label className={`${box} w-[104px] shrink-0`}>
                <select name="countryCode" aria-label="Country code" defaultValue="+91" className={`${bare} cursor-pointer appearance-none pr-5`}>
                  {enquiryOptions.countryCodes.map(({ code, flag }) => (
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
                  aria-label="WhatsApp / Phone Number"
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

          <Field label="Subject">
            <label className={box}>
              <LuMessageSquareText className="shrink-0 text-[16px] text-ink/70" aria-hidden />
              <select name="subject" required aria-label="Subject" defaultValue="" className={`${bare} cursor-pointer appearance-none pr-6`}>
                <option value="" disabled>
                  Select a subject
                </option>
                {contactSubjects.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <LuChevronDown className="pointer-events-none absolute right-3.5 text-[16px]" aria-hidden />
            </label>
          </Field>

          <Field label="Your Message">
            <div className="relative rounded-xl border border-[#e3d6c1] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#d6c3a3] focus-within:border-gold focus-within:ring-2 focus-within:ring-gold/30">
              <textarea
                name="message"
                required
                aria-label="Your Message"
                rows={5}
                maxLength={MAX}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your travel plan or any query..."
                className="block w-full resize-none rounded-xl bg-transparent px-3.5 py-3 text-[14px] text-ink outline-none placeholder:text-[#8a8a94]"
              />
              <span className={`absolute bottom-2 right-3 text-[12px] ${message.length >= MAX ? "text-[#e5484d]" : "text-[#8a8a94]"}`}>
                {message.length} / {MAX}
              </span>
            </div>
          </Field>
        </fieldset>

        <button
          type="submit"
          disabled={sending}
          className="group mt-6 flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#fbd06a] to-[#f2a634] text-[15px] font-semibold text-navy shadow-lg shadow-gold/30 transition-all duration-300 enabled:hover:-translate-y-0.5 enabled:hover:shadow-xl enabled:hover:shadow-gold/40 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-wait disabled:opacity-75"
        >
          <LuSend className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:-rotate-12" aria-hidden />
          {sending ? "Sending…" : "Send Message"}
        </button>
      </form>
    </Reveal>
  );
};

export default ContactForm;
