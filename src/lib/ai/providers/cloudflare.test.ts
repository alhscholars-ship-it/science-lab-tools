import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  generateWithCloudAI,
} from "./cloud";

describe("Cloudflare AI provider", () => {
  const mockFetch = vi.fn();

  const quotaAllowed = () =>
    Response.json({ result: 1 });

  beforeEach(() => {
    mockFetch.mockReset();

    vi.stubGlobal("fetch", mockFetch);
    vi.stubEnv("AI_CLOUD_PROVIDER", "cloudflare");
    vi.stubEnv("AI_CLOUDFLARE_ENABLED", "1");
    vi.stubEnv("CLOUDFLARE_ACCOUNT_ID", "a".repeat(32));
    vi.stubEnv("CLOUDFLARE_AI_API_TOKEN", "test-token");
    vi.stubEnv(
      "CLOUDFLARE_AI_MODEL",
      "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    );
    vi.stubEnv(
      "UPSTASH_REDIS_REST_URL",
      "https://redis.example.test",
    );
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "test-redis");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("blocks inference until explicitly enabled", async () => {
    vi.stubEnv("AI_CLOUDFLARE_ENABLED", "0");

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 503 });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("blocks oversized prompts before network access", async () => {
    await expect(generateWithCloudAI("x".repeat(16001)))
      .rejects.toMatchObject({ status: 413 });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("rejects an unapproved model", async () => {
    vi.stubEnv("CLOUDFLARE_AI_MODEL", "invalid-model");

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 503 });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("rejects missing credentials", async () => {
    vi.stubEnv("CLOUDFLARE_AI_API_TOKEN", "");

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 503 });

    expect(mockFetch).not.toHaveBeenCalled();
  });

  it("blocks inference when the quota is exhausted", async () => {
    mockFetch.mockResolvedValueOnce(
      Response.json({ result: 0 }),
    );

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 429 });

    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it("fails closed on quota service failure", async () => {
    mockFetch.mockRejectedValueOnce(
      new Error("Storage unavailable"),
    );

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 503 });

    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it("reserves quota before inference and limits output", async () => {
    mockFetch
      .mockResolvedValueOnce(quotaAllowed())
      .mockResolvedValueOnce(
        Response.json({
          success: true,
          result: { response: "Force equals mass times acceleration." },
        }),
      );

    const answer = await generateWithCloudAI("Define force");

    expect(answer).toBe(
      "Force equals mass times acceleration.",
    );

    expect(mockFetch).toHaveBeenCalledTimes(2);

    const quotaUrl = String(mockFetch.mock.calls[0][0]);

    expect(quotaUrl).toContain("cloudflare");
    expect(quotaUrl).toContain("/20/4/");

    const [url, options] = mockFetch.mock.calls[1];

    expect(url).toContain("https://api.cloudflare.com/");
    expect(JSON.parse(options.body).max_tokens).toBe(400);
    expect(JSON.parse(options.body).stream).toBe(false);
  });

  it("does not retry or fall back to paid providers", async () => {
    vi.stubEnv("OPENAI_API_KEY", "mock");
    vi.stubEnv("GEMINI_API_KEY", "mock");

    mockFetch
      .mockResolvedValueOnce(quotaAllowed())
      .mockRejectedValueOnce(new Error("Network error"));

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 503 });

    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it("rejects an empty result", async () => {
    mockFetch
      .mockResolvedValueOnce(quotaAllowed())
      .mockResolvedValueOnce(
        Response.json({
          success: true,
          result: { response: " " },
        }),
      );

    await expect(generateWithCloudAI("Hello"))
      .rejects.toMatchObject({ status: 502 });
  });
});
