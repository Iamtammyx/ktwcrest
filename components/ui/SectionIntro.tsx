import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** "split" puts the lede beside the title on wide screens. */
  layout?: "stacked" | "split";
  className?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  lede,
  layout = "stacked",
  className,
}: SectionIntroProps) {
  if (layout === "split") {
    return (
      <div
        data-reveal
        className={cn(
          "grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10",
          className,
        )}
      >
        <div className="lg:col-span-7">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 className="t-section mt-4 max-w-[20ch]">{title}</h2>
        </div>
        {lede && (
          <p className="lede max-w-[60ch] lg:col-span-5 lg:pb-1">{lede}</p>
        )}
      </div>
    );
  }

  return (
    <div data-reveal className={className}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="t-section mt-4 max-w-[22ch]">{title}</h2>
      {lede && <p className="lede mt-5 max-w-[60ch]">{lede}</p>}
    </div>
  );
}
