import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { parsePhoneNumberFromString } from "libphonenumber-js/max";
import { enquiryMobileNumber, type EnquiryCountry } from "../services/enquiryPhone";

type EnquiryTarget =
  | { kind: "destination"; destination: string }
  | { kind: "trip_plan"; destination: string; email: string; message: string }
  | (({ kind: "tour"; tour_id: string } | { kind: "service"; service_slug: string }) & {
      email: string; date: string | null; travellers: string;
    });

type Draft = { name: string; phone: string; target: EnquiryTarget };
type Challenge = { challenge_id: string; resend_after: number };
const sessionUrl = "/public/tour-enquiries/session";
const otpUrl = "/public/tour-enquiries/otp";

class EnquiryRequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function post<T>(url: string, body: unknown, fallback: string): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true) {
    throw new EnquiryRequestError(typeof result?.msg === "string" && result.msg ? result.msg : fallback, response.status);
  }
  return result.data;
}

type Prefill = {
  name: string;
  country: EnquiryCountry;
  nationalPhone: string;
  email?: string;
  travellers?: string;
};

type Receipt = { id: string; name: string; target: string };
type SavedSession = {
  profile: { name: string; phone: string; email: string | null; travellers: string | null } | null;
  receipt: Receipt | null;
};

const groupValues: Record<string, string> = {
  "1 traveller": "1",
  "2 travellers": "2",
  "3–5 travellers": "3–5",
  "6 or more travellers": "6+",
};

