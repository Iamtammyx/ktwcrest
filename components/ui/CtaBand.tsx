import { Button } from "@/components/ui/Button";
import { site } from "@/lib/content";

type CtaBandProps = {
  title?: string;
  body?: string;
};

/** Closing call to action used at the foot of interior pages. */
export function CtaBand({
  title = "Ready to talk it through?",
  body = "Book a discovery call. We will listen first, ask the questions that matter and tell you plainly whether — and how — we can help.",
}: CtaBandProps) {
  return (
    <section className="on-dark bg-navy-900">
      <div className="container-site grid gap-8 py-16 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-7">
          <h2 className="t-section max-w-[22ch]">{title}</h2>
          <p className="lede mt-4 max-w-[56ch]">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Button href="/contact" variant="light" size="lg" arrow>
            Book a discovery call
          </Button>
          <Button href={`tel:${site.phoneTel}`} variant="outline-light" size="lg">
            Call {site.phone}
          </Button>
        </div>
      </div>
    </section>
  );
}
