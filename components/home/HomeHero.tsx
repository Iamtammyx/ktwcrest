import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Photo } from "@/components/ui/Photo";
import { InteractiveTechnologyCanvas } from "@/components/motion/InteractiveTechnologyCanvas";
import { RevealWords, vars } from "@/components/motion/RevealWords";
import { heroFacts } from "@/lib/content";
import { cn } from "@/lib/utils";

const assurances = [
  "One team from the first workshop to post-launch support",
  "Scope, price and delivery dates agreed before we build",
  "A senior consultant replies within two working days",
];

/**
 * Home hero. The photograph sits in a frame on the "stage", in front of an
 * interactive blueprint of the systems KTW Crest builds (see
 * InteractiveTechnologyCanvas). The text block is marked as a clear zone so
 * the blueprint fades out behind it.
 */
export function HomeHero() {
  return (
    <>
      <section
        data-tech-root
        className="relative isolate overflow-hidden bg-white"
      >
        <InteractiveTechnologyCanvas className="absolute inset-0 -z-10" />

        <div className="container-site">
          <div className="py-14 sm:py-20 lg:w-[56%] lg:py-24 lg:pr-12 xl:w-1/2 xl:py-28">
            <div data-tech-clear>
              <p className="eyebrow enter">Technology consulting · Est. 2016</p>
              <h1 className="t-display mt-6 max-w-[15ch]">
                <RevealWords text="Strategy-led technology, built to perform." />
              </h1>
              <p className="lede enter mt-6 max-w-[52ch]" style={vars({ "--enter": 3 })}>
                We help public and private sector organisations turn complex
                business needs into working systems — CRMs, dashboards,
                commerce platforms, custom applications and the integrations
                that connect them.
              </p>

              <div
                className="enter mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8"
                style={vars({ "--enter": 4 })}
              >
                <Button href="/contact" size="lg" arrow>
                  Book a discovery call
                </Button>
                <ArrowLink href="/services">Explore our services</ArrowLink>
              </div>

              <ul
                className="dash-list enter mt-10 space-y-2 text-[0.9875rem] text-ink-soft"
                style={vars({ "--enter": 5 })}
              >
                {assurances.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div
          data-tech-stage
          className="hero-stage relative aspect-[5/4] sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[44%] xl:w-1/2"
        >
          <div
            data-tech-card
            className="hero-card absolute inset-x-5 top-[26%] bottom-0 sm:inset-x-8 lg:top-[25%] lg:right-[8%] lg:bottom-[10%] lg:left-[30%]"
          >
            <Photo
              name="hero"
              eager
              sizes="(min-width: 1024px) 32vw, 100vw"
              className="h-full w-full rounded-[3px]"
            />
          </div>
        </div>
      </section>

      <section aria-label="Company facts" className="border-y border-line-soft bg-paper">
        <dl
          className="enter container-site grid grid-cols-2 lg:grid-cols-4"
          style={vars({ "--enter": 6 })}
        >
          {heroFacts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                "border-line py-6 lg:py-7",
                // two columns on small screens, four in a row on large
                i % 2 === 1 && "border-l pl-5 sm:pl-8",
                i < 2 && "border-b lg:border-b-0",
                i > 0 && "lg:border-l lg:pl-8",
              )}
            >
              <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                {fact.label}
              </dt>
              <dd className="mt-1.5 font-display text-[1.0625rem] font-semibold text-navy-900">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
