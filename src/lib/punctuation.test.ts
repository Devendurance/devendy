import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("public punctuation", () => {
  it("does not ship em dashes or their HTML/source entities", () => {
    const files = ["src/pages/Index.tsx", "src/content/site.ts", "src/lib/metadata.ts"];
    const forbidden = /—|&mdash;|&#8212;|&#x2014;|\\u2014/;
    for (const file of files) expect(readFileSync(file, "utf8")).not.toMatch(forbidden);
  });
});
