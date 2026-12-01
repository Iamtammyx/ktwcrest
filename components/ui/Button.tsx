import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "outline-light";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[3px] font-display font-semibold tracking-[-0.005em] transition-[color,background-color,border-color,translate] duration-300 ease-[var(--ease-out-quart)] active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-navy-900 text-white hover:bg-teal-700",
  secondary:
    "border border-navy-900/30 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
  light: "bg-white text-navy-900 hover:bg-paper",
  "outline-light":
    "border border-white/45 text-white hover:border-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-[3.25rem] px-6 text-base",
};

type Common = {
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AnchorAttrs = { href: string } & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children"
>;

type NativeButtonAttrs = { href?: undefined } & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "children"
>;

export type ButtonProps = (Common & AnchorAttrs) | (Common & NativeButtonAttrs);

export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      aria-hidden
      className={cn(
        "shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1",
        className,
      )}
    >
      <path
        d="M3 8h9.5M8.5 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchorRest } = rest as AnchorAttrs;
    const internal = href.startsWith("/") || href.startsWith("#");
    return internal ? (
      <Link href={href} className={classes} {...anchorRest}>
        {content}
      </Link>
    ) : (
      <a href={href} className={classes} {...anchorRest}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as NativeButtonAttrs)}>
      {content}
    </button>
  );
}
