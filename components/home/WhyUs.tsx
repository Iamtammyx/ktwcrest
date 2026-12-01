import { Photo } from "@/components/ui/Photo";
import { whyUs } from "@/lib/content";

/** Why clients choose KTW Crest: photo band with an overlapping panel. */
export function WhyUs() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <Photo
        name="team"
        sizes="100vw"
        parallax
        className="h-[18rem] sm:h-[26rem] lg:h-[32rem]"
      />
      <div className="container-site">
        <div className="relative -mt-16 bg-white px-0 pt-10 sm:-mt-28 sm:px-10 sm:shadow-[0_24px_60px_-36px_rgba(23,43,58,0.45)] sm:pb-12 lg:-mt-40 lg:w-[90%] lg:px-14 lg:pt-14 lg:pb-14">
          <div data-reveal>
            <p className="eyebrow">Why KTW Crest</p>
            <h2 className="t-section mt-4 max-w-[24ch]">
              One accountable team, from the first workshop to long-term
              support.
            </h2>
          </div>
          <dl className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((point) => (
              <div key={point.title} data-reveal className="border-t border-line pt-5">
                <dt className="font-display text-[1.0625rem] font-semibold text-navy-900">
                  {point.title}
                </dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">
                  {point.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
