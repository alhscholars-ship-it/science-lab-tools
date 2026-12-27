import { describe, expect, it } from "vitest";
import { buildShareableLabUrl, decodeLabState, encodeLabState } from "../url-state";

describe("Zero-DB Shareable Lab State Links", () => {
  it("round-trips lab state safely through URL-safe base64", () => {
    const state = {
      v: 1 as const,
      title: "Pendulum Period vs Length",
      xLabel: "Length (m)",
      yLabel: "T² (s²)",
      rawData: "0.5\t2.01\n1.0\t4.02\n1.5\t6.05",
    };
    const token = encodeLabState(state);
    expect(token).not.toMatch(/[+/=]/);
    expect(decodeLabState(token)).toEqual(state);

    const shareUrl = buildShareableLabUrl("https://sciencecalchub.com/experiment-lab", state);
    const param = new URL(shareUrl).searchParams.get("labState");
    expect(param).toBe(token);
  });

  it("rejects malformed tokens cleanly", () => {
    expect(decodeLabState("not-valid-base64!!!")).toBeNull();
    expect(decodeLabState("")).toBeNull();
  });
});
