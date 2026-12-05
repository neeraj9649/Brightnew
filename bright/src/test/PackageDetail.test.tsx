import DetailedEnquiry from "../components/common/DetailedEnquiry";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import PackageDetail from "../pages/home/packages/detail/PackageDetail";
import PackageList from "../pages/home/packages/packageList/PackageList";
import { toast } from "sonner";
import type { TourDetail } from "../services/tours";

vi.mock("sonner", () => ({ toast: { success: vi.fn(), warning: vi.fn(), error: vi.fn() } }));

const id = "bc082d18-b092-45ed-8e72-552c81320000";
const fullTour: TourDetail = {
  id, title: "Phuket & Krabi", headline: "The Andaman Escape", package_type: "holiday",
  card_image: "https://example.test/card.jpg", location: "Thailand", duration: "5 days", activity_type: "Island escape",
  overview: "Travel along the coast.", highlights: ["Beach time"], faqs: [{ question: "Is it customisable?", answer: "Yes." }],
  slider_images: ["https://example.test/beach.jpg", "https://example.test/boat.jpg"],
  presentation: {
    summary: "A coastal holiday.", hero_image: "", audience: "Families",
    hotels: [{ title: "Seaside hotel", text: "", image: "" }],
    activities: [{ title: "Island cruise", text: "", image: "https://example.test/cruise.jpg" }],
    travel_info: [{ label: "Currency", value: "Thai baht" }],
  },
};
const mockTour = (tour: TourDetail | null) => {
  const fetch = vi.fn().mockResolvedValue({
    ok: Boolean(tour),
    status: tour ? 200 : 404,
    json: async () => ({ data: tour }),
  });
  vi.stubGlobal("fetch", (url: string, options: RequestInit) => (
    url.includes("/public/stories?")
      ? Promise.resolve({ ok: true, json: async () => ({ success: true, data: [] }) })
      : url.includes("/public/tour-enquiries/session?")
        ? Promise.resolve({ ok: true, json: async () => ({
            success: true,
            data: url.includes("another-tour") ? {
              profile: { name: "Asha Singh", phone: "+919876543210", email: "asha@example.com", travellers: "3–5 travellers" },
              receipt: { id: "enquiry-1", name: "Asha Singh", target: `tour:${id}` },
            } : null,
          }) })
        : fetch(url, options)
  ));
  return fetch;
};

function openPackage() {
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[`/packages/${id}`]}>
        <Routes><Route path="/packages/:id" element={<PackageDetail />} /></Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("loads the detail by UUID and renders the fields returned by the API", async () => {
  const fetch = mockTour(fullTour);
  openPackage();
  expect(await screen.findByRole("heading", { name: fullTour.headline })).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining(`/public/tours/id/${id}`), expect.anything());
  for (const text of ["Thailand", "5 days", "Island escape", "Seaside hotel", "Thai baht", "Is it customisable?"]) {
    expect(screen.getByText(text)).toBeInTheDocument();
  }
  expect(screen.getByRole("link", { name: "Activities" })).toHaveAttribute("href", "#activities");
});

it("reserves a loading layout and prioritizes the hero image over secondary media", async () => {
  let completeRequest!: (value: unknown) => void;
  vi.stubGlobal("fetch", vi.fn().mockImplementation(() => new Promise((resolve) => { completeRequest = resolve; })));
  const { container } = openPackage();
  expect(screen.getByRole("status")).toHaveTextContent("Loading tour details…");
  expect(container.querySelector(".pd-hero-grid .pd-placeholder-gallery")).toBeInTheDocument();

  await act(async () => {
    completeRequest({
      ok: true,
      json: async () => ({ data: fullTour }),
    });
  });
  expect(await screen.findByRole("heading", { name: fullTour.headline })).toBeInTheDocument();
  expect(container.querySelector(".pd-hero-image")).toHaveAttribute("fetchpriority", "high");
  expect(container.querySelector(".pd-hero-image")).toHaveAttribute("loading", "eager");
  expect(container.querySelector(".pd-gallery button:nth-child(2) img")).toHaveAttribute("loading", "lazy");
});

