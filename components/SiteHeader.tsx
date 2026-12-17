"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { NavIcon } from "@/components/NavIcons";
import { NAV } from "@/lib/site";

/**
 * A floating pill over the page's dark hero, with a mega menu under each
 * group.
 *
 * Desktop: the panels are CSS only. They open on hover and on focus-within,
 * so they work from the keyboard without a script.
 * Mobile (up to 1080px): the nav becomes a drawer and each group an
 * accordion, opened by the chevron beside its label. The label itself stays a
 * link to the group's own page.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
    setGroup(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The drawer traps nothing, so it closes on Escape, on an outside click and
     on any navigation. */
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
    <header className={`site-header${stuck ? " is-stuck" : ""}${open ? " is-open" : ""}`}>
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
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>

        <nav id="navigation" className={open ? "open" : undefined} aria-label="Main navigation">
          <ul className="nav-list">
            {NAV.map((item) => {
              const expanded = group === item.label;
              const panelId = `mega-${item.label.toLowerCase().replace(/\W+/g, "-")}`;
              return (
                <li
                  key={item.label}
                  className={[item.children ? "nav-group" : "", expanded ? "is-expanded" : ""]
                    .filter(Boolean)
                    .join(" ") || undefined}
                  data-current={sectionCurrent(item) ? "true" : undefined}
                >
                  <div className="nav-row">
                    <Link
                      href={item.href}
                      className="nav-top"
                      aria-current={isCurrent(item.href) ? "page" : undefined}
                    >
                      {item.label}
                      {item.children && <i className="caret" aria-hidden="true" />}
                    </Link>
                    {item.children && (
                      <button
                        type="button"
                        className="nav-toggle"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        aria-label={`${expanded ? "Hide" : "Show"} ${item.label} links`}
                        onClick={() => setGroup(expanded ? null : item.label)}
                      >
                        <span className="acc-icon" aria-hidden="true">
                          <span />
                          <span />
                        </span>
                      </button>
                    )}
                  </div>

                  {item.children && (
                    <div className="nav-panel mega" id={panelId}>
                      <div className="mega-inner">
                        <div className="mega-main">
                          <p className="mega-kicker">{item.label}</p>
                          <ul className="mega-links">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  aria-current={isCurrent(child.href) ? "page" : undefined}
                                >
                                  <span className="mega-ico">
                                    <NavIcon name={child.icon} />
                                  </span>
                                  <span className="mega-text">
                                    <strong>{child.label}</strong>
                                    {child.desc && <small>{child.desc}</small>}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                          {item.all && (
                            <Link className="mega-all" href={item.all.href}>
                              {item.all.label} <span aria-hidden="true">&rarr;</span>
                            </Link>
                          )}
                        </div>

                        {item.feature && (
                          <div className="mega-card">
                            <p className="mega-card-title">{item.feature.title}</p>
                            <p>{item.feature.text}</p>
                            <Link className="btn btn--light" href={item.feature.href}>
                              {item.feature.label} <i aria-hidden="true" />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <Link href="/notability-check" className="btn nav-cta">
            Check if I qualify <i aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
