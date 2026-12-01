import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Small 24px line icons drawn in the site's hairline style. Every shape has
 * pathLength=1 so `.draw-icon` can stroke it in when its section reveals.
 */
const icons = {
  // Process steps
  discover: (
    <>
      <circle cx="10.5" cy="10.5" r="6" pathLength={1} />
      <path d="M15 15l5 5" pathLength={1} />
    </>
  ),
  define: (
    <>
      <circle cx="12" cy="12" r="8" pathLength={1} />
      <circle cx="12" cy="12" r="3.5" pathLength={1} />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" pathLength={1} />
    </>
  ),
  design: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" pathLength={1} />
      <path d="M3.5 9h17M9.5 9v10.5" pathLength={1} />
    </>
  ),
  deliver: (
    <>
      <circle cx="12" cy="12" r="8.5" pathLength={1} />
      <path d="M8.2 12.3l2.6 2.6 5-5.4" pathLength={1} />
    </>
  ),
  improve: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" pathLength={1} />
      <path d="M19.5 4.5v4h-4" pathLength={1} />
    </>
  ),
  // Service groups
  advise: (
    <>
      <path d="M3.5 18.5l5.5-5.5 4 3 7-8.5" pathLength={1} />
      <path d="M15.5 7.5h4.5V12" pathLength={1} />
    </>
  ),
  build: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="1.5" pathLength={1} />
      <path d="M3 9h18M6.5 12.5h4v4h-4zM13.5 13h4.5M13.5 16h3" pathLength={1} />
    </>
  ),
  connect: (
    <>
      <circle cx="6" cy="6.5" r="2.3" pathLength={1} />
      <circle cx="18" cy="6.5" r="2.3" pathLength={1} />
      <circle cx="12" cy="17.5" r="2.3" pathLength={1} />
      <path d="M8.3 6.5h7.4M7.2 8.5l3.6 6.9M16.8 8.5l-3.6 6.9" pathLength={1} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type LineIconName = keyof typeof icons;

export function LineIcon({
  name,
  className,
}: {
  name: LineIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("draw-icon shrink-0", className)}
    >
      {icons[name]}
    </svg>
  );
}
