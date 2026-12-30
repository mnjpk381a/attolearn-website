"use client";

import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { parseRichText, serializeEditor, type EditorNode, type RichInline } from "./rich-text-format";
import styles from "./rich-text.module.css";

/**
 * AA-5980: a small rich text editor (bold, italic, bulleted and numbered lists) for the feedback form.
 * It stores the plain text format in rich-text-format.ts, so formatting survives saving and is shown again
 * by <RichText>. Pasted content is inserted as plain text, so no outside markup reaches the message.
 */

type Command = "bold" | "italic" | "insertUnorderedList" | "insertOrderedList";

const TOOLS: { command: Command; label: string; icon: ReactNode; shortcut?: string }[] = [
  { command: "bold", label: "Bold", icon: <strong>B</strong>, shortcut: "Ctrl+B" },
  { command: "italic", label: "Italic", icon: <em>I</em>, shortcut: "Ctrl+I" },
  { command: "insertUnorderedList", label: "Bulleted list", icon: <span aria-hidden="true">•≡</span> },
  { command: "insertOrderedList", label: "Numbered list", icon: <span aria-hidden="true">1≡</span> },
];

function appendInline(parent: HTMLElement, runs: RichInline[]) {
  for (const run of runs) {
    let node: Node = document.createTextNode(run.text);
    if (run.italic) {
      const element = document.createElement("i");
      element.appendChild(node);
      node = element;
    }
    if (run.bold) {
      const element = document.createElement("b");
      element.appendChild(node);
      node = element;
    }
    parent.appendChild(node);
  }
}

/** Builds the editor content from a stored message with DOM APIs (never innerHTML). */
function fillEditor(root: HTMLElement, value: string) {
  root.replaceChildren();
  if (!value) return;
  for (const block of parseRichText(value)) {
    if (block.kind === "line") {
      const line = document.createElement("div");
      if (block.content.length) appendInline(line, block.content);
      else line.appendChild(document.createElement("br"));
      root.appendChild(line);
    } else {
      const list = document.createElement(block.kind === "bullets" ? "ul" : "ol");
      for (const runs of block.items) {
        const item = document.createElement("li");
        appendInline(item, runs);
        list.appendChild(item);
      }
      root.appendChild(list);
    }
  }
}

export function RichTextEditor({
  id,
  value,
  onChange,
  labelledBy,
  describedBy,
  invalid,
  toolbarLabel = "Formatting",
  placeholder,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  labelledBy: string;
  describedBy?: string;
  invalid?: boolean;
  toolbarLabel?: string;
  placeholder?: string;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const lastValue = useRef<string | null>(null);
  const [active, setActive] = useState<Record<Command, boolean>>({
    bold: false,
    italic: false,
    insertUnorderedList: false,
    insertOrderedList: false,
  });

  // Only rebuild the content when the value changes from outside (first render, or the form is cleared).
  useEffect(() => {
    const editor = editorRef.current;
    if (!editor || value === lastValue.current) return;
    fillEditor(editor, value);
    lastValue.current = value;
  }, [value]);

  const refreshActive = useCallback(() => {
    const editor = editorRef.current;
    const selection = typeof document !== "undefined" ? document.getSelection() : null;
    if (!editor || !selection?.anchorNode || !editor.contains(selection.anchorNode)) return;
    setActive({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      insertUnorderedList: document.queryCommandState("insertUnorderedList"),
      insertOrderedList: document.queryCommandState("insertOrderedList"),
    });
  }, []);

  useEffect(() => {
    document.addEventListener("selectionchange", refreshActive);
    return () => document.removeEventListener("selectionchange", refreshActive);
  }, [refreshActive]);

  const emit = useCallback(() => {
    const editor = editorRef.current;
    if (!editor) return;
    const next = serializeEditor(editor as unknown as EditorNode);
    lastValue.current = next;
    onChange(next);
  }, [onChange]);

  const run = (command: Command) => {
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    // execCommand is the browser's own editing engine for contenteditable; it keeps undo working.
    document.execCommand("styleWithCSS", false, "false");
    document.execCommand(command, false);
    emit();
    refreshActive();
  };

  return (
    <div className={`${styles.editor} ${invalid ? styles.invalid : ""}`}>
      <div className={styles.toolbar} role="toolbar" aria-label={toolbarLabel} aria-controls={id}>
        {TOOLS.map((tool) => (
          <button
            key={tool.command}
            type="button"
            className={styles.tool}
            aria-label={tool.label}
            aria-pressed={active[tool.command]}
            title={tool.shortcut ? `${tool.label} (${tool.shortcut})` : tool.label}
            // Keep the text selection in the editor when a toolbar button is pressed.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => run(tool.command)}
          >
            {tool.icon}
          </button>
        ))}
      </div>
      <div
        id={id}
        ref={editorRef}
        className={styles.surface}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        data-placeholder={placeholder}
        spellCheck
        onInput={emit}
        onBlur={emit}
        onPaste={(event) => {
          event.preventDefault();
          document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
        }}
        onDrop={(event) => event.preventDefault()}
      />
    </div>
  );
}

function Inline({ runs }: { runs: RichInline[] }) {
  return (
    <>
      {runs.map((run, index) => {
        let node: ReactNode = run.text;
        if (run.italic) node = <em>{node}</em>;
        if (run.bold) node = <strong>{node}</strong>;
        return <Fragment key={index}>{node}</Fragment>;
      })}
    </>
  );
}

/** Shows a stored message with its formatting. Plain older messages show as they were written. */
export function RichText({ value, className }: { value: string; className?: string }) {
  return (
    <div className={`${styles.rendered} ${className ?? ""}`}>
      {parseRichText(value).map((block, index) =>
        block.kind === "line" ? (
          <p key={index}>{block.content.length ? <Inline runs={block.content} /> : <br />}</p>
        ) : block.kind === "bullets" ? (
          <ul key={index}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <Inline runs={item} />
              </li>
            ))}
          </ul>
        ) : (
          <ol key={index}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <Inline runs={item} />
              </li>
            ))}
          </ol>
        ),
      )}
    </div>
  );
}
