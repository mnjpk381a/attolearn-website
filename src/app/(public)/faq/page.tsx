"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import data from "./faq-data.json";
import "./styles.css";

const order = ["families", "learners", "home-schooling", "tutors", "centres", "affiliates", "exams-papers", "rewards", "shared"];
const popular = [{ id: "family-start", label: "Start free" }, { id: "curriculum", label: "Find my curriculum" }, { id: "download", label: "Download the app" }, { id: "paper-print", label: "Print a paper" }];
const searchable = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&[^;]+;/g, " ").toLowerCase();
const previewLinks = (html: string) => html;

const photoBySection: Record<string, { src: string; alt: string; generated?: boolean }> = {
  families: { src: "/images/faq/final/families.png", alt: "An adult and child practise together at a table", generated: true },
  learners: { src: "/images/faq/final/learners.png", alt: "A learner writes while using a tablet", generated: true },
  tutors: { src: "/images/faq/final/tutors.png", alt: "A tutor reviews written work with a learner", generated: true },
  centres: { src: "/images/faq/final/centres.png", alt: "A teacher works with a small group of learners", generated: true },
  rewards: { src: "/images/faq/final/rewards.png", alt: "An adult and child look at a learning reward", generated: true },
  affiliates: { src: "/images/faq/final/affiliates.png", alt: "Two adults discuss information on a laptop", generated: true },
  shared: { src: "/images/faq/final/shared.png", alt: "A support adviser uses a laptop and headset", generated: true },
};

function reveal(id: string) {
  const element = document.getElementById(id);
  if (element instanceof HTMLDetailsElement) element.open = true;
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
  const focusTarget = element instanceof HTMLDetailsElement ? element.querySelector("summary") : element?.querySelector("h2");
  if (focusTarget instanceof HTMLElement) focusTarget.focus({ preventScroll: true });
}

export default function FAQPage() {
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const sections = useMemo(() => data.sections.map(section => ({ ...section, items: section.items.filter(item => !term || `${item.question} ${searchable(item.answer)}`.toLowerCase().includes(term)) })).filter(section => section.items.length), [term]);
  const count = sections.reduce((sum, section) => sum + section.items.length, 0);

  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) window.setTimeout(() => reveal(id), 50);
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const jumpTo = (id: string) => {
    if (query) setQuery("");
    window.setTimeout(() => reveal(id), 50);
  };

  return <div id="faq-page" className="ui-mockup">
    <section className="faq-hero">
      <div className="faq-wrap faq-hero-grid">
        <div>
          <p className="faq-tag">AttoLearn help</p>
          <h1>Find an answer</h1>
          <p className="faq-intro">Choose who you’re using AttoLearn as, or search all questions at once.</p>
          <div role="search" className="faq-search">
            <label htmlFor="faq-query">Search the FAQ</label>
            <div className="faq-search-row">
              <div className="faq-search-box"><Image src="/images/faq/final/search-teal.svg" alt="" width={24} height={24} aria-hidden="true" /><input ref={searchRef} id="faq-query" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try ‘learner login’ or ‘curriculum’" autoComplete="off" /></div>
              <button type="button" onClick={() => { setQuery(""); searchRef.current?.focus(); }} disabled={!query}>Clear</button>
            </div>
          </div>
          <p className="faq-status" role="status" aria-live="polite">{count} {count === 1 ? "answer" : "answers"}{term ? " found" : " available"}</p>
        </div>
        <div className="faq-hero-frame"><Image src={data.heroPhoto.src} alt={data.heroPhoto.alt} width={428} height={260} className="faq-hero-photo" priority /></div>
      </div>
    </section>

    <div className="faq-wrap faq-navigation">
      <section className="faq-quick" aria-labelledby="faq-sections"><p className="faq-tag" id="faq-sections">Jump to a section</p><nav aria-label="FAQ sections">{order.map(id => { const section = data.sections.find(item => item.id === id); return section && <a href={`#${id}`} key={id} onClick={() => jumpTo(id)}>{section.title === "Online Exams & Papers" ? "Exams & Papers" : section.title}</a>; })}</nav></section>
      <section className="faq-quick faq-popular" aria-labelledby="faq-popular"><p className="faq-tag" id="faq-popular">Popular questions</p><nav aria-label="Popular questions">{popular.map(item => <a href={`#${item.id}`} key={item.id} onClick={() => jumpTo(item.id)}>{item.label}<Image src="/images/faq/final/arrow-white.svg" alt="" width={18} height={18} aria-hidden="true" /></a>)}</nav></section>
      {!count && <p className="faq-empty">No matching questions. Try a shorter search, or <Link href="/contact">contact support</Link>.</p>}
    </div>

    {sections.map(section => {
      const photo = section.photo ?? photoBySection[section.id];
      const tinted = data.sections.findIndex(item => item.id === section.id) % 2 === 1;
      return <section className={`faq-section${tinted ? " faq-tinted" : ""}`} id={section.id} key={section.id} aria-labelledby={`faq-title-${section.id}`}>
        <div className="faq-wrap faq-section-grid">
          <div className="faq-section-intro">
            <h2 id={`faq-title-${section.id}`} tabIndex={-1}>{section.title}</h2>
            <p>{section.description}</p>
            {photo && <div className="faq-photo-card"><Image src={photo.src} alt={photo.alt} width={306} height={177} className={`faq-photo${"generated" in photo && photo.generated ? " faq-new-photo" : ""}`} /></div>}
          </div>
          <div className="faq-question-stack">{section.items.map(item => <details className="faq-answer" id={item.id} key={item.id}><summary><span>{item.question}</span><span className="faq-chevron" aria-hidden="true"><Image src="/images/faq/final/chevron-down-teal.svg" alt="" width={18} height={18} /></span></summary><div className="faq-answer-content" dangerouslySetInnerHTML={{ __html: previewLinks(item.answer) }} /></details>)}</div>
        </div>
      </section>;
    })}

    <section className="faq-help"><div className="faq-wrap faq-help-banner"><div><h2>Still need help?</h2><p>Tell us what you were trying to do and where you got stuck.</p></div><Link href="/contact">Contact AttoLearn support<Image src="/images/faq/final/arrow-teal.svg" alt="" width={18} height={18} aria-hidden="true" /></Link></div></section>
  </div>;
}
