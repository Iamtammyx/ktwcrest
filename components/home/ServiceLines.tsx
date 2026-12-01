import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { LineIcon } from "@/components/ui/LineIcon";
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
              data-reveal
              className={cn(
                "group/svc border-b border-line pb-10 pt-8 last:border-b-0 lg:border-b-0 lg:pb-0",
                i > 0 && "lg:border-l lg:pl-8",
                i < serviceGroups.length - 1 && "lg:pr-8",
              )}
            >
              <div className="flex items-center justify-between">
                <p className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-teal-700">
                  {group.number}
                </p>
                <LineIcon
                  name={group.id}
                  className="h-7 w-7 text-teal-700 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover/svc:-translate-y-0.5"
                />
              </div>
              <h3 className="t-sub mt-2">{group.title}</h3>
              <p className="mt-3 text-ink-soft">{group.body}</p>

              <ul className="mt-7 border-t border-line-soft">
                {group.slugs.map((slug) => {
                  const service = getService(slug);
                  return (
                    <li key={slug} className="border-b border-line-soft">
                      <Link
                        href={`/services#${slug}`}
                        className="group relative flex items-start justify-between gap-4 py-4"
                      >
                        <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1">
                          <span className="block font-display font-semibold text-navy-900 transition-colors group-hover:text-teal-700">
                            {service.title}
                          </span>
                          <span className="mt-1 block text-[0.9375rem] leading-relaxed text-ink-soft">
                            {service.summary}
                          </span>
                        </span>
                        <Arrow className="mt-1 -translate-x-2 text-teal-700 opacity-0 transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                        <span
                          aria-hidden
                          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-teal-700 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12" data-reveal="fade">
          <ArrowLink href="/services">See every service in detail</ArrowLink>
        </div>
      </div>
    </section>
  );
}
