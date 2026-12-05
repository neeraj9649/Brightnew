import type { useTourEnquiry } from "../../hooks/useTourEnquiry";

type Props = Pick<ReturnType<typeof useTourEnquiry>, "busy" | "phone" | "code" | "setCode" | "editDetails" | "resend" | "resendIn" | "whatsappOptIn" | "setWhatsappOptIn"> & { allowGreeting?: boolean };

const link = "underline underline-offset-2 hover:text-gold focus-visible:outline-2 disabled:opacity-60";

export function EnquiryWhatsAppConsent({ busy, whatsappOptIn, setWhatsappOptIn }: Pick<Props, "busy" | "whatsappOptIn" | "setWhatsappOptIn">) {
  return (
    <label className="flex cursor-pointer items-start gap-2 text-xs text-white">
      <input type="checkbox" checked={whatsappOptIn} disabled={busy}
        onChange={(event) => setWhatsappOptIn(event.target.checked)}
        className="mt-0.5 size-4 shrink-0 accent-[#f2b84b]" />
      <span>Send me a WhatsApp confirmation from Bright Wings about this enquiry (optional).</span>
    </label>
  );
}

export default function EnquiryCode({ busy, phone, code, setCode, editDetails, resend, resendIn, whatsappOptIn, setWhatsappOptIn, allowGreeting = true }: Props) {
  return (
    <div className="grid gap-2 rounded-xl border border-white/20 bg-white/5 p-3 text-xs text-white">
      <p aria-live="polite">Enter the 6-digit code sent to <strong>{phone}</strong> by SMS.</p>
      <label className="flex min-h-9 items-center rounded-lg bg-white px-3 text-ink focus-within:ring-2 focus-within:ring-gold">
        <span className="sr-only">Verification code</span>
        <input
          autoFocus
          name="code"
          autoComplete="one-time-code"
          inputMode="numeric"
          pattern="[0-9]{6}"
          maxLength={6}
          required
          disabled={busy}
          value={code}
          onChange={(event) => setCode(event.target.value.replace(/[^0-9]/g, ""))}
          placeholder="6-digit code"
          className="w-full bg-transparent text-base tracking-wider outline-none"
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" onClick={editDetails} disabled={busy} className={link}>Edit details</button>
        <button type="button" onClick={resend} disabled={busy || resendIn > 0} className={link}>
          {resendIn > 0 ? `Resend in ${resendIn}s` : "Resend code"}
        </button>
      </div>
      {allowGreeting && <EnquiryWhatsAppConsent busy={busy} whatsappOptIn={whatsappOptIn} setWhatsappOptIn={setWhatsappOptIn} />}
    </div>
  );
}
