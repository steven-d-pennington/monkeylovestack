import { describe, expect, it } from "vitest";
import { composeMail, sendMail, smtpSettings } from "../../src/lib/smtp";

describe("composeMail", () => {
  const message = composeMail({
    from: "site@example.com",
    fromName: "Monkey LoveStack website",
    to: "steven@example.com",
    replyTo: "pat@example.com",
    subject: "New project enquiry: A website from Zoë",
    text: "Hello\n.\nA line that is only a dot",
    sentAt: new Date("2026-12-24T00:00:00Z"),
  });
  const [head, body] = message.split("\r\n\r\n");

  it("puts the sender in Reply-To so Steven can answer directly", () => {
    expect(head).toContain("Reply-To: <pat@example.com>");
    expect(head).toContain("To: <steven@example.com>");
  });

  it("encodes the subject so names with accents survive", () => {
    const encoded = head.match(/^Subject: =\?UTF-8\?B\?(.*)\?=$/m)?.[1];
    expect(Buffer.from(encoded!, "base64").toString("utf8")).toBe(
      "New project enquiry: A website from Zoë",
    );
  });

  it("sends the body as base64, so no line can end the message early", () => {
    expect(body.split("\r\n").some((line) => line.startsWith("."))).toBe(false);
    expect(
      Buffer.from(body.replace(/\r\n/g, ""), "base64").toString("utf8"),
    ).toBe("Hello\n.\nA line that is only a dot");
  });
});

describe("sendMail", () => {
  it("refuses plain SMTP to anything but this machine", async () => {
    await expect(
      sendMail({
        host: "smtp.gmail.com",
        port: 465,
        plain: true,
        user: "a@example.com",
        pass: "x",
        from: "a@example.com",
        to: "a@example.com",
        message: "",
      }),
    ).rejects.toThrow(/only for a local test server/);
  });
});

describe("smtpSettings", () => {
  it("is off until both the account and the password are set", () => {
    expect(smtpSettings({})).toBeNull();
    expect(smtpSettings({ SMTP_USER: "a@example.com" })).toBeNull();
  });

  it("defaults to Gmail on 465 and sends to the account itself", () => {
    expect(
      smtpSettings({ SMTP_USER: "a@example.com", SMTP_PASSWORD: "x" }),
    ).toEqual({
      user: "a@example.com",
      pass: "x",
      to: "a@example.com",
      host: "smtp.gmail.com",
      port: 465,
      plain: false,
    });
  });

  it("accepts Grandma Cat's ORDER_SMTP_* names, and CONTACT_TO wins for the inbox", () => {
    const smtp = smtpSettings({
      ORDER_SMTP_USER: "sender@example.com",
      ORDER_SMTP_PASSWORD: "x",
      CONTACT_TO: "steven@example.com",
    });
    expect(smtp?.user).toBe("sender@example.com");
    expect(smtp?.to).toBe("steven@example.com");
  });

  it("prefers the SMTP_* names when both are set", () => {
    expect(
      smtpSettings({
        SMTP_USER: "new@example.com",
        SMTP_PASSWORD: "new",
        ORDER_SMTP_USER: "old@example.com",
        ORDER_SMTP_PASSWORD: "old",
      })?.pass,
    ).toBe("new");
  });
});
