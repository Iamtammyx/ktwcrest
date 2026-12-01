import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { faqs, site } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Technology Consulting FAQs",
  description:
    "Answers to common questions about KTW Crest: when we were established, where we are based, how engagements work, support, technologies and getting started.",
  path: "/faqs",
  image: "team",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("FAQs", "/faqs")} />
      <JsonLd data={faqJsonLd} />

      <PageHero
        eyebrow="FAQs"
        title="Questions we are often asked."
        lede="Answers to the questions that come up most before an engagement starts. Something not covered here? A senior consultant is happy to help."
      />

      <section aria-label="Frequently asked questions" className="bg-white py-16 lg:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="border-t border-navy-900 lg:col-span-8">
            {faqs.map((faq, i) => (
              <details
                key={faq.q}
                data-reveal
                className="faq-item group border-b border-line"
                open={i === 0}
              >
                <summary className="flex items-start justify-between gap-6 py-6 font-display text-[1.1875rem] font-semibold leading-snug text-navy-900 transition-colors hover:text-teal-700">
                  <h2 className="text-inherit text-[length:inherit] leading-[inherit] tracking-normal text-current">
                    {faq.q}
                  </h2>
                  <span
                    aria-hidden
                    className="faq-marker relative mt-1 h-5 w-5 shrink-0 text-teal-700"
                  />
                </summary>
                <p className="max-w-[64ch] pb-7 leading-relaxed text-ink-soft">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>

          <aside
            data-reveal
            aria-labelledby="faq-contact-heading"
            className="self-start bg-paper p-7 sm:p-8 lg:sticky lg:top-28 lg:col-span-4"
          >
            <h2 id="faq-contact-heading" className="t-sub">
              Still have a question?
            </h2>
            <p className="mt-3 text-ink-soft">
              Speak to a consultant directly, or send us an enquiry and we will
              reply within two working days.
            </p>
            <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[0.9375rem]">
              <li>
                <span className="block text-ink-soft">Call</span>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="font-display font-semibold text-navy-900 hover:text-teal-700"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <span className="block text-ink-soft">Email</span>
                <a
                  href={`mailto:${site.email}`}
                  className="font-display font-semibold text-navy-900 hover:text-teal-700"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <span className="block text-ink-soft">WhatsApp</span>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-display font-semibold text-navy-900 hover:text-teal-700"
                >
                  Message us
                </a>
              </li>
            </ul>
            <Button href="/contact" arrow className="mt-7 w-full">
              Send an enquiry
            </Button>
          </aside>
        </div>
      </section>
    </>
  );
}
