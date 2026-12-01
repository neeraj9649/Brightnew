import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, expect, it, vi } from "vitest";
import LocationStories from "../pages/home/dashboard/stories/LocationStories";
import { StoriesPage, StoryDetailPage } from "../pages/home/dashboard/stories/StoryPages";
import TravellersStories from "../pages/home/dashboard/stories/TravellersStories";

const card = { id: "story-1", location: "Dubai", title: "A Dubai holiday", thumbnail: "https://example.test/photo.jpg" };
const story = { ...card, description: "Our first trip to Dubai.", videos: ["https://example.test/story.mp4"] };

const response = (data: unknown) => Promise.resolve({ ok: true, json: async () => ({ success: true, data }) });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("opens matching location stories and their full pages", async () => {
  const fetch = vi.fn((url: string) => response(url.endsWith("/story-1") ? story : [card]));
  vi.stubGlobal("fetch", fetch);
  const { container } = render(<HelmetProvider><MemoryRouter initialEntries={["/dubai"]}>
    <Routes>
      <Route path="/dubai" element={<LocationStories location="Dubai" compact />} />
      <Route path="/stories" element={<StoriesPage />} />
      <Route path="/stories/:id" element={<StoryDetailPage />} />
    </Routes>
  </MemoryRouter></HelmetProvider>);

  const more = await screen.findByRole("link", { name: "More Traveller Stories" });
  expect(fetch).toHaveBeenCalledWith(expect.stringContaining("/public/stories?location=Dubai&limit=3"), expect.anything());
  fireEvent.click(more);
  fireEvent.click(await screen.findByRole("link", { name: "Explore A Dubai holiday" }));
  expect(await screen.findByRole("heading", { name: story.title, level: 1 })).toBeInTheDocument();
  expect(screen.getByText(story.description)).toBeInTheDocument();
  expect(container.querySelector("video")).toHaveAttribute("src", story.videos[0]);
  expect(container.querySelector("video")).toHaveAttribute("poster", story.thumbnail);
});

it("hides the homepage section when no story is featured", async () => {
  const fetch = vi.fn(() => response([]));
  vi.stubGlobal("fetch", fetch);
  const { container } = render(<MemoryRouter><TravellersStories /></MemoryRouter>);
  await waitFor(() => expect(fetch).toHaveBeenCalledWith(expect.stringContaining("/public/stories?home=true"), expect.anything()));
  expect(container).toBeEmptyDOMElement();
});
