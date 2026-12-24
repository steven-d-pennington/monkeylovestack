"use server";

import {
  checkContact,
  contactEmail,
  type ContactData,
  type ContactField,
} from "@/lib/contact";
import { composeMail, sendMail } from "@/lib/smtp";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: ContactData;
  name?: string;
};

const FAILED = "Sorry, that didn't send. Please try again in a minute.";

/**
 * Sends the contact form to Steven from his own Gmail with an app password, the way
 * Grandma Cat's site does (F-003, D-015). The account, password and inbox live in
 * Vercel's environment, never in the repo. The confirmation shows only after Gmail
 * accepts the message.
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

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (!user || !pass) {
    console.error("contact form: SMTP_USER or SMTP_PASSWORD is not set");
    return { status: "error", values: check.data, message: FAILED };
  }
  const to = process.env.CONTACT_TO || user;
  const host = process.env.SMTP_HOST || "smtp.gmail.com";

  const email = contactEmail(check.data);
  try {
    await sendMail({
      host,
      port: Number(process.env.SMTP_PORT || 465),
      plain: process.env.SMTP_PLAIN === "1",
      user,
      pass,
      from: user,
      to,
      message: composeMail({
        from: user,
        fromName: "Monkey LoveStack website",
        to,
        replyTo: email.replyTo,
        subject: email.subject,
        text: email.text,
      }),
    });
  } catch (error) {
    console.error(
      "contact form: email failed:",
      error instanceof Error ? error.message : error,
    );
    return { status: "error", values: check.data, message: FAILED };
  }
  return { status: "sent", name: check.data.name };
}
