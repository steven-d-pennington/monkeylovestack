"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { PROJECT_KINDS, type ContactField } from "@/lib/contact";

const initial: ContactState = { status: "idle" };

/** The contact form (F-003). Works without JavaScript too; the server checks everything again. */
export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const startedAt = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLDivElement>(null);

  // When the form appeared, so the server can spot bots that post instantly.
  useEffect(() => {
    if (startedAt.current && !startedAt.current.value) startedAt.current.value = String(Date.now());
  }, [state]);
  useEffect(() => {
    if (state.status === "sent") done.current?.focus();
  }, [state.status]);

  if (state.status === "sent") {
    return (
      <div ref={done} tabIndex={-1} role="status" className="ds-contact-done">
        <p className="ds-h3">
          Thanks{state.name ? `, ${state.name.split(" ")[0]}` : ""}! Your
          message is on its way.
        </p>
        <p className="ds-body mt-2">
          I read every one myself and I&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  const values = state.values;
  const error = (field: ContactField) => state.errors?.[field];
  const describe = (field: ContactField, hint?: string) =>
    [hint, error(field) ? `contact-${field}-error` : ""]
      .filter(Boolean)
      .join(" ") || undefined;
  const fieldError = (field: ContactField) =>
    error(field) ? (
      <p id={`contact-${field}-error`} className="ds-field-error">
        {error(field)}
      </p>
    ) : null;

  return (
    <form
      action={action}
      noValidate
      className="ds-contact-form grid gap-5"
      aria-describedby="contact-form-status"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="contact-name" className="ds-label">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            defaultValue={values?.name}
            aria-invalid={Boolean(error("name"))}
            aria-describedby={describe("name")}
            className="ds-field"
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="ds-label">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={values?.email}
            aria-invalid={Boolean(error("email"))}
            aria-describedby={describe("email", "contact-reach-hint")}
            className="ds-field"
          />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="contact-phone" className="ds-label">
            Phone <span className="ds-label-note">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={values?.phone}
            aria-invalid={Boolean(error("phone"))}
            aria-describedby={describe("phone", "contact-reach-hint")}
            className="ds-field"
          />
          {fieldError("phone")}
        </div>
        <p
          id="contact-reach-hint"
          className="ds-label-note -mt-3 sm:col-span-2"
        >
          An email or a phone number is fine, whichever you prefer.
        </p>
        <div className="sm:col-span-2">
          <label htmlFor="contact-kind" className="ds-label">
            What kind of project?
          </label>
          <select
            id="contact-kind"
            name="kind"
            required
            defaultValue={values?.kind ?? ""}
            aria-invalid={Boolean(error("kind"))}
            aria-describedby={describe("kind")}
            className="ds-field"
          >
            <option value="" disabled>
              Choose one
            </option>
            {PROJECT_KINDS.map((kind) => (
              <option key={kind} value={kind}>
                {kind}
              </option>
            ))}
          </select>
          {fieldError("kind")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-details" className="ds-label">
            Tell me a little about it{" "}
            <span className="ds-label-note">(optional)</span>
          </label>
          <textarea
            id="contact-details"
            name="details"
            rows={4}
            defaultValue={values?.details}
            aria-invalid={Boolean(error("details"))}
            aria-describedby={describe("details")}
            className="ds-field"
          />
          {fieldError("details")}
        </div>
      </div>

      {/* Spam traps: people never see or fill these. */}
      <div className="ds-trap" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="ds-btn ds-btn-primary w-full sm:w-auto"
          disabled={pending}
        >
          {pending ? "Sending…" : "Send"}
        </button>
        <p
          id="contact-form-status"
          role="status"
          className={
            state.status === "error" ? "ds-field-error" : "ds-label-note"
          }
        >
          {state.status === "error"
            ? state.message
            : "I'll get back to you personally."}
        </p>
      </div>
    </form>
  );
}
