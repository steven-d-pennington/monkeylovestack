import crypto from "node:crypto";
import net from "node:net";
import tls from "node:tls";

/**
 * A small SMTP client for Gmail with an app password, the same way Grandma Cat's site
 * sends its forms (D-015). Implicit TLS on port 465 with AUTH PLAIN, built on Node's own
 * tls module, so the site needs no email service and no new dependency.
 */
export type SmtpOptions = {
  host: string;
  port: number;
  user: string;
  pass: string;
  from: string;
  to: string;
  message: string;
  /** Plain TCP, for the local test server only. Refused for any host but this machine. */
  plain?: boolean;
  timeout?: number;
};

/**
 * Mail settings from the environment. The ORDER_SMTP_* names are Grandma Cat's; Steven
 * reused that account here, and a Sensitive Vercel variable can't be renamed, so both
 * names work (D-015).
 */
export function smtpSettings(env: Record<string, string | undefined>) {
  const user = env.SMTP_USER || env.ORDER_SMTP_USER;
  const pass = env.SMTP_PASSWORD || env.ORDER_SMTP_PASSWORD;
  if (!user || !pass) return null;
  return {
    user,
    pass,
    to: env.CONTACT_TO || user,
    host: env.SMTP_HOST || "smtp.gmail.com",
    port: Number(env.SMTP_PORT || 465),
    plain: env.SMTP_PLAIN === "1",
  };
}

const LOCAL = new Set(["127.0.0.1", "localhost", "::1"]);

export function sendMail({
  host,
  port,
  user,
  pass,
  from,
  to,
  message,
  plain = false,
  timeout = 15_000,
}: SmtpOptions): Promise<void> {
  if (plain && !LOCAL.has(host))
    return Promise.reject(
      new Error("SMTP without TLS is only for a local test server"),
    );
  return new Promise((resolve, reject) => {
    const socket = plain
      ? net.connect({ host, port })
      : tls.connect({ host, port, servername: host });
    const replies: { code: number }[] = [];
    const waiting: ((reply: { code: number }) => void)[] = [];
    let buffer = "";
    let done = false;
    const finish = (error?: Error) => {
      if (done) return;
      done = true;
      socket.destroy();
      if (error) reject(error);
      else resolve();
    };
    socket.setEncoding("utf8");
    socket.setTimeout(timeout, () => finish(new Error("SMTP timeout")));
    socket.on("error", finish);
    socket.on("close", () => finish(new Error("SMTP connection closed")));
    socket.on("data", (chunk: string) => {
      buffer += chunk;
      let end;
      while ((end = buffer.indexOf("\r\n")) >= 0) {
        const line = buffer.slice(0, end);
        buffer = buffer.slice(end + 2);
        // A multi-line reply ends on the line with a space (or nothing) after the code.
        if (/^\d{3}(?: |$)/.test(line)) {
          const reply = { code: Number(line.slice(0, 3)) };
          const next = waiting.shift();
          if (next) next(reply);
          else replies.push(reply);
        }
      }
    });
    const next = () =>
      replies.length
        ? Promise.resolve(replies.shift()!)
        : new Promise<{ code: number }>((r) => waiting.push(r));
    const step = async (command: string | null, expected: number[]) => {
      if (command !== null) socket.write(command + "\r\n");
      const reply = await next();
      if (!expected.includes(reply.code))
        throw new Error(
          `SMTP ${reply.code} after ${(command || "greeting").split(" ")[0]}`,
        );
    };
    (async () => {
      await step(null, [220]);
      await step(`EHLO ${from.split("@")[1] || "localhost"}`, [250]);
      await step(
        `AUTH PLAIN ${Buffer.from(`\0${user}\0${pass}`, "utf8").toString("base64")}`,
        [235],
      );
      await step(`MAIL FROM:<${from}>`, [250]);
      await step(`RCPT TO:<${to}>`, [250, 251]);
      await step("DATA", [354]);
      // The body is base64, so no line can start with "." and no dot-stuffing is needed.
      await step(message + ".", [250]);
      socket.write("QUIT\r\n");
      finish();
    })().catch(finish);
  });
}

const encodeWord = (text: string) =>
  `=?UTF-8?B?${Buffer.from(text, "utf8").toString("base64")}?=`;

/** A plain-text message. Addresses must already be validated: they go into headers. */
export function composeMail({
  from,
  fromName,
  to,
  replyTo,
  subject,
  text,
  sentAt = new Date(),
}: {
  from: string;
  fromName: string;
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  sentAt?: Date;
}) {
  const body = Buffer.from(text, "utf8")
    .toString("base64")
    .replace(/.{76}/g, "$&\r\n");
  const headers = [
    `From: ${encodeWord(fromName)} <${from}>`,
    `To: <${to}>`,
    ...(replyTo ? [`Reply-To: <${replyTo}>`] : []),
    `Subject: ${encodeWord(subject)}`,
    `Date: ${sentAt.toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@${from.split("@")[1]}>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
  ];
  return `${headers.join("\r\n")}\r\n\r\n${body}\r\n`;
}
