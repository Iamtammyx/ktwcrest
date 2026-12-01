import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import {
  capabilities,
  getService,
  serviceGroups,
  type ServiceDiscipline,
} from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "CRM, BI, eCommerce & Custom Software Services",
  description:
    "Nine technology services from one accountable team: CRM, BI dashboards, eCommerce, custom apps, integration and automation, strategy, design and delivery.",
  path: "/services",
  image: "services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Services", "/services")} />
      <PageHero
        eyebrow="Services"
        title="Services scoped around the outcome you need."
        lede="Nine service lines, from executive strategy through hands-on delivery and day-to-day operational support. Engage us for one, or bring them together under a single accountable team."
        aside={<ServiceIndex />}
      />

      <div className="container-site pt-12 lg:pt-16">
        <Photo
          name="services"
          sizes="(min-width: 1216px) 1152px, 100vw"
          parallax
          className="aspect-[16/10] rounded-[3px] sm:aspect-[21/9]"
        />
      </div>

      <section aria-labelledby="capabilities-heading" className="bg-white py-20 lg:py-24">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4" data-reveal>
            <p className="eyebrow">At a glance</p>
            <h2 id="capabilities-heading" className="t-section mt-4">
              What we cover
            </h2>
            <p className="mt-4 text-ink-soft">
              Six capability areas sit behind the nine service lines.
            </p>
          </div>
          <dl className="border-t border-navy-900 lg:col-span-8">
            {capabilities.map((c) => (
              <div
                key={c.area}
                data-reveal
                className="grid gap-1 border-b border-line py-5 sm:grid-cols-[12rem_1fr] sm:gap-8"
              >
                <dt className="font-display text-[1.0625rem] font-semibold text-navy-900">
                  {c.area}
                </dt>
                <dd className="text-ink-soft">{c.delivers}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {serviceGroups.map((group) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className="border-t border-line bg-white py-20 lg:py-24 even:bg-paper"
        >
          <div className="container-site">
            <div
              data-reveal
              className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16"
            >
              <div className="lg:col-span-7">
                <p className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-teal-700">
                  {group.number} / 03
                </p>
                <h2 id={`${group.id}-heading`} className="t-section mt-3">
                  {group.title}
                </h2>
              </div>
              <p className="lede lg:col-span-5">{group.body}</p>
            </div>

            <div className="mt-12 border-t border-navy-900">
              {group.slugs.map((slug) => (
                <ServiceDetail key={slug} service={getService(slug)} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which service you need?"
        body="Most engagements start with a conversation about the problem, not the service. Tell us what needs to work better and we will suggest where to begin."
      />
    </>
  );
}

function ServiceIndex() {
  return (
    <nav aria-label="Service lines on this page" className="border-t border-navy-900 pt-5">
      <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
        On this page
      </p>
      <div className="mt-4 grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-5">
        {serviceGroups.map((group) => (
          <div key={group.id}>
            <Link
              href={`#${group.id}`}
              className="font-display text-[0.9375rem] font-semibold text-navy-900 hover:text-teal-700"
            >
              {group.title}
            </Link>
            <ul className="mt-1.5 space-y-1">
              {group.slugs.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`#${slug}`}
                    className="text-[0.9375rem] text-ink-soft underline-offset-4 hover:text-teal-700 hover:underline"
                  >
                    {getService(slug).title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

function ServiceDetail({ service }: { service: ServiceDiscipline }) {
  return (
    <article
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-16"
    >
      <div className="lg:col-span-4" data-reveal>
        <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-teal-700">
          {service.tag}
        </p>
        <h3
          id={`${service.slug}-title`}
          className="mt-3 text-[1.625rem] leading-tight tracking-[-0.02em]"
        >
          {service.title}
        </h3>
        <p className="mt-4 text-ink-soft">{service.summary}</p>
      </div>

      <div className="lg:col-span-8" data-reveal>
        <p className="text-[1.125rem] leading-relaxed text-charcoal">
          {service.approach}
        </p>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 sm:gap-10">
          <div>
            <h4 className="text-[0.9375rem]">Capabilities</h4>
            <ul className="dash-list mt-3 space-y-2 text-[0.9875rem] text-ink-soft">
              {service.capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[0.9375rem]">What you receive</h4>
            <ul className="dash-list mt-3 space-y-2 text-[0.9875rem] text-ink-soft">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 border-t border-line-soft pt-5 text-[0.9375rem] text-ink-soft">
          <span className="font-display font-semibold text-navy-900">
            Typically involves:
          </span>{" "}
          {service.tech.join(" · ")}
        </p>
      </div>
    </article>
  );
}
