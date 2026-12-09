import {
  type ChatTurn,
  type SectionResponse,
  countAssistantExamplesShown,
  getLastAssistantContent,
  isAnotherExampleRequest,
  isSingleExampleRequest,
  isFollowUpDetailRequest,
} from "./conversation-memory";

type MathTopic = {
  marker: RegExp;
  keywords: RegExp;
  title: string;
  formula: string | null;
  en1: string;
  ur1: string;
  en2: string;
  ur2: string;
};

const TOPICS: MathTopic[] = [
  {
    marker: /Cramer's Rule/i,
    keywords: /\b(cramer|carmer)\b/i,
    title: "Math Expert: Cramer's Rule (2x2)",
    formula: "x = Dx / D, y = Dy / D (D != 0)",
    en1: "Cramer's Rule solves system a1x + b1y = c1, a2x + b2y = c2: D = a1b2 - b1a2, Dx = c1b2 - b1c2, Dy = a1c2 - c1a2. Example 1: 2x + 3y = 7, 4x - y = 7 => D = -14, Dx = -28, Dy = -14 => x = 2, y = 1.",
    ur1: "Cramer's Rule se system a1x + b1y = c1, a2x + b2y = c2: D = a1b2 - b1a2, Dx = c1b2 - b1c2, Dy = a1c2 - c1a2. Misaal 1: 2x + 3y = 7, 4x - y = 7 => D = -14, Dx = -28, Dy = -14 => x = −28 / −14 = 2 aur y = −14 / −14 = 1.",
    en2: "Example 2: 3x + 2y = 16, 5x - 3y = 14 => D = -19, Dx = -76, Dy = -38 => x = 4, y = 2.",
    ur2: "Misaal 2: 3x + 2y = 16, 5x - 3y = 14 => D = -19, Dx = -76, Dy = -38 => x = 4, y = 2.",
  },
  {
    marker: /Quadratic Equation/i,
    keywords: /\b(quadratic|dwighat|murabba|discriminant)\b/i,
    title: "Math Expert: Quadratic Equations",
    formula: "x = (-b +- sqrt(b^2 - 4ac)) / (2a)",
    en1: "For ax^2 + bx + c = 0 (a != 0), discriminant = b^2 - 4ac. Example 1: 2x^2 - 7x + 3 = 0 => disc = 25 => x = 3 or 0.5.",
    ur1: "ax^2 + bx + c = 0 (a != 0) mein discriminant = b^2 - 4ac. Misaal 1: 2x^2 - 7x + 3 = 0 => disc = 25 => x = 3 ya 0.5.",
    en2: "Example 2: x^2 - 5x + 6 = 0 => (x - 2)(x - 3) = 0 => x = 2 and 3.",
    ur2: "Misaal 2: x^2 - 5x + 6 = 0 => (x - 2)(x - 3) = 0 => x = 2 aur 3.",
  },
  {
    marker: /Matrices & Determinants/i,
    keywords: /\b(matrix|matrices|determinant|inverse|transpose)\b/i,
    title: "Math Expert: Matrices & Determinants",
    formula: "det([[a, b], [c, d]]) = ad - bc",
    en1: "Example 1: det([[4, 3], [2, 2]]) = 8 - 6 = 2; inverse = [[1, -1.5], [-1, 2]].",
    ur1: "Misaal 1: det([[4, 3], [2, 2]]) = 8 - 6 = 2; inverse = [[1, -1.5], [-1, 2]].",
    en2: "Example 2: [[1, 2], [3, 4]] x [[2, 0], [1, 5]] = [[4, 10], [10, 20]].",
    ur2: "Misaal 2: [[1, 2], [3, 4]] x [[2, 0], [1, 5]] = [[4, 10], [10, 20]].",
  },
  {
    marker: /Trigonometry/i,
    keywords: /\b(trigonometry|trignometry|sin|cos|tan|pythagoras|pythagorean)\b/i,
    title: "Math Expert: Trigonometry & Pythagoras",
    formula: "sin^2 + cos^2 = 1, a^2 + b^2 = c^2",
    en1: "sin = Opp/Hyp, cos = Adj/Hyp, tan = Opp/Adj. Example 1: base = 6, height = 8 => hyp = 10.",
    ur1: "sin = Perp/Hyp, cos = Base/Hyp, tan = Perp/Base. Misaal 1: base = 6, height = 8 => hyp = 10.",
    en2: "Example 2: base = 4m at 60 deg => hyp = 8m, height = 6.93m.",
    ur2: "Misaal 2: base = 4m aur 60 deg => hyp = 8m, height = 6.93m.",
  },
  {
    marker: /Calculus/i,
    keywords: /\b(calculus|derivative|differentiation|integral|integration|limit)\b/i,
    title: "Math Expert: Calculus",
    formula: "d/dx(x^n) = n*x^(n-1), int x^n dx = x^(n+1)/(n+1) + C",
    en1: "Example 1: d/dx(4x^3 - 5x^2 + 6x) = 12x^2 - 10x + 6.",
    ur1: "Misaal 1: d/dx(4x^3 - 5x^2 + 6x) = 12x^2 - 10x + 6.",
    en2: "Example 2: integral from 0 to 2 of (3x^2 + 2x) dx = 12.",
    ur2: "Misaal 2: integral from 0 to 2 of (3x^2 + 2x) dx = 12.",
  },
  {
    marker: /Algebra, Sequences, Geometry & Stats/i,
    keywords: /\b(algebra|linear|sequence|series|log|logarithm|geometry|area|volume|probability|mean|median|mode|percentage|percent|lcm|hcf|interest)\b/i,
    title: "Math Expert: Algebra, Sequences, Geometry & Stats",
    formula: "P(E) = Fav/Total, AP: a_n = a + (n-1)d, Area(circle) = pi*r^2",
    en1: "Example 1: 5x - 9 = 3x + 7 => x = 8; 15% of 480 = 72; P(3 red / 8 balls) = 0.375.",
    ur1: "Misaal 1: 5x - 9 = 3x + 7 => x = 8; 480 ka 15% = 72; P(3 red / 8 balls) = 0.375.",
    en2: "Example 2: LCM & HCF of 12, 18 => HCF = 6, LCM = 36; AP 3,7,11... 10th term = 39.",
    ur2: "Misaal 2: 12, 18 ka HCF = 6, LCM = 36; AP 3,7,11... 10th term = 39.",
  },
];

