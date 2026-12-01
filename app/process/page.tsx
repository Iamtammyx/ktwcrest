import type { Metadata } from "next";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { engagementModels, processSteps } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Our 5-Step Technology Consulting Process",
  description:
    "Discover, Define, Design, Deliver, Improve: how KTW Crest runs technology engagements, with a named output you approve at the end of every step.",
  path: "/process",
  image: "roadmap",
});

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Our approach", "/process")} />
      <PageHero
        tone="navy"
        eyebrow="Our approach"
        title="Five steps, with an output you approve at each one."
        lede="Discover, Define, Design, Deliver, Improve. Each step ends with a named output you sign off before we move on — so momentum never comes at the cost of clarity."
        aside={
          <Photo
            name="roadmap"
            eager
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/3] rounded-[3px]"
          />
        }
      />

      <section aria-label="The five steps" className="bg-white py-20 lg:py-28">
        <div className="container-site">
          {/* A line draws down the steps as you scroll (MotionObserver). */}
          <ol className="steps-track relative border-t border-navy-900" data-progress>
            {processSteps.map((step) => (
              <li
                key={step.number}
                data-reveal
                data-progress
                className="steps-item relative grid gap-5 border-b border-line py-10 pl-8 md:grid-cols-12 md:gap-8 md:pl-12 lg:gap-12"
              >
                <span aria-hidden className="steps-node" />
                <span
                  aria-hidden
                  className="font-display text-[2.5rem] font-medium leading-none tracking-[-0.04em] text-teal-700 md:col-span-2 lg:text-[3rem]"
                >
                  {step.number}
                </span>
                <div className="md:col-span-6">
                  <h2 className="text-[1.75rem] leading-tight tracking-[-0.02em]">
                    <span className="sr-only">Step {Number(step.number)}: </span>
                    {step.name}
                  </h2>
                  <p className="mt-3 max-w-[48ch] text-[1.125rem] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
                <div className="md:col-span-4 md:border-l md:border-line md:pl-8">
                  <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-bronze-700">
                    You approve
                  </p>
                  <p className="mt-2 font-display text-[1.125rem] font-semibold leading-snug text-navy-900">
                    {step.output}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="models-heading"
        className="border-t border-line bg-paper py-20 lg:py-28"
      >
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Photo
                name="workshop"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/3] rounded-[3px] lg:aspect-[4/5]"
              />
            </div>
          </div>
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">Working together</p>
            <h2 id="models-heading" className="t-section mt-4 max-w-[20ch]">
              Engagement models that fit the work.
            </h2>
            <p className="lede mt-5 max-w-[54ch]">
              The five steps hold whatever the shape of the engagement. We
              agree the model with you at the Define stage, based on the
              certainty of the scope and the support you need afterwards.
            </p>
            <dl className="mt-10 border-t border-navy-900">
              {engagementModels.map((model) => (
                <div
                  key={model.title}
                  className="grid gap-1.5 border-b border-line py-6 sm:grid-cols-[13rem_1fr] sm:gap-8"
                >
                  <dt className="font-display text-[1.0625rem] font-semibold text-navy-900">
                    {model.title}
                  </dt>
                  <dd className="text-ink-soft">{model.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand title="Ready to begin at step one?" />
    </>
  );
}
