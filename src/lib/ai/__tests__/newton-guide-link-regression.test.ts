import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Newton guide resource integrity", () => {
  const correct = "/guides/newtons-second-law-explained";
  const obsolete = "/guides/newtons-law-explained";

  const read = (path: string) =>
    readFileSync(resolve(process.cwd(), path), "utf8");

  it("uses the canonical Newton guide in the science router", () => {
    const source = read("src/lib/ai/science-router.ts");
    expect(source).toContain(correct);
    expect(source).not.toContain(obsolete);
  });

  it("preserves the canonical guide in the answer builder", () => {
    const source = read("src/lib/ai/answer-builder.ts");
    expect(source).toContain(correct);
    expect(source).not.toContain(obsolete);
  });

  it("references an existing registered guide", () => {
    const registry = read("src/content/guides/registry.ts");
    expect(registry).toContain(
      'href: "/guides/newtons-second-law-explained"'
    );
    expect(registry).toContain(
      'slug: "newtons-second-law-explained"'
    );
  });
});
