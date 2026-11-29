"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";

const pages = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
];

const social = [
  {
    href: profile.links.github,
    label: "GitHub",
    icon: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z",
  },
  {
    href: profile.links.linkedin,
    label: "LinkedIn",
    icon: "M13.5 0h-11A2.5 2.5 0 0 0 0 2.5v11A2.5 2.5 0 0 0 2.5 16h11a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 13.5 0zM4.94 13.44H2.4V6h2.54v7.44zM3.67 4.93a1.47 1.47 0 1 1 0-2.94 1.47 1.47 0 0 1 0 2.94zM13.6 13.44h-2.53V9.83c0-.86-.02-1.97-1.2-1.97-1.2 0-1.39.94-1.39 1.91v3.67H7.16V6h2.43v1.02h.03c.34-.64 1.16-1.32 2.39-1.32 2.56 0 3.03 1.68 3.03 3.87v3.87z",
  },
].filter((link) => link.href);

const newTab = " (opens in a new tab)";
const underline =
  "decoration-accent decoration-2 underline-offset-8 hover:underline";

export function NavMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      // The guide panel already handled this Escape.
      if (e.defaultPrevented) return;
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // "page" on the page itself, "true" on a page inside that section.
  function current(href: string) {
    if (pathname === href) return "page";
    if (pathname.startsWith(`${href}/`)) return "true";
    return undefined;
  }

  return (
    <>
      <nav
        aria-label="Primary"
        className="hidden items-center gap-7 min-[860px]:flex"
      >
        {pages.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            aria-current={current(page.href)}
            className={`inline-flex min-h-11 items-center font-medium ${underline} ${
              current(page.href) ? "underline" : ""
            }`}
          >
            {page.label}
          </Link>
        ))}
        {profile.links.resume && (
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-11 items-center font-medium ${underline}`}
          >
            Resume<span className="sr-only"> (PDF){newTab}</span>
          </a>
        )}
        <div className="flex items-center">
          {social.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${link.label}${newTab}`}
              className="grid size-11 place-items-center text-ink-2 transition-colors duration-150 hover:text-ink"
            >
              <svg
                viewBox="0 0 16 16"
                className="size-[18px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d={link.icon} />
              </svg>
            </a>
          ))}
        </div>
        {profile.openToWorkLabel && (
          <p className="hidden items-center gap-2 border-l border-rule pl-6 text-[0.9375rem] min-[1180px]:inline-flex">
            <span
              aria-hidden="true"
              className="mr-1 size-[9px] shrink-0 bg-accent outline outline-offset-2 outline-accent"
            />
            {profile.openToWorkLabel}
          </p>
        )}
      </nav>

      <div
        ref={ref}
        // Close (without refocusing Menu) when Tab moves focus past the panel,
        // so the dropdown never covers the next focused element.
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
        className="relative min-[860px]:hidden"
      >
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="inline-flex min-h-11 items-center gap-2 rounded-xs border border-ink px-3.5 font-semibold transition-colors duration-150 hover:bg-ink hover:text-on-ink"
        >
          <svg
            viewBox="0 0 16 12"
            className="h-3 w-4"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M0 1h16M0 6h16M0 11h10"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
          Menu
        </button>

        <nav
          id="mobile-nav"
          aria-label="Primary"
          hidden={!open}
          className="absolute top-full right-0 z-40 mt-2 w-60 border border-ink bg-sheet"
        >
          <ul>
            {pages.map((page) => (
              <li key={page.href} className="border-b border-rule-soft">
                <Link
                  href={page.href}
                  aria-current={current(page.href)}
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center px-4 font-medium ${underline} ${
                    current(page.href) ? "underline" : ""
                  }`}
                >
                  {page.label}
                </Link>
              </li>
            ))}
            {profile.links.resume && (
              <li className="border-b border-rule-soft">
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center px-4 font-medium ${underline}`}
                >
                  Resume (PDF)<span className="sr-only">{newTab}</span>
                </a>
              </li>
            )}
            {social.map((link) => (
              <li
                key={link.label}
                className="border-b border-rule-soft last:border-b-0"
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className={`flex min-h-11 items-center px-4 font-medium ${underline}`}
                >
                  {link.label}
                  <span className="sr-only">{newTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
