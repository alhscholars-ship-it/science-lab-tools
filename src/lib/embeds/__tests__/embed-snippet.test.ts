import { describe, expect, it } from "vitest";
import { buildCalculatorEmbedIframe, buildCalculatorEmbedUrl } from "../embed-snippet";

describe("Embeddable Calculator Widget Snippet", () => {
  it("builds sanitized embed URL and attribution iframe", () => {
    const url = buildCalculatorEmbedUrl("ohms-law-calculator");
    expect(url).toBe("https://sciencecalchub.com/embed/ohms-law-calculator");

    const html = buildCalculatorEmbedIframe("ohms-law-calculator", "Ohm's Law Calculator", 560);
    expect(html).toContain('<iframe src="https://sciencecalchub.com/embed/ohms-law-calculator"');
    expect(html).toContain('height="560"');
    expect(html).toContain("ALH Science Hub");
  });
});
