import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import Hero from "../Hero";
import { unmarkedHangul } from "./lang";

// The headline has a deliberate line break; compare with whitespace collapsed.
const sameText = (expected: string) => (name: string) =>
  name.replace(/\s+/g, " ") === expected.replace(/\s+/g, " ");

const renderEn = () => render(<Hero dict={en.hero} example={en.example} locale="en" />);

describe("Hero", () => {
  it("renders the headline as the page h1", () => {
    renderEn();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: sameText(en.hero.headline) })
    ).toBeInTheDocument();
  });

  it("says what Nokka is: a meeting recorder that transcribes and separates speakers on the Mac by default", () => {
    renderEn();
    expect(screen.getByText("Meeting recorder for Mac")).toBeInTheDocument();
    expect(screen.getByText(/Live transcription and speaker separation run on your Mac by default/)).toBeInTheDocument();
    expect(screen.getByText(/take you back to the moment to listen again/)).toBeInTheDocument();
    expect(screen.getByText(/Minutes are optional/)).toBeInTheDocument();
  });

  it("links to the request form and how it works, with no download link", () => {
    renderEn();
    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.getByRole("link", { name: "Request access" })).toHaveAttribute("href", "#apply");
    expect(screen.getByRole("link", { name: /see how it works/i })).toHaveAttribute("href", "#how");
  });

  it("lists macOS 14, Apple silicon and the Korean app, without Intel", () => {
    renderEn();
    expect(screen.getByText("macOS 14 or later")).toBeInTheDocument();
    expect(screen.getByText("Apple silicon only")).toBeInTheDocument();
    expect(screen.getByText("App in Korean")).toBeInTheDocument();
    expect(screen.queryByText(/intel/i)).not.toBeInTheDocument();
  });

  it("shows the live window as a labelled example of the Korean app, not an old render", () => {
    const { container } = renderEn();
    const figure = screen.getByRole("img", { name: en.hero.screenshotAlt });
    expect(figure.tagName).toBe("DIV");
    expect(figure.querySelector('[lang="ko"]')).toHaveTextContent("내 메모");
    expect(figure.querySelector('[lang="ko"]')).toHaveTextContent("예산 확정 필요");
    expect(container.querySelector("img")).toBeNull();
    const caption = container.querySelector("figcaption")!;
    expect(caption).toHaveTextContent(/^Example/);
    expect(caption).toHaveTextContent(en.example.note);
    expect(caption).toHaveTextContent("‘내 메모’ (My notes)");
  });

  it("leaves no Korean text unmarked on the English page", () => {
    const { container } = render(
      <div lang="en">
        <Hero dict={en.hero} example={en.example} locale="en" />
      </div>
    );
    expect(unmarkedHangul(container)).toEqual([]);
  });

  it("renders the Korean copy", () => {
    const { container } = render(<Hero dict={ko.hero} example={ko.example} locale="ko" />);
    expect(
      screen.getByRole("heading", { level: 1, name: sameText(ko.hero.headline) })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "사용 신청하기" })).toHaveAttribute("href", "#apply");
    expect(screen.getByRole("link", { name: /어떻게 쓰는지 보기/ })).toHaveAttribute("href", "#how");
    expect(screen.queryByText(/다운로드|DMG/)).not.toBeInTheDocument();
    expect(container.querySelector("figcaption")).toHaveTextContent(/^예시/);
  });
});
