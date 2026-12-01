import { checkAIRateLimit } from "./rate-limit";

export type AIGuardResult =
  | { allowed: true }
  | {
      allowed: false;
      status: 429 | 503;
      error: string;
      retryAfter?: number;
    };

export async function guardAIRequest(
  clientIdentifier: string | null,
): Promise<AIGuardResult> {
  const isProduction =
    process.env.NODE_ENV === "production";

  if (
    !isProduction &&
    process.env.AI_RATE_LIMIT_MODE === "off"
  ) {
    return { allowed: true };
  }

  if (!clientIdentifier) {
    return {
      allowed: false,
      status: 503,
      error: "Unable to verify request origin.",
    };
  }

  try {
    const result = await checkAIRateLimit(
      clientIdentifier,
    );

    if (!result.allowed) {
      return {
        allowed: false,
        status: 429,
        error: "Too many AI requests. Please try again later.",
        retryAfter: result.retryAfter,
      };
    }

    return { allowed: true };
  } catch (error) {
    const knownErrors = new Set([
      "AI rate-limit secret is not configured",
      "AI rate-limit storage is not configured",
      "AI rate-limit storage unavailable",
      "Invalid rate-limit storage response",
      "Invalid rate-limit counter",
    ]);

    const category =
      error instanceof Error
        ? knownErrors.has(error.message)
          ? error.message
          : error.name === "TimeoutError"
            ? "REDIS_TIMEOUT"
            : error.name === "AbortError"
              ? "REDIS_ABORTED"
              : error.name === "TypeError"
                ? "REDIS_REQUEST_FAILED"
                : "UNCLASSIFIED_ERROR"
        : "UNKNOWN_ERROR";

    console.error("[AI_RATE_LIMIT_FAILURE]", {
      category,
      redisUrlConfigured:
        Boolean(process.env.UPSTASH_REDIS_REST_URL),
      redisTokenConfigured:
        Boolean(process.env.UPSTASH_REDIS_REST_TOKEN),
      rateLimitSecretValid:
        (process.env.AI_RATE_LIMIT_SECRET?.length ?? 0) >= 32,
      vercelRuntime: process.env.VERCEL === "1",
    });

    return {
      allowed: false,
      status: 503,
      error: "AI service temporarily unavailable.",
    };
  }
}
