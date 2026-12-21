import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import Requirements from "../Requirements";
import { unmarkedHangul } from "./lang";

const renderEn = () => render(<Requirements dict={en.requirements} locale="en" />);

describe("Requirements", () => {
  it("is the #requirements section", () => {
    const { container } = renderEn();
    expect(container.querySelector("section#requirements")).toBeInTheDocument();
  });

  it("states macOS 14, Apple silicon only, the Korean interface and seven transcription languages", () => {
    renderEn();
    expect(screen.getByText("14 Sonoma or later")).toBeInTheDocument();
    expect(screen.getByText(/Intel Macs are not supported/)).toBeInTheDocument();
    expect(screen.getByText(/interface and minutes are in Korean/)).toHaveTextContent(
      /Korean, English, Japanese, Chinese, Spanish, German or French \(7\)/
    );
  });

  it("asks for the microphone only for the microphone, and screen recording for the computer's sound or screen", () => {
    renderEn();
    expect(screen.getByText(/^Microphone permission for recordings with the microphone on/)).toHaveTextContent(
      /Screen & System Audio Recording permission to record the computer's sound or the screen/
    );
  });

  it("says cloud engines with speaker separation still need the speaker model, and fixes no installer size", () => {
    renderEn();
    const storage = screen.getByText(/downloads models of about 845 MB on first use/);
    expect(storage).toHaveTextContent(/Whisper about 646 MB, Nemotron 3 speaker separation about 199 MB/);
    expect(storage).toHaveTextContent(/Deepgram or Soniox and speaker separation on also needs the speaker model \(about 199 MB\)/);
    expect(storage).toHaveTextContent(/You can record before the models are downloaded/);
    expect(document.body).not.toHaveTextContent(/DMG|30 ?MB/);
  });

  it("names no public installer", () => {
    renderEn();
    expect(screen.getByText(/^There is no public installer/)).toHaveTextContent(/private installer link/);
  });

  it("lists the known limitations, with no fixed reconnect time", () => {
    renderEn();
    expect(screen.getByRole("heading", { level: 3, name: "Known limitations" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(en.requirements.limits.length);
    for (const limit of en.requirements.limits) {
      expect(document.body).toHaveTextContent(limit);
    }
    expect(document.body).not.toHaveTextContent(/about 2 minutes|1–2 seconds/);
  });

  it("leaves no Korean text unmarked on the English page", () => {
    const { container } = render(
      <div lang="en">
        <Requirements dict={en.requirements} locale="en" />
      </div>
    );
    expect(unmarkedHangul(container)).toEqual([]);
  });

  it("renders the Korean requirements", () => {
    render(<Requirements dict={ko.requirements} locale="ko" />);
    expect(screen.getByRole("heading", { level: 3, name: "알려진 한계" })).toBeInTheDocument();
    expect(screen.getByText(/Intel Mac은 지원하지 않습니다/)).toBeInTheDocument();
    expect(screen.getByText(/Deepgram·Soniox로 전사할 때도 화자 구분을 켜 두면 화자 구분 모델\(약 199MB\)/)).toBeInTheDocument();
  });
});
