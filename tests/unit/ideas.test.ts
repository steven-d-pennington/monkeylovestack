import { describe, expect, it } from "vitest";
import copy from "../../content/ideas.json";
import { PROJECT_KINDS } from "../../src/lib/contact";

describe("ideas", () => {
  it("each idea points the contact form at a kind of project it offers", () => {
    for (const idea of copy.ideas)
      expect(PROJECT_KINDS as readonly string[]).toContain(idea.kind);
  });

  it("every idea has an example screen, a headache and three things to build", () => {
    const screens = ["bakery", "salon", "trades", "maker", "community", "team"];
    expect(copy.ideas.map((idea) => idea.id)).toEqual(screens);
    for (const idea of copy.ideas) {
      expect(idea.problem.length).toBeGreaterThan(20);
      expect(idea.build).toHaveLength(3);
    }
  });

  it("says plainly that the examples are not past clients", () => {
    expect(copy.lead).toMatch(/not past clients/);
    expect(copy.note).toMatch(/not real clients/);
  });
});
