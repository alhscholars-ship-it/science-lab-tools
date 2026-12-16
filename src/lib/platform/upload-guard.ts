export interface UploadValidationInput {
  fileName: string;
  sizeBytes: number;
  allowedExtensions?: string[];
  maxBytes?: number;
}

export interface UploadValidationResult {
  ok: boolean;
  normalizedExtension: string;
  errors: string[];
}

const DEFAULT_ALLOWED_EXTENSIONS = [".csv", ".tsv", ".txt", ".json"];
const DEFAULT_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateUploadMetadata(
  input: UploadValidationInput
): UploadValidationResult {
  const errors: string[] = [];
  const trimmedName = (input.fileName || "").trim();
  const allowed = (input.allowedExtensions ?? DEFAULT_ALLOWED_EXTENSIONS).map(
    (ext) => ext.toLowerCase()
  );
  const maxBytes = input.maxBytes ?? DEFAULT_MAX_BYTES;

  if (!trimmedName) {
    errors.push("File name is required.");
  }
  if (trimmedName.includes("..") || trimmedName.includes("/") || trimmedName.includes("\\")) {
    errors.push("File name must not contain path traversal or directory separators.");
  }

  const lastDot = trimmedName.lastIndexOf(".");
  const ext = lastDot >= 0 ? trimmedName.slice(lastDot).toLowerCase() : "";

  if (!ext || !allowed.includes(ext)) {
    errors.push(`Unsupported file extension "${ext || "none"}". Allowed: ${allowed.join(", ")}.`);
  }

  if (typeof input.sizeBytes !== "number" || !Number.isFinite(input.sizeBytes) || input.sizeBytes <= 0) {
    errors.push("File size must be a positive finite byte count.");
  } else if (input.sizeBytes > maxBytes) {
    errors.push(`File size (${input.sizeBytes} bytes) exceeds maximum allowed (${maxBytes} bytes).`);
  }

  return {
    ok: errors.length === 0,
    normalizedExtension: ext,
    errors,
  };
}
