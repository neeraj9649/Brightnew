import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { toast } from "sonner";

import ServiceDetail from "../pages/home/services/ServiceDetail";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it("verifies a detailed service enquiry by SMS and includes the selected service", async () => {
  const ok = (data: unknown) => ({ ok: true, json: async () => ({ success: true, data }) });
  const fetch = vi.fn()
    .mockResolvedValueOnce(ok({ slug: "flights", kind: "flights", title: "Flight Arrangements", description: "Plan your flight.", image: "", secondary_image: "", benefits: [], offers: [] }))
    .mockResolvedValueOnce(ok({ challenge_id: "service-demo", resend_after: 60 }))
    .mockResolvedValueOnce(ok({ id: "enquiry-demo" }));
  vi.stubGlobal("fetch", (url: string, options: RequestInit) =>
    url.includes("/public/tour-enquiries/session?") ? Promise.resolve(ok(null)) : fetch(url, options));

  render(<HelmetProvider><MemoryRouter initialEntries={["/services/flights"]}>
    <Routes><Route path="/services/:slug" element={<ServiceDetail />} /></Routes>
  </MemoryRouter></HelmetProvider>);
  await screen.findByRole("heading", { name: "Enquire About This Service" });

  await screen.findByLabelText("Full name");
  for (const [label, value] of [["Full name", "Demo Visitor"], ["Email address", "demo@example.com"], ["Phone number", "9876543210"], ["Number of travellers", "2"]]) {
    fireEvent.change(screen.getByLabelText(label), { target: { value } });
  }
  fireEvent.click(screen.getByRole("button", { name: "Submit Enquiry" }));
  const code = await screen.findByRole("textbox", { name: "Verification code" });
  expect(screen.getByText(/by SMS/)).toBeInTheDocument();
  expect(toast.success).not.toHaveBeenCalled();

  const draft = {
    name: "Demo Visitor", phone: "+919876543210",
    target: { kind: "service", service_slug: "flights", email: "demo@example.com", travellers: "2", date: null },
  };
  expect(JSON.parse(fetch.mock.calls[1][1].body)).toEqual(draft);
  fireEvent.change(code, { target: { value: "123456" } });
  fireEvent.click(screen.getByRole("button", { name: "Verify & Send Enquiry" }));
  await waitFor(() => expect(toast.success).toHaveBeenCalled());
  expect(screen.getByText("Hey, Demo Visitor!")).toBeInTheDocument();
  expect(screen.getByText("We received your enquiry about Flight Arrangements.")).toBeInTheDocument();
  expect(fetch.mock.calls[2][0]).toMatch(/\/public\/tour-enquiries\/otp\/service-demo\/verify$/);
  expect(JSON.parse(fetch.mock.calls[2][1].body)).toEqual({ draft, code: "123456", whatsapp_opt_in: false });
});