it("omits empty hero facts, gallery and content tabs", async () => {
  mockTour({
    ...fullTour, headline: "", location: "", duration: "", activity_type: "", overview: "", highlights: [], faqs: [], slider_images: [],
    presentation: { summary: "", hero_image: "", audience: "", hotels: [], activities: [], travel_info: [] },
  });
  const { container } = openPackage();
  expect(await screen.findByRole("heading", { name: fullTour.title })).toBeInTheDocument();
  expect(container.querySelector(".pd-facts, .pd-location, .pd-gallery")).toBeNull();
  expect(screen.queryByRole("navigation", { name: "Package sections" })).toBeNull();
});

it("opens the selected gallery photo and cycles through the API images", async () => {
  mockTour(fullTour);
  openPackage();
  await screen.findByRole("heading", { name: fullTour.headline });
  fireEvent.click(screen.getByRole("button", { name: "View Phuket & Krabi photo 2" }));
  const gallery = screen.getByRole("dialog", { name: "Photo gallery" });
  expect(screen.getByRole("img", { name: "Phuket & Krabi photo 2" })).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Previous photo" }));
  expect(screen.getByRole("img", { name: "Phuket & Krabi photo 1" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
  expect(screen.getByRole("img", { name: "Phuket & Krabi photo 2" })).toBeInTheDocument();

  const next = within(gallery).getByRole("button", { name: "Next photo" });
  fireEvent.click(next);
  expect(within(gallery).getByRole("img", { name: "Island cruise" })).toBeInTheDocument();
  fireEvent.click(next);
  expect(within(gallery).getByRole("img", { name: "Phuket & Krabi photo 1" })).toBeInTheDocument();
  fireEvent.keyDown(gallery, { key: "ArrowLeft" });
  expect(within(gallery).getByRole("img", { name: "Island cruise" })).toBeInTheDocument();

  fireEvent.click(next.parentElement!);
  expect(gallery).toBeInTheDocument();

  fireEvent.keyDown(gallery, { key: "Escape" });
  expect(screen.queryByRole("dialog", { name: "Photo gallery" })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "View photos of Island cruise" }));
  expect(screen.getByRole("img", { name: "Island cruise" })).toBeInTheDocument();
});

it.each(["", "2099-03-01"])("verifies the phone before submitting a tour enquiry with date %s", async (date) => {
  const fetch = mockTour(fullTour);
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ data: fullTour }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { challenge_id: "challenge-1", resend_after: 60 } }) })
    .mockResolvedValueOnce({ ok: false, json: async () => ({ success: false, msg: "That code is incorrect." }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { id: "enquiry-1" } }) });
  openPackage();
  await screen.findByRole("heading", { name: fullTour.headline });
  fireEvent.change(await screen.findByRole("textbox", { name: "Full name" }), { target: { value: "Asha Singh" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Email address" }), { target: { value: "asha@example.com" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Phone number" }), { target: { value: "9876543210" } });
  fireEvent.change(screen.getByLabelText("Preferred travel date (optional)"), { target: { value: date } });
  const travellers = screen.getByRole("combobox", { name: "Number of travellers" });
  expect(within(travellers).getAllByRole("option").map((option) => option.textContent))
    .toEqual(["Select group size", "1 traveller", "2 travellers", "3–5 travellers", "6 or more travellers"]);
  fireEvent.change(travellers, { target: { value: "3–5" } });
  fireEvent.click(screen.getByRole("button", { name: "Submit Enquiry" }));

  const code = await screen.findByRole("textbox", { name: "Verification code" });
  expect(toast.success).not.toHaveBeenCalled();
  expect(screen.getByRole("checkbox", { name: /WhatsApp confirmation/i })).not.toBeChecked();
  const draft = {
    name: "Asha Singh", phone: "+919876543210",
    target: { kind: "tour", tour_id: id, email: "asha@example.com", travellers: "3–5", date: date || null },
  };
  const [otpUrl, otpRequest] = fetch.mock.calls[1];
  expect(otpUrl).toMatch(/\/public\/tour-enquiries\/otp$/);
  expect(JSON.parse(otpRequest.body)).toEqual(draft);

  const verify = screen.getByRole("button", { name: "Verify & Send Enquiry" });
  fireEvent.change(code, { target: { value: "000000" } });
  fireEvent.click(verify);
  await waitFor(() => expect(toast.error).toHaveBeenCalledWith("That code is incorrect."));
  expect(toast.success).not.toHaveBeenCalled();

  fireEvent.change(code, { target: { value: "042113" } });
  if (date) fireEvent.click(screen.getByRole("checkbox", { name: /WhatsApp confirmation/i }));
  fireEvent.click(verify);
  await waitFor(() => expect(toast.success).toHaveBeenCalledWith("Your enquiry was submitted successfully."));
  expect(screen.getByText("Hey, Asha Singh!")).toBeInTheDocument();
  expect(screen.getByText(`We received your enquiry about ${fullTour.title}.`)).toBeInTheDocument();
  const [verifyUrl, verifyRequest] = fetch.mock.calls[3];
  expect(verifyUrl).toBe(otpUrl + "/challenge-1/verify");
  expect(JSON.parse(verifyRequest.body)).toEqual({ draft, code: "042113", whatsapp_opt_in: Boolean(date) });
  expect(screen.queryByRole("textbox", { name: "Verification code" })).not.toBeInTheDocument();
  cleanup();
  render(<DetailedEnquiry subject={{ kind: "tour", tour_id: "another-tour" }} title="Another Tour" />);
  expect(await screen.findByRole("textbox", { name: "Full name" })).toHaveValue("Asha Singh");
  expect(screen.getByRole("textbox", { name: "Email address" })).toHaveValue("asha@example.com");
  expect(screen.getByRole("textbox", { name: "Phone number" })).toHaveValue("9876543210");
  expect(screen.getByRole("combobox", { name: "Number of travellers" })).toHaveValue("3–5");
  expect(screen.getByLabelText("Preferred travel date (optional)")).toHaveValue("");
  expect(screen.queryByText("Hey, Asha Singh!")).not.toBeInTheDocument();
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ success: true, data: { id: "enquiry-2" } }) });
  fireEvent.click(screen.getByRole("button", { name: "Submit Enquiry" }));
  expect(await screen.findByText("We received your enquiry about Another Tour.")).toBeInTheDocument();
  expect(fetch.mock.calls[4][0]).toBe("/public/tour-enquiries/session/submit");
  expect(JSON.parse(fetch.mock.calls[4][1].body)).toMatchObject({
    draft: { phone: "+919876543210", target: { kind: "tour", tour_id: "another-tour" } },
  });
  expect(screen.queryByRole("textbox", { name: "Verification code" })).not.toBeInTheDocument();
});