function formatTopic(t: MathTopic, ur: boolean, second: boolean): SectionResponse {
  return {
    introduction: second ? `${t.title} (Example 2)` : t.title,
    explanation: second ? (ur ? t.ur2 : t.en2) : (ur ? t.ur1 : t.en1),
    formula: t.formula,
  };
}

function solve2x2(q: string, ur: boolean): SectionResponse | null {
  const m = [...q.matchAll(/([+-]?\d*\.?\d*)\s*x\s*([+-]\s*\d*\.?\d*)\s*y\s*=\s*([+-]?\d+\.?\d*)/gi)];
  if (m.length < 2) return null;
  const c = (s: string) => {
    const t = s.replace(/\s+/g, "");
    return t === "" || t === "+" ? 1 : t === "-" ? -1 : Number(t);
  };
  const [a1, b1, c1] = [c(m[0][1]), c(m[0][2]), Number(m[0][3])];
  const [a2, b2, c2] = [c(m[1][1]), c(m[1][2]), Number(m[1][3])];
  if ([a1, b1, c1, a2, b2, c2].some(Number.isNaN)) return null;
  const D = a1 * b2 - b1 * a2;
  if (D === 0) return { introduction: "Math Solver: 2x2 System", explanation: "D = 0, unique solution not possible.", formula: "D = 0" };
  const Dx = c1 * b2 - b1 * c2;
  const Dy = a1 * c2 - c1 * a2;
  const x = Number((Dx / D).toFixed(4));
  const y = Number((Dy / D).toFixed(4));
  return {
    introduction: "Math Solver: 2x2 System (Cramer's Rule)",
    explanation: ur ? `D = ${D}, Dx = ${Dx}, Dy = ${Dy} => x = ${x} aur y = ${y}` : `D = ${D}, Dx = ${Dx}, Dy = ${Dy} => x = ${x} and y = ${y}`,
    formula: `x = ${x}, y = ${y}`,
  };
}

