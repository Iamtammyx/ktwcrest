import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { serviceGroups, site } from "@/lib/content";

const companyLinks = [...site.primaryNav.slice(1), ...site.secondaryNav];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-navy-950 text-[0.9375rem] dark:border-t dark:border-white/10">
      <div className="container-site grid gap-12 py-16 md:grid-cols-12 md:gap-8 lg:py-20">
        <div className="md:col-span-4">
          <Link href="/" aria-label={`${site.name} — home`}>
            <Logo tone="white" />
          </Link>
          <p className="mt-6 max-w-[34ch] leading-relaxed text-white/70">
            Technology consulting from strategy through delivery, for public and
            private sector organisations across Africa and internationally.
          </p>
        </div>

        <nav aria-label="Services" className="md:col-span-3">
          <h2 className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-bronze-light">
            Services
          </h2>
          <ul className="mt-5 space-y-3">
            {serviceGroups.map((group) => (
              <li key={group.id}>
                <Link
                  href={`/services#${group.id}`}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {group.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/services"
                className="text-white/75 transition-colors hover:text-white"
              >
                All nine service lines
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-2">
          <h2 className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-bronze-light">
            Company
          </h2>
          <ul className="mt-5 space-y-3">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/75 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-bronze-light">
            Contact
          </h2>
          <ul className="mt-5 space-y-3 text-white/75">
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="transition-colors hover:text-white"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition-colors hover:text-white"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                WhatsApp
              </a>
            </li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 pt-6 pb-24 text-[0.8125rem] text-white/55 lg:flex-row lg:items-center lg:justify-between lg:pb-6 lg:pr-44">
          <p>
            © {site.founded}–{year} {site.name}. Registered in South Africa.
            <span className="mx-2 text-white/25">·</span>
            CIPC Reg No: {site.cipc}
            <span className="mx-2 text-white/25">·</span>
            CSD Reg No: {site.csd}
          </p>
          <Link
            href="/credits"
            className="transition-colors hover:text-white"
          >
            Image credits
          </Link>
        </div>
      </div>
    </footer>
  );
}
