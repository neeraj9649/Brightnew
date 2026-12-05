import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { toast } from "sonner";

import ContactForm from "../pages/home/contact/contactForm/ContactForm";

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), warning: vi.fn(), error: vi.fn() },
}));

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

function filledForm() {
  render(<ContactForm />);
  fireEvent.change(screen.getByRole("textbox", { name: "Full Name" }), { target: { value: "Asha Sharma" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Email Address" }), { target: { value: "asha@example.com" } });
  fireEvent.change(screen.getByRole("textbox", { name: "WhatsApp / Phone Number" }), { target: { value: "98765 43210" } });
  fireEvent.change(screen.getByRole("combobox", { name: "Subject" }), { target: { value: "Dubai Holiday" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Your Message" }), { target: { value: "Five days in Dubai" } });
  return screen.getByRole<HTMLButtonElement>("button", { name: "Send Message" }).form!;
}

it("sends every field once and waits for mail confirmation before showing success and clearing the form", async () => {
  let resolveEnquiry!: (value: Response) => void;
  const fetch = vi.fn(() => new Promise<Response>((resolve) => { resolveEnquiry = resolve; }));
  vi.stubGlobal("fetch", fetch);
  const form = filledForm();
  fireEvent.click(screen.getByRole("button", { name: "Country calling code" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Search countries or calling codes" }), { target: { value: "Brazil" } });
  fireEvent.click(screen.getByRole("button", { name: "Brazil +55" }));
  const phone = screen.getByRole("textbox", { name: "WhatsApp / Phone Number" });
  fireEvent.change(phone, { target: { value: "11" } });
  fireEvent.submit(form);
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.change(phone, { target: { value: "1132345678" } });

  fireEvent.submit(form);
  expect(screen.getByRole("button", { name: "Sending…" })).toBeDisabled();
  expect(screen.getByRole("textbox", { name: "Your Message" })).toBeDisabled();
  fireEvent.submit(form);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(toast.success).not.toHaveBeenCalled();
  expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/\/public\/enquiries$/), {
    method: "POST",
    credentials: "omit",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Asha Sharma",
      email: "asha@example.com",
      phone: "+551132345678",
      subject: "Dubai Holiday",
      message: "Five days in Dubai",
      source: "contact",
    }),
  });

  resolveEnquiry(Response.json({ success: true, data: { email_sent: true } }));
  await waitFor(() => expect(toast.success).toHaveBeenCalledTimes(1));
  expect(screen.getByRole("combobox", { name: "Subject" })).toHaveValue("");
  expect(screen.getByRole("textbox", { name: "Your Message" })).toHaveValue("");
  expect(screen.getByRole("button", { name: "Send Message" })).toBeEnabled();
});

it("warns and preserves the form when the enquiry is saved but email delivery fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ success: true, data: { email_sent: false } })));
  fireEvent.submit(filledForm());

  await waitFor(() => expect(toast.warning).toHaveBeenCalledWith(expect.stringContaining("Your enquiry was saved")));
  expect(toast.success).not.toHaveBeenCalled();
  expect(screen.getByRole("textbox", { name: "Your Message" })).toHaveValue("Five days in Dubai");
  expect(screen.getByRole("button", { name: "Send Message" })).toBeEnabled();
});

it("reports a rejected submission and preserves the entered data", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ success: false, msg: "Too many messages" }, { status: 429 })));
  fireEvent.submit(filledForm());

  await waitFor(() => expect(toast.error).toHaveBeenCalledWith("Too many messages"));
  expect(toast.success).not.toHaveBeenCalled();
  expect(screen.getByRole("textbox", { name: "Your Message" })).toHaveValue("Five days in Dubai");
});
