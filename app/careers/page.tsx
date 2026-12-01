import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { careers, getService, serviceGroups, site } from "@/lib/content";
import { RevealWords, vars } from "@/components/motion/RevealWords";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Careers in Technology Consulting",
  description:
    "Build, grow and ship work that performs. Join a senior, multidisciplinary team in Johannesburg turning complex business needs into working software.",
  path: "/careers",
  image: "careers",
});

const applyHref = `mailto:${site.email}?subject=${encodeURIComponent("Careers at KTW Crest")}`;

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Careers", "/careers")} />
      <section className="bg-white">
        <div className="container-site grid gap-8 py-14 sm:py-16 lg:grid-cols-12 lg:gap-16 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow enter">{careers.hero.eyebrow}</p>
            <h1 className="t-page mt-5 max-w-[16ch]">
              <RevealWords text={careers.hero.title} />
            </h1>
          </div>
          <div className="enter lg:col-span-5 lg:self-end" style={vars({ "--enter": 3 })}>
            <p className="lede">{careers.hero.body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={applyHref} size="lg" arrow>
                Send your CV
              </Button>
              <a
                href="#how-to-apply"
                className="font-display text-[0.9375rem] font-semibold text-teal-700 underline-offset-4 hover:text-navy-900 hover:underline"
              >
                How to apply
              </a>
            </div>
          </div>
        </div>
        <Photo
          name="careers"
          eager
          sizes="100vw"
          className="photo-in h-[17rem] sm:h-[26rem] lg:h-[34rem]"
        />
      </section>

      <section aria-labelledby="stages-heading" className="bg-white py-20 lg:py-28">
        <div className="container-site">
          <div data-reveal>
            <p className="eyebrow">Where you fit</p>
            <h2 id="stages-heading" className="t-section mt-4 max-w-[22ch]">
              Roles across every stage of a consulting career.
            </h2>
          </div>
          <ol className="mt-12 grid border-t border-navy-900 md:grid-cols-3">
            {careers.stages.map((stage, i) => (
              <li
                key={stage.title}
                data-reveal
                className="border-b border-line py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l"
              >
                <span className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-teal-700">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="t-sub mt-3">{stage.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        aria-labelledby="values-heading"
        className="border-t border-line bg-paper py-20 lg:py-28"
      >
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">How we work</p>
            <h2 id="values-heading" className="t-section mt-4">
              What working here is like.
            </h2>
          </div>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {careers.values.map((value) => (
              <div key={value.title} data-reveal className="border-t border-navy-900 pt-5">
                <dt className="t-sub">{value.title}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{value.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="disciplines-heading" className="bg-white py-20 lg:py-28">
        <div className="container-site">
          <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
            <div className="lg:col-span-7">
              <p className="eyebrow">Disciplines</p>
              <h2 id="disciplines-heading" className="t-section mt-4 max-w-[20ch]">
                Nine service lines to grow across.
              </h2>
            </div>
            <p className="lede lg:col-span-5">
              Most of our people go deep in one discipline and work alongside
              the others every week.
            </p>
          </div>
          <div className="mt-12 grid gap-10 border-t border-navy-900 pt-8 md:grid-cols-3 md:gap-8">
            {serviceGroups.map((group) => (
              <div key={group.id} data-reveal>
                <h3 className="text-[1.0625rem]">{group.title}</h3>
                <ul className="dash-list mt-4 space-y-2.5 text-ink-soft">
                  {group.slugs.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={`/services#${slug}`}
                        className="underline-offset-4 hover:text-teal-700 hover:underline"
                      >
                        {getService(slug).title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-to-apply"
        aria-labelledby="apply-heading"
        className="on-dark bg-navy-900 py-20 lg:py-24"
      >
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow">How to apply</p>
            <h2 id="apply-heading" className="t-section mt-4 max-w-[22ch]">
              Tell us about the work you want to do.
            </h2>
            <p className="lede mt-5 max-w-[58ch]">{careers.note}</p>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <div className="border-t border-white/20 pt-6">
              <p className="text-[0.9375rem] text-white/72">
                Email your CV and a short note to
              </p>
              <a
                href={applyHref}
                className="mt-1 inline-block font-display text-[1.375rem] font-semibold text-white underline decoration-white/30 underline-offset-[6px] hover:decoration-bronze-light"
              >
                {site.email}
              </a>
              <p className="mt-4 text-[0.9375rem] text-white/72">
                Use the subject line “Careers at {site.name}”.
              </p>
              <Button href={applyHref} variant="light" size="lg" arrow className="mt-8">
                Send your CV
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
