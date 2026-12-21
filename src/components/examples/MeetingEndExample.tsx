import { MockButton } from "./parts";

/*
 * The meeting-end question (Nokka/Meetings/MeetingFlow.swift `MeetingStopPhase.askingAfterEnd`): it never stops the
 * recording itself; 이어서 녹음 or closing it keeps recording. The app's words, in Korean.
 */
const APP = {
  title: "미팅이 끝난 것 같아요",
  body: "녹음은 계속되고 있어요. 정지하고 저장할까요?",
  keep: "이어서 녹음",
  stop: "정지하고 저장",
};

export default function MeetingEndExample() {
  return (
    <div className="bg-nk-sidebar p-3">
      <p className="text-[14px] font-semibold text-nk-ink">{APP.title}</p>
      <p className="mt-1 text-[12px] leading-snug text-nk-secondary">{APP.body}</p>
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <MockButton small>{APP.keep}</MockButton>
        <MockButton small primary>
          {APP.stop}
        </MockButton>
      </div>
    </div>
  );
}
