"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services, site } from "@/lib/site";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  city: string;
  message: string;
};

const emptyValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  city: "",
  message: "",
};

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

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
  const [result, setResult] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  function update(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!values.name.trim() || !values.message.trim()) {
      setError("Please add your name and a short message.");
      return;
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Please add a valid email address.");
      return;
    }
    if (!/^[+\d][\d\s\-()]{6,}$/.test(values.phone.trim())) {
      setError("Please add a valid phone or WhatsApp number.");
      return;
    }

    const serviceTitle = values.service
      ? (services.find((item) => item.slug === values.service)?.title ??
        "Something else")
      : "General enquiry";

    setSending(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("access_key", accessKey);
      formData.append("subject", `New enquiry — ${serviceTitle} (${site.name})`);
      formData.append("from_name", site.name);
      formData.append("name", values.name.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("service", serviceTitle);
      formData.append("city", values.city.trim());
      formData.append("message", values.message.trim());
      formData.append("botcheck", "");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setResult(
          "Thank you! Your enquiry has been sent successfully. We will get back to you within one working day.",
        );
        setValues(emptyValues);
      } else {
        setError(
          data.message ||
            "Something went wrong while sending. Please try WhatsApp or call us below.",
        );
      }
    } catch {
      setError(
        "Something went wrong while sending. Please try WhatsApp or call us below.",
      );
    } finally {
      setSending(false);
    }
  }

  const inputClass =
    "w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Your name *
          <input
            type="text"
            name="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="e.g. Karthik"
            autoComplete="name"
            required
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          Phone / WhatsApp *
          <input
            type="tel"
            name="phone"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            placeholder="+91 63791 38533"
            autoComplete="tel"
            required
            className={inputClass}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium">
          Email
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClass}
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium">
          City
          <input
            type="text"
            name="city"
            value={values.city}
            onChange={(event) => update("city", event.target.value)}
            placeholder="Tirupur, Erode, Coimbatore…"
            autoComplete="address-level2"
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
        Message *
        <textarea
          name="message"
          rows={4}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder="Tell us about your business and what you need…"
          required
          className={`${inputClass} resize-y`}
        />
      </label>

      {error ? (
        <p role="alert" className="bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      {result ? (
        <p role="status" className="bg-mint-soft px-4 py-3 text-sm text-ink">
          {result}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex items-center justify-center gap-2 bg-brand px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send Enquiry"}
        </button>
        <a
          href={`https://wa.me/${site.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-ink/20 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide hover:bg-ink/5"
        >
          WhatsApp instead
        </a>
      </div>
      <p className="text-xs leading-5 text-ink-soft">
        Enquiries are delivered securely via Web3Forms to our inbox. We usually
        reply within one working day.
      </p>
    </form>
  );
}
