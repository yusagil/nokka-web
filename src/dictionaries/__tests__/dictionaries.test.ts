import { describe, it, expect } from "vitest";
import en from "../en.json";
import ko from "../ko.json";

/** Every key path with its value type, and array lengths, so en and ko stay in step. */
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) {
    return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k));
  }
  return [`${path}:${typeof value}`];
}

function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(strings);
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

const all = [...strings(en), ...strings(ko)].join("\n");

describe("dictionaries", () => {
  it("en and ko have the same structure", () => {
    expect(shape(ko)).toEqual(shape(en));
  });

  it("make no blanket privacy claims", () => {
    for (const phrase of [
      /100%/,
      /클라우드 없음/,
      /계정 불필요/,
      /no cloud/i,
      /no account/i,
      /never leaves?/i,
    ]) {
      expect(all).not.toMatch(phrase);
    }
  });

  it("do not mention removed or unsupported things", () => {
    expect(all).not.toMatch(/clova/i);
    expect(all).not.toMatch(/Apple Silicon & Intel/i);
    expect(all).not.toMatch(/무료|\bfree\b/i);
  });

  it("describe speaker naming as the in-window row, not a dropdown menu", () => {
    expect(all).not.toMatch(/드롭다운|drop-?down/i);
  });

  it("do not hard-code a version, build number or checksum", () => {
    expect(all).not.toMatch(/\b[0-9a-f]{64}\b/);
    expect(all).not.toMatch(/\bv?\d+\.\d+\.\d+\b/);
    expect(all).not.toMatch(/\(1\d\)/);
  });

  it("present the two cloud engines side by side, without a pick or a ranking", () => {
    expect(all).not.toMatch(/추천|권장|recommend/i);
    expect(all).not.toMatch(/더 정확|가장 정확|more accurate|most accurate/i);
    for (const dict of [en, ko]) {
      const copy = strings(dict).join("\n");
      expect(copy.match(/Soniox/g)?.length).toBeGreaterThan(0);
    }
  });

  it("advertise no public download, installer file or release page", () => {
    expect(all).not.toMatch(/\.dmg\b|DMG|releases|\/install\b|download (nokka|the app|for mac)/i);
    expect(all).not.toMatch(/다운로드 링크|설치 파일 받기/);
  });

  it("fix no installer size, reconnect time or uninterrupted captions", () => {
    expect(all).not.toMatch(/30 ?MB|1~2초|1–2 seconds|약 2분|about 2 minutes|끊김 없|uninterrupted|without interruption/i);
  });

  it("name the current settings places, and the old ones only for older versions", () => {
    for (const line of strings(ko).filter((text) => /환경설정 › 일반|설정 › 일반/.test(text))) {
      expect(line).toMatch(/이전 버전/);
    }
    for (const line of strings(en).filter((text) => /Settings › General/.test(text))) {
      expect(line).toMatch(/older versions/);
    }
    expect(strings(ko).join("\n")).toMatch(/설정 › 저장·공유 › 데이터 경로/);
    expect(strings(ko).join("\n")).toMatch(/설정 › 앱·단축키 › 업데이트/);
  });

  it("walk through the same four steps in the same order in both languages", () => {
    expect(Object.keys(en.how.steps)).toEqual(["record", "transcribe", "minutes", "recall"]);
    expect(Object.keys(ko.how.steps)).toEqual(Object.keys(en.how.steps));
  });

  it("keep the same data-path rows on both pages, and scope local-only to data, with its exceptions", () => {
    expect(ko.dataPaths.table.rows).toHaveLength(en.dataPaths.table.rows.length);
    expect(en.dataPaths.localOnly.description).toMatch(/stops what sends recordings, transcripts, minutes or memory off this Mac/);
    expect(en.dataPaths.localOnly.description).toMatch(/Model downloads, update checks and update registration you ask for keep working/);
    expect(ko.dataPaths.localOnly.description).toMatch(/녹음·전사·회의록·메모리를 이 Mac 밖으로 보내는 기능을 막습니다/);
    expect(ko.dataPaths.localOnly.description).toMatch(/모델 다운로드와 업데이트 확인, 직접 요청하는 업데이트 등록은 그대로/);
    expect(all).not.toMatch(/blocks everything/i);
  });

  it("call Soniox's deletion a request that may fail, never a done deletion", () => {
    expect(en.dataPaths.facts.join("\n")).toMatch(/asks Soniox to delete .* immediate deletion is not guaranteed/);
    expect(ko.dataPaths.facts.join("\n")).toMatch(/삭제를 Soniox에 요청합니다.*바로 삭제된다고 보장하지는 않습니다/);
    expect(all).not.toMatch(/deletes the uploaded audio|Soniox에서 지웁니다/);
  });

  it("say that a recording without live transcription can go to a cloud engine on its own", () => {
    for (const dict of [en, ko]) {
      const rows = dict.dataPaths.table.rows;
      expect(rows.map((row) => row.stage)).toHaveLength(10);
    }
    expect(en.dataPaths.table.rows[3].connected).toMatch(/sent automatically once the recording ends/);
    expect(ko.dataPaths.table.rows[3].connected).toMatch(/녹음이 끝난 뒤 오디오와 용어 사전 힌트 자동 전송/);
  });

  it("tell the summary.md file apart from the marked copies the app shares", () => {
    expect(en.files.tree[4].note).toMatch(/added when the app copies, exports or shares/);
    expect(ko.files.tree[4].note).toMatch(/앱에서 복사·내보내기·공유할 때 덧붙습니다/);
    expect(all).not.toMatch(/표시가 함께 저장됩니다|saved with their unconfirmed/);
  });

  it("keep crash recovery and Soniox cleanup conditional", () => {
    expect(all).not.toMatch(/대부분 남습니다|most of what was recorded is kept|tried again at a later cleanup;/);
    expect(ko.features.items.safety.description).toMatch(/최근 7일 안의 아직 알리지 않은 복구 녹음 중 가장 최근 것.*길이를 알 수 있으면/);
    expect(ko.dataPaths.facts[3]).toMatch(/이후 정리 조건.*에 맞으면 다시 삭제를 요청합니다/);
  });

  it("name the separate memory request and the settings that go with minutes in both languages", () => {
    expect(ko.how.steps.minutes.points[1]).toMatch(/설정의 내 이름.*템플릿 본문과 이번 회의록에만 준 추가 지시/);
    expect(ko.how.steps.minutes.points[1]).toMatch(
      /회의록과 별도로.*메모리를 만들기 위해 회의 제목·일시, 제외 구간을 뺀 정돈 전사, 명시적으로 답한 질문과 답변을 보냅니다/
    );
    expect(ko.how.steps.minutes.points[1]).toMatch(
      /받는 곳은 마지막 답변 처리를 시작할 때 선택된 회의록 서비스이고, 답할 질문이 없었다면 정돈을 시작할 때 선택된 서비스입니다\. 그 뒤에 서비스를 바꿔도 이 요청은 바뀌지 않으며/
    );
    expect(ko.how.steps.minutes.points[1]).toMatch(/직접 다시 만들거나 재시도하면 그 버튼을 누를 때 선택된 서비스/);
    expect(ko.how.steps.minutes.points[1]).toMatch(/초안을 받은 서비스와 다를 수 있습니다/);
    expect(ko.how.steps.minutes.points[1]).toMatch(/관련 메모리\(이전 회의의 제목·일시 포함\)/);
    for (const row of [ko.dataPaths.table.rows[8].connected]) {
      expect(row).toMatch(/로컬 확인 제외\) 회의 제목·일시, 제외 구간을 뺀 정돈 전사, 명시적으로 답한 질문과 답변 전송/);
      expect(row).toMatch(/마지막 답변 처리\(질문이 없으면 정돈\)를 시작할 때 선택된 회의록 서비스, 직접 다시 만들기·재시도는 그 버튼을 누를 때 선택된 서비스/);
    }
    expect(en.dataPaths.table.rows[8].connected).toMatch(/title, date and time, the tidied transcript without excluded parts, and the questions answered explicitly/);
    expect(en.dataPaths.table.rows[5].connected).toMatch(/earlier meetings' titles, dates and times/);
    expect(all).not.toMatch(/같은 서비스로 보냅니다|sends the same service|그때 선택된 회의록 서비스|chosen at that moment/);
    expect(en.how.steps.minutes.points[1]).toMatch(/processing of the last answer started, or, if there were no questions to answer, when tidying started/);
  });

  it("say that cloud engines still separate speakers on this Mac", () => {
    expect(all).not.toMatch(/Deepgram을 쓰면 받지|or use Deepgram/);
    expect(strings(en).join("\n")).toMatch(/speakers are still separated on your Mac by Nemotron 3/);
    expect(strings(ko).join("\n")).toMatch(/화자는 그때도 이 Mac의 Nemotron 3가 나눕니다/);
  });
});
