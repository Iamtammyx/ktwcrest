import { ContactForm } from "@/components/contact/ContactForm";
import { Photo } from "@/components/ui/Photo";
import { contact, site } from "@/lib/content";
import { cn } from "@/lib/utils";

const methods = [
  {
    label: "Call",
    value: site.phone,
    href: `tel:${site.phoneTel}`,
    hint: "Speak to a consultant",
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    hint: "Replies within two working days",
  },
  {
    label: "WhatsApp",
    value: site.phone,
    href: `https://wa.me/${site.whatsapp}`,
    hint: "Message us directly",
    external: true,
  },
  {
    label: "Visit",
    value: site.address,
    hint: site.location,
  },
];

/**
 * Shared contact block (home page and /contact): direct contact routes on
 * the left, the enquiry form on the right.
 */
export function ContactSection({
  showIntro = true,
  className,
}: {
  /** The contact page carries its own h1, so the intro can be dropped. */
  showIntro?: boolean;
  className?: string;
}) {
  return (
    <section
      id="contact"
      aria-labelledby={showIntro ? "contact-heading" : undefined}
      aria-label={showIntro ? undefined : "Contact details and enquiry form"}
      className={cn("bg-white py-20 lg:py-28", className)}
    >
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          {showIntro && (
            <div data-reveal>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-heading" className="t-section mt-4 max-w-[16ch]">
                {contact.heading}
              </h2>
              <p className="lede mt-5 max-w-[46ch]">{contact.body}</p>
            </div>
          )}

          <Photo
            name="contact"
            // Above the fold on the contact page itself.
            eager={!showIntro}
            sizes="(min-width: 1024px) 38vw, 100vw"
            className={cn("aspect-[3/2] rounded-[3px]", showIntro && "mt-10")}
          />

          <dl data-reveal className="mt-10 grid border-t border-navy-900 sm:grid-cols-2">
            {methods.map((m, i) => (
              <div
                key={m.label}
                className={cn(
                  "border-b border-line py-5",
                  i % 2 === 1 && "sm:border-l sm:pl-6",
                  i % 2 === 0 && "sm:pr-6",
                )}
              >
                <dt className="font-display text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {m.label}
                </dt>
                <dd className="mt-1.5">
                  {m.href ? (
                    <a
                      href={m.href}
                      {...(m.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="break-words font-display text-[1.0625rem] font-semibold text-navy-900 underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-teal-700 hover:decoration-teal-700"
                    >
                      {m.value}
                    </a>
                  ) : (
                    <span className="font-display text-[1.0625rem] font-semibold text-navy-900">
                      {m.value}
                    </span>
                  )}
                  <span className="mt-1 block text-[0.875rem] text-ink-soft">
                    {m.hint}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* On the contact page the form leads on small screens. */}
        <div
          data-reveal
          className={cn("lg:col-span-7", !showIntro && "order-first lg:order-none")}
        >
          <div className="border border-line border-t-navy-900 border-t-2 bg-white px-5 py-8 sm:px-10 sm:py-10 lg:sticky lg:top-28">
            <h3 className="t-sub">Send us an enquiry</h3>
            <p className="mt-2 text-ink-soft">
              Tell us where you are and what you need. The more context you
              share, the more useful our first conversation will be.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
