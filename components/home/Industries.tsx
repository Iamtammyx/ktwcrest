import { expertise } from "@/lib/content";

/** Industry experience, presented plainly with its disclaimer. */
export function Industries() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow">Industry experience</p>
          <h2 className="t-section mt-4 max-w-[18ch]">{expertise.heading}</h2>
          <p className="lede mt-5">{expertise.body}</p>
          <p className="mt-8 text-[0.875rem] text-ink-soft">
            {expertise.disclaimer}
          </p>
        </div>

        <ul className="grid self-start border-t border-navy-900 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
          {expertise.sectors.map((sector) => (
            <li
              key={sector}
              data-reveal
              className="flex items-center gap-4 border-b border-line py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            >
              <span aria-hidden className="h-px w-5 bg-bronze" />
              <span className="font-display text-[1.1875rem] font-semibold tracking-[-0.01em] text-navy-900">
                {sector}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
