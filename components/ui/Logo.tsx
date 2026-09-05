import { cn } from "@/lib/utils";

const GOLD = "#c8a45d";

/**
 * KTW Crest mark: an ascending arrow/crest built from a central spine and two
 * wings, crowned by a gold diamond apex. The navy blades use `currentColor`
 * (navy on light, light on dark); the diamond stays heraldic gold.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="8 0 84 100"
      className={cn("w-auto", className)}
      role="img"
      aria-label="KTW Crest"
      fill="none"
    >
      <path d="M50 6 61 17 50 28 39 17Z" fill={GOLD} />
      <path d="M50 34 54 58 54 82 50 94 46 82 46 58Z" fill="currentColor" />
      <path d="M43 44 15 94 30 94 43 66Z" fill="currentColor" />
      <path d="M57 44 85 94 70 94 57 66Z" fill="currentColor" />
    </svg>
  );
}

/** Full lockup: mark + "KTW Crest." wordmark with a distinctive gold full stop. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[color:var(--fg)]",
        className,
      )}
    >
      <LogoMark className="h-10 sm:h-11" />
      <span
        className="inline-flex items-baseline text-[21px] font-semibold tracking-[-0.01em] sm:text-[23px]"
        style={{ fontFamily: "var(--font-poppins), system-ui, sans-serif" }}
      >
        KTW&nbsp;Crest
        <span
          aria-hidden
          className="ml-[0.07em] inline-block rounded-full"
          style={{
            width: "0.26em",
            height: "0.26em",
            background: GOLD,
          }}
        />
      </span>
    </span>
  );
}
