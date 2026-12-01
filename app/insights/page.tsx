import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { insights, type Insight } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Technology Insights & Perspectives",
  description:
    "Perspectives from KTW Crest on CRM data quality, executive dashboards and resilient API integration for enterprise workflows.",
  path: "/insights",
  image: "reading",
});

export default function InsightsPage() {
  const [featured, ...rest] = insights;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Insights", "/insights")} />
      <PageHero
        tone="white"
        eyebrow="Insights"
        title="Perspectives on the decisions that shape technology programmes."
        lede="Practical viewpoints from our practitioners on the choices that make or break CRM, reporting and integration work."
      />

      <section aria-label="Perspectives" className="bg-white pt-14 pb-20 lg:pt-16 lg:pb-28">
        <div className="container-site">
          <article
            aria-labelledby="insight-0"
            className="grid gap-8 border-t-2 border-navy-900 pt-10 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-7" data-reveal>
              <Category label={featured.category} />
              <h2 id="insight-0" className="t-section mt-4 max-w-[22ch]">
                {featured.title}
              </h2>
              <p className="lede mt-5">{featured.excerpt}</p>
            </div>
            <div className="lg:col-span-5 lg:pt-10" data-reveal>
              <p className="border-l-2 border-teal-700/40 pl-5 leading-relaxed text-charcoal">
                {featured.preview}
              </p>
              <Topics chips={featured.chips} />
            </div>
          </article>

          <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
            {rest.map((post, i) => (
              <InsightCard key={post.title} post={post} index={i + 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-20 lg:py-24">
        <div className="container-site grid items-center gap-10 md:grid-cols-12 lg:gap-16">
          <Photo
            name="reading"
            sizes="(min-width: 768px) 33vw, 100vw"
            className="aspect-[4/3] rounded-[3px] md:col-span-5 md:aspect-[4/5] lg:col-span-4"
          />
          <div className="md:col-span-7 lg:col-span-7 lg:col-start-6" data-reveal>
            <p className="eyebrow">In preparation</p>
            <h2 className="t-section mt-4 max-w-[20ch]">
              Longer-form articles are on the way.
            </h2>
            <p className="lede mt-5 max-w-[52ch]">
              These summaries set out our point of view. If one of them touches
              a decision you are facing now, we would rather talk it through
              with you than make you wait for the full article.
            </p>
            <ArrowLink href="/contact" className="mt-8">
              Discuss a topic with us
            </ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}

function InsightCard({ post, index }: { post: Insight; index: number }) {
  return (
    <article
      aria-labelledby={`insight-${index}`}
      data-reveal
      className="border-t border-navy-900 pt-8"
    >
      <Category label={post.category} />
      <h2 id={`insight-${index}`} className="t-sub mt-4 text-[1.5rem]">
        {post.title}
      </h2>
      <p className="mt-3 font-medium text-charcoal">{post.excerpt}</p>
      <p className="mt-4 leading-relaxed text-ink-soft">{post.preview}</p>
      <Topics chips={post.chips} />
    </article>
  );
}

function Category({ label }: { label: string }) {
  return (
    <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-teal-700">
      {label}
    </p>
  );
}

function Topics({ chips }: { chips: string[] }) {
  return (
    <p className="mt-6 text-[0.875rem] text-ink-soft">
      <span className="font-display font-semibold text-navy-900">Topics:</span>{" "}
      {chips.join(" · ")}
    </p>
  );
}
