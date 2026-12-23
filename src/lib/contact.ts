/**
 * The contact form's rules (F-003). Pure functions, so the unit tests cover them
 * without a browser or an email service. The server action in
 * src/app/actions/contact.ts uses them; the form in src/components/system/ContactForm.tsx
 * shows what they return.
 */

export const PROJECT_KINDS = [
  "A website",
  "An online store",
  "Bookings or forms",
  "A web app, AI or automation",
  "Something else, or not sure yet",
] as const;

export type ContactField = "name" | "email" | "phone" | "kind" | "details";

export type ContactData = {
  name: string;
  email: string;
  phone: string;
  kind: string;
  details: string;
};

export type ContactCheck =
  | { ok: true; data: ContactData; spam: boolean }
  | {
      ok: false;
      errors: Partial<Record<ContactField, string>>;
      values: ContactData;
    };

/** Bots fill hidden fields and post faster than people can type. */
export const MIN_FILL_MS = 2500;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS: Record<ContactField, number> = {
  name: 100,
  email: 200,
  phone: 40,
  kind: 60,
  details: 3000,
};

function text(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function checkContact(form: FormData, now = Date.now()): ContactCheck {
  const values: ContactData = {
    name: text(form, "name"),
    email: text(form, "email"),
    phone: text(form, "phone"),
    kind: text(form, "kind"),
    details: text(form, "details"),
  };
  const errors: Partial<Record<ContactField, string>> = {};

  if (!values.name) errors.name = "Please tell me your name.";
  if (!values.email && !values.phone)
    errors.email =
      "Please give me an email or a phone number so I can reach you.";
  if (values.email && !EMAIL.test(values.email))
    errors.email = "That email address doesn't look right.";
  if (values.phone && values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "That phone number looks too short.";
  if (!(PROJECT_KINDS as readonly string[]).includes(values.kind))
    errors.kind = "Please pick the kind of project.";
  for (const key of Object.keys(LIMITS) as ContactField[]) {
    if (!errors[key] && values[key].length > LIMITS[key])
      errors[key] = `Please keep this under ${LIMITS[key]} characters.`;
  }

  if (Object.keys(errors).length) return { ok: false, errors, values };

  const startedAt = Number(text(form, "startedAt"));
  const tooFast =
    Number.isFinite(startedAt) &&
    startedAt > 0 &&
    now - startedAt < MIN_FILL_MS;
  const spam = Boolean(text(form, "website")) || tooFast;
  return { ok: true, data: values, spam };
}

/** The email Steven receives. Plain text, with Reply going straight to the sender when they gave an email. */
export function contactEmail(data: ContactData) {
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email || "(not given)"}`,
    `Phone: ${data.phone || "(not given)"}`,
    `Project: ${data.kind}`,
    "",
    data.details || "(No description)",
    "",
    "Sent from the contact form on monkeylovestack.com",
  ];
  return {
    subject: `New project enquiry: ${data.kind} from ${data.name}`,
    text: lines.join("\n"),
    replyTo: data.email || undefined,
  };
}
