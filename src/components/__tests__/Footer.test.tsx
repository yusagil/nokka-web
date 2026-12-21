import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import { ISSUES_URL } from "@/lib/links";
import Footer from "../Footer";

describe("Footer", () => {
  it("shows the brand glyph (the symbol is for 40px and up) and the copyright", () => {
    const { container } = render(<Footer dict={en.footer} locale="en" />);
    expect(screen.getByText("© 2026 Nokka")).toBeInTheDocument();
    const logos = [...container.querySelectorAll("img")];
    expect(logos.map((img) => img.getAttribute("src"))).toEqual(["/brand/glyph.svg", "/brand/glyph-on-dark.svg"]);
    expect(logos.every((img) => img.getAttribute("alt") === "")).toBe(true);
    expect(container.innerHTML).not.toMatch(/nokka-mark\.png/);
  });

  it("leads existing users to the update notice in the same language", () => {
    render(<Footer dict={en.footer} locale="en" />);
    expect(screen.getByRole("link", { name: "Update notice" })).toHaveAttribute("href", "/en/updates");
    render(<Footer dict={ko.footer} locale="ko" />);
    expect(screen.getByRole("link", { name: "업데이트 안내" })).toHaveAttribute("href", "/ko/updates");
  });

  it("does not link to GitHub Releases", () => {
    render(<Footer dict={en.footer} locale="en" />);
    expect(screen.queryByRole("link", { name: /release/i })).not.toBeInTheDocument();
  });

  it("links contact to GitHub issues", () => {
    render(<Footer dict={en.footer} locale="en" />);
    expect(screen.getByRole("link", { name: /contact/i })).toHaveAttribute("href", ISSUES_URL);
  });

  it("has a top border", () => {
    render(<Footer dict={en.footer} locale="en" />);
    expect(screen.getByRole("contentinfo").className).toMatch(/border-t/);
  });
});
