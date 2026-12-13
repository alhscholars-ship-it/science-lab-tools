/**
 * Normalize common educational math notation for plain-text
 * rendering. Unknown or complex LaTeX is preserved rather
 * than silently changing its mathematical meaning.
 */
const symbols: Record<string, string> = {
  alpha: "α",
  beta: "β",
  gamma: "γ",
  delta: "δ",
  Delta: "Δ",
  theta: "θ",
  lambda: "λ",
  mu: "μ",
  rho: "ρ",
  sigma: "σ",
  omega: "ω",
  pi: "π",
  times: "×",
  cdot: "·",
  div: "÷",
  pm: "±",
  leq: "≤",
  geq: "≥",
  neq: "≠",
  approx: "≈",
  infty: "∞",
  rightarrow: "→",
};

const superscripts: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "-": "⁻",
  "+": "⁺",
};

function normalizeMath(expression: string): string | null {
  let value = expression.trim();

  // Avoid interpreting unsupported structured LaTeX.
  value = value.replace(
    /\\frac\s*\{([^{}\\]+)\}\s*\{([^{}\\]+)\}/g,
    "($1) / ($2)",
  );

  value = value.replace(
    /\\(?:text|mathrm)\{([^{}\\]+)\}/g,
    "$1",
  );

  value = value.replace(
    /\\([a-zA-Z]+)\b/g,
    (original, command: string) =>
      symbols[command] ?? original,
  );

  value = value.replace(
    /\^\{([+-]?\d+)\}|\^([+-]?\d)/g,
    (_, grouped: string | undefined, single: string | undefined) =>
      (grouped ?? single ?? "")
        .split("")
        .map((character) => superscripts[character] ?? character)
        .join(""),
  );

  if (/[\\{}]/.test(value)) {
    return null;
  }

  return value;
}

export function normalizeAnswerMath(text: string): string {
  return text.replace(
    /\\\[([\s\S]*?)\\\]|\\\((.*?)\\\)|\$\$([\s\S]*?)\$\$|(?<![\w$\\])\$(?![\d\s$])([^$\n]+?)\$(?![\w$])/g,
    (
      original,
      bracket: string | undefined,
      parenthesis: string | undefined,
      display: string | undefined,
      inline: string | undefined,
    ) => {
      const expression =
        bracket ?? parenthesis ?? display ?? inline ?? "";

      return normalizeMath(expression) ?? original;
    },
  );
}

/**
 * The structured introduction already supplies the topic.
 * Remove only a redundant, clearly identifiable leading
 * topic line; retain the substantive explanation.
 */
export function formatAnswerExplanation(
  text: string,
  hasStructuredTopic: boolean,
): string {
  let result = text;

  if (hasStructuredTopic) {
    result = result.replace(
      /^(?:\s*(?:\*\*)?Topic:(?:\*\*)?[ \t]*[^\r\n]{1,120}\r?\n)+/i,
      "",
    );

    // Also support an inline heading separated by two spaces.
    result = result.replace(
      /^\s*(?:\*\*)?Topic:(?:\*\*)?[ \t]*[^\r\n]{1,100}?[ \t]{2,}(?=\S)/i,
      "",
    );
  }

  return normalizeAnswerMath(result.trim());
}
