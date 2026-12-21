import { Icon, MockButton, TitleBar } from "./parts";

/*
 * 기록에 질문하기 with its findings and the optional answer's scope (recall-picked: Nokka/UI/MemoryAskPanel.swift,
 * RecallFindingsView.swift, Nokka/Library/RecallSearch.swift kinds, Nokka/Summary/MemoryQuestion.swift scope line).
 * Finding sends nothing; only 보내기 sends what the scope line names. The app's words, in Korean.
 */
const APP = {
  title: "기록에 질문하기",
  question: "지난주 예산은 언제 확정하기로 했나요?",
  find: "근거 찾기",
  summary: "회의 1건에서 근거 2개를 찾았습니다.",
  query: "찾은 말: 예산, 확정 · 기간: 지난주",
  meeting: "주간 회의 · 2026. 12. 7.",
  evidence: [
    { kind: "전사 · 확인 전 원문", time: "00:21", text: "예산은 다음 주에 확정하죠.", picked: true },
    { kind: "회의록 · 확인 필요", time: "", text: "예산 금액은 아직 정하지 않음", picked: false },
  ],
  pickNote: "체크한 발췌를 답변 요청에 더합니다. 보내기 전에는 아무것도 보내지 않습니다.",
  answer: "답변 받기 (선택)",
  scope: "고른 발췌 1개, 회의 1건을 Claude에 보냅니다.",
  send: "보내기",
};

function Checkbox({ on }: { on: boolean }) {
  return (
    <span
      className={`mt-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${
        on ? "border-nk-accent bg-nk-accent text-nk-paper" : "border-nk-edge bg-nk-paper"
      }`}
    >
      {on && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>}
    </span>
  );
}

export default function RecallExample() {
  return (
    <div className="bg-nk-paper">
      <TitleBar
        title={
          <span className="inline-flex items-center gap-1.5">
            {Icon.bubble}
            {APP.title}
          </span>
        }
      >
        <span className="text-nk-secondary">{Icon.close}</span>
      </TitleBar>

      <div className="space-y-3 p-3 sm:p-4">
        <div className="flex gap-2">
          <span className="flex h-8 min-w-0 flex-1 items-center truncate rounded-nk-field border border-nk-edge bg-nk-paper px-2 text-[12px] text-nk-ink">
            {APP.question}
          </span>
          <MockButton>{APP.find}</MockButton>
        </div>

        <div>
          <p className="text-[12px] font-medium text-nk-ink">{APP.summary}</p>
          <p className="text-[11px] text-nk-muted">{APP.query}</p>
        </div>

        <div className="rounded-nk-control border border-nk-line bg-nk-sidebar p-2.5">
          <p className="text-[12px] font-semibold text-nk-ink">{APP.meeting}</p>
          <ul className="mt-2 space-y-2">
            {APP.evidence.map((item) => (
              <li key={item.kind} className="flex gap-2">
                <Checkbox on={item.picked} />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2 text-[11px] text-nk-secondary">
                    {item.kind}
                    {item.time && <span className="tabular-nums text-nk-accent">{item.time}</span>}
                  </span>
                  <span className="block text-[12px] leading-snug text-nk-ink">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-[11px] leading-snug text-nk-muted">{APP.pickNote}</p>
        </div>

        <div className="border-t border-nk-line pt-3">
          <p className="text-[13px] font-semibold text-nk-ink">{APP.answer}</p>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] text-nk-ink">{APP.scope}</span>
            <MockButton small primary>
              {APP.send}
            </MockButton>
          </div>
        </div>
      </div>
    </div>
  );
}
