"use server";

import {
  checkContact,
  contactEmail,
  type ContactData,
  type ContactField,
} from "@/lib/contact";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: ContactData;
  name?: string;
};

const FAILED = "Sorry, that didn't send. Please try again in a minute.";

/**
 * Sends the contact form to Steven through Resend (F-003, D-014). The address it goes
 * to and the key live in Vercel's environment, never in the repo. The confirmation
 * shows only after Resend accepts the message.
 */
export async function sendContact(
  _previous: ContactState,
  form: FormData,
): Promise<ContactState> {
  const check = checkContact(form);
  if (!check.ok)
    return {
      status: "error",
      errors: check.errors,
      values: check.values,
      message: "Please check the marked fields.",
    };

  // Quietly accept what looks like a bot, so it learns nothing, and send nothing.
  if (check.spam) return { status: "sent", name: check.data.name };

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  if (!key || !to) {
    console.error("contact form: RESEND_API_KEY or CONTACT_TO is not set");
    return { status: "error", values: check.data, message: FAILED };
  }

  const email = contactEmail(check.data);
  try {
    const response = await fetch(
      process.env.RESEND_API_URL || "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Monkey LoveStack <onboarding@resend.dev>",
          to: [to],
          subject: email.subject,
          text: email.text,
          ...(email.replyTo ? { reply_to: email.replyTo } : {}),
        }),
        cache: "no-store",
      },
    );
    if (!response.ok) {
      console.error(`contact form: Resend answered ${response.status}`);
      return { status: "error", values: check.data, message: FAILED };
    }
  } catch (error) {
    console.error("contact form: could not reach Resend", error);
    return { status: "error", values: check.data, message: FAILED };
  }
  return { status: "sent", name: check.data.name };
}
