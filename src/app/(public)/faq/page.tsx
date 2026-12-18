"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import data from "./faq-data.json";
import "./styles.css";

const order = ["families", "learners", "home-schooling", "tutors", "centres", "affiliates", "exams-papers", "rewards", "shared"];
const popular = [{ id: "family-start", label: "Start free" }, { id: "curriculum", label: "Find my curriculum" }, { id: "download", label: "Download the app" }, { id: "paper-print", label: "Print a paper" }];
const searchable = (html: string) => html.replace(/<[^>]*>/g, " ").replace(/&[^;]+;/g, " ").toLowerCase();
const previewLinks = (html: string) => html.replace(/href="\/(?!new-website\/)/g, 'href="/new-website/');

function reveal(id: string) {
  const element = document.getElementById(id);
  if (element instanceof HTMLDetailsElement) element.open = true;
  element?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function FAQPage() {
  const [query, setQuery] = useState("");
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

  return <main id="faq-page">
    <section className="faq-hero"><div className="faq-wrap faq-hero-grid"><div><p className="faq-tag">AttoLearn help</p><h1>Find an answer</h1><p>Choose who you’re using AttoLearn as, or search all questions at once.</p><div role="search" className="faq-search"><label htmlFor="faq-query">Search the FAQ<input id="faq-query" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Try ‘learner login’ or ‘curriculum’" autoComplete="off" /></label><button type="button" onClick={() => setQuery("")} disabled={!query}>Clear</button></div><p className="faq-status" role="status" aria-live="polite">{count} {count === 1 ? "answer" : "answers"}{term ? " found" : " available"}</p></div><Image src={data.heroPhoto.src} alt={data.heroPhoto.alt} width={385} height={780} className="faq-photo faq-hero-photo" priority /></div></section>
    <div className="faq-wrap"><section className="faq-quick" aria-labelledby="faq-sections"><p className="faq-tag" id="faq-sections">Jump to a section</p><nav aria-label="FAQ sections">{order.map(id => { const section = data.sections.find(item => item.id === id); return section && <a href={`#${id}`} key={id}>{section.title === "Online Exams & Papers" ? "Exams & Papers" : section.title}</a>; })}</nav></section><section className="faq-quick faq-popular" aria-labelledby="faq-popular"><p className="faq-tag" id="faq-popular">Popular questions</p><nav aria-label="Popular questions">{popular.map(item => <a href={`#${item.id}`} key={item.id} onClick={() => { if (query) setQuery(""); window.setTimeout(() => reveal(item.id), 50); }}>{item.label}</a>)}</nav></section>
      {!count && <p className="faq-empty">No matching questions. Try a shorter search, or <Link href="/contact">contact support</Link>.</p>}
      {sections.map(section => <section className="faq-section" id={section.id} key={section.id} aria-labelledby={`faq-title-${section.id}`}><div className="faq-section-intro"><h2 id={`faq-title-${section.id}`}>{section.title}</h2><p>{section.description}</p>{section.photo && <Image src={section.photo.src} alt={section.photo.alt} width={385} height={780} className="faq-photo" />}</div><div>{section.items.map(item => <details className="faq-answer" id={item.id} key={item.id}><summary>{item.question}</summary><p dangerouslySetInnerHTML={{ __html: previewLinks(item.answer) }} /></details>)}</div></section>)}
    </div><section className="faq-help faq-wrap"><h2>Still need help?</h2><p>Tell us what you were trying to do and where you got stuck.</p><Link href="/contact">Contact AttoLearn support</Link></section>
  </main>;
}
