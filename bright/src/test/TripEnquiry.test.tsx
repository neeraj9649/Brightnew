import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import { toast } from "sonner";
import EnquiryForm from "../pages/home/enquiry/enquiryForm/EnquiryForm";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), warning: vi.fn(), error: vi.fn() } }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it.each([true, false])("submits trip details and reports the email result (%s)", async (emailSent) => {
  const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true, data: { email_sent: emailSent } }) });
  vi.stubGlobal("fetch", fetch);
  const { container } = render(<MemoryRouter initialEntries={["/enquiry?destination=Jaipur&date=2099-11-28&travellers=3"]}>
    <EnquiryForm />
  </MemoryRouter>);

  expect(screen.queryByText("Trip Details")).not.toBeInTheDocument();
  expect(screen.queryByText("Traveller Details")).not.toBeInTheDocument();
  expect(screen.queryByText("Additional Information")).not.toBeInTheDocument();
  fireEvent.change(container.querySelector('select[name="duration"]')!, { target: { value: "3 – 4 Days" } });
  fireEvent.change(screen.getByPlaceholderText("Enter your full name"), { target: { value: "Asha Singh" } });
  fireEvent.change(screen.getByPlaceholderText("98765 43210"), { target: { value: "9876543210" } });
  fireEvent.click(screen.getByRole("button", { name: "Submit Enquiry" }));

  await waitFor(() => expect(emailSent ? toast.success : toast.warning).toHaveBeenCalled());
  expect(emailSent ? toast.warning : toast.success).not.toHaveBeenCalled();
  const [url, options] = fetch.mock.calls[0];
  expect(url).toMatch(/\/public\/enquiries$/);
  const body = JSON.parse(options.body);
  expect(body).toMatchObject({ source: "trip-plan", subject: "Trip enquiry for Jaipur", name: "Asha Singh", phone: "+91 9876543210", email: "" });
  expect(body.message).toContain("Preferred travel date: 2099-11-28");
  expect(body.message).toContain("Number of travellers: 3");
});