function solveQuad(q: string, ur: boolean): SectionResponse | null {
  const m = q.match(/([+-]?\d*\.?\d*)\s*x\s*(?:\^2|²)\s*([+-]\s*\d*\.?\d*)\s*x\s*([+-]\s*\d+\.?\d*)\s*=\s*0/i);
  if (!m) return null;
  const c = (s: string) => {
    const t = s.replace(/\s+/g, "");
    return t === "" || t === "+" ? 1 : t === "-" ? -1 : Number(t);
  };
  const a = c(m[1]), b = c(m[2]), d0 = Number(m[3].replace(/\s+/g, ""));
  if (!a || [a, b, d0].some(Number.isNaN)) return null;
  const disc = b * b - 4 * a * d0;
  if (disc < 0) {
    const r = Number((-b / (2 * a)).toFixed(4)), im = Number((Math.sqrt(-disc) / (2 * a)).toFixed(4));
    return { introduction: "Math Solver: Quadratic", explanation: `disc = ${disc} => x = ${r} +- ${im}i`, formula: `x = ${r} +- ${im}i` };
  }
  const r1 = Number(((-b + Math.sqrt(disc)) / (2 * a)).toFixed(4));
  const r2 = Number(((-b - Math.sqrt(disc)) / (2 * a)).toFixed(4));
  return { introduction: "Math Solver: Quadratic", explanation: ur ? `disc = ${disc} => x1 = ${r1}, x2 = ${r2}` : `disc = ${disc} => x1 = ${r1}, x2 = ${r2}`, formula: `x1 = ${r1}, x2 = ${r2}` };
}

function solveArith(q: string): SectionResponse | null {
  const pct = q.match(/(\d+\.?\d*)\s*%\s*(?:of|ka|ki|ke)\s*(\d+\.?\d*)/i);
  if (pct) {
    const val = Number(((Number(pct[1]) / 100) * Number(pct[2])).toFixed(4));
    return { introduction: "Math Solver: Percentage", explanation: `${pct[1]}% of ${pct[2]} = ${val}`, formula: `${val}` };
  }
  const clean = q.toLowerCase().replace(/\b(what is|calculate|solve|evaluate|find|hal karo|btao|batao)\b/g, "").replace(/[?=]/g, "").replace(/\^/g, "**").trim();
  if (/^[\d\s+\-*/().*]+$/.test(clean) && /[+\-*/]/.test(clean) && /\d/.test(clean)) {
    try {
      const out = Function(`"use strict"; return (${clean});`)();
      if (typeof out === "number" && Number.isFinite(out)) {
        const rounded = Number(out.toFixed(6));
        return { introduction: "Math Solver: Calculation", explanation: `${clean} = ${rounded}`, formula: `${rounded}` };
      }
    } catch { return null; }
  }
  return null;
}

