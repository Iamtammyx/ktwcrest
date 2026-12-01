import type { ReactNode } from "react";
import { RevealWords, vars } from "@/components/motion/RevealWords";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Optional content beside the title on wide screens (index, facts, photo). */
  aside?: ReactNode;
  /** Optional content under the lede (actions). */
  children?: ReactNode;
  tone?: "paper" | "white" | "navy";
  className?: string;
};

/** Opening block for interior pages. Layout varies with the aside supplied. */
export function PageHero({
  eyebrow,
  title,
  lede,
  aside,
  children,
  tone = "paper",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b",
        tone === "paper" && "border-line bg-paper",
        tone === "white" && "border-line bg-white",
        tone === "navy" && "on-dark border-navy-800 bg-navy-900",
        className,
      )}
    >
      <div
        className={cn(
          "container-site grid gap-10 py-14 sm:py-16 lg:py-20",
          aside && "lg:grid-cols-12 lg:gap-16",
        )}
      >
        <div className={cn(aside && "lg:col-span-7")}>
          <p className="eyebrow enter">{eyebrow}</p>
          <h1 className="t-page mt-5 max-w-[20ch]">
            {typeof title === "string" ? (
              <RevealWords text={title} />
            ) : (
              <span className="enter block" style={vars({ "--enter": 1 })}>
                {title}
              </span>
            )}
          </h1>
          {lede && (
            <p className="lede enter mt-6 max-w-[58ch]" style={vars({ "--enter": 3 })}>
              {lede}
            </p>
          )}
          {children && (
            <div className="enter mt-8" style={vars({ "--enter": 4 })}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div
            className="enter lg:col-span-5 lg:self-end"
            style={vars({ "--enter": 3 })}
          >
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
