import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { PageHero } from "@/components/ui/PageHero";
import { contact } from "@/lib/content";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us & Book a Discovery Call",
  description:
    "Book a discovery call with KTW Crest in Midrand, Johannesburg. A senior consultant reads every enquiry and replies within two working days.",
  path: "/contact",
  image: "contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Contact", "/contact")} />
      <PageHero eyebrow="Contact" title={contact.heading} lede={contact.body} />
      <ContactSection showIntro={false} className="pt-14 lg:pt-20" />
    </>
  );
}