export function handleMathSection(q: string, ur: boolean, conv: ChatTurn[] = []): SectionResponse | null {
  const s2 = solve2x2(q, ur); if (s2) return s2;
  const sq = solveQuad(q, ur); if (sq) return sq;
  const sa = solveArith(q); if (sa) return sa;
  const last = getLastAssistantContent(conv);
  if (isAnotherExampleRequest(q) || isSingleExampleRequest(q)) {
    for (const t of TOPICS) {
      if (t.marker.test(last)) return formatTopic(t, ur, isAnotherExampleRequest(q) || countAssistantExamplesShown(conv, t.marker) >= 1);
    }
    if (/\b(math|maths|mathematics|riazi)\b/i.test(last)) return formatTopic(TOPICS[0], ur, false);
  }
  const low = q.toLowerCase();
  for (const t of TOPICS) {
    if (t.keywords.test(low)) return formatTopic(t, ur, isAnotherExampleRequest(q));
  }
  if (isFollowUpDetailRequest(q) && /\b(farmula|formula|formulas)\b/i.test(low) && /\b(math|maths|mathematics|riazi|algebra|geometry|trigonometry|calculus|quadratic|cramer)\b/i.test(last)) {
    return {
      introduction: "Math Expert: Key Mathematics Formulas",
      explanation: ur
        ? "Mathematics ke chand mashhoor aur buniyadi formulas:\n1. Quadratic Formula: x = (-b +- sqrt(b^2 - 4ac)) / (2a)  (Misaal: x^2 - 5x + 6 = 0 => x = 2, 3)\n2. Pythagoras Theorem: a^2 + b^2 = c^2  (Misaal: base = 3, height = 4 => hypotenuse = 5)\n3. Circle Area & Circumference: Area = pi * r^2, C = 2 * pi * r\n4. Trigonometry Identity: sin^2(x) + cos^2(x) = 1\n5. Power Rule (Derivative): d/dx(x^n) = n * x^(n-1)\n6. Probability: P(E) = Favorable Outcomes / Total Outcomes\nKisi bhi formula par misaal hal karwani ho to us ka naam likhein."
        : "Core formulas across Mathematics:\n1. Quadratic Formula: x = (-b +- sqrt(b^2 - 4ac)) / (2a)  (Example: x^2 - 5x + 6 = 0 => x = 2, 3)\n2. Pythagorean Theorem: a^2 + b^2 = c^2  (Example: base = 3, height = 4 => hypotenuse = 5)\n3. Circle Area & Circumference: Area = pi * r^2, C = 2 * pi * r\n4. Trigonometric Identity: sin^2(x) + cos^2(x) = 1\n5. Derivative Power Rule: d/dx(x^n) = n * x^(n-1)\n6. Probability: P(E) = Favorable Outcomes / Total Outcomes\nName any formula to see a worked example.",
      formula: "x = (-b +- sqrt(b^2 - 4ac)) / (2a),  a^2 + b^2 = c^2",
    };
  }

  if (isFollowUpDetailRequest(q) && /\b(math|maths|mathematics|riazi)\b/i.test(last)) {
    return {
      introduction: "Math Expert: Branches & Applications of Mathematics",
      explanation: ur
        ? "Mathematics ke 6 buniyadi hissay hain:\n1. Arithmetic: Numbers, percentages, ratio, LCM/HCF, aur rozmarra hisab-kitab.\n2. Algebra: Equations, variables (x, y), polynomials, aur Cramer's Rule / Quadratic Equations.\n3. Geometry & Trigonometry: Shapes, angles, triangles, area, volume, aur sin/cos/tan.\n4. Matrices & Linear Algebra: Data tables, determinants, aur computer graphics/AI.\n5. Calculus: Derivatives (change ki sharah) aur Integrals (area aur accumulation).\n6. Probability & Statistics: Data analysis, averages, aur imkanat (predictions).\nKisi bhi branch ka naam likhein to main misaal ke saath samjha doon ga."
        : "Mathematics is organized into 6 core branches:\n1. Arithmetic: Numbers, percentages, ratios, LCM/HCF, and everyday calculations.\n2. Algebra: Equations, variables, polynomials, Cramer's Rule, and Quadratic Equations.\n3. Geometry & Trigonometry: Shapes, angles, triangles, area, volume, and sin/cos/tan.\n4. Matrices & Linear Algebra: Determinants, transformations, and AI/engineering systems.\n5. Calculus: Derivatives (rates of change) and Integrals (area and accumulation).\n6. Probability & Statistics: Data modeling, averages, and forecasting.\nName any branch for formulas and worked examples.",
      formula: null,
    };
  }

  if (/\b(math|maths|mathematics|riazi)\b/.test(low)) {
    return {
      introduction: "Math Expert: What is Mathematics?",
      explanation: ur
        ? "Mathematics (Riazi) numbers, shapes, patterns, structures, aur logical relations ka ilm hai. Yeh science, engineering, finance, computer programming, aur rozmarra hisab-kitab ki buniyadi zuban hai—jis mein Arithmetic, Algebra, Geometry, Trigonometry, Matrices, Calculus, aur Statistics shamil hain. Aap kisi bhi topic ki misaal pooch sakte hain ya seedhi equation hal karwa sakte hain."
        : "Mathematics is the science of numbers, quantities, shapes, patterns, and logical relationships. It forms the foundation of physics, engineering, finance, computer science, and everyday problem-solving—spanning Arithmetic, Algebra, Geometry, Trigonometry, Matrices, Calculus, and Statistics. Ask about any branch or paste an equation to solve.",
      formula: null,
    };
  }
  return null;
}
