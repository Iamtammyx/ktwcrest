import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { getService, serviceGroups } from "@/lib/content";
import { cn } from "@/lib/utils";

/** The nine service lines, presented as three editorial groups. */
export function ServiceLines() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <SectionIntro
          layout="split"
          eyebrow="What we do"
          title="Nine service lines. One accountable team."
          lede="From the first strategy conversation to day-to-day operational support, the same team carries your work through. Engage us for a single service, or combine them."
        />

        <div className="mt-14 grid border-t border-navy-900 lg:grid-cols-3">
          {serviceGroups.map((group, i) => (
            <div
              key={group.id}
              className={cn(
                "border-b border-line pb-10 pt-8 last:border-b-0 lg:border-b-0 lg:pb-0",
                i > 0 && "lg:border-l lg:pl-8",
                i < serviceGroups.length - 1 && "lg:pr-8",
              )}
            >
              <p className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-teal-700">
                {group.number}
              </p>
              <h3 className="t-sub mt-2">{group.title}</h3>
              <p className="mt-3 text-ink-soft">{group.body}</p>

              <ul className="mt-7 border-t border-line-soft">
                {group.slugs.map((slug) => {
                  const service = getService(slug);
                  return (
                    <li key={slug} className="border-b border-line-soft">
                      <Link
                        href={`/services#${slug}`}
                        className="group flex items-start justify-between gap-4 py-4"
                      >
                        <span>
                          <span className="block font-display font-semibold text-navy-900 transition-colors group-hover:text-teal-700">
                            {service.title}
                          </span>
                          <span className="mt-1 block text-[0.9375rem] leading-relaxed text-ink-soft">
                            {service.summary}
                          </span>
                        </span>
                        <Arrow className="mt-1 text-teal-700 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <ArrowLink href="/services">See every service in detail</ArrowLink>
        </div>
      </div>
    </section>
  );
}
