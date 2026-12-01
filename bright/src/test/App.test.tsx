import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Button from "../components/ui/Button";
import Navbar from "../layout/Navbar";

describe("ui/Button", () => {
  it("renders its children", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole("button", { name: "Click me" })).toBeInTheDocument();
  });
});

describe("member sign-in", () => {
  it("links to the member portal from the header and mobile menu", () => {
    render(<MemoryRouter><Navbar /></MemoryRouter>);

    const portalUrl = "https://portal.brightwingstravel.com/auth";
    const headerLink = screen.getByRole("link", { name: "Member Sign In" });
    expect(headerLink).toHaveAttribute("href", portalUrl);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const [, mobileLink] = screen.getAllByRole("link", { name: "Member Sign In" });
    expect(mobileLink).toHaveAttribute("href", portalUrl);
  });
});
