import { ArrowLink } from "@/components/ui/ArrowLink";
import { LineIcon, type LineIconName } from "@/components/ui/LineIcon";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { vars } from "@/components/motion/RevealWords";
import { processSteps } from "@/lib/content";

const stepIcons: LineIconName[] = ["discover", "define", "design", "deliver", "improve"];

/**
 * The five-step method as one connected flow. When it scrolls into view a
 * line draws through the stages and each one lights in turn; hovering a
 * stage gives it the emphasis. Without JavaScript or with reduced motion it
 * renders complete and still. Styles: `.flow` in globals.css.
 */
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

        <div className="flow relative mt-14 lg:mt-16" data-reveal="flow">
          <div aria-hidden className="flow-track">
            <span className="flow-fill" />
            <span className="flow-pulse" />
          </div>

          <ol className="grid lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <li
                key={step.number}
                className="flow-step group/step relative flex flex-col pb-11 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-11 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-white/10 lg:[&:not(:first-child)]:pl-6 xl:pr-7 xl:[&:not(:first-child)]:pl-7"
                style={vars({ "--i": i })}
              >
                <span aria-hidden className="flow-node" />
                <div className="flow-step-body flex flex-1 flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flow-number font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-bronze-light group-hover/step:text-white">
                      {step.number}
                    </span>
                    <LineIcon
                      name={stepIcons[i]}
                      className="flow-icon h-[1.375rem] w-[1.375rem] text-white/55 group-hover/step:text-bronze-light"
                    />
                  </div>
                  <h3 className="mt-3 text-[1.375rem] leading-tight">{step.name}</h3>
                  <p className="mt-3 text-[0.9875rem] leading-relaxed text-white/72">
                    {step.body}
                  </p>
                  <p className="mt-6 text-[0.875rem] leading-snug text-white lg:mt-auto lg:pt-6">
                    <span className="block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-bronze-light">
                      Output
                    </span>
                    <span className="mt-1 block">{step.output}</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12" data-reveal="fade">
          <ArrowLink href="/process" tone="light">
            How each step works
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
