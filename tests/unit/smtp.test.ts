import { describe, expect, it } from "vitest";
import { composeMail, sendMail } from "../../src/lib/smtp";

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
