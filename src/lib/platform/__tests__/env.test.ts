import { describe, expect, it } from "vitest";
import { getPlatformEnvStatus } from "../env";

describe("getPlatformEnvStatus", () => {
  it("returns default siteUrl and false flags when optional env vars are missing", () => {
    const status = getPlatformEnvStatus({});
    expect(status.siteUrl).toBe("https://sciencecalchub.com");
    expect(status.hasDatabaseUrl).toBe(false);
    expect(status.hasRedisConfig).toBe(false);
  });

  it("detects DATABASE_URL and UPSTASH Redis credentials without exposing secrets", () => {
    const status = getPlatformEnvStatus({
      NEXT_PUBLIC_SITE_URL: "https://sciencecalchub.com/",
      DATABASE_URL: "postgres://user:pass@localhost:5432/sciencecalchub",
      UPSTASH_REDIS_REST_URL: "https://example.upstash.io",
      UPSTASH_REDIS_REST_TOKEN: "secret-token",
      NODE_ENV: "production",
    });

    expect(status.siteUrl).toBe("https://sciencecalchub.com/");
    expect(status.hasDatabaseUrl).toBe(true);
    expect(status.hasRedisConfig).toBe(true);
    expect(status.nodeEnv).toBe("production");
  });
});
