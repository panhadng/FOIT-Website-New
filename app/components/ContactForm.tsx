"use client";

import { useState, FormEvent } from "react";

const REGIONS = ["AU", "US", "AE", "IN"] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactPayload = {
  name: string;
  workEmail: string;
  company: string;
  region: string;
  message: string;
};

export default function ContactForm() {
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [region, setRegion] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const next: Partial<Record<keyof ContactPayload, string>> = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!workEmail.trim()) next.workEmail = "Work email is required.";
    else if (!EMAIL_REGEX.test(workEmail.trim()))
      next.workEmail = "Please enter a valid email address.";
    if (!message.trim()) next.message = "Message is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    const payload: ContactPayload = {
      name: name.trim(),
      workEmail: workEmail.trim(),
      company: company.trim(),
      region: region.trim(),
      message: message.trim(),
    };
    console.log(payload);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="rounded border border-neutral-200 bg-neutral-50 p-6 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-neutral-800">
          Thank you. Your message has been received. We&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
      aria-label="Contact form"
    >
      <div>
        <label htmlFor="contact-name" className="mb-1 block text-sm font-medium text-neutral-700">
          Name <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded border border-neutral-300 px-3 py-2 text-neutral-900 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
          required
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1 block text-sm font-medium text-neutral-700">
          Work Email <span className="text-red-600">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          value={workEmail}
          onChange={(e) => setWorkEmail(e.target.value)}
          className="w-full rounded border border-neutral-300 px-3 py-2 text-neutral-900 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
          required
          aria-required="true"
          aria-invalid={!!errors.workEmail}
          aria-describedby={errors.workEmail ? "contact-email-error" : undefined}
        />
        {errors.workEmail && (
          <p id="contact-email-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.workEmail}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-company" className="mb-1 block text-sm font-medium text-neutral-700">
          Company
        </label>
        <input
          id="contact-company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="w-full rounded border border-neutral-300 px-3 py-2 text-neutral-900 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
        />
      </div>

      <div>
        <label htmlFor="contact-region" className="mb-1 block text-sm font-medium text-neutral-700">
          Region
        </label>
        <select
          id="contact-region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="w-full rounded border border-neutral-300 px-3 py-2 text-neutral-900 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
        >
          <option value="">Select region</option>
          {REGIONS.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-medium text-neutral-700">
          Message <span className="text-red-600">*</span>
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full rounded border border-neutral-300 px-3 py-2 text-neutral-900 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500"
          required
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-sm text-red-600" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="rounded bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
      >
        Submit
      </button>
    </form>
  );
}
