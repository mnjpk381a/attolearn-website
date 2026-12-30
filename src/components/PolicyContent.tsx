"use client";

import { useEffect, useRef } from "react";

export default function PolicyContent({ id, html }: { id: string; html: string }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = container.current;
    const focusSection = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      const section = root?.querySelector<HTMLElement>(`#${CSS.escape(hash)}`);
      if (!section) return;
      const target = section.querySelector<HTMLElement>("h2") ?? section;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      section.scrollIntoView({ block: "start" });
    };

    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (anchor && root?.contains(anchor)) requestAnimationFrame(focusSection);
    };

    window.addEventListener("hashchange", focusSection);
    root?.addEventListener("click", onAnchorClick);
    if (window.location.hash) requestAnimationFrame(focusSection);
    return () => {
      window.removeEventListener("hashchange", focusSection);
      root?.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return <div ref={container} id={id} data-policy-content dangerouslySetInnerHTML={{ __html: html }} />;
}
