"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/constants/navigation";
import { SignInLink } from "@/constants/plans";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement | null>(null);
  const desktopDropdownRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileDropdownRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const mobileMenuRef = useRef<HTMLButtonElement | null>(null);

  // close dropdown on outside click
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      if (!headerRef.current?.contains(el)) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (openDropdown) {
          (mobileOpen ? mobileDropdownRefs.current[openDropdown] : desktopDropdownRefs.current[openDropdown])?.focus();
        } else if (mobileOpen) {
          mobileMenuRef.current?.focus();
        } else {
          return;
        }
        event.preventDefault();
        if (!openDropdown) setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [mobileOpen, openDropdown]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 border-b border-[#e4e8ea] bg-white"
    >
      <div className="mx-auto max-w-[1232px] px-3 sm:px-4 lg:px-6">
        <div className="flex h-16 items-center justify-between gap-2 sm:h-[74px]">
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-2 focus:outline-none focus-visible:outline-none focus:ring-0 cursor-pointer"
            onClick={() => {
              setMobileOpen(false);
              setOpenDropdown(null);
            }}
          >
            <Image
              src="/images/EducationIcon/AttoLearn_Logo.png"
              alt="AttoLearn"
              width={300}
              height={70}
              priority
              className="h-auto w-[120px] object-contain sm:w-[166px]"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden min-w-0 items-center gap-[10px] xl:flex">
            {navItems.map((item) => {
              if ("children" in item) {
                const key = item.label;
                const isOpen = openDropdown === key;

                return (
                  <div
                    key={key}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(key)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      ref={(node) => { desktopDropdownRefs.current[key] = node; }}
                      type="button"
                      onClick={() => setOpenDropdown(isOpen ? null : key)}
                      aria-expanded={isOpen}
                      className="whitespace-nowrap rounded-md px-1.5 py-2 text-[13px] font-semibold text-[#172d42] transition hover:bg-[#ecf7f5] hover:text-[#075d65] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784]"
                    >
                      <span className="inline-flex items-center gap-1">
                        {item.label}
                        <svg
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full z-10 w-64 pt-2">
                        <div className="overflow-hidden rounded-lg border border-[#d8e5e7] bg-white py-1 shadow-lg">
                          {item.children.map((c) => (
                            <Link
                              key={c.label}
                              href={c.disabled ? "#" : c.href}
                              prefetch={false}
                              aria-disabled={c.disabled}
                              tabIndex={c.disabled ? -1 : 0}
                              className={`block px-4 py-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#077784] ${
                                c.disabled
                                  ? "cursor-not-allowed bg-gray-50 text-gray-400"
                                  : "text-[#172d42] hover:bg-[#ecf7f5] hover:text-[#075d65]"
                              }`}
                              onClick={(e) => {
                                if (c.disabled) {
                                  e.preventDefault();
                                  return;
                                }
                                setMobileOpen(false);
                                setOpenDropdown(null);
                              }}
                            >
                              <span className="block text-sm font-semibold">
                                {c.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const active = isActive(pathname, item.href);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  prefetch={false}
                  className={`whitespace-nowrap rounded-md px-1.5 py-2 text-[13px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784] ${
                    active
                      ? "bg-[#ecf7f5] text-[#075d65]"
                      : "text-[#172d42] hover:bg-[#ecf7f5] hover:text-[#075d65]"
                  }`}
                  onClick={() => {
                    setMobileOpen(false);
                    setOpenDropdown(null);
                  }}
                >
                  {item.label}
                </Link>
              );
            })}

          </nav>
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <a
            href={SignInLink}
            className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-[#077784] px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-[#005e66] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784]"
            onClick={() => {
              setMobileOpen(false);
              setOpenDropdown(null);
            }}
          >
            Log in
          </a>
          <Link href="/join" className="inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-[#f8ac17] px-3 py-2 text-[13px] font-bold text-[#242016] hover:bg-[#ffbd37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784]">Start Free</Link>
          </div>

          <Link
            href="/join"
            className="ml-auto inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-lg bg-[#f8ac17] px-3 py-2 text-xs font-bold text-[#242016] hover:bg-[#ffbd37] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784] xl:hidden"
            onClick={() => setMobileOpen(false)}
          >
            Start Free
          </Link>

          {/* Mobile Button */}
          <button
            ref={mobileMenuRef}
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white p-2 text-gray-700 hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#077784] xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <span className="ml-1 text-sm font-semibold">Menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gray-200 bg-white sm:max-h-[calc(100dvh-4.75rem)] xl:hidden"
        >
          <div className="mx-auto max-w-7xl px-3 py-3 sm:px-4 sm:py-4 lg:px-6">
            <div className="space-y-[10px]">
              {navItems.map((item) => {
                if ("children" in item) {
                  const key = item.label;
                  const isOpen = openDropdown === key;

                  return (
                    <div
                      key={key}
                      className="overflow-hidden rounded-xl border border-gray-200"
                    >
                      <button
                        ref={(node) => { mobileDropdownRefs.current[key] = node; }}
                        type="button"
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between bg-gray-50 px-3 py-2 text-left text-sm font-semibold text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#077784]"
                        onClick={() => setOpenDropdown(isOpen ? null : key)}
                      >
                        {item.label}
                        <svg
                          className={`h-4 w-4 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>

                      {isOpen && (
                        <div className="bg-white">
                          {item.children.map((c) => (
                            <Link
                              key={c.label}
                              href={c.disabled ? "#" : c.href}
                              prefetch={false}
                              aria-disabled={c.disabled}
                              tabIndex={c.disabled ? -1 : 0}
                              className={`block border-t border-gray-100 px-3 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#077784] ${
                                c.disabled
                                  ? "cursor-not-allowed bg-gray-50 text-gray-400"
                                  : "text-black hover:bg-gray-50"
                              }`}
                              onClick={(e) => {
                                if (c.disabled) {
                                  e.preventDefault();
                                  return;
                                }
                                setMobileOpen(false);
                                setOpenDropdown(null);
                              }}
                            >
                              <span className="block text-sm font-semibold">
                                {c.label}
                              </span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                const active = isActive(pathname, item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    prefetch={false}
                    className={`block rounded-lg px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:outline-none focus:ring-0 ${
                      active
                        ? "bg-[#f4aa17] font-semibold text-white"
                        : "text-black hover:bg-gray-50"
                    }`}
                    onClick={() => {
                      setMobileOpen(false);
                      setOpenDropdown(null);
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <a
                href={SignInLink}
                className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-[#077784] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#005e66] focus:outline-none focus-visible:outline-none focus:ring-0"
                onClick={() => {
                  setMobileOpen(false);
                  setOpenDropdown(null);
                }}
              >
                Log in
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
