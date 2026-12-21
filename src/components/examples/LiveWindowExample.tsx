import { Icon, LiveDot, MockButton, SpeakerChip, TitleBar } from "./parts";

/*
 * The live transcript window (Nokka/UI/LiveTranscriptView.swift, LiveSpeakerBar.swift, LiveNotesPane.swift,
 * LiveNoteComposer.swift), with the synthetic conversation of NokkaTests/LiveWindowRenderTests.swift: two speakers, one
 * named 박과장, and the note "예산 확정 필요" at 00:01:05 plus a bookmark at 00:01:10. The app's words, in Korean.
 */
const APP = {
  title: "실시간 전사",
  copyAll: "전체 복사",
  notes: "메모",
  speakers: "화자",
  speaker1: "화자 1",
  named: "박과장",
  lines: [
    { speaker: "화자 1", text: "지난주 결과부터 볼까요?" },
    { speaker: "박과장", text: "네, 전환율이 조금 올랐습니다." },
    { speaker: "화자 1", text: "예산은 다음 주에 확정하죠." },
  ],
  hidden: "창을 숨겨도 전사는 계속됩니다",
  myNotes: "내 메모",
  elapsed: "녹음 경과",
  savedNotes: [
    { time: "00:01:05", text: "예산 확정 필요" },
    { time: "00:01:10", text: "" },
  ],
  composer: "메모 작성…",
  nameField: "이름 입력 후 Return",
  suggestions: ["김대리", "나"],
};

interface LiveWindowExampleProps {
  /** Show "화자 1"'s naming row open under the speaker bar (live-window-naming). */
  naming?: boolean;
}

export default function LiveWindowExample({ naming = false }: LiveWindowExampleProps) {
  return (
    <div className="bg-nk-paper">
      <TitleBar
        title={
          <span className="inline-flex items-center gap-1.5">
            <LiveDot />
            {APP.title}
          </span>
        }
      >
        <MockButton small>{APP.copyAll}</MockButton>
        <MockButton small>{APP.notes}</MockButton>
      </TitleBar>

      <div className="flex flex-wrap items-center gap-2 border-b border-nk-line bg-nk-sidebar px-3 py-2">
        <span className="text-[12px] text-nk-secondary">{APP.speakers}</span>
        <SpeakerChip name={APP.speaker1} selected={naming} />
        <SpeakerChip name={APP.named} />
      </div>

      {naming && (
        <div className="flex flex-wrap items-center gap-2 border-b border-nk-line bg-nk-audio px-3 py-2">
          <span className="text-[12px] font-medium text-nk-ink">{APP.speaker1}</span>
          <span className="inline-flex h-7 min-w-[9.5rem] flex-1 items-center rounded-nk-field border border-nk-edge bg-nk-paper px-2 text-[12px] text-nk-muted sm:flex-none">
            {APP.nameField}
          </span>
          {APP.suggestions.map((name) => (
            <MockButton key={name} small>
              {name}
            </MockButton>
          ))}
          <span className="ml-auto text-nk-secondary">{Icon.close}</span>
        </div>
      )}

      <div className="grid sm:grid-cols-[minmax(0,1fr)_13rem]">
        <ol className="space-y-3 px-4 py-4">
          {APP.lines.map((line, i) => (
            <li key={i}>
              <p className="text-[12px] font-medium text-nk-secondary">{line.speaker}</p>
              <p className="text-[14px] leading-snug text-nk-ink">{line.text}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col border-t border-nk-line bg-nk-sidebar px-3 py-3 sm:border-l sm:border-t-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-[13px] font-semibold text-nk-ink">{APP.myNotes}</span>
            <span className="text-[11px] text-nk-muted">{APP.elapsed}</span>
          </div>
          <ul className="mt-2 space-y-1.5">
            {APP.savedNotes.map((note) => (
              <li key={note.time} className="flex gap-2 text-[12px]">
                <span className="font-medium tabular-nums text-nk-accent">{note.time}</span>
                <span className="text-nk-ink">{note.text}</span>
              </li>
            ))}
          </ul>
          <span className="mt-3 flex h-8 items-center justify-between gap-2 rounded-nk-field border border-nk-edge bg-nk-paper pl-2 pr-1 text-[12px] text-nk-muted sm:mt-auto">
            {APP.composer}
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-nk-field bg-nk-action text-nk-on-action">
              {Icon.arrowUp}
            </span>
          </span>
        </div>
      </div>

      <div className="border-t border-nk-line bg-nk-sidebar px-3 py-1.5 text-[11px] text-nk-muted">{APP.hidden}</div>
    </div>
  );
}
