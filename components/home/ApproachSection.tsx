import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { processSteps } from "@/lib/content";

/** The five-step method as a structured, hairline-ruled sequence. */
export function ApproachSection() {
  return (
    <section className="on-dark bg-navy-900 py-20 lg:py-28">
      <div className="container-site">
        <SectionIntro
          layout="split"
          eyebrow="Our approach"
          title="Five steps, run with consulting discipline."
          lede="Discover, Define, Design, Deliver, Improve. Each step ends with a named output you approve before we move on — so you always know what you are signing off."
        />

        <ol className="mt-14 grid gap-px border-y border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step) => (
            <li key={step.number} className="flex flex-col bg-navy-900 py-8 sm:px-6 sm:last:col-span-2 lg:px-5 lg:first:pl-0 lg:last:col-span-1 xl:px-6">
              <span className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-bronze-light">
                {step.number}
              </span>
              <h3 className="mt-3 text-[1.375rem] leading-tight">
                {step.name}
              </h3>
              <p className="mt-3 text-[0.9875rem] leading-relaxed text-white/72">
                {step.body}
              </p>
              <p className="mt-auto pt-6 text-[0.875rem] leading-snug text-white">
                <span className="block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-bronze-light">
                  Output
                </span>
                <span className="mt-1 block">{step.output}</span>
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <ArrowLink href="/process" tone="light">
            How each step works
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
