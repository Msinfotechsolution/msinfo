"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services, site } from "@/lib/site";

type FormValues = {
  name: string;
  phone: string;
  service: string;
  message: string;
};

const emptyValues: FormValues = {
  name: "",
  phone: "",
  service: "",
  message: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service") ?? "";
  const initialService = services.some((item) => item.slug === requested)
    ? requested
    : "";

  const [values, setValues] = useState<FormValues>({
    ...emptyValues,
    service: initialService,
  });
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.name.trim() || !values.message.trim()) {
      setError("Please add your name and a short message.");
      return;
    }
    if (!/^[+\d][\d\s\-()]{6,}$/.test(values.phone.trim())) {
      setError("Please add a valid phone or WhatsApp number.");
      return;
    }

    const service = values.service
      ? services.find((item) => item.slug === values.service)?.title
      : "General enquiry";

    const text = [
      `Hi ${site.name}, I'd like a quote.`,
      `Name: ${values.name.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Service: ${service}`,
      "",
      values.message.trim(),
    ].join("\n");

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

    setError(null);
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Your name
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="e.g. Karthik"
            autoComplete="name"
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Phone / WhatsApp
          <input
            type="tel"
            name="phone"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+91 98765 43210"
            autoComplete="tel"
            className={inputClass}
          />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium">
        What do you need?
        <select
          name="service"
          value={values.service}
          onChange={(event) => update("service", event.target.value)}
          className={inputClass}
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title}
            </option>
          ))}
          <option value="other">Something else</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium">
        Message
        <textarea
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Tell us about your business and what you need…"
          className={`${inputClass} resize-y`}
        />
      </label>

      {error ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      {sent ? (
        <p className="rounded-xl bg-mint-soft px-4 py-3 text-sm text-ink">
          WhatsApp should have opened with your message. If it didn&apos;t, call
          or email us below.
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5"
        >
          Send on WhatsApp
        </button>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold hover:bg-ink/5"
        >
          Email instead
        </a>
      </div>
      <p className="text-xs leading-5 text-ink-soft">
        This form opens WhatsApp with your details pre-filled — no account or
        sign-up needed. We usually reply within one working day.
      </p>
    </form>
  );
}
