import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { photos, type PhotoKey } from "@/lib/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Image Credits",
  description:
    "Credits for the photography used on the KTW Crest website.",
  path: "/credits",
  image: "team",
  noindex: true,
});

const usedOn: Record<PhotoKey, string> = {
  hero: "Home — introduction",
  challenges: "Home — business challenges",
  team: "Home — why KTW Crest",
  contact: "Home and Contact — contact details",
  services: "Services",
  workflow: "Work",
  reading: "Insights",
  roadmap: "Approach",
  workshop: "Approach — engagement models",
  careers: "Careers",
};

export default function CreditsPage() {
  const entries = Object.entries(photos) as [PhotoKey, (typeof photos)[PhotoKey]][];

  return (
    <>
      <PageHero
        tone="white"
        eyebrow="Image credits"
        title="Photography on this website."
        lede={
          <>
            All photographs are used under the{" "}
            <a
              href="https://unsplash.com/license"
              className="text-teal-700 underline underline-offset-4 hover:text-navy-900"
            >
              Unsplash License
            </a>
            . Thank you to the photographers below.
          </>
        }
      />

      <section aria-label="Photo credits" className="bg-white pt-12 pb-20 lg:pb-28">
        <div className="container-site">
          <ul className="border-t border-navy-900">
            {entries.map(([key, photo]) => (
              <li
                key={key}
                data-reveal
                className="grid grid-cols-[5rem_1fr] items-center gap-5 border-b border-line py-5 sm:grid-cols-[7rem_1fr_auto] sm:gap-8"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-paper-deep">
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover"
                    style={{ objectPosition: photo.position }}
                  />
                </div>
                <div>
                  <p className="font-display font-semibold text-navy-900">
                    {usedOn[key]}
                  </p>
                  <p className="mt-0.5 text-[0.9375rem] text-ink-soft">
                    Photo by{" "}
                    <a
                      href={photo.credit.profile}
                      className="text-teal-700 underline-offset-4 hover:underline"
                    >
                      {photo.credit.name}
                    </a>{" "}
                    on Unsplash
                  </p>
                </div>
                <a
                  href={photo.credit.photo}
                  className="col-start-2 text-[0.9375rem] font-semibold text-teal-700 underline-offset-4 hover:underline sm:col-start-3"
                >
                  View original
                  <span className="sr-only"> photo for {usedOn[key]}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