export function useTourEnquiry(targetKey: string, getTarget: (values: FormData) => EnquiryTarget | null) {
  const [challenge, setChallenge] = useState<{ id: string; draft: Draft; resendAt: number }>();
  const [code, setCode] = useState("");
  const [prefill, setPrefill] = useState<Prefill>();
  const [savedReceipt, setReceipt] = useState<Receipt>();
  const [restoredTarget, setRestoredTarget] = useState<string>();
  const [verifiedPhone, setVerifiedPhone] = useState<string>();
  const receipt = savedReceipt?.target === targetKey ? savedReceipt : undefined;
  const restoring = restoredTarget !== targetKey;
  const [country, setSelectedCountry] = useState<EnquiryCountry>("IN");
  const [nationalPhone, setNationalPhone] = useState("");
  const [whatsappOptIn, setWhatsappOptIn] = useState(false);

  function setCountry(next: EnquiryCountry) {
    setSelectedCountry(next);
    setNationalPhone("");
  }
  const [now, setNow] = useState(Date.now);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const resendAt = challenge?.resendAt;
  const canSubmitWithoutCode = Boolean(verifiedPhone && enquiryMobileNumber(country, nationalPhone) === verifiedPhone);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    setReceipt(undefined);
    setVerifiedPhone(undefined);
    setPrefill(undefined);
    setSelectedCountry("IN");
    setNationalPhone("");
    setChallenge(undefined);
    setCode("");
    setWhatsappOptIn(false);
    async function restore() {
      try {
        const params = new URLSearchParams({ target: targetKey });
        const response = await fetch(`${sessionUrl}?${params}`, {
          signal: controller.signal,
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!response.ok) return;
        const result: { data: SavedSession | null; success: boolean } = await response.json();
        if (!active || !result.success || !result.data) return;
        const { profile, receipt: savedReceipt } = result.data;
        if (profile) {
          const phone = parsePhoneNumberFromString(profile.phone);
          if (phone?.country) {
            setVerifiedPhone(phone.number);
            setSelectedCountry(phone.country);
            setNationalPhone(phone.nationalNumber);
          }
          setPrefill({
            name: profile.name,
            country: phone?.country ?? "IN",
            nationalPhone: phone?.country ? phone.nationalNumber : "",
            email: profile.email ?? undefined,
            travellers: groupValues[profile.travellers ?? ""],
          });
        }
        if (savedReceipt?.target === targetKey) setReceipt(savedReceipt);
      } catch {
        // The form stays usable if the saved session cannot be loaded.
      } finally {
        window.clearTimeout(timeout);
        if (active) setRestoredTarget(targetKey);
      }
    }
    void restore();
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [targetKey]);

  useEffect(() => {
    if (resendAt === undefined) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= resendAt) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendAt]);

  const resendIn = resendAt === undefined ? 0 : Math.max(0, Math.ceil((resendAt - now) / 1000));

  function editDetails() {
    setChallenge(undefined);
    setCode("");
    setWhatsappOptIn(false);
  }

  async function sendCode(draft: Draft) {
    const result = await post<Challenge>(otpUrl, draft, "We couldn’t send your code. Please try again.");
    if (!result?.challenge_id) throw new Error("We couldn’t start phone verification. Please try again.");
    const sentAt = Date.now();
    setNow(sentAt);
    setChallenge({ id: result.challenge_id, draft, resendAt: sentAt + result.resend_after * 1000 });
    setCode("");
  }

  async function run(action: () => Promise<void>, fallback: string) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      await action();
    } catch (error) {
      toast.error(error instanceof Error && error.message !== "Failed to fetch" ? error.message : fallback);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  function confirm(draft: Draft, id: string) {
    const { name, phone, target } = draft;
    const samePhone = prefill && enquiryMobileNumber(prefill.country, prefill.nationalPhone) === phone;
    const details: Prefill = { ...(samePhone ? prefill : undefined), name, country, nationalPhone };
    if (target.kind !== "destination") {
      details.email = target.email;
      if (target.kind !== "trip_plan") details.travellers = target.travellers;
    }
    setPrefill(details);
    setVerifiedPhone(phone);
    setReceipt({ id, name, target: targetKey });
    editDetails();
    toast.success("Your enquiry was submitted successfully.");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (restoring || receipt) return;
    if (challenge) {
      await run(async () => {
        const result = await post<{ id: string }>(`${otpUrl}/${encodeURIComponent(challenge.id)}/verify`, { draft: challenge.draft, code, whatsapp_opt_in: whatsappOptIn },
          "We couldn’t verify your code. Please try again.");
        confirm(challenge.draft, result.id);
      }, "We couldn’t verify your code. Please try again.");
      return;
    }
    const phone = enquiryMobileNumber(country, nationalPhone);
    if (!phone) {
      toast.error("Enter a valid mobile number for the selected country, without its country code or leading zero.");
      return;
    }
    const values = new FormData(form);
    const target = getTarget(values);
    if (!target) return;
    const draft = {
      name: String(values.get("name") ?? "").trim(),
      phone,
      target,
    };
    if (!canSubmitWithoutCode) {
      await run(() => sendCode(draft), "We couldn’t send your code. Please try again.");
      return;
    }
    const fallback = "We couldn’t submit your enquiry. Please try again.";
    await run(async () => {
      try {
        const result = await post<{ id: string }>(`${sessionUrl}/submit`, { draft, whatsapp_opt_in: whatsappOptIn }, fallback);
        confirm(draft, result.id);
      } catch (error) {
        if (!(error instanceof EnquiryRequestError) || error.status !== 401) throw error;
        setVerifiedPhone(undefined);
        await sendCode(draft);
      }
    }, fallback);
  }

  function resend() {
    if (!challenge || resendIn > 0) return;
    void run(() => sendCode(challenge.draft), "We couldn’t resend your code. Please try again.");
  }

  function startAnother() {
    if (!receipt) return;
    const fallback = "We couldn’t start another enquiry. Please try again.";
    void run(async () => {
      await post(`${sessionUrl}/dismiss`, { target: targetKey, id: receipt.id }, fallback);
      setReceipt(undefined);
    }, fallback);
  }

  return { submit, busy, restoring, canSubmitWithoutCode, confirmedName: receipt?.name, prefill, startAnother, phone: challenge?.draft.phone, code, setCode, editDetails, resend, resendIn, country, setCountry, nationalPhone, setNationalPhone, whatsappOptIn, setWhatsappOptIn };
}
