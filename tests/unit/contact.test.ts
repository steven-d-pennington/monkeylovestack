import { describe, expect, it } from "vitest";
import { checkContact, contactEmail, MIN_FILL_MS } from "../../src/lib/contact";

function form(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) data.set(key, value);
  return data;
}

const good = {
  name: "Pat Example",
  email: "pat@example.com",
  kind: "A website",
  details: "A site for my bakery",
};

describe("checkContact", () => {
  it("accepts a complete form", () => {
    const result = checkContact(form(good));
    expect(result).toMatchObject({
      ok: true,
      spam: false,
      data: { name: "Pat Example", kind: "A website" },
    });
  });

  it("says which fields are missing", () => {
    const result = checkContact(form({}));
    expect(result.ok).toBe(false);
    if (!result.ok)
      expect(Object.keys(result.errors).sort()).toEqual([
        "email",
        "kind",
        "name",
      ]);
  });

  it("accepts a phone number instead of an email", () => {
    expect(
      checkContact(form({ ...good, email: "", phone: "(555) 010-2030" })).ok,
    ).toBe(true);
  });

  it("rejects a malformed email and an unknown project kind", () => {
    const result = checkContact(
      form({ ...good, email: "pat@", kind: "Crypto" }),
    );
    expect(result.ok).toBe(false);
    if (!result.ok)
      expect(Object.keys(result.errors).sort()).toEqual(["email", "kind"]);
  });

  it("flags the hidden field and instant posts as spam", () => {
    expect(
      checkContact(form({ ...good, website: "http://spam.example" })),
    ).toMatchObject({ ok: true, spam: true });
    const now = 1_000_000;
    expect(
      checkContact(form({ ...good, startedAt: String(now - 500) }), now),
    ).toMatchObject({ spam: true });
    expect(
      checkContact(
        form({ ...good, startedAt: String(now - MIN_FILL_MS - 1) }),
        now,
      ),
    ).toMatchObject({ spam: false });
  });
});

describe("contactEmail", () => {
  it("puts every answer in the email and replies to the sender", () => {
    const email = contactEmail({ ...good, phone: "" });
    expect(email.subject).toBe(
      "New project enquiry: A website from Pat Example",
    );
    expect(email.text).toContain("A site for my bakery");
    expect(email.text).toContain("Phone: (not given)");
    expect(email.replyTo).toBe("pat@example.com");
  });
});
