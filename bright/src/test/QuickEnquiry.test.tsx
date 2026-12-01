import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { toast } from "sonner";

import QuickEnquiry from "../pages/home/destination/aboutDestination/QuickEnquiry";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it.each(["Dubai", "Thailand", "Jaipur"])("submits a verified quick enquiry for %s", async (destination) => {
  const fetch = vi.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { challenge_id: "challenge-1", resend_after: 60 } }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { id: "enquiry-1" } }) });
  vi.stubGlobal("fetch", fetch);
  render(<QuickEnquiry destination={destination} />);

  expect(screen.queryByLabelText(/travel date|travellers/i)).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole("textbox", { name: "Full name" }), { target: { value: "Asha Singh" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Phone number" }), { target: { value: "+919876543210" } });
  fireEvent.click(screen.getByRole("button", { name: `Get a ${destination} Plan` }));

  const code = await screen.findByRole("textbox", { name: "Verification code" });
  expect(toast.success).not.toHaveBeenCalled();
  const draft = {
    name: "Asha Singh",
    phone: "+919876543210",
    target: { kind: "destination", destination: destination.toLowerCase() },
  };
  const [otpUrl, otpRequest] = fetch.mock.calls[0];
  expect(otpUrl).toMatch(/\/public\/tour-enquiries\/otp$/);
  expect(JSON.parse(otpRequest.body)).toEqual(draft);

  fireEvent.change(code, { target: { value: "123456" } });
  fireEvent.click(screen.getByRole("button", { name: "Verify & Send Enquiry" }));
  await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Your enquiry was submitted successfully."));
  const [verifyUrl, verifyRequest] = fetch.mock.calls[1];
  expect(verifyUrl).toBe(otpUrl + "/challenge-1/verify");
  expect(JSON.parse(verifyRequest.body)).toEqual({ draft, code: "123456" });
});
