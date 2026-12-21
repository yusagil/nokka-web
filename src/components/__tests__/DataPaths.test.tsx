import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import DataPaths from "../DataPaths";
import { textMatching, unmarkedHangul } from "./lang";

const renderEn = () => render(<DataPaths dict={en.dataPaths} locale="en" />);

describe("DataPaths", () => {
  it("is the #privacy section", () => {
    const { container } = renderEn();
    expect(container.querySelector("section#privacy")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: en.dataPaths.heading })).toBeInTheDocument();
  });

  it("has a captioned table with one row header per step", () => {
    renderEn();
    const table = screen.getByRole("table", { name: en.dataPaths.table.caption });
    expect(within(table).getAllByRole("columnheader")).toHaveLength(3);
    const rowHeaders = within(table).getAllByRole("rowheader");
    expect(rowHeaders.map((th) => th.textContent)).toEqual(en.dataPaths.table.rows.map((row) => row.stage));
  });

  it("keeps the narrow-screen list to the same rows as the table", () => {
    renderEn();
    const list = screen.getByRole("list", { name: en.dataPaths.table.caption });
    const cards = within(list).getAllByRole("listitem");
    expect(cards).toHaveLength(en.dataPaths.table.rows.length);
    en.dataPaths.table.rows.forEach((row, i) => {
      expect(cards[i]).toHaveTextContent(row.stage);
      expect(cards[i]).toHaveTextContent(row.local);
      expect(cards[i]).toHaveTextContent(row.connected);
    });
  });

  it("marks cloud destinations as leaving the Mac for screen readers", () => {
    renderEn();
    const table = screen.getByRole("table");
    const live = within(table).getByText(/Deepgram or Soniox · audio and glossary hints sent while recording/);
    expect(live).toHaveTextContent("(Sent off this Mac)");
    expect(live).toHaveTextContent(/speakers still on this Mac/);
    const recordings = within(table).getByRole("row", { name: /^Recordings and video/ });
    expect(within(recordings).queryByText(/Sent off this Mac/)).not.toBeInTheDocument();
  });

  it("fills live gaps on this Mac on its own, while re-transcribing by hand follows the after-recording engine", () => {
    renderEn();
    const table = screen.getByRole("table");
    const automatic = within(table).getByRole("row", { name: /^Filling live transcription gaps automatically/ });
    expect(automatic).toHaveTextContent(/this Mac, whatever the engine setting/);
    expect(within(automatic).queryByText(/Sent off this Mac/)).not.toBeInTheDocument();
    const byHand = within(table).getByRole("row", { name: /^Re-transcribing or filling gaps from the library yourself/ });
    expect(byHand).toHaveTextContent(/Audio and glossary hints sent if the after-recording engine is Deepgram or Soniox/);
    // Without live transcription, the after-recording engine runs on its own when the recording ends
    const automatic2 = within(table).getByRole("row", { name: /^Automatic transcription of a recording made without live transcription/ });
    expect(automatic2).toHaveTextContent(/Apple by default, or Whisper/);
    expect(automatic2).toHaveTextContent(/audio and glossary hints are sent automatically once the recording ends \(Sent off this Mac\)/);
  });

  it("keeps minutes, asking the records and sharing on separate rows", () => {
    renderEn();
    const table = screen.getByRole("table");
    const minutes = within(table).getByRole("row", { name: /^Tidying, questions and minutes/ });
    expect(minutes).toHaveTextContent(/Claude, OpenAI \(API key\) or ChatGPT subscription \(experimental\)/);
    expect(minutes).toHaveTextContent(/title, date and time, meeting app, your name, attendees, speaker names, glossary, your notes and answers, template text and extra instruction sent/);
    const ask = within(table).getByRole("row", { name: /^Ask your records/ });
    expect(ask).toHaveTextContent(/Finding evidence · this Mac only/);
    expect(ask).toHaveTextContent(/Only when you press Send, or Try again after a failure: the question, related confirmed memory and excerpts you picked, each with its meeting's title, date and kind of record \(excerpts with their check status and, where they have one, their time\)/);
    const glossary = within(table).getByRole("row", { name: /^Glossary/ });
    expect(glossary).toHaveTextContent(/This Mac · app settings/);
    expect(glossary).toHaveTextContent(/Sent as hints to cloud transcription, up to each engine's limit, and with tidying and minutes requests/);
    const memory = within(table).getByRole("row", { name: /^Confirmed meeting memory/ });
    expect(memory).toHaveTextContent(/This Mac · Markdown files/);
    expect(memory).toHaveTextContent(
      /When made \(after checks are done; not from a local-only check\): the meeting's title, date and time, the tidied transcript without excluded parts, and the questions answered explicitly with their answers, sent to the minutes service chosen when processing of the last answer started \(or tidying, if there were no questions\); making it again or retrying it yourself uses the service chosen when you press that button/
    );
    expect(memory).toHaveTextContent(/Later, related items sent with tidying, minutes and Ask your records requests/);
    const sharing = within(table).getByRole("row", { name: /^Sharing to Notion and Slack/ });
    expect(sharing).toHaveTextContent(/Slack gets the minutes only/);
  });

  it("tells local-only mode apart from the defaults, keeping model downloads and update checks", () => {
    renderEn();
    expect(screen.getByRole("heading", { level: 3, name: "Local-only mode" })).toBeInTheDocument();
    const localOnly = textMatching(document.body, /stops what sends recordings, transcripts, minutes or memory off this Mac/);
    expect(localOnly).toHaveTextContent(/^Apart from the defaults/);
    expect(localOnly).toHaveTextContent("‘설정 › 저장·공유 › 데이터 경로’ (Settings › Storage & sharing › Data paths)");
    expect(localOnly).toHaveTextContent(/Deepgram and Soniox switch to engines on your Mac/);
    expect(localOnly).toHaveTextContent(/Model downloads, update checks and update registration you ask for keep working, and so do finding and playback/);
  });

  it("lists key storage, the no-audio key check, Soniox deletion, model sizes, update checks and agents", () => {
    renderEn();
    expect(screen.getByText(/Deepgram, Soniox, Claude and OpenAI keys/)).toBeInTheDocument();
    expect(screen.getByText(/connection check only verifies the key and sends no audio/)).toBeInTheDocument();
    expect(screen.getByText(/asks Soniox to delete the uploaded audio and transcript/)).toHaveTextContent(
      /If that request fails they may remain, and deletion is asked again when a later cleanup's conditions hold .* immediate deletion is not guaranteed/
    );
    expect(screen.getByText(/about 845 MB/)).toHaveTextContent(/speaker model \(about 199 MB\)/);
    const updates = textMatching(document.body, /^Update checks happen only after this Mac is registered/);
    expect(updates).toHaveTextContent("‘설정 › 앱·단축키 › 업데이트’ (Settings › App & shortcuts › Updates)");
    expect(textMatching(document.body, /^An agent connected through/)).toHaveTextContent(
      /Local-only mode applies only to what the Nokka app itself sends/
    );
    expect(document.body).not.toHaveTextContent(/GitHub|release list|Settings › General/);
  });

  it("leaves no Korean text unmarked on the English page", () => {
    const { container } = render(
      <div lang="en">
        <DataPaths dict={en.dataPaths} locale="en" />
      </div>
    );
    expect(unmarkedHangul(container)).toEqual([]);
  });

  it("renders the Korean table and the current settings path", () => {
    render(<DataPaths dict={ko.dataPaths} locale="ko" />);
    const table = screen.getByRole("table", { name: "단계별 데이터 경로" });
    expect(within(table).getByRole("rowheader", { name: "실시간 전사·화자 구분" })).toBeInTheDocument();
    const gaps = within(table).getByRole("row", { name: /^실시간 전사 공백 자동 보완/ });
    expect(gaps).toHaveTextContent(/엔진 설정과 관계없이 이 Mac/);
    expect(within(gaps).queryByText(/이 Mac 밖으로 전송/)).not.toBeInTheDocument();
    expect(screen.getByText(/설정 › 저장·공유 › 데이터 경로에서 지금 설정으로/)).toBeInTheDocument();
    expect(screen.getByText(/설정 › 앱·단축키 › 업데이트에서 자동 확인을 끌 수 있습니다/)).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent(/환경설정 › 일반|GitHub/);
  });
});
