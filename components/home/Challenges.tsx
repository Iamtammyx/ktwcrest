import { ArrowLink } from "@/components/ui/ArrowLink";
import { Photo } from "@/components/ui/Photo";
import { problems } from "@/lib/content";

/** Problem-oriented messaging: the challenge, and how KTW Crest responds. */
export function Challenges() {
  return (
    <section className="bg-paper py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div data-reveal>
              <p className="eyebrow">Business challenges</p>
              <h2 className="t-section mt-4 max-w-[16ch]">
                From complexity to clarity.
              </h2>
              <p className="lede mt-5 max-w-[46ch]">
                These are the problems we are usually called in to solve. If
                one sounds familiar, you will see how we approach it.
              </p>
            </div>
            <Photo
              name="challenges"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="mt-10 aspect-[4/3] rounded-[3px]"
            />
          </div>
        </div>

        <ol className="border-t border-navy-900 lg:col-span-7">
          {problems.map((problem, i) => (
            <li
              key={problem.title}
              data-reveal
              className="grid gap-3 border-b border-line py-9 sm:grid-cols-[3.5rem_1fr]"
            >
              <span className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] text-teal-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="t-sub">{problem.title}</h3>
                <p className="mt-2.5 text-[1.0625rem] text-charcoal">
                  “{problem.body}”
                </p>
                <div className="mt-5 border-l-2 border-teal-700/40 pl-4">
                  <p className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-teal-700">
                    How we help
                  </p>
                  <p className="mt-1.5 text-ink-soft">{problem.response}</p>
                </div>
                <ArrowLink
                  href={`/services#${problem.serviceSlug}`}
                  className="mt-5"
                >
                  {problem.serviceLabel}
                </ArrowLink>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
