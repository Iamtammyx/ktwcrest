import type { Metadata } from "next";
import { serviceDisciplines, site } from "@/lib/content";
import { photos, type PhotoKey } from "@/lib/photos";

/**
 * Search and social metadata, built only from verified company details.
 * Next.js merges metadata shallowly, so every page gets its complete
 * Open Graph and Twitter objects from pageMetadata() rather than relying
 * on the layout's.
 */

export const SITE_URL = "https://ktwcrest.com";

/** True on the production deployment (and local builds); false on previews. */
export const isProductionSite =
  !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type PageSeo = {
  /** Page title; " | KTW Crest" is appended unless `absoluteTitle`. */
  title: string;
  description: string;
  /** Path of the canonical URL, e.g. "/services". */
  path: string;
  /** Photograph used for social sharing previews. */
  image?: PhotoKey;
  absoluteTitle?: boolean;
  /** Keep the page out of search results (links are still followed). */
  noindex?: boolean;
};

function shareImage(key: PhotoKey) {
  const photo = photos[key];
  return {
    url: photo.src.src,
    width: photo.src.width,
    height: photo.src.height,
    alt: photo.alt,
  };
}

export function pageMetadata({
  title,
  description,
  path,
  image = "team",
  absoluteTitle = false,
  noindex = false,
}: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const img = shareImage(image);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_ZA",
      url: path,
      title: fullTitle,
      description,
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: img.url, alt: img.alt }],
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

/** The organisation and website, referenced by id from other entities. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: site.name,
      url: SITE_URL,
      description: site.intro,
      slogan: site.tagline,
      email: site.email,
      telephone: site.phoneTel,
      foundingDate: site.founded,
      logo: `${SITE_URL}/favicon-light.png`,
      image: `${SITE_URL}${photos.team.src.src}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Sandridge",
        addressLocality: "Midrand",
        postalCode: "1682",
        addressRegion: "Gauteng",
        addressCountry: "ZA",
      },
      areaServed: ["Africa", "International"],
      knowsAbout: serviceDisciplines.map((s) => s.title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Technology consulting services",
        itemListElement: serviceDisciplines.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.summary,
            url: `${SITE_URL}/services#${s.slug}`,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: site.name,
      description: site.intro,
      inLanguage: "en-ZA",
      publisher: { "@id": ORG_ID },
    },
  ],
};

/** Home › Page breadcrumb trail for an interior page. */
export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
