/** Text nodes with Hangul that no lang="ko" element holds: on an English page, each would be read in English. */
export function unmarkedHangul(container: HTMLElement): string[] {
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  const unmarked: string[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (
      /\p{Script=Hangul}/u.test(node.textContent ?? "") &&
      node.parentElement?.closest("[lang]")?.getAttribute("lang") !== "ko"
    ) {
      unmarked.push(node.textContent ?? "");
    }
  }
  return unmarked;
}

/**
 * The one innermost element whose whole text matches: copy with a quoted app label is split into a lang="ko" span and
 * the text around it, which getByText (an element's own text nodes only) does not see as one.
 */
export function textMatching(container: HTMLElement, pattern: RegExp): HTMLElement {
  const all = [...container.querySelectorAll<HTMLElement>("*")].filter((el) => pattern.test(el.textContent ?? ""));
  const innermost = all.filter((el) => !all.some((other) => other !== el && el.contains(other)));
  if (innermost.length !== 1) throw new Error(`${innermost.length} innermost elements match ${pattern}`);
  return innermost[0];
}
