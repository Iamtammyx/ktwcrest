"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { vars } from "@/components/motion/RevealWords";
import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Header navigation: Home first, then the primary sections. */
const headerNav = [{ label: "Home", href: "/" }, ...site.primaryNav];

function useIsActive() {
  const pathname = usePathname();
  return (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
}

/** Thin navy bar above the header: secondary navigation and direct contact. */
export function UtilityBar() {
  const isActive = useIsActive();
  return (
    <div className="on-dark hidden bg-navy-900 text-white/75 lg:block">
      <div className="container-site flex h-9 items-center justify-between text-[0.8125rem]">
        <p>Technology consulting · {site.location}</p>
        <div className="flex items-center gap-6">
          <nav aria-label="Secondary" className="flex items-center gap-5">
            {site.secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "transition-colors hover:text-white",
                  isActive(item.href) && "text-white",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <span aria-hidden className="h-3.5 w-px bg-white/20" />
          <a
            href={`tel:${site.phoneTel}`}
            className="transition-colors hover:text-white"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-white"
          >
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}

/** Sticky primary header with a full-screen mobile menu. */
export function SiteHeader() {
  const pathname = usePathname();
  const isActive = useIsActive();
  // The menu remembers the route it was opened on, so navigating to another
  // page closes it without an effect.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  // Plays the closing fade before the menu unmounts.
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    setClosing(false);
    setOpenedOn(pathname);
  };
  const closeMenu = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpenedOn(null);
      return;
    }
    setClosing(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setClosing(false);
      setOpenedOn(null);
    }, 200);
  }, []);

  // Scroll lock, focus handling and Escape-to-close while the menu is open.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    const trigger = menuButton.current;
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open, closeMenu]);

  return (
    <header className="sticky top-0 z-50 border-b border-line-soft bg-white">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} — home`} className="shrink-0">
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden h-full items-stretch gap-8 lg:flex"
        >
          {headerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "group relative flex items-center font-display text-[0.9375rem] font-medium transition-colors duration-300",
                isActive(item.href)
                  ? "text-navy-900"
                  : "text-charcoal/75 hover:text-navy-900",
              )}
            >
              {item.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 bottom-0 h-0.5 origin-left bg-teal-700 transition-transform duration-500 ease-[var(--ease-out-expo)]",
                  isActive(item.href)
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100",
                )}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button
            href="/contact"
            variant="secondary"
            className="hidden h-10 px-4 text-[0.875rem] sm:inline-flex"
          >
            Book a discovery call
          </Button>
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={openMenu}
            className="inline-flex h-10 items-center gap-2.5 rounded-[3px] border border-line px-3.5 font-display text-[0.875rem] font-semibold text-navy-900 lg:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path
                d="M2 5h14M2 9h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            Menu
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-closing={closing || undefined}
          className="menu-panel fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-white lg:hidden"
        >
          <div className="container-site flex h-[4.5rem] shrink-0 items-center justify-between border-b border-line-soft">
            <Logo />
            <button
              ref={closeButton}
              type="button"
              onClick={closeMenu}
              className="inline-flex h-10 items-center gap-2 rounded-[3px] border border-line px-3.5 font-display text-[0.875rem] font-semibold text-navy-900"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path
                  d="M2 2l10 10M12 2 2 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              Close
            </button>
          </div>

          <div className="container-site flex flex-1 flex-col py-8">
            <nav aria-label="Primary">
              <ul className="divide-y divide-line-soft border-y border-line-soft">
                {headerNav.map((item, i) => (
                  <li key={item.href} className="menu-item" style={vars({ "--i": i })}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between py-4 font-display text-[1.375rem] font-semibold tracking-[-0.015em]",
                        pathname === item.href
                          ? "text-teal-700"
                          : "text-navy-900",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav
              aria-label="Secondary"
              className="menu-item mt-6"
              style={vars({ "--i": headerNav.length })}
            >
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-base font-medium text-charcoal/80">
                {site.secondaryNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-navy-900">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              className="menu-item mt-auto space-y-5 pt-10"
              style={vars({ "--i": headerNav.length + 1 })}
            >
              <Button href="/contact" size="lg" arrow className="w-full">
                Book a discovery call
              </Button>
              <div className="space-y-1 text-[0.9375rem] text-ink-soft">
                <p>
                  <a href={`tel:${site.phoneTel}`} className="hover:text-navy-900">
                    {site.phone}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${site.email}`} className="hover:text-navy-900">
                    {site.email}
                  </a>
                </p>
                <p>{site.address}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
