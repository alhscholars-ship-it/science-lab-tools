export interface PlatformEnvStatus {
  siteUrl: string;
  hasDatabaseUrl: boolean;
  hasRedisConfig: boolean;
  nodeEnv: string;
  runtime: string;
}

export function getPlatformEnvStatus(
  env: Record<string, string | undefined> = process.env
): PlatformEnvStatus {
  const siteUrl = (env.NEXT_PUBLIC_SITE_URL || "https://sciencecalchub.com").trim();
  const hasDatabaseUrl = Boolean(env.DATABASE_URL && env.DATABASE_URL.trim().length > 0);
  const hasRedisConfig = Boolean(
    (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) ||
      (env.REDIS_URL && env.REDIS_URL.trim().length > 0)
  );

  return {
    siteUrl,
    hasDatabaseUrl,
    hasRedisConfig,
    nodeEnv: env.NODE_ENV || "development",
    runtime: env.VERCEL ? "vercel" : "standalone-or-local",
  };
}
