import type { Metadata } from "next";
import { ContactSection } from "@/components/contact/ContactSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { Challenges } from "@/components/home/Challenges";
import { HomeHero } from "@/components/home/HomeHero";
import { Industries } from "@/components/home/Industries";
import { ServiceLines } from "@/components/home/ServiceLines";
import { WhyUs } from "@/components/home/WhyUs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Technology Consulting in Johannesburg | KTW Crest",
  absoluteTitle: true,
  description:
    "KTW Crest is a Johannesburg technology consultancy delivering CRMs, dashboards, commerce platforms, custom applications and integrations across Africa.",
  path: "/",
  image: "hero",
});

export default function Home() {
  return (
    <>
      <HomeHero />
      <ServiceLines />
      <Challenges />
      <ApproachSection />
      <WhyUs />
      <Industries />
      <ContactSection />
    </>
  );
}
