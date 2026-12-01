import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";

type EnquiryTarget =
  | { kind: "destination"; destination: string }
  | (({ kind: "tour"; tour_id: string } | { kind: "service"; service_slug: string }) & {
      email: string; date: string | null; travellers: string; whatsapp_opt_in: boolean;
    });

type Draft = { name: string; phone: string; target: EnquiryTarget };
type Challenge = { challenge_id: string; resend_after: number };
const apiBase = (import.meta.env.VITE_PUBLIC_API_URL || import.meta.env.VITE_TOURS_API_URL || "https://bp.nsiif.in")
  .replace(/\/+$/, "");
const otpUrl = `${apiBase}/public/tour-enquiries/otp`;

async function post<T>(url: string, body: unknown, fallback: string): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.success !== true) {
    throw new Error(typeof result?.msg === "string" && result.msg ? result.msg : fallback);
  }
  return result.data;
}

export function useTourEnquiry(getTarget: (values: FormData) => EnquiryTarget) {
  const [challenge, setChallenge] = useState<{ id: string; draft: Draft; resendAt: number }>();
  const [code, setCode] = useState("");
  const [now, setNow] = useState(Date.now);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const resendAt = challenge?.resendAt;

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

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (challenge) {
      await run(async () => {
        await post(`${otpUrl}/${encodeURIComponent(challenge.id)}/verify`, { draft: challenge.draft, code },
          "We couldn’t verify your code. Please try again.");
        form.reset();
        editDetails();
        toast.success("Your enquiry was submitted successfully.");
      }, "We couldn’t verify your code. Please try again.");
      return;
    }
    const values = new FormData(form);
    const draft = {
      name: String(values.get("name") ?? "").trim(),
      phone: String(values.get("phone") ?? "").trim(),
      target: getTarget(values),
    };
    await run(() => sendCode(draft), "We couldn’t send your code. Please try again.");
  }

  function resend() {
    if (!challenge || resendIn > 0) return;
    void run(() => sendCode(challenge.draft), "We couldn’t resend your code. Please try again.");
  }

  return { submit, busy, phone: challenge?.draft.phone, code, setCode, editDetails, resend, resendIn };
}
