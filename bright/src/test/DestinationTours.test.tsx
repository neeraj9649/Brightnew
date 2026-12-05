import { cleanup, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import Dubai from "../pages/home/dubai/Dubai";
import Rajasthan from "../pages/home/rajasthan/Rajasthan";
import Thailand from "../pages/home/thailand/Thailand";
import type { PackageType, TourCard } from "../services/tours";

function tour(title: string, location: string, packageType: PackageType, featured = false): TourCard {
  return {
    id: title,
    title,
    location,
    package_type: packageType,
    is_featured: featured,
    card_image: "/tour.jpg",
    duration: "",
    activity_type: "",
    summary: "",
  };
}

function mockCatalogue(location: string, tours: TourCard[]) {
  const fetch = vi.fn(async (url: string) => {
    const { searchParams } = new URL(url);
    const packageType = searchParams.get("package_type");
    const items = tours.filter((item) =>
      searchParams.get("location") === location && item.package_type === packageType &&
      (searchParams.get("featured") !== "true" || item.is_featured),
    );
    return { ok: true, json: async () => ({ data: { items, total: items.length } }) };
  });
  vi.stubGlobal("fetch", fetch);
}

function open(Page: typeof Dubai) {
  render(<HelmetProvider><MemoryRouter><Page /></MemoryRouter></HelmetProvider>);
}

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
});

it("shows Dubai experiences without rendering a missing holiday section", async () => {
  mockCatalogue("Dubai", [tour("Desert safari", "Dubai", "individual")]);
  open(Dubai);

  expect(screen.queryByRole("heading", { name: "Top Dubai Experiences" })).not.toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Featured Dubai Holiday Packages" })).not.toBeInTheDocument();

  expect(await screen.findByRole("heading", { name: "Top Dubai Experiences" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Desert safari" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Featured Dubai Holiday Packages" })).not.toBeInTheDocument();
});

it("shows Thailand holidays without a missing experiences section and prioritizes featured cards", async () => {
  mockCatalogue("Thailand", [
    tour("Krabi holidays", "Thailand", "holiday"),
    tour("Bangkok holidays", "Thailand", "holiday"),
    tour("Chiang Mai holidays", "Thailand", "holiday"),
    tour("Phuket holidays", "Thailand", "holiday", true),
  ]);
  open(Thailand);

  expect(await screen.findByRole("heading", { name: "Featured Thailand Holiday Packages" })).toBeInTheDocument();
  expect(screen.getAllByRole("heading", { level: 3, name: /holidays$/i }).map((heading) => heading.textContent)).toEqual([
    "Phuket holidays", "Krabi holidays", "Bangkok holidays",
  ]);
  expect(screen.queryByRole("heading", { name: "Top Thailand Experiences" })).not.toBeInTheDocument();
});

it("shows published Rajasthan packages of both types and links Rajasthan enquiries", async () => {
  mockCatalogue("Rajasthan", [
    { ...tour("Amber Fort walk", "Rajasthan", "individual"), city: "Jaipur" },
    { ...tour("Pink City weekend", "Rajasthan", "holiday"), city: "Jaipur" },
  ]);
  open(Rajasthan);

  expect(await screen.findByRole("heading", { name: "Top Rajasthan Experiences" })).toBeInTheDocument();
  expect(await screen.findByRole("heading", { name: "Featured Rajasthan Holiday Packages" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Amber Fort walk.*Jaipur/ })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Pink City weekend" })).toBeInTheDocument();
  const enquiryLinks = screen.getAllByRole("link", { name: "Plan Your Rajasthan Trip" });
  expect(enquiryLinks.every((link) => link.getAttribute("href") === "/enquiry?destination=Rajasthan")).toBe(true);
});
