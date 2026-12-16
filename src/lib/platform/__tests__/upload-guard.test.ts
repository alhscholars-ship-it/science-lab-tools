import { describe, expect, it } from "vitest";
import { validateUploadMetadata } from "../upload-guard";

describe("validateUploadMetadata", () => {
  it("accepts valid CSV dataset metadata within size limits", () => {
    const res = validateUploadMetadata({
      fileName: "pendulum-trials.csv",
      sizeBytes: 2048,
    });
    expect(res.ok).toBe(true);
    expect(res.normalizedExtension).toBe(".csv");
    expect(res.errors).toHaveLength(0);
  });

  it("rejects path traversal, disallowed extensions, and oversized or empty files", () => {
    const res = validateUploadMetadata({
      fileName: "../etc/passwd.exe",
      sizeBytes: 0,
      maxBytes: 1024,
    });
    expect(res.ok).toBe(false);
    expect(res.errors.length).toBeGreaterThanOrEqual(3);
  });
});
