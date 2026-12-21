import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import FeaturesGrid from "../FeaturesGrid";
import { textMatching, unmarkedHangul } from "./lang";

const renderEn = () => render(<FeaturesGrid dict={en.features} locale="en" />);

describe("FeaturesGrid", () => {
  it("renders the section heading", () => {
    renderEn();
    expect(screen.getByRole("heading", { level: 2, name: en.features.heading })).toBeInTheDocument();
  });

  it("renders every feature with an icon, a title and its description", () => {
    renderEn();
    const items = Object.values(en.features.items);
    const cards = screen.getAllByRole("listitem");
    expect(cards).toHaveLength(items.length);
    items.forEach((item, i) => {
      expect(within(cards[i]).getByRole("heading", { level: 3 })).toHaveTextContent(item.title);
      expect(cards[i]).toHaveTextContent(item.description);
      expect(cards[i].querySelector("svg")).toBeInTheDocument();
    });
  });

  it("lists the default shortcuts", () => {
    renderEn();
    expect(screen.getByText(/⌘⇧R record, ⌘⇧P pause, ⌘⇧M mic, ⌘⇧B bookmark/)).toBeInTheDocument();
  });

  it("asks at a meeting's end instead of stopping, apart from the silence stop", () => {
    renderEn();
    const end = textMatching(document.body, /When a meeting seems to have ended, the recording keeps going/);
    expect(end).toHaveTextContent("‘정지하고 저장’ (Stop and save)");
    expect(end).toHaveTextContent(/closing the card keeps recording/);
    expect(end).toHaveTextContent(/is a separate setting/);
    expect(document.body).not.toHaveTextContent(/countdown/);
  });

  it("describes screen formats, trimming and the tab share without promising a size", () => {
    renderEn();
    const screenCard = screen.getByText(/Record the full screen, a region or a window/);
    expect(screenCard).toHaveTextContent(/standard \(H\.264\), high efficiency \(HEVC\) or space-saving/);
    expect(screenCard).toHaveTextContent(/cut out a span or make a GIF/);
    expect(screenCard).not.toHaveTextContent(/GB|per hour/);
    const tab = textMatching(document.body, /When recording a Chrome window/);
    expect(tab).toHaveTextContent(/The whole window and the browser's sharing bar are recorded/);
    expect(tab).toHaveTextContent(/Comet, which hasn't been tested/);
  });

  it("tells a followed default microphone apart from a picked one", () => {
    renderEn();
    expect(screen.getByText(/followed the system default microphone/)).toHaveTextContent(
      /one using a microphone you picked goes on once that microphone can be used again/
    );
  });

  it("leaves no Korean text unmarked on the English page", () => {
    const { container } = render(
      <div lang="en">
        <FeaturesGrid dict={en.features} locale="en" />
      </div>
    );
    expect(unmarkedHangul(container)).toEqual([]);
  });

  it("renders the Korean features", () => {
    render(<FeaturesGrid dict={ko.features} locale="ko" />);
    expect(screen.getByRole("heading", { level: 3, name: "미팅이 끝나면" })).toBeInTheDocument();
    expect(screen.getByText(/‘정지하고 저장’할지 묻습니다/)).toBeInTheDocument();
  });
});
