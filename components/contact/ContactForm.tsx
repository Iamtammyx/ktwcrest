"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { contact, serviceDisciplines, site } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Enquiry form. The site has no server-side endpoint, so on submit the
 * enquiry is composed into an email (mailto:) addressed to KTW Crest and
 * opened in the visitor's own email app. Nothing is stored on the website.
 * The confirmation view offers copy / WhatsApp / phone fallbacks so an
 * enquiry is never silently lost.
 */

type Fields = {
  name: string;
  email: string;
  organisation: string;
  phone: string;
  interest: string;
  message: string;
  consent: boolean;
  website: string; // honeypot — real visitors never see or fill this
};

type ErrorKey = "name" | "email" | "message" | "consent";
type Errors = Partial<Record<ErrorKey, string>>;

const EMPTY: Fields = {
  name: "",
  email: "",
  organisation: "",
  phone: "",
  interest: "",
  message: "",
  consent: false,
  website: "",
};

const NOT_SURE = "Not sure yet";

function composeEnquiry(f: Fields) {
  const subject = `Website enquiry — ${f.name.trim()}${
    f.organisation.trim() ? ` (${f.organisation.trim()})` : ""
  }`;
  const details = [
    `Name: ${f.name.trim()}`,
    f.organisation.trim() && `Organisation: ${f.organisation.trim()}`,
    `Email: ${f.email.trim()}`,
    f.phone.trim() && `Phone: ${f.phone.trim()}`,
    `Interested in: ${f.interest || NOT_SURE}`,
  ].filter(Boolean);
  const body = `${details.join("\n")}\n\n${f.message.trim()}`;
  return { subject, body };
}

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = "Please add your name so we know who we are replying to.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    errors.email = "Please enter a valid work email address.";
  if (f.message.trim().length < 10)
    errors.message = "Please tell us a little more about what you are trying to achieve.";
  if (!f.consent) errors.consent = "Please confirm we may use these details to reply.";
  return errors;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState<{ body: string; mailto: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (fields.website) return; // honeypot tripped
    const found = validate(fields);
    const firstInvalid = (Object.keys(found) as ErrorKey[])[0];
    if (firstInvalid) {
      setErrors(found);
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }
    const { subject, body } = composeEnquiry(fields);
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared({ body, mailto });
    setCopied(false);
    // Hand the enquiry to the visitor's email app, exactly as a mailto link would.
    const link = document.createElement("a");
    link.href = mailto;
    link.click();
  }

  // Move focus to the confirmation so keyboard and screen-reader users land on it.
  useEffect(() => {
    if (prepared) statusRef.current?.focus();
  }, [prepared]);

  async function copyEnquiry() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${site.email}\n\n${prepared.body}`,
      );
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  if (prepared) {
    const whatsapp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(prepared.body)}`;
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="outline-none"
      >
        <p className="eyebrow">Almost there</p>
        <h3 className="t-sub mt-4">Your enquiry is ready to send</h3>
        <p className="mt-3 text-ink-soft">
          We have opened your email app with the enquiry addressed to{" "}
          <span className="font-semibold text-navy-900">{site.email}</span>.
          Press send there and a senior consultant will reply within two
          working days.
        </p>
        <p className="mt-4 text-ink-soft">
          If your email app did not open, copy the enquiry and send it to us
          directly, or use WhatsApp or the phone instead.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={prepared.mailto} arrow>
            Open email again
          </Button>
          <Button variant="secondary" onClick={copyEnquiry}>
            {copied ? "Copied to clipboard" : "Copy enquiry"}
          </Button>
          <Button
            variant="secondary"
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            Send via WhatsApp
          </Button>
        </div>
        <p className="mt-6 text-[0.9375rem] text-ink-soft">
          Prefer to talk? Call{" "}
          <a href={`tel:${site.phoneTel}`} className="font-semibold text-teal-700 hover:underline">
            {site.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setPrepared(null);
            setFields(EMPTY);
          }}
          className="mt-6 font-display text-[0.875rem] font-semibold text-navy-900 underline decoration-line underline-offset-4 hover:decoration-navy-900"
        >
          Start a new enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass(!!errors.name)}
          />
        </Field>
        <Field id="email" label="Work email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass(!!errors.email)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="organisation" label="Organisation" optional>
          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            value={fields.organisation}
            onChange={(e) => update("organisation", e.target.value)}
            className={inputClass(false)}
          />
        </Field>
        <Field id="phone" label="Phone" optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClass(false)}
          />
        </Field>
      </div>

      <Field id="interest" label="What can we help with?" optional>
        <select
          id="interest"
          name="interest"
          value={fields.interest}
          onChange={(e) => update("interest", e.target.value)}
          className={cn(inputClass(false), "appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 5l4 4 4-4' fill='none' stroke='%23315b68' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
          }}
        >
          <option value="">{NOT_SURE}</option>
          {serviceDisciplines.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="What are you trying to achieve?" error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={1500}
          value={fields.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClass(!!errors.message), "h-auto resize-y py-3")}
        />
      </Field>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[0.9375rem] text-ink-soft">
          <input
            type="checkbox"
            name="consent"
            checked={fields.consent}
            onChange={(e) => update("consent", e.target.checked)}
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-teal-700"
          />
          <span>
            I agree that {site.name} may use these details to respond to my
            enquiry.
          </span>
        </label>
        {errors.consent && <ErrorText id="consent-error">{errors.consent}</ErrorText>}
      </div>

      <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center sm:gap-6">
        <Button type="submit" size="lg" arrow>
          Send enquiry
        </Button>
        <p className="max-w-[40ch] text-[0.875rem] leading-snug text-ink-soft">
          {contact.note}
        </p>
      </div>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return cn(
    "h-12 w-full rounded-[3px] border bg-white px-4 text-base text-charcoal outline-none transition-colors",
    "focus:border-teal-700 focus:ring-2 focus:ring-teal-700/15",
    invalid ? "border-red-700" : "border-line hover:border-navy-600",
  );
}

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[0.875rem] font-semibold text-navy-900"
      >
        {label}
        {optional && (
          <span className="ml-1.5 font-sans text-[0.8125rem] font-normal text-ink-soft">
            (optional)
          </span>
        )}
      </label>
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-2 text-[0.875rem] text-red-700">
      {children}
    </p>
  );
}
