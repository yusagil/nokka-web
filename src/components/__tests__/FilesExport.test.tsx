import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import FilesExport from "../FilesExport";
import { textMatching, unmarkedHangul } from "./lang";

const renderEn = () => render(<FilesExport dict={en.files} locale="en" />);

describe("FilesExport", () => {
  it("is the #files section with a heading", () => {
    const { container } = renderEn();
    expect(container.querySelector("section#files")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: en.files.heading })).toBeInTheDocument();
  });

  it("shows the recording folder, telling files saved with the recording from those made later", () => {
    renderEn();
    const tree = screen.getByRole("figure");
    const row = (name: string) => screen.getByText(name).closest("li")!;
    expect(row("nokka.json")).toHaveTextContent("Once saved");
    expect(row("transcript.json")).toHaveTextContent("Once transcribed");
    expect(row("summary.md")).toHaveTextContent("Once minutes are made");
    expect(within(tree).getByText(/a first track mixing computer audio and mic is added, and if that fails only the separate tracks remain/)).toBeInTheDocument();
    expect(row("summary.md")).toHaveTextContent(/marks such as to check or inferred are added when the app copies, exports or shares them/);
    expect(document.body).not.toHaveTextContent(/Always/);
  });

  it("lists file formats apart from the services it sends to", () => {
    renderEn();
    const files = screen.getByRole("heading", { level: 3, name: en.files.formatsHeading }).nextElementSibling!;
    for (const format of ["Markdown · Obsidian", "Word (.docx)", "PDF", "Hangul (.hwpx)", "One-track audio (.m4a)"]) {
      expect(within(files as HTMLElement).getByText(format)).toBeInTheDocument();
    }
    const services = screen.getByRole("heading", { level: 3, name: en.files.sendHeading }).nextElementSibling!;
    expect(within(services as HTMLElement).getByText("Notion page")).toBeInTheDocument();
    expect(within(services as HTMLElement).getByText("Slack (minutes only)")).toBeInTheDocument();
    expect(screen.getByText(/Slack gets the minutes only, whatever you chose/)).toBeInTheDocument();
  });

  it("keeps the agent connection short and optional, for agents on this Mac", () => {
    renderEn();
    expect(screen.getByRole("heading", { level: 3, name: "Agent connection (optional)" })).toBeInTheDocument();
    expect(textMatching(document.body, /copy a command and paste it into Codex, Claude Code, OpenClaw or Hermes running on this Mac/)).toHaveTextContent(
      "‘설정 › 연동 › 에이전트 연결’ (Settings › Integrations › Agent connection)"
    );
  });

  it("leaves no Korean text unmarked on the English page", () => {
    const { container } = render(
      <div lang="en">
        <FilesExport dict={en.files} locale="en" />
      </div>
    );
    expect(unmarkedHangul(container)).toEqual([]);
  });

  it("renders the Korean files", () => {
    render(<FilesExport dict={ko.files} locale="ko" />);
    expect(screen.getAllByText("전사한 경우")).toHaveLength(2);
    expect(screen.getByText("Slack (회의록만)")).toBeInTheDocument();
  });
});
