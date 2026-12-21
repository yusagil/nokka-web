import { Icon, MockButton, Status, Switch, TitleBar } from "./parts";

/*
 * The preparation screen (01: Nokka/UI/MainWindowView.swift, MainAudioSection.swift, PrepareInputStatus.swift) in its
 * ready state, both permissions allowed (prep-01a-ready): the two starts, then the audio inputs with their switches,
 * what each carries and its signal. The app's words, in Korean.
 */
const APP = {
  title: "Nokka",
  startAudio: "오디오 녹음 시작",
  prepareScreen: "화면 녹화 준비…",
  inputs: "오디오 입력",
  allowed: "권한 허용됨",
  soundCheck: "소리 점검",
  mic: { name: "마이크", detail: "내장 마이크", status: "신호 감지" },
  computer: { name: "컴퓨터 소리", detail: "모든 앱 소리", status: "재생 중인 소리 없음", note: "이 Mac에서 재생되는 소리" },
  search: "지난 기록 검색",
};

function InputRow({
  icon,
  name,
  detail,
  status,
  positive,
  note,
}: {
  icon: React.ReactNode;
  name: string;
  detail: string;
  status: string;
  positive?: boolean;
  note?: string;
}) {
  return (
    <div className="flex items-start gap-2.5 py-2.5">
      <span className="mt-0.5 text-nk-secondary">{icon}</span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-semibold text-nk-ink">{name}</span>
          <span className="flex items-center gap-2">
            <span className="text-[12px] text-nk-secondary">{detail}</span>
            <Switch />
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2">
          {note ? <span className="text-[11px] text-nk-muted">{note}</span> : <span />}
          <Status positive={positive}>{status}</Status>
        </div>
      </div>
    </div>
  );
}

export default function PrepareExample() {
  return (
    <div className="bg-nk-canvas">
      <TitleBar title={APP.title} />
      <div className="space-y-3 p-3 sm:p-4">
        <div className="grid grid-cols-2 gap-2">
          <MockButton primary className="h-9">
            {Icon.record}
            {APP.startAudio}
          </MockButton>
          <MockButton className="h-9">
            {Icon.display}
            {APP.prepareScreen}
          </MockButton>
        </div>

        <div className="rounded-nk-window border border-nk-line bg-nk-paper px-3 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nk-line pb-2">
            <span className="text-[13px] font-semibold text-nk-ink">{APP.inputs}</span>
            <span className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-nk-accent">
                {Icon.check}
                {APP.allowed}
              </span>
              <MockButton small>{APP.soundCheck}</MockButton>
            </span>
          </div>
          <div className="divide-y divide-nk-line">
            <InputRow icon={Icon.mic} {...APP.mic} positive />
            <InputRow icon={Icon.speaker} {...APP.computer} />
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-nk-secondary">
          {Icon.search}
          {APP.search}
        </span>
      </div>
    </div>
  );
}
