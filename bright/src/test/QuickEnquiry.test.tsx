import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { toast } from "sonner";

import QuickEnquiry from "../pages/home/destination/aboutDestination/QuickEnquiry";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it.each(["Dubai", "Thailand", "Rajasthan"])("submits a verified quick enquiry for %s", async (destination) => {
  const fetch = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { challenge_id: "challenge-1", resend_after: 60 } }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { id: "enquiry-1" } }) });
  let saved = false;
  let dismissed = false;
  const sessionSubmissions = vi.fn();
  const target = `destination:${destination.toLowerCase()}`;
  const reply = (data: unknown) => Promise.resolve({ ok: true, json: async () => ({ success: true, data }) });
  vi.stubGlobal("fetch", async (url: string, options: RequestInit) => {
    if (url.includes("/session?")) {
      expect(options.credentials).toBe("same-origin");
      const page = new URL(url, "https://example.test").searchParams.get("target");
      return reply(saved ? {
        profile: { name: "Asha Singh", phone: "+971501234567", email: null, travellers: null },
        // Simulate a response carrying a stale receipt from another destination.
        receipt: (!dismissed || page !== target) ? { id: "enquiry-1", name: "Asha Singh", target } : null,
      } : null);
    }
    if (url.endsWith("/session/submit")) {
      sessionSubmissions(JSON.parse(String(options.body)));
      return reply({ id: "enquiry-2" });
    }
    if (url.endsWith("/session/dismiss")) {
      expect(JSON.parse(String(options.body))).toEqual({ target, id: "enquiry-1" });
      dismissed = true;
      return reply({});
    }
    const result = await fetch(url, options);
    if (url.endsWith("/verify")) saved = true;
    return result;
  });
  const view = render(<QuickEnquiry destination={destination} />);

  expect(screen.queryByLabelText(/travel date|travellers/i)).not.toBeInTheDocument();
  fireEvent.change(await screen.findByRole("textbox", { name: "Full name" }), { target: { value: "Asha Singh" } });
  const country = screen.getByRole("button", { name: "Country calling code" });
  const phone = screen.getByRole("textbox", { name: "Phone number" });
  fireEvent.click(country);
  expect(screen.getByRole("button", { name: "Brazil +55" })).toBeInTheDocument();
  fireEvent.change(screen.getByRole("textbox", { name: "Search countries or calling codes" }), { target: { value: "+971" } });
  fireEvent.click(screen.getByRole("button", { name: "United Arab Emirates +971" }));
  expect(phone).toHaveAttribute("maxlength", "9");
  fireEvent.change(phone, { target: { value: "50123456" } });
  fireEvent.click(screen.getByRole("button", { name: `Get a ${destination} Plan` }));
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.change(phone, { target: { value: "501234567890" } });
  expect(phone).toHaveValue("501234567");
  fireEvent.click(screen.getByRole("button", { name: `Get a ${destination} Plan` }));

  const code = await screen.findByRole("textbox", { name: "Verification code" });
  expect(toast.success).not.toHaveBeenCalled();
  const draft = {
    name: "Asha Singh",
    phone: "+971501234567",
    target: { kind: "destination", destination: destination.toLowerCase() },
  };
  const [otpUrl, otpRequest] = fetch.mock.calls[0];
  expect(otpUrl).toMatch(/\/public\/tour-enquiries\/otp$/);
  expect(JSON.parse(otpRequest.body)).toEqual(draft);

  fireEvent.change(code, { target: { value: "123456" } });
  const greeting = screen.getByRole("checkbox", { name: /WhatsApp confirmation/i });
  expect(greeting).not.toBeChecked();
  fireEvent.click(greeting);
  fireEvent.click(screen.getByRole("button", { name: "Verify & Send Enquiry" }));
  await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Your enquiry was submitted successfully."));
  expect(await screen.findByText("Hey, Asha Singh!")).toBeInTheDocument();
  expect(screen.getByText(`We received your enquiry about ${destination}.`)).toBeInTheDocument();
  expect(screen.queryByRole("textbox", { name: "Full name" })).not.toBeInTheDocument();
  view.unmount();
  const reloaded = render(<QuickEnquiry destination={destination} />);
  expect(await screen.findByText("Hey, Asha Singh!")).toBeInTheDocument();
  expect(screen.queryByRole("textbox", { name: "Full name" })).not.toBeInTheDocument();
  reloaded.unmount();

  const otherDestination = destination === "Thailand" ? "Dubai" : "Thailand";
  const other = render(<QuickEnquiry destination={otherDestination} />);
  expect(await screen.findByRole("textbox", { name: "Full name" })).toHaveValue("Asha Singh");
  expect(screen.getByRole("textbox", { name: "Phone number" })).toHaveValue("501234567");
  expect(screen.getByRole("button", { name: "Country calling code" })).toHaveTextContent("+971");
  expect(screen.queryByText("Hey, Asha Singh!")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: `Get a ${otherDestination} Plan` }));
  expect(await screen.findByText(`We received your enquiry about ${otherDestination}.`)).toBeInTheDocument();
  expect(screen.queryByRole("textbox", { name: "Verification code" })).not.toBeInTheDocument();
  expect(sessionSubmissions).toHaveBeenCalledOnce();
  expect(sessionSubmissions).toHaveBeenCalledWith({
    draft: { ...draft, target: { kind: "destination", destination: otherDestination.toLowerCase() } },
    whatsapp_opt_in: false,
  });
  expect(fetch).toHaveBeenCalledTimes(2);
  other.unmount();

  const previous = render(<QuickEnquiry destination={destination} />);
  fireEvent.click(await screen.findByRole("button", { name: "Send another enquiry" }));
  expect(await screen.findByRole("textbox", { name: "Full name" })).toHaveValue("Asha Singh");
  previous.unmount();
  render(<QuickEnquiry destination={destination} />);
  expect(await screen.findByRole("textbox", { name: "Full name" })).toHaveValue("Asha Singh");
  const [verifyUrl, verifyRequest] = fetch.mock.calls[1];
  expect(verifyUrl).toBe(otpUrl + "/challenge-1/verify");
  expect(JSON.parse(verifyRequest.body)).toEqual({ draft, code: "123456", whatsapp_opt_in: true });
});

it("falls back to SMS if the browser's verified session expired before submit", async () => {
  const endpoints: string[] = [];
  vi.stubGlobal("fetch", async (url: string) => {
    endpoints.push(url);
    if (url.includes("/session?")) return Response.json({ success: true, data: {
      profile: { name: "Asha Singh", phone: "+919876543210", email: null, travellers: null },
      receipt: null,
    } });
    if (url.endsWith("/session/submit")) return Response.json({ success: false }, { status: 401 });
    return Response.json({ success: true, data: { challenge_id: "new-code", resend_after: 60 } });
  });
  render(<QuickEnquiry destination="Rajasthan" />);
  fireEvent.click(await screen.findByRole("button", { name: "Get a Rajasthan Plan" }));
  expect(await screen.findByRole("textbox", { name: "Verification code" })).toBeInTheDocument();
  expect(endpoints.slice(1)).toEqual(["/public/tour-enquiries/session/submit", "/public/tour-enquiries/otp"]);
});
