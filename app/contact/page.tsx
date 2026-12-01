import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { PageHero } from "@/components/ui/PageHero";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact KTW Crest — Start Your Technology Discovery",
  description:
    "Tell us what needs to work better. A senior consultant reads every enquiry and confirms scope, price and delivery dates within two working days.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={contact.heading} lede={contact.body} />
      <ContactSection showIntro={false} className="pt-14 lg:pt-20" />
    </>
  );
}
