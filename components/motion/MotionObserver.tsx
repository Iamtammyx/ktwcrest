"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const STAGGER_MS = 80;
const MAX_STAGGER = 6;

/**
 * Site-wide scroll motion, mounted once in the root layout.
 *
 * Reveals — elements marked `data-reveal` ("" | "fade" | "image" | "flow")
 *   that start below the fold are hidden, then shown once as they scroll
 *   into view. Elements entering together are staggered; one entering
 *   alone has no delay. Content above the fold is never hidden, and nothing
 *   is hidden at all without JavaScript or with reduced motion.
 *
 * Parallax — `data-parallax` photos drift slightly slower than the page
 *   (wide screens only) via the `--parallax` custom property.
 *
 * Progress — `data-progress` elements receive `--progress` (0–1) as they
 *   pass the middle of the viewport, for scroll-drawn connecting lines.
 */
export function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | null = null;
    let scrollItems: HTMLElement[] = [];
    let ticking = false;
    let frame = 0;

    const updateScroll = () => {
      ticking = false;
      const vh = window.innerHeight;
      const parallax = window.innerWidth >= 768;
      for (const el of scrollItems) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        if (parallax && el.dataset.parallax !== undefined) {
          const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
          el.style.setProperty("--parallax", `${(-p * r.height * 0.06).toFixed(1)}px`);
        }
        if (el.dataset.progress !== undefined) {
          const p = Math.min(1, Math.max(0, (vh * 0.62 - r.top) / r.height));
          el.style.setProperty("--progress", p.toFixed(3));
        }
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    const setup = () => {
      if (reduce) return;
      const vh = window.innerHeight;

      const pending: HTMLElement[] = [];
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        if (el.dataset.revealState) continue;
        if (el.getBoundingClientRect().top > vh * 0.96) {
          el.dataset.revealState = "pending";
          pending.push(el);
        }
      }

      io = new IntersectionObserver(
        (entries) => {
          const entering = entries
            .filter((e) => e.isIntersecting)
            .map((e) => ({ el: e.target as HTMLElement, r: e.boundingClientRect }))
            .sort((a, b) => a.r.top - b.r.top || a.r.left - b.r.left);
          entering.forEach(({ el }, i) => {
            const own = el.dataset.revealDelay;
            el.style.setProperty(
              "--reveal-delay",
              `${own ?? Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`,
            );
            el.dataset.revealState = "shown";
            io?.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      for (const el of pending) io.observe(el);

      scrollItems = [
        ...document.querySelectorAll<HTMLElement>("[data-parallax], [data-progress]"),
      ];
      if (scrollItems.length) {
        updateScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
      }
    };

    // Wait a frame so Next.js has finished restoring scroll after navigating.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(setup);
    });

    return () => {
      cancelAnimationFrame(frame);
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      // Never leave anything hidden behind a disconnected observer.
      for (const el of document.querySelectorAll<HTMLElement>(
        '[data-reveal-state="pending"]',
      ))
        el.dataset.revealState = "shown";
    };
  }, [pathname]);

  return null;
}
