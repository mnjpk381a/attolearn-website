"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import "./feedback-public.css";
import { RichTextEditor } from "./rich-text-editor";

/**
 * AA-5980: the public Feedback & Help form at /feedback (no sign-in). Uses the exact wording from the
 * story. Only the contact detail the chosen reply needs is sent; nothing about a signed-in family or
 * child is attached. The entry source (?source=whatsapp|website|app|portal) is navigation metadata only.
 */

export const FEEDBACK_MESSAGE_MAX = 2000;
const SOURCES = ["whatsapp", "website", "app", "portal"];

type FieldErrors = Partial<Record<"category" | "platform" | "platformOther" | "message" | "reply" | "email" | "whatsapp", string>>;

const CATEGORY_OPTIONS = [
  ["help", "Ask for help"],
  ["problem", "Report a problem"],
  ["suggestion", "Suggest an improvement"],
] as const;

const PLATFORM_OPTIONS = [
  ["app", "Mobile app"],
  ["web_portal", "Web portal"],
  ["public_website", "Public website"],
  ["not_using_yet", "Not using it yet / not sure"],
  ["other", "Other"],
] as const;

const REPLY_OPTIONS = [
  ["none", "No reply needed"],
  ["email", "Email me"],
  ["whatsapp", "WhatsApp me"],
] as const;

