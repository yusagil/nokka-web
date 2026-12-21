import { render, screen, within } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import Workflow from "../Workflow";
import { textMatching, unmarkedHangul } from "./lang";

const renderEn = () => render(<Workflow dict={en.how} example={en.example} locale="en" />);
const renderKo = () => render(<Workflow dict={ko.how} example={ko.example} locale="ko" />);
const steps = (dict: typeof en.how) => [dict.steps.record, dict.steps.transcribe, dict.steps.minutes, dict.steps.recall];

describe("Workflow", () => {
  it("is the #how section with four ordered steps: record, transcribe, minutes, find again", () => {
    const { container } = renderEn();
    expect(container.querySelector("section#how")).toBeInTheDocument();
    const list = container.querySelector("section#how > div > ol")!;
    const headings = within(list as HTMLElement).getAllByRole("heading", { level: 3 });
    expect(headings.map((h) => h.textContent)).toEqual(steps(en.how).map((step) => step.title));
    expect(Object.keys(en.how.steps)).toEqual(["record", "transcribe", "minutes", "recall"]);
  });

  it("pairs every step with an example screen, never a render from an older app", () => {
    const { container } = renderEn();
    for (const alt of [
      en.how.steps.record.imageAlt,
      en.how.steps.record.cardAlt,
      en.how.steps.transcribe.imageAlt,
      en.how.steps.minutes.example.alt,
      en.how.steps.recall.imageAlt,
    ]) {
      const figure = screen.getByRole("img", { name: alt });
      expect(figure.closest("figure")?.querySelector("figcaption")).toHaveTextContent(/^Example/);
    }
    expect(container.querySelector("img")).toBeNull();
    expect(container.innerHTML).not.toMatch(/main-window-recording|floating-bar|speaker-naming|live-window\.png/);
    expect(screen.getByText(en.example.note)).toBeInTheDocument();
  });

  it("starts with two separate starts and the inputs, and records while the model is prepared", () => {
    renderEn();
    const record = textMatching(document.body, /The preparation screen has two separate starts/);
    expect(record).toHaveTextContent("‘오디오 녹음 시작’ (Start audio recording)");
    expect(record).toHaveTextContent("‘화면 녹화 준비…’ (Prepare screen recording…)");
    expect(record).toHaveTextContent("‘소리 점검’ (Sound check)");
    expect(record).toHaveTextContent(/Recording can start while the transcription model is still being prepared/);
    const prep = screen.getByRole("img", { name: en.how.steps.record.imageAlt });
    expect(prep).toHaveTextContent("오디오 녹음 시작");
    expect(prep).toHaveTextContent("화면 녹화 준비…");
    expect(prep).toHaveTextContent("모든 앱 소리");
  });

  it("says silence on both inputs blocks an audio start but not a silent screen recording, and system sound is every app", () => {
    renderEn();
    expect(textMatching(document.body, /With both the microphone and the computer's sound off, an audio recording can't start/)).toHaveTextContent(
      /screen can still be recorded without sound/
    );
    expect(textMatching(document.body, /Even when a screen recording picks one window, the sound is from all apps/)).toBeInTheDocument();
  });

  it("describes the per-app choice and the ask card's countdown without promising a stop", () => {
    renderEn();
    expect(textMatching(document.body, /For each app you choose/)).toHaveTextContent(
      "‘물어보기’ (Ask), ‘자동 녹화’ (Record automatically) or ‘녹화 안 함’ (Don't record)"
    );
    expect(textMatching(document.body, /shows a 5-second countdown/)).toHaveTextContent(/an audio recording may start/);
    const end = screen.getByRole("img", { name: en.how.steps.record.cardAlt });
    expect(end).toHaveTextContent("이어서 녹음");
    expect(end).toHaveTextContent("정지하고 저장");
    expect(screen.getByText(en.how.steps.record.cardCaption)).toHaveTextContent(/the recording doesn't stop/);
  });

  it("explains display choices, notes with their times, and that hiding the window keeps transcribing", () => {
    renderEn();
    expect(textMatching(document.body, /In ‘기록 방식’/)).toHaveTextContent(/hiding the window doesn't stop it/);
    expect(textMatching(document.body, /Type in ‘내 메모’/)).toHaveTextContent(/saved with the time into the recording/);
  });

  it("says when audio leaves the Mac, and that this Mac takes over only with an engine to do it", () => {
    renderEn();
    expect(textMatching(document.body, /Choose Deepgram or Soniox/)).toHaveTextContent(
      /Then audio goes to that service\..*With speaker separation on, speakers are still separated on your Mac by Nemotron 3/
    );
    // The automatic transcription after a recording without live transcription uses the after-recording engine
    expect(textMatching(document.body, /Choose Deepgram or Soniox/)).toHaveTextContent(
      "‘실시간 전사를 사용하지 않을 때 녹음 후 자동 전사’ (Transcribe after recording when live transcription is off), which is on by default, also sends a recording made without live transcription to that service once it ends"
    );
    expect(textMatching(document.body, /Put attendee names/)).toHaveTextContent(
      /kept in the app's settings on this Mac\. A cloud transcription engine gets its terms as hints, up to that engine's limit; tidying and minutes requests carry the glossary/
    );
    const handover = textMatching(document.body, /If a cloud connection drops/);
    expect(handover).toHaveTextContent(/an engine on your Mac can take over/);
    expect(handover).toHaveTextContent(/returns to the cloud once connected/);
    expect(handover).toHaveTextContent(/Without one, it keeps trying to reconnect/);
    expect(handover).not.toHaveTextContent(/second|minute/);
  });

  it("shows the draft before questions are answered, its conditions, and its marks", () => {
    renderEn();
    expect(textMatching(document.body, /You can read a draft of the minutes while questions are still open/)).toHaveTextContent(
      /at most 10 questions per recording, and sometimes none/
    );
    const automatic = textMatching(document.body, /a draft is made on its own after the recording/);
    expect(automatic).toHaveTextContent(/a recording of 2 minutes or more, a connected service, and local-only mode off/);
    expect(automatic).toHaveTextContent(/make minutes yourself from the library/);
    expect(textMatching(document.body, /up to 5 seconds before it/)).toHaveTextContent(
      /Minutes copied, exported or shared from the app carry marks .* the summary\.md file in the recording folder does not/
    );
    expect(textMatching(document.body, /An automatic draft sends/)).toHaveTextContent(
      /your name from settings, attendees and speaker names, the glossary, your notes, the chosen template's text and any extra instruction for this run/
    );
    expect(textMatching(document.body, /An automatic draft sends/)).toHaveTextContent(
      /a separate request sends the meeting's title, date and time, the tidied transcript without excluded parts, and the questions you answered explicitly with their answers, to make term and meeting-context memory/
    );
    expect(textMatching(document.body, /An automatic draft sends/)).toHaveTextContent(
      /It goes to the minutes service chosen when processing of the last answer started, or, if there were no questions to answer, when tidying started; changing the service after that does not redirect it, and it may differ from the one that made the draft/
    );
    expect(textMatching(document.body, /An automatic draft sends/)).toHaveTextContent(
      /minutes service chosen when that work starts the transcript and related memory \(with earlier meetings' titles, dates and times\)/
    );
    expect(textMatching(document.body, /An automatic draft sends/)).toHaveTextContent(
      /Making memory again or retrying it yourself sends the same request to the service chosen when you press that button\. No memory is made from a local-only check/
    );
  });

  it("draws one example item still to check, with its time, apart from the decided budget", () => {
    renderEn();
    const minutes = screen.getByRole("img", { name: en.how.steps.minutes.example.alt });
    expect(minutes).toHaveTextContent("예산은 다음 주에 확정함");
    expect(minutes).toHaveTextContent("예산 금액은 아직 정하지 않음");
    // Two items, two lines and times: a status covers every line citing the same second in the app
    expect(minutes).toHaveTextContent("확인 전");
    expect(minutes).not.toHaveTextContent("확인 전 · 1");
    expect(minutes).toHaveTextContent("00:21");
    expect(minutes).toHaveTextContent("00:38");
    expect(minutes).toHaveTextContent("00:33");
    expect(minutes).toHaveTextContent("회의록 초안");
    expect(minutes).toHaveAccessibleName(/budget amount is not decided yet, marked unconfirmed \(supporting line at 00:38\)/);
    expect(minutes).toHaveTextContent("5초 전부터 재생");
    expect(screen.getByText(en.how.steps.minutes.example.note)).toBeInTheDocument();
  });

  it("finds evidence on the Mac and sends only on Send or Try again, also in local-only mode", () => {
    renderEn();
    expect(textMatching(document.body, /‘근거 찾기’ \(Find evidence\) looks through/)).toHaveTextContent(/on your Mac only, and sends nothing/);
    expect(textMatching(document.body, /An answer is optional/)).toHaveTextContent(
      /press ‘보내기’ \(Send\), or ‘다시 시도’ \(Try again\) after a failure, which sends the same scope: the question, related confirmed memory and the excerpts you ticked yourself, each with its meeting's title, date and kind of record, and for an excerpt its check status and, where it has one, its time/
    );
    expect(textMatching(document.body, /In local-only mode, finding and playing evidence work as usual/)).toBeInTheDocument();
    const recall = screen.getByRole("img", { name: en.how.steps.recall.imageAlt });
    expect(recall).toHaveTextContent("근거 찾기");
    expect(recall).toHaveTextContent("고른 발췌 1개, 회의 1건을 Claude에 보냅니다.");
    expect(recall).toHaveTextContent("보내기");
    expect(recall).toHaveAccessibleName(/Only the transcript line at 00:21 \(unconfirmed\) is ticked; the minutes item still to check is not/);
    expect(recall).toHaveAccessibleName(/one picked excerpt from one meeting will be sent to Claude/);
  });

  it("marks every Korean app label and the drawn screens as Korean on the English page", () => {
    const { container } = render(
      <div lang="en">
        <Workflow dict={en.how} example={en.example} locale="en" />
      </div>
    );
    expect(unmarkedHangul(container)).toEqual([]);
  });

  it("renders the Korean steps", () => {
    renderKo();
    for (const step of steps(ko.how)) {
      expect(screen.getByRole("heading", { level: 3, name: step.title })).toBeInTheDocument();
    }
    expect(textMatching(document.body, /Deepgram이나 Soniox를 고르면/)).toHaveTextContent(/화자는 그때도 이 Mac의 Nemotron 3가 나눕니다/);
    expect(textMatching(document.body, /준비 화면에는 ‘오디오 녹음 시작’과 ‘화면 녹화 준비…’가 따로 있습니다/)).toBeInTheDocument();
  });
});
