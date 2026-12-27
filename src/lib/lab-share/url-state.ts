export interface ShareableLabState {
  v: 1;
  title: string;
  xLabel: string;
  yLabel: string;
  rawData: string;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  const base64 =
    typeof btoa === "function"
      ? btoa(binary)
      : Buffer.from(bytes).toString("base64");
  return base64.replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function base64UrlToBytes(input: string): Uint8Array {
  const padded = input.replaceAll("-", "+").replaceAll("_", "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const base64 = padded + "=".repeat(padLen);

  if (typeof atob === "function") {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(base64, "base64"));
}

export function encodeLabState(state: ShareableLabState): string {
  const json = JSON.stringify(state);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

export function decodeLabState(encoded: string): ShareableLabState | null {
  try {
    if (!encoded || encoded.length > 16000) return null;
    const bytes = base64UrlToBytes(encoded);
    const json = new TextDecoder().decode(bytes);
    const parsed: unknown = JSON.parse(json);

    if (typeof parsed !== "object" || parsed === null) return null;
    const obj = parsed as Record<string, unknown>;
    if (
      obj.v !== 1 ||
      typeof obj.title !== "string" ||
      typeof obj.xLabel !== "string" ||
      typeof obj.yLabel !== "string" ||
      typeof obj.rawData !== "string"
    ) {
      return null;
    }
    return {
      v: 1,
      title: obj.title.slice(0, 120),
      xLabel: obj.xLabel.slice(0, 60),
      yLabel: obj.yLabel.slice(0, 60),
      rawData: obj.rawData.slice(0, 8000),
    };
  } catch {
    return null;
  }
}

export function buildShareableLabUrl(baseUrl: string, state: ShareableLabState): string {
  const token = encodeLabState(state);
  const url = new URL(baseUrl);
  url.searchParams.set("labState", token);
  return url.toString();
}
