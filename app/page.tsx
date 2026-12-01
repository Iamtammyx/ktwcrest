import { ContactSection } from "@/components/contact/ContactSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { Challenges } from "@/components/home/Challenges";
import { HomeHero } from "@/components/home/HomeHero";
import { Industries } from "@/components/home/Industries";
import { ServiceLines } from "@/components/home/ServiceLines";
import { WhyUs } from "@/components/home/WhyUs";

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
