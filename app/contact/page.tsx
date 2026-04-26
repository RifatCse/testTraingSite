"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(
      `AI Training enquiry — ${data.get("organisation") || data.get("name")}`,
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\n` +
        `Organisation: ${data.get("organisation")}\n` +
        `Team size: ${data.get("teamSize")}\n` +
        `Format: ${data.get("format")}\n\n` +
        `Message:\n${data.get("message")}`,
    );
    window.location.href = `mailto:contact@example.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <section className="bg-brand-ink text-white">
        <div className="container-x py-14 md:py-20">
          <p className="text-sm font-medium uppercase tracking-widest text-brand">
            Contact
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            Let's plan your team's training.
          </h1>
          <p className="mt-4 max-w-2xl text-white/70">
            Tell me about your team, what you'd like them to learn, and any
            constraints — I'll get back to you with a recommended format and
            pricing within 2 business days.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-x grid gap-12 py-16 md:grid-cols-[1fr_1.5fr]">
          {/* Left: info */}
          <div className="space-y-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                Email
              </p>
              <a
                href="mailto:contact@example.com"
                className="mt-2 block text-lg font-bold text-brand hover:text-brand-dark"
              >
                contact@example.com
              </a>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                Based in
              </p>
              <p className="mt-2 text-base text-brand-ink">
                Australia · Available on-site &amp; remote
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                Response time
              </p>
              <p className="mt-2 text-base text-brand-ink">
                Within 2 business days
              </p>
            </div>
            <div className="bg-brand-bg p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-muted">
                Free 30-min scoping call
              </p>
              <p className="mt-2 text-sm text-brand-ink">
                Every engagement starts with a no-obligation scoping call to
                make sure the format fits your team.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {submitted ? (
              <div className="bg-brand-bg p-8 text-center shadow-card">
                <h2 className="text-xl font-extrabold text-brand-ink">
                  Thanks — your email client should now be open.
                </h2>
                <p className="mt-3 text-sm text-brand-muted">
                  If nothing happened, you can email{" "}
                  <a
                    href="mailto:contact@example.com"
                    className="font-bold text-brand"
                  >
                    contact@example.com
                  </a>{" "}
                  directly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 bg-white p-8 shadow-card"
              >
                <Field name="name" label="Your name" required />
                <Field
                  name="organisation"
                  label="Organisation / Agency"
                  required
                />
                <Field
                  name="teamSize"
                  label="Approx. team size"
                  placeholder="e.g. 25"
                />
                <div>
                  <label
                    htmlFor="format"
                    className="block text-xs font-bold uppercase tracking-widest text-brand-muted"
                  >
                    Preferred format
                  </label>
                  <select
                    id="format"
                    name="format"
                    className="mt-2 w-full border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    <option>Executive briefing</option>
                    <option>Hands-on workshop</option>
                    <option>Public sector program</option>
                    <option>Custom / not sure yet</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-widest text-brand-muted"
                  >
                    What would you like to achieve?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="mt-2 w-full border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
                    placeholder="A few sentences about your team, goals, and timing."
                  />
                </div>
                <button type="submit" className="btn-purple w-full">
                  Send enquiry
                </button>
                <p className="text-xs text-brand-muted">
                  This form opens your email client with the message pre-filled.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  name,
  label,
  required,
  placeholder,
}: {
  name: string;
  label: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-xs font-bold uppercase tracking-widest text-brand-muted"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type="text"
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full border border-brand-line bg-white px-4 py-3 text-sm text-brand-ink focus:border-brand-ink focus:outline-none"
      />
    </div>
  );
}
