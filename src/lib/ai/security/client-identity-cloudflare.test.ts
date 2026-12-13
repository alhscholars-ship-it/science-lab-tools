import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  getAIClientIdentifier,
} from "./client-identity";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("Cloudflare client identity", () => {
  it("uses the Cloudflare IPv4 address", () => {
    vi.stubEnv("AI_DEPLOYMENT_PLATFORM", "cloudflare");

    const request = new Request("https://example.com", {
      headers: {
        "cf-connecting-ip": "192.0.2.10",
        "x-forwarded-for": "192.0.2.20",
      },
    });

    expect(getAIClientIdentifier(request)).toBe("192.0.2.10");
  });

  it("accepts a valid IPv6 address", () => {
    vi.stubEnv("AI_DEPLOYMENT_PLATFORM", "cloudflare");

    const request = new Request("https://example.com", {
      headers: {
        "cf-connecting-ip": "2001:db8::1",
      },
    });

    expect(getAIClientIdentifier(request)).toBe("2001:db8::1");
  });

  it("rejects invalid addresses", () => {
    vi.stubEnv("AI_DEPLOYMENT_PLATFORM", "cloudflare");

    const request = new Request("https://example.com", {
      headers: {
        "cf-connecting-ip": "invalid-address",
      },
    });

    expect(getAIClientIdentifier(request)).toBeNull();
  });

  it("does not trust forwarded headers as fallback", () => {
    vi.stubEnv("AI_DEPLOYMENT_PLATFORM", "cloudflare");

    const request = new Request("https://example.com", {
      headers: {
        "x-forwarded-for": "192.0.2.10",
      },
    });

    expect(getAIClientIdentifier(request)).toBeNull();
  });

  it("does not activate without deployment configuration", () => {
    vi.stubEnv("AI_DEPLOYMENT_PLATFORM", "");
    vi.stubEnv("VERCEL", "");

    const request = new Request("https://example.com", {
      headers: {
        "cf-connecting-ip": "192.0.2.10",
      },
    });

    expect(getAIClientIdentifier(request)).toBeNull();
  });
});
