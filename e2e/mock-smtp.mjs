// A stand-in for Gmail's SMTP server, used only by the browser tests (see playwright.config.ts).
// It speaks plain SMTP on 127.0.0.1 and accepts the message; one whose text contains
// "please-fail" is refused so the tests can check the error path. An HTTP side port
// answers GET /last with the most recent message and /health for Playwright.
import { createServer as createHttp } from "node:http";
import { createServer } from "node:net";

const port = Number(process.env.MOCK_SMTP_PORT || 4325);
const httpPort = port + 1;
let last = null;

createServer((socket) => {
  socket.setEncoding("utf8");
  let buffer = "";
  let data = null;
  const message = { auth: null, from: null, to: [] };
  const say = (line) => socket.write(line + "\r\n");
  say("220 mock-smtp ready");
  socket.on("data", (chunk) => {
    buffer += chunk;
    let end;
    while ((end = buffer.indexOf("\r\n")) >= 0) {
      const line = buffer.slice(0, end);
      buffer = buffer.slice(end + 2);
      if (data !== null) {
        if (line !== ".") {
          data.push(line);
          continue;
        }
        const raw = data.join("\r\n");
        data = null;
        const [head, ...rest] = raw.split("\r\n\r\n");
        const header = (name) =>
          (head.match(new RegExp(`^${name}: (.*)$`, "mi")) || [])[1] || null;
        const decode = (value) =>
          value &&
          value.replace(/=\?UTF-8\?B\?([^?]*)\?=/g, (_, b) =>
            Buffer.from(b, "base64").toString("utf8"),
          );
        const text = Buffer.from(
          rest.join("").replace(/\r\n/g, ""),
          "base64",
        ).toString("utf8");
        if (text.includes("please-fail")) {
          say("554 mock refusal");
          continue;
        }
        last = {
          ...message,
          replyTo: header("Reply-To"),
          subject: decode(header("Subject")),
          text,
        };
        say("250 OK queued");
        continue;
      }
      const verb = line.split(" ")[0].toUpperCase();
      if (verb === "EHLO") say("250-mock-smtp\r\n250 AUTH PLAIN");
      else if (verb === "AUTH") {
        const [, user, pass] = Buffer.from(line.split(" ")[2] || "", "base64")
          .toString("utf8")
          .split("\0");
        message.auth = { user, pass };
        say("235 accepted");
      } else if (verb === "MAIL") {
        message.from = line.slice(line.indexOf("<") + 1, -1);
        say("250 OK");
      } else if (verb === "RCPT") {
        message.to.push(line.slice(line.indexOf("<") + 1, -1));
        say("250 OK");
      } else if (verb === "DATA") {
        data = [];
        say("354 go ahead");
      } else if (verb === "QUIT") {
        say("221 bye");
        socket.end();
      } else say("502 not implemented");
    }
  });
  socket.on("error", () => {});
}).listen(port, "127.0.0.1");

createHttp((request, response) => {
  if (request.url === "/last") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(last));
    return;
  }
  response.writeHead(request.url === "/health" ? 200 : 404);
  response.end();
}).listen(httpPort, "127.0.0.1");