function newKey() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto ? `fb-${crypto.randomUUID()}` : `fb-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function validate(values: { category: string; platform: string; platformOther: string; message: string; reply: string; email: string; whatsapp: string }): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.category) errors.category = "Choose what you would like to do.";
  if (!values.platform) errors.platform = "Choose where you were using AttoLearn.";
  else if (values.platform === "other" && !values.platformOther.trim()) errors.platformOther = "Tell us briefly where.";
  if (!values.message.trim()) errors.message = "Please write your feedback or question.";
  else if (values.message.length > FEEDBACK_MESSAGE_MAX) errors.message = `Please keep your message to ${FEEDBACK_MESSAGE_MAX} characters, including formatting.`;
  if (!values.reply) errors.reply = "Choose how you would like us to respond.";
  if (values.reply === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.reply === "whatsapp") {
    const raw = values.whatsapp.trim();
    const digits = raw.replace(/\D/g, "");
    const hasCountry = raw.replace(/[\s(]/g, "").startsWith("+") || digits.startsWith("00");
    if (!/^[+\d\s().-]+$/.test(raw) || !hasCountry || digits.replace(/^00/, "").length < 8 || digits.length > 17)
      errors.whatsapp = "Enter your WhatsApp number with the country code, for example +61 412 345 678.";
  }
  return errors;
}

export function FeedbackForm() {
  const id = useId();
  const [source, setSource] = useState("website");
  const [category, setCategory] = useState("");
  const [platform, setPlatform] = useState("");
  const [platformOther, setPlatformOther] = useState("");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ reference: string; message: string } | null>(null);
  // One key per logical submission: a double click or a retry after an uncertain result is one record.
  const submissionKey = useRef(newKey());
  // AA-5980: what the current key was used for. Changing any answer after a failure is a new submission (new key), so an
  // edited message is never replaced by an earlier attempt that may have been saved.
  const keyContent = useRef<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("source")?.toLowerCase() ?? "";
    setSource(SOURCES.includes(value) ? value : "website");
  }, []);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    const fieldErrors = validate({ category, platform, platformOther, message, reply, email, whatsapp });
    setErrors(fieldErrors);
    setFormError("");
    if (Object.keys(fieldErrors).length) {
      window.requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const content = JSON.stringify([
      category,
      platform,
      platform === "other" ? platformOther.trim() : "",
      message.trim(),
      reply,
      reply === "email" ? email.trim() : "",
      reply === "whatsapp" ? whatsapp.trim() : "",
    ]);
    if (keyContent.current !== null && keyContent.current !== content) submissionKey.current = newKey();
    keyContent.current = content;
    setBusy(true);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          payload: {
            category,
            platform,
            platformOther: platform === "other" ? platformOther.trim() : "",
            message: message.trim(),
            reply,
            // Only the contact detail the reply choice needs is sent.
            email: reply === "email" ? email.trim() : "",
            whatsapp: reply === "whatsapp" ? whatsapp.trim() : "",
            source,
            website,
            submissionKey: submissionKey.current,
          },
        }),
      });
      const body = (await response.json().catch(() => null)) as
        | { success?: boolean; data?: { reference: string; message: string }; error?: { message?: string; details?: { fieldErrors?: FieldErrors } } }
        | null;
      if (!response.ok || !body?.success || !body.data) {
        const serverFields = body?.error?.details?.fieldErrors;
        if (serverFields && Object.keys(serverFields).length) {
          setErrors(serverFields);
          window.requestAnimationFrame(() => summaryRef.current?.focus());
        } else {
          setFormError(
            response.status >= 500 || !body
              ? "We could not send your message because AttoLearn is not reachable right now. Your answers are still here — please try again in a moment."
              : body.error?.message ?? "Your message could not be sent. Your answers are still here — please try again.",
          );
        }
        return;
      }
      setDone(body.data);
      submissionKey.current = newKey();
      keyContent.current = null;
    } catch {
      setFormError("We could not reach AttoLearn. Check your connection — your answers are still here — and try again.");
    } finally {
      setBusy(false);
    }
  }

  const errorList = Object.entries(errors).filter(([, value]) => value);
  const messageError = message.length > FEEDBACK_MESSAGE_MAX
    ? `Please keep your message to ${FEEDBACK_MESSAGE_MAX} characters, including formatting.`
    : errors.message;

  return (
    <div className="feedback-public">
      <a className="skip" href="#form-title">Skip to feedback form</a>
      <main className="site-main">
        <section className="hero" aria-labelledby="title">
          <div>
            <nav className="crumb" aria-label="Breadcrumb">
              <Link href="/contact">Contact</Link><span aria-hidden="true">/</span><span aria-current="page">Help &amp; feedback</span>
            </nav>
            <span className="eyebrow">AttoLearn Support</span>
            <h1 id="title">Help &amp; feedback</h1>
            <p>Ask a question, report a problem or share an idea. You don’t need to sign in, and you can send feedback without leaving contact details.</p>
          </div>
          <svg viewBox="0 0 225 155" aria-hidden="true" fill="none">
            <circle cx="119" cy="78" r="67" fill="#9edbd64f" />
            <path d="M56 83a19 19 0 0 1-19-19V43a19 19 0 0 1 19-19h91a19 19 0 0 1 19 19v21a19 19 0 0 1-19 19H88L61 103l5-20z" fill="#ffffff" stroke="#9edbd6" strokeWidth="1.5" />
            <path d="M148 68h38a15 15 0 0 1 15 15v19a15 15 0 0 1-15 15h-10l5 13-24-13h-37a15 15 0 0 1-15-15V83a15 15 0 0 1 15-15z" fill="#f5bc4e" />
            <circle cx="72" cy="53" r="5" fill="#08777c" /><circle cx="92" cy="53" r="5" fill="#08777c" /><circle cx="112" cy="53" r="5" fill="#08777c" />
            <path d="m143 94 9 8 15-17" stroke="#135f56" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </section>
        <div className="layout">
          <section className="panel" aria-labelledby="form-title">
            {done ? (
              <div className="result" role="status">
                <h2 id="form-title" ref={doneRef} tabIndex={-1}>Thank you for sharing your feedback.</h2>
                <p>{done.message}</p>
                <p>Your reference is <strong>{done.reference}</strong>. Please quote it if you contact us about this message.</p>
                <Link href="/">Go to AttoLearn</Link>
              </div>
            ) : (
              <>
                <span className="tag">About 2 minutes</span>
                <h2 id="form-title">Send us a message</h2>
                <p className="lede">Choose what you need, tell us what happened and let us know if you’d like a reply.</p>
                <form className="form" onSubmit={(event) => void submit(event)} noValidate autoComplete="off">
                  {errorList.length ? (
                    <div ref={summaryRef} tabIndex={-1} className="error-summary" role="alert">
                      Please check {errorList.length === 1 ? "this answer" : "these answers"}:
                      <ul>{errorList.map(([key, value]) => <li key={key}><a href={`#${id}-${key}`}>{value}</a></li>)}</ul>
                    </div>
                  ) : null}
                  <fieldset id={`${id}-category`} aria-describedby={errors.category ? `${id}-category-error` : undefined}>
                    <legend className="legend"><span aria-hidden="true" className="num">1</span>What can we help with?</legend>
                    <div className="choices">
                      {CATEGORY_OPTIONS.map(([value, label]) => <label key={value}><input type="radio" name={`${id}-category-input`} value={value} checked={category === value} onChange={() => setCategory(value)} />{label}</label>)}
                    </div>
                    {errors.category ? <span id={`${id}-category-error`} className="field-error">{errors.category}</span> : null}
                  </fieldset>
                  <fieldset id={`${id}-platform`} aria-describedby={errors.platform ? `${id}-platform-error` : undefined}>
                    <legend className="legend"><span aria-hidden="true" className="num">2</span>Where were you using AttoLearn?</legend>
                    <div className="choices platform">
                      {PLATFORM_OPTIONS.map(([value, label]) => <label key={value}><input type="radio" name={`${id}-platform-input`} value={value} checked={platform === value} onChange={() => { setPlatform(value); if (value !== "other") setPlatformOther(""); }} />{label}</label>)}
                    </div>
                    {platform === "other" ? <div className="conditional"><label htmlFor={`${id}-platformOther`}>Where else were you using it?</label><input id={`${id}-platformOther`} type="text" value={platformOther} maxLength={80} onChange={(event) => setPlatformOther(event.target.value)} aria-invalid={Boolean(errors.platformOther)} /></div> : null}
                    {errors.platform ? <span id={`${id}-platform-error`} className="field-error">{errors.platform}</span> : null}
                    {errors.platformOther ? <span id={`${id}-platformOther-error`} className="field-error">{errors.platformOther}</span> : null}
                  </fieldset>
                  <div className="compose">
                    <div id={`${id}-message-label`} className="legend"><span aria-hidden="true" className="num">3</span>Your message</div>
                    <p className="hint" id={`${id}-tips`}>Tell us what you were trying to do and what happened.</p>
                    <div className="editor-shell">
                      <RichTextEditor
                        id={`${id}-message`}
                        value={message}
                        onChange={(next) => {
                          setMessage(next);
                          setErrors((current) => ({ ...current, message: undefined }));
                        }}
                        labelledBy={`${id}-message-label`}
                        describedBy={`${id}-tips ${id}-message-count${messageError ? ` ${id}-message-error` : ""}`}
                        invalid={Boolean(messageError)}
                        toolbarLabel="Message formatting"
                        placeholder="Type your message here…"
                      />
                    </div>
                    <div className="meta">
                      <span className="hint">Don’t include a child’s details, passwords, codes or payment information.</span>
                      <span id={`${id}-message-count`} className={`hint counter${message.length > FEEDBACK_MESSAGE_MAX ? " over" : ""}`} aria-live="polite">{message.length} / {FEEDBACK_MESSAGE_MAX.toLocaleString()} including formatting</span>
                    </div>
                    {messageError ? <span id={`${id}-message-error`} className="field-error" role="alert">{messageError}</span> : null}
                  </div>
                  <fieldset id={`${id}-reply`}>
                    <legend className="legend"><span aria-hidden="true" className="num">4</span>Would you like a reply?</legend>
                    <div className="choices">
                      {REPLY_OPTIONS.map(([value, label]) => <label key={value}><input type="radio" name={`${id}-reply-input`} value={value} checked={reply === value} onChange={() => { setReply(value); setEmail(""); setWhatsapp(""); }} />{label}</label>)}
                    </div>
                    {reply === "email" ? <div className="conditional"><label htmlFor={`${id}-email`}>Your email address</label><input id={`${id}-email`} type="email" value={email} maxLength={320} autoComplete="email" onChange={(event) => setEmail(event.target.value)} aria-invalid={Boolean(errors.email)} /><p className="hint">Use an adult’s contact details.</p>{errors.email ? <span className="field-error">{errors.email}</span> : null}</div> : null}
                    {reply === "whatsapp" ? <div className="conditional"><label htmlFor={`${id}-whatsapp`}>Your WhatsApp number</label><input id={`${id}-whatsapp`} type="tel" value={whatsapp} maxLength={30} autoComplete="tel" inputMode="tel" placeholder="+61 412 345 678" onChange={(event) => setWhatsapp(event.target.value)} aria-invalid={Boolean(errors.whatsapp)} /><p className="hint">Include your country code and use an adult’s number.</p>{errors.whatsapp ? <span className="field-error">{errors.whatsapp}</span> : null}</div> : null}
                    {errors.reply ? <span className="field-error">{errors.reply}</span> : null}
                  </fieldset>
                  <label className="honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
                  {formError ? <p className="alert" role="alert">{formError}</p> : null}
                  <div className="submission"><button className="submit" type="submit" data-busy={busy} disabled={busy || message.length > FEEDBACK_MESSAGE_MAX}>{busy ? "Sending…" : "Send feedback"}</button></div>
                </form>
              </>
            )}
          </section>
          <aside aria-label="Other ways to get help">
            <section className="side"><span className="tag">Other ways to get help</span><h2>Looking for a quick answer?</h2><p>Check common questions or contact our support team by email.</p><div className="links"><Link href="/faq">Browse the FAQ →</Link><a href="mailto:support@attolearn.com">support@attolearn.com</a></div></section>
            <section className="side privacy"><h2>Who sees your message?</h2><p>It goes to the AttoLearn support team, not a WhatsApp group. Sending feedback is optional and doesn’t affect access to AttoLearn.</p><Link href="/privacypolicy">Read our Privacy Policy</Link></section>
            <section className="side safety"><h2>Worried about a child’s safety?</h2><p>This form is for adults and isn’t monitored for emergencies. If a child may be at risk, contact your local emergency services or child protection line straight away.</p><Link href="/safety-and-trust">Safety &amp; Trust</Link></section>
          </aside>
        </div>
      </main>
    </div>
  );
}
