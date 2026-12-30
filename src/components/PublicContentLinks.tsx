"use client";

import type { MouseEvent, ReactNode } from "react";

export default function PublicContentLinks({ children }: { children: ReactNode }) {
  function openInNewTab(event: MouseEvent<HTMLElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest<HTMLAnchorElement>("a[href]");
    if (!link || !event.currentTarget.contains(link)) return;

    // Policy contents and cross-references stay in the current tab.
    if (link.closest("[data-policy-content]")) return;

    link.target = "_blank";
    link.rel = Array.from(new Set([...link.rel.split(/\s+/).filter(Boolean), "noopener", "noreferrer"])).join(" ");
  }

  return <main className="public-site pt-16 sm:pt-19" onClickCapture={openInNewTab}>{children}</main>;
}
