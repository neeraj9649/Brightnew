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

it.each([true, false])("verifies an international mobile number before sending a trip enquiry (children: %s)", async (hasChildren) => {
  const ok = (data: unknown) => ({ ok: true, json: async () => ({ success: true, data }) });
  const fetch = vi.fn()
    .mockResolvedValueOnce(ok(null))
    .mockResolvedValueOnce(ok({ challenge_id: "trip-code", resend_after: 60 }))
    .mockResolvedValueOnce(ok({ id: "trip-1" }));
  vi.stubGlobal("fetch", fetch);
  const { container } = render(<MemoryRouter initialEntries={["/enquiry?destination=Jaipur&date=2099-11-28&travellers=3"]}>
    <EnquiryForm />
  </MemoryRouter>);

  expect(screen.queryByText("Trip Details")).not.toBeInTheDocument();
  expect(screen.queryByText("Traveller Details")).not.toBeInTheDocument();
  expect(screen.queryByText("Additional Information")).not.toBeInTheDocument();
  await screen.findByPlaceholderText("Enter your full name");
  fireEvent.change(container.querySelector('select[name="duration"]')!, { target: { value: "3 – 4 Days" } });
  fireEvent.change(screen.getByPlaceholderText("Enter your full name"), { target: { value: "Asha Singh" } });
  fireEvent.click(screen.getByRole("button", { name: "Country calling code" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Search countries or calling codes" }), { target: { value: "Brazil" } });
  fireEvent.click(screen.getByRole("button", { name: "Brazil +55" }));
  const phone = screen.getByRole("textbox", { name: "Phone number" });
  expect(phone).toHaveAttribute("maxlength", "11");
  fireEvent.change(phone, { target: { value: "11987654321" } });
  const children = screen.getByRole("checkbox", { name: "Travelling with children" });
  expect(children).not.toBeChecked();
  expect(screen.queryByLabelText("Children’s ages")).not.toBeInTheDocument();
  if (hasChildren) {
    fireEvent.click(children);
    const ages = screen.getByLabelText("Children’s ages");
    fireEvent.change(ages, { target: { value: "18" } });
    fireEvent.click(screen.getByRole("button", { name: "Submit Enquiry" }));
    expect(fetch).toHaveBeenCalledTimes(1);
    fireEvent.change(ages, { target: { value: "0, 9" } });
    fireEvent.change(screen.getByLabelText("Approximate trip budget (optional)"), { target: { value: "₹75,000 total" } });
  }
  fireEvent.click(screen.getByRole("button", { name: "Submit Enquiry" }));

  const code = await screen.findByRole("textbox", { name: "Verification code" });
  expect(screen.getByText(/\+5511987654321/)).toBeInTheDocument();
  expect(screen.queryByRole("checkbox", { name: /WhatsApp confirmation/i })).not.toBeInTheDocument();
  expect(toast.success).not.toHaveBeenCalled();
  const [url, options] = fetch.mock.calls[1];
  expect(url).toMatch(/\/public\/tour-enquiries\/otp$/);
  const draft = JSON.parse(options.body);
  expect(draft).toMatchObject({ name: "Asha Singh", phone: "+5511987654321",
    target: { kind: "trip_plan", destination: "rajasthan", email: "" } });
  const body = draft.target;
  expect(body.message).toContain("Preferred travel date: 2099-11-28");
  expect(body.message).toContain("Number of travellers: 3");
  if (hasChildren) {
    expect(body.message).toContain("Travelling with children: Yes");
    expect(body.message).toContain("Children’s ages (years): 0, 9");
    expect(body.message).toContain("Approximate trip budget: ₹75,000 total");
  } else {
    expect(body.message).toContain("Travelling with children: No");
    expect(body.message).not.toContain("Children’s ages");
    expect(body.message).not.toContain("Approximate trip budget");
  }
  fireEvent.change(code, { target: { value: "123456" } });
  fireEvent.click(screen.getByRole("button", { name: "Verify & Send Enquiry" }));
  await waitFor(() => expect(toast.success).toHaveBeenCalled());
  expect(JSON.parse(fetch.mock.calls[2][1].body)).toEqual({ draft, code: "123456", whatsapp_opt_in: false });
  expect(screen.getByText("Hey, Asha Singh!")).toBeInTheDocument();
});
