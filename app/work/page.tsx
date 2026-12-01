import type { Metadata } from "next";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { engagementExamples } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "How Our Engagements Unfold",
  description:
    "Illustrative scenarios — CRM modernisation, executive dashboards and self-service applications — showing how KTW Crest turns friction into working systems.",
  path: "/work",
  image: "workflow",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Work", "/work")} />
      <PageHero
        eyebrow="Work"
        title="How our engagements typically unfold."
        lede="The situations we are most often asked to resolve, how we approach them, and what a good outcome looks like."
        aside={
          <Photo
            name="workflow"
            eager
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] rounded-[3px]"
          />
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="container-site">
          <aside data-reveal className="max-w-[68ch] border-l-2 border-bronze pl-5">
            <p className="font-display text-[0.9375rem] font-semibold text-navy-900">
              About these examples
            </p>
            <p className="mt-1.5 text-[0.9875rem] text-ink-soft">
              These are illustrative scenarios based on the types of
              engagement we deliver most often. They are not client case
              studies and do not describe a named organisation. Named case
              studies will be published only with client permission.
            </p>
          </aside>

          <div className="mt-14 lg:mt-16">
            {engagementExamples.map((example, i) => (
              <article
                key={example.title}
                aria-labelledby={`example-${i}`}
                className="grid gap-6 border-t border-navy-900 pt-8 pb-14 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-4" data-reveal>
                  <p className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-teal-700">
                    Scenario {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[0.9375rem] text-ink-soft">
                    {example.sector}
                  </p>
                </div>

                <div className="lg:col-span-8" data-reveal>
                  <h2 id={`example-${i}`} className="t-section max-w-[24ch]">
                    {example.title}
                  </h2>

                  <dl className="mt-8 border-t border-line">
                    {[
                      ["The situation", example.situation],
                      ["Our approach", example.approach],
                      ["What success looks like", example.success],
                    ].map(([label, text]) => (
                      <div
                        key={label}
                        className="grid gap-1.5 border-b border-line py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
                      >
                        <dt className="font-display text-[0.9375rem] font-semibold text-navy-900">
                          {label}
                        </dt>
                        <dd className="leading-relaxed text-charcoal">{text}</dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-6 text-[0.9375rem] text-ink-soft">
                    <span className="font-display font-semibold text-navy-900">
                      Services involved:
                    </span>{" "}
                    {example.services.join(" · ")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Facing a similar challenge?"
        body="Tell us about it. We will be clear about where we have direct experience and where we would be applying proven practice to something new."
      />
    </>
  );
}
