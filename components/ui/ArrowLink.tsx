import Link from "next/link";
import type { ReactNode } from "react";
import { Arrow } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "teal" | "light";
  className?: string;
};

/** Understated text link with a trailing arrow — the site's secondary action. */
export function ArrowLink({
  href,
  children,
  tone = "teal",
  className,
}: ArrowLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-2 whitespace-nowrap font-display text-[0.9375rem] font-semibold decoration-1 underline-offset-[0.3em] transition-colors duration-300 hover:underline",
    tone === "teal"
      ? "text-teal-700 hover:text-navy-900"
      : "text-white hover:text-bronze-light",
    className,
  );
  const internal = href.startsWith("/") || href.startsWith("#");
  const content = (
    <>
      {children}
      <Arrow />
    </>
  );
  return internal ? (
    <Link href={href} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
