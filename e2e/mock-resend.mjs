// A stand-in for Resend's email API, used only by the browser tests (see playwright.config.ts).
// POST /emails records the message and answers like Resend; a message containing
// "please-fail" gets a 500 so the tests can check the error path. GET /last returns
// the most recent message.
import { createServer } from "node:http";

const port = Number(process.env.MOCK_RESEND_PORT || 4318);
let last = null;

createServer((request, response) => {
  if (request.method === "GET" && request.url === "/last") {
    response.writeHead(200, { "Content-Type": "application/json" });
    response.end(JSON.stringify(last));
    return;
  }
  if (request.method === "POST" && request.url === "/emails") {
    let body = "";
    request.on("data", (chunk) => (body += chunk));
    request.on("end", () => {
      const message = JSON.parse(body || "{}");
      if (String(message.text).includes("please-fail")) {
        response.writeHead(500, { "Content-Type": "application/json" });
        response.end(JSON.stringify({ message: "mock failure" }));
        return;
      }
      last = { ...message, authorization: request.headers.authorization };
      response.writeHead(200, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ id: "mock-email-id" }));
    });
    return;
  }
  response.writeHead(request.url === "/health" ? 200 : 404);
  response.end();
}).listen(port, "127.0.0.1");
