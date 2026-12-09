export type ExtractedValue = {
  value: number;
  unit: string;
};

function normalizeUnit(rawUnit: string): string {
  const trimmed = rawUnit.trim();
  const lower = trimmed.toLowerCase();
  if (lower === "m/s2") return "m/s2";
  if (lower === "m/s²") return "m/s²";
  if (lower === "ml") return "mL";
  if (lower === "mol/l" || lower === "molar") return "mol/L";
  if (lower === "°c" || lower === "c") return "°C";
  if (lower === "k") return "K";
  return trimmed;
}

export function extractValues(
  question: string,
): ExtractedValue[] {
  const unitPattern =
    "m\\/s²|m\\/s2|m\\/s|mol\\/l|kg|ml|°c|g|m|s|l|mol|c|k|n|j";
  const matches = question.match(
    new RegExp(`(-?\\d+(?:\\.\\d+)?)\\s*(?:${unitPattern})(?=$|[^\\p{L}\\p{N}²])`, "giu"),
  );

  if (!matches) {
    return [];
  }

  return matches.map((item) => {
    const parsed = item.trim().match(
      new RegExp(`^(-?\\d+(?:\\.\\d+)?)\\s*(${unitPattern})$`, "i"),
    );

    if (!parsed) {
      throw new Error("Unexpected science value format.");
    }

    return {
      value: Number(parsed[1]),
      unit: normalizeUnit(parsed[2]),
    };
  });
}

export function extractNormalizedValues(
  question: string,
): ExtractedValue[] {
  return extractValues(question).map((entry) => ({
    value: entry.value,
    unit: entry.unit === "m/s2" ? "m/s²" : entry.unit,
  }));
}
