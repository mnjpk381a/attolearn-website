/**
 * AA-5980: the small formatting language behind the feedback rich text editor.
 *
 * Formatted messages are stored as plain text so the API, its length limit and staff emails stay unchanged:
 *   **bold**, _italic_, lines starting "- " (bulleted list) or "1. " (numbered list).
 * A backslash escapes a literal "*", "_" or "\". Older plain messages read the same, because a marker only
 * formats text when it has a matching closing marker on the same line.
 */

export type RichInline = { text: string; bold: boolean; italic: boolean };
export type RichBlock =
  | { kind: "line"; content: RichInline[] }
  | { kind: "bullets" | "numbers"; items: RichInline[][] };

const BULLET = /^\s*[-•]\s+/;
const NUMBER = /^\s*\d+[.)]\s+/;

/** Escapes characters that would otherwise be read as formatting. */
export function escapeRichText(text: string): string {
  return text.replace(/[\\*_]/g, (character) => `\\${character}`);
}

type Token = { type: "text"; value: string } | { type: "bold" | "italic" };

function tokenize(line: string): Token[] {
  const tokens: Token[] = [];
  let buffer = "";
  const flush = () => {
    if (buffer) tokens.push({ type: "text", value: buffer });
    buffer = "";
  };
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === "\\" && index + 1 < line.length && /[\\*_]/.test(line[index + 1])) {
      buffer += line[index + 1];
      index += 1;
    } else if (character === "*" && line[index + 1] === "*") {
      flush();
      tokens.push({ type: "bold" });
      index += 1;
    } else if (character === "_") {
      flush();
      tokens.push({ type: "italic" });
    } else {
      buffer += character;
    }
  }
  flush();
  return tokens;
}

/** One line of inline formatting; a marker without a partner later on the line stays literal text. */
export function parseInline(line: string): RichInline[] {
  const tokens = tokenize(line);
  const paired = new Set<number>();
  for (const type of ["bold", "italic"] as const) {
    let open = -1;
    tokens.forEach((token, index) => {
      if (token.type !== type) return;
      if (open < 0) open = index;
      else {
        paired.add(open);
        paired.add(index);
        open = -1;
      }
    });
  }
  const runs: RichInline[] = [];
  let bold = false;
  let italic = false;
  tokens.forEach((token, index) => {
    let text: string;
    if (token.type === "text") text = token.value;
    else if (paired.has(index)) {
      if (token.type === "bold") bold = !bold;
      else italic = !italic;
      return;
    } else text = token.type === "bold" ? "**" : "_";
    const last = runs[runs.length - 1];
    if (last && last.bold === bold && last.italic === italic) last.text += text;
    else runs.push({ text, bold, italic });
  });
  return runs;
}

/** Splits a stored message into lines and lists, ready to render. */
export function parseRichText(value: string): RichBlock[] {
  const blocks: RichBlock[] = [];
  for (const line of value.replace(/\r\n/g, "\n").split("\n")) {
    const kind = BULLET.test(line) ? "bullets" : NUMBER.test(line) ? "numbers" : null;
    if (!kind) {
      blocks.push({ kind: "line", content: parseInline(line) });
      continue;
    }
    const item = parseInline(line.replace(kind === "bullets" ? BULLET : NUMBER, ""));
    const last = blocks[blocks.length - 1];
    if (last && last.kind === kind) last.items.push(item);
    else blocks.push({ kind, items: [item] });
  }
  return blocks;
}

/** The message without formatting markers, for one-line previews. */
export function richTextToPlain(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) =>
      parseInline(line.replace(BULLET, "• "))
        .map((run) => run.text)
        .join(""),
    )
    .join("\n");
}

/** A minimal view of a DOM node, so the editor's serialiser can be tested without a browser. */
export type EditorNode = {
  nodeType: number;
  nodeName: string;
  textContent: string | null;
  childNodes: ArrayLike<EditorNode>;
  style?: { fontWeight?: string; fontStyle?: string };
};

const TEXT_NODE = 3;
const ELEMENT_NODE = 1;
const BLOCKS = new Set(["DIV", "P", "H1", "H2", "H3", "H4", "BLOCKQUOTE", "PRE"]);

function isBold(node: EditorNode) {
  const weight = node.style?.fontWeight ?? "";
  return node.nodeName === "B" || node.nodeName === "STRONG" || weight === "bold" || Number(weight) >= 600;
}

function isItalic(node: EditorNode) {
  return node.nodeName === "I" || node.nodeName === "EM" || node.style?.fontStyle === "italic";
}

/** Inline content of a node; line breaks inside a list item become spaces. */
function inlineText(node: EditorNode): string {
  if (node.nodeType === TEXT_NODE) return escapeRichText((node.textContent ?? "").replace(/ /g, " "));
  if (node.nodeType !== ELEMENT_NODE) return "";
  if (node.nodeName === "BR") return " ";
  let inner = Array.from(node.childNodes).map(inlineText).join("");
  if (!inner.trim()) return inner;
  // Keep surrounding spaces outside the markers so "**word**" pairs stay intact.
  const lead = inner.match(/^\s*/)?.[0] ?? "";
  const trail = inner.match(/\s*$/)?.[0] ?? "";
  inner = inner.trim();
  if (isItalic(node)) inner = `_${inner}_`;
  if (isBold(node)) inner = `**${inner}**`;
  return `${lead}${inner}${trail}`;
}

/** Turns the editor's DOM (what the browser builds while typing) into the stored text format. */
export function serializeEditor(root: EditorNode): string {
  const lines: string[] = [];
  let line = "";
  let dirty = false;
  const push = () => {
    lines.push(line);
    line = "";
    dirty = false;
  };
  const walk = (parent: EditorNode) => {
    for (const node of Array.from(parent.childNodes)) {
      if (node.nodeType === TEXT_NODE) {
        line += inlineText(node);
        dirty = true;
      } else if (node.nodeType !== ELEMENT_NODE) {
        continue;
      } else if (node.nodeName === "BR") {
        push();
      } else if (node.nodeName === "UL" || node.nodeName === "OL") {
        if (dirty) push();
        let number = 0;
        const items = (list: EditorNode) => {
          for (const item of Array.from(list.childNodes)) {
            if (item.nodeName === "UL" || item.nodeName === "OL") {
              items(item);
              continue;
            }
            if (item.nodeName !== "LI") continue;
            const nested = Array.from(item.childNodes).filter((child) => child.nodeName === "UL" || child.nodeName === "OL");
            const own = Array.from(item.childNodes).filter((child) => child.nodeName !== "UL" && child.nodeName !== "OL");
            const text = own.map(inlineText).join("").replace(/\s+/g, " ").trim();
            number += 1;
            if (text) lines.push(`${node.nodeName === "UL" ? "-" : `${number}.`} ${text}`);
            nested.forEach(items);
          }
        };
        items(node);
      } else if (BLOCKS.has(node.nodeName) || node.nodeName === "LI") {
        if (dirty) push();
        walk(node);
        if (dirty) push();
      } else {
        line += inlineText(node);
        dirty = true;
      }
    }
  };
  walk(root);
  if (dirty) push();
  return lines
    .map((item) => item.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
