import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import Navbar from "../Navbar";

describe("Navbar", () => {
  it("links home with the brand lockup for each appearance, named by the link", () => {
    const { container } = render(<Navbar dict={en.nav} locale="en" />);
    const home = screen.getByRole("link", { name: "Nokka home" });
    expect(home).toHaveAttribute("href", "/en");
    const logos = [...home.querySelectorAll("img")];
    expect(logos.map((img) => img.getAttribute("src"))).toEqual(["/brand/logo.svg", "/brand/logo-on-dark.svg"]);
    expect(logos.map((img) => img.className)).toEqual(["dark:hidden", "hidden dark:block"]);
    expect(logos.every((img) => img.getAttribute("alt") === "")).toBe(true);
    // The wordmark already says Nokka: no text beside it, and no old mark
    expect(home).toHaveTextContent("");
    expect(container.innerHTML).not.toMatch(/nokka-mark\.png/);
  });

  it("links to the page sections", () => {
    render(<Navbar dict={en.nav} locale="en" />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getByRole("link", { name: "How it works" })).toHaveAttribute("href", "#how");
    expect(within(nav).getByRole("link", { name: "Data paths" })).toHaveAttribute("href", "#privacy");
    expect(within(nav).getByRole("link", { name: "Requirements" })).toHaveAttribute(
      "href",
      "#requirements"
    );
    expect(within(nav).queryByRole("link", { name: /download/i })).not.toBeInTheDocument();
  });

  it("has a desktop-only request access button that jumps to the form", () => {
    render(<Navbar dict={en.nav} locale="en" />);
    const apply = screen.getByRole("link", { name: "Request access" });
    expect(apply).toHaveAttribute("href", "#apply");
    expect(apply).toHaveClass("hidden", "md:inline-flex", "h-11");
  });

  it("is fixed with a backdrop blur", () => {
    render(<Navbar dict={en.nav} locale="en" />);
    const header = screen.getByRole("banner");
    expect(header).toHaveClass("fixed");
    expect(header.className).toMatch(/backdrop-blur/);
  });

  it("switches language from English to Korean", () => {
    render(<Navbar dict={en.nav} locale="en" />);
    const group = screen.getByRole("group", { name: "Language" });
    expect(within(group).getByText("EN")).toHaveAttribute("aria-current", "true");
    const koLink = within(group).getByRole("link", { name: "한국어" });
    expect(koLink).toHaveAttribute("href", "/ko");
    expect(koLink).toHaveAttribute("lang", "ko");
  });

  it("leads back to the home page sections from another page and switches language on that page", () => {
    render(<Navbar dict={ko.nav} locale="ko" path="/updates" />);
    const nav = screen.getByRole("navigation", { name: "주 메뉴" });
    expect(within(nav).getByRole("link", { name: "Nokka 홈" })).toHaveAttribute("href", "/ko");
    expect(within(nav).getByRole("link", { name: "사용 흐름" })).toHaveAttribute("href", "/ko#how");
    expect(within(nav).getByRole("link", { name: "데이터 경로" })).toHaveAttribute("href", "/ko#privacy");
    expect(within(nav).getByRole("link", { name: "시작하기 전에" })).toHaveAttribute("href", "/ko#requirements");
    expect(within(nav).getByRole("link", { name: "사용 신청하기" })).toHaveAttribute("href", "/ko#apply");
    const group = screen.getByRole("group", { name: "언어 선택" });
    expect(within(group).getByRole("link", { name: "EN" })).toHaveAttribute("href", "/en/updates");
  });

  it("switches language from Korean to English", () => {
    render(<Navbar dict={ko.nav} locale="ko" />);
    const group = screen.getByRole("group", { name: "언어 선택" });
    expect(within(group).getByRole("link", { name: "EN" })).toHaveAttribute("href", "/en");
    expect(screen.getByRole("link", { name: "데이터 경로" })).toHaveAttribute("href", "#privacy");
  });
});
