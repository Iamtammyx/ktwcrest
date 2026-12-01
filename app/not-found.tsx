import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const destinations = [
  { label: "Services", href: "/services" },
  { label: "Our approach", href: "/process" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "FAQs", href: "/faqs" },
];

/** Branded 404 that routes visitors (and crawlers) back into the site. */
export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="We could not find that page."
      lede={`The link may be out of date, or the page may have moved. Start from one of the sections below, or call us on ${site.phone}.`}
    >
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        <Button href="/" size="lg" arrow>
          Back to the home page
        </Button>
        <ArrowLink href="/contact">Contact us</ArrowLink>
      </div>
      <nav aria-label="Main sections" className="mt-10">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-[0.9375rem] font-semibold">
          {destinations.map((d) => (
            <li key={d.href}>
              <Link
                href={d.href}
                className="text-navy-900 underline decoration-line underline-offset-4 transition-colors hover:text-teal-700 hover:decoration-teal-700"
              >
                {d.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
  );
}