it("links holiday cards to detail by UUID using the live catalogue response", async () => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
  });
  const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { items: [{ ...fullTour, summary: "Card summary." }], total: 1 } }) });
  vi.stubGlobal("fetch", fetch);
  render(<MemoryRouter initialEntries={["/packages?destination=Thailand"]}><PackageList /></MemoryRouter>);
  expect(await screen.findByText("Card summary.")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "View Details" })).toHaveAttribute("href", `/packages/${id}`);
  expect(fetch).toHaveBeenCalledWith(expect.stringMatching(/\/public\/tours\?package_type=holiday&location=thailand/), expect.anything());
});

it("filters experiences by location while keeping the selected sort", async () => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
  });
  const items = [
    { ...fullTour, location: "Dubai", summary: "Dubai experience." },
    { ...fullTour, id: "thailand-experience", location: "Thailand", summary: "Thailand experience." },
  ];
  const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { items, total: 2 } }) });
  vi.stubGlobal("fetch", fetch);
  render(
    <MemoryRouter initialEntries={["/experiences?destination=Dubai&sort=name&page=2"]}>
      <PackageList type="individual" />
    </MemoryRouter>,
  );

  const location = screen.getByRole("combobox", { name: "Location:" });
  expect(await screen.findByText("Dubai experience.")).toBeInTheDocument();
  expect(screen.queryByText("Thailand experience.")).not.toBeInTheDocument();
  expect(location).toHaveValue("dubai");

  fireEvent.change(location, { target: { value: "thailand" } });
  expect(screen.getByText("Thailand experience.")).toBeInTheDocument();
  expect(screen.queryByText("Dubai experience.")).not.toBeInTheDocument();
  expect(screen.getByRole("combobox", { name: "Sort By:" })).toHaveValue("name");

  fireEvent.change(location, { target: { value: "" } });
  expect(screen.getByText("2 Experiences Found")).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledTimes(1);
});
