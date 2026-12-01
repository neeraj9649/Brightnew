import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, it } from "vitest";

import HeroSection from "../modules/home/components/HeroSection";

afterEach(cleanup);

it("keeps the homepage poster visible until the video starts and restores it on error", () => {
  const { container } = render(<MemoryRouter><HeroSection nextSectionId="services" /></MemoryRouter>);
  const poster = within(container).getByRole("presentation", { hidden: true });
  const video = container.querySelector("video")!;

  expect(poster).toHaveAttribute("fetchpriority", "high");
  expect(video).toHaveClass("opacity-0");
  fireEvent.playing(video);
  expect(video).toHaveClass("opacity-100");
  fireEvent.error(video);
  expect(container.querySelector("video")).toBeNull();
  expect(poster).toBeInTheDocument();
});
