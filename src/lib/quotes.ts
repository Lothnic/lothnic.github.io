type HtmlNode = { type: string; tagName?: string; value?: string; children?: HtmlNode[] };

const INLINE = new Set(["a", "em", "strong", "del", "span", "sub", "sup"]);

/** Turns typed quotes into printed ones: "it's" becomes “it’s”. `before` is the character that comes just before the text. */
export function curly(text: string, before = ""): string {
  return text.replace(/["']/g, (mark, at: number) => {
    const previous = at ? text[at - 1] : before;
    const opens = !previous || /[\s([{—–/“‘"]/.test(previous);
    if (mark === '"') return opens ? "“" : "”";
    return opens && !/^'\d\ds?\b/.test(text.slice(at)) ? "‘" : "’"; // ’90s is a gap, not a quote
  });
}

/** The same for a whole Markdown page. Code and maths keep the quotes they were written with. */
export function curlyQuotes() {
  return (page: HtmlNode) => {
    let before = "";
    const walk = (node: HtmlNode) => {
      if (node.type === "text" && node.value) {
        const last = node.value.slice(-1);
        node.value = curly(node.value, before);
        before = last;
      } else if (node.tagName === "code" || node.tagName === "pre") {
        before = "x"; // a quote right after code closes
      } else {
        const block = node.type === "element" && !INLINE.has(node.tagName ?? "");
        if (block) before = "";
        node.children?.forEach(walk);
        if (block) before = "";
      }
    };
    walk(page);
  };
}
