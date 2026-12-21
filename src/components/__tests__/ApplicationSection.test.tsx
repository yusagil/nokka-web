import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import en from "@/dictionaries/en.json";
import ko from "@/dictionaries/ko.json";
import ApplicationSection from "../ApplicationSection";

describe("ApplicationSection", () => {
  it("is the #apply section with a heading", () => {
    const { container } = render(<ApplicationSection dict={en.apply} locale="en" />);
    expect(container.querySelector("section#apply")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: en.apply.heading })
    ).toBeInTheDocument();
  });

  it("renders the Korean form", () => {
    render(<ApplicationSection dict={ko.apply} locale="ko" />);
    expect(screen.getByRole("heading", { level: 2, name: "사용 신청하기" })).toBeInTheDocument();
    expect(screen.getByLabelText("이름")).toBeInTheDocument();
    expect(screen.getByLabelText("이메일")).toBeInTheDocument();
    expect(
      screen.getByText("신청 검토와 설치·업데이트 안내를 위해 이름과 이메일을 받습니다.")
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "신청하기" })).toBeInTheDocument();
  });

  it.each([
    ["en", en.apply],
    ["ko", ko.apply],
  ] as const)("lists review, the emailed install link, then the in-app code, before the form (%s)", (locale, dict) => {
    const { container } = render(<ApplicationSection dict={dict} locale={locale} />);
    const steps = screen.getByRole("list", { name: dict.stepsHeading });
    expect(
      Array.from(steps.querySelectorAll("li"), (li) => li.textContent)
    ).toEqual(dict.steps);
    expect(
      steps.compareDocumentPosition(container.querySelector("form")!) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it("tells receipt, approval with the install link, and the in-app registration code apart, in both languages", () => {
    expect(en.apply.steps[0]).toMatch(/this page shows that your request was received\. No confirmation email is sent/);
    expect(en.apply.steps[1]).toMatch(/approves it after review, an approval email with a private installer link/);
    expect(en.apply.steps[1]).toMatch(/How long approval and sending take is not fixed/);
    expect(en.apply.steps[2]).toMatch(/After installing.*one-time registration code.*‘업데이트 확인…’ \(Check for Updates\) in the app/);
    expect(ko.apply.steps[0]).toMatch(/접수 완료가 표시됩니다\. 접수 확인 메일은 따로 보내지 않습니다/);
    expect(ko.apply.steps[1]).toMatch(/검토해 승인하면.*승인 안내와 유효 기간이 있는 비공개 설치 링크/);
    expect(ko.apply.steps[1]).toMatch(/걸리는 시간은 정해져 있지 않습니다/);
    expect(ko.apply.steps[2]).toMatch(/설치한 뒤 앱의 ‘업데이트 확인…’에서.*8자리 일회용 등록 코드/);
  });

  it("calls only the registration code one-time, never the install link", () => {
    for (const step of [...en.apply.steps, ...ko.apply.steps, ...Object.values(en.apply.form), ...Object.values(ko.apply.form)]) {
      if (typeof step !== "string" || !/install(er)? link|설치 링크/i.test(step)) continue;
      expect(step).not.toMatch(/one-time|single-use|\bonce\b|한 번만|1회|일회/i);
    }
  });

  it("points people who already use Nokka to the update notice before the form", () => {
    const { container } = render(<ApplicationSection dict={ko.apply} locale="ko" />);
    const link = screen.getByRole("link", { name: "업데이트 안내 보기" });
    expect(link).toHaveAttribute("href", "/ko/updates");
    expect(
      link.compareDocumentPosition(container.querySelector("form")!) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it("points people who already use Nokka to the app's update check in both languages", () => {
    expect(en.apply.form.doneExisting).toMatch(/Already using Nokka\?.*‘업데이트 확인…’ \(Check for Updates\)/);
    expect(ko.apply.form.doneExisting).toMatch(/이미 Nokka를 쓰고 있다면.*‘업데이트 확인…’/);
  });
});
