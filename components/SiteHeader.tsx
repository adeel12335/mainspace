"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { EMAIL, NAV } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The drawer traps nothing, so it closes on Escape, on an outside click and
     on any navigation. The desktop dropdowns are CSS only. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("#navigation, .menu-button")) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [open]);

  const isCurrent = (href: string) => {
    const path = href.split("#")[0];
    if (path === "/" || path.length < 2) return false;
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const sectionCurrent = (item: (typeof NAV)[number]) =>
    isCurrent(item.href) || (item.children ?? []).some((c) => isCurrent(c.href));

  return (
    <>
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>

      <header className={`site-header${stuck ? " is-stuck" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="logo" aria-label="Mainspace Advisory home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.svg" alt="Mainspace Advisory" width={664} height={129} />
          </Link>

          <button
            ref={buttonRef}
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"} <span aria-hidden="true" />
          </button>

          <nav id="navigation" className={open ? "open" : undefined} aria-label="Main navigation">
            <ul className="nav-list">
              {NAV.map((item) => (
                <li
                  key={item.label}
                  className={item.children ? "nav-group" : undefined}
                  data-current={sectionCurrent(item) ? "true" : undefined}
                >
                  <Link
                    href={item.href}
                    className="nav-top"
                    aria-current={isCurrent(item.href) ? "page" : undefined}
                  >
                    {item.label}
                    {item.children && <i className="caret" aria-hidden="true" />}
                  </Link>

                  {item.children && (
                    <div className="nav-panel">
                      <ul>
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              aria-current={isCurrent(child.href) ? "page" : undefined}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <Link href="/notability-check" className="btn nav-cta">
              Check if I qualify
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
