export type WorksheetTopic = "pendulum" | "projectile" | "titration" | "ohms-law";
export type WorksheetDifficulty = "easy" | "medium" | "hard";

export interface WorksheetQuestion {
  id: number;
  prompt: string;
  unit: string;
  answer: string;
  derivation: string[];
}

export interface GeneratedWorksheet {
  title: string;
  topic: WorksheetTopic;
  difficulty: WorksheetDifficulty;
  generatedAtIso: string;
  questions: WorksheetQuestion[];
}

function roundSig(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return "0";
  return Number(value.toPrecision(digits)).toString();
}

export function generateWorksheet(
  topic: WorksheetTopic,
  difficulty: WorksheetDifficulty,
  count = 5,
  seed = 101,
): GeneratedWorksheet {
  const safeCount = Math.max(1, Math.min(12, Math.floor(count)));
  const multiplier = difficulty === "easy" ? 1 : difficulty === "medium" ? 1.5 : 2.2;
  const g = 9.81;

  const questions: WorksheetQuestion[] = [];

  for (let i = 0; i < safeCount; i++) {
    const idx = i + 1;
    const variant = ((seed + i * 7) % 5) + 1;

    if (topic === "pendulum") {
      const lengthM = Number((0.6 + variant * 0.25 * (difficulty === "hard" ? 1.2 : 1)).toFixed(2));
      const period = 2 * Math.PI * Math.sqrt(lengthM / g);
      const angleDeg = difficulty === "hard" ? 28 + variant * 4 : 10 + variant * 2;
      const massKg = Number((0.5 * multiplier + variant * 0.2).toFixed(2));
      const pe = massKg * g * lengthM * (1 - Math.cos((angleDeg * Math.PI) / 180));

      questions.push({
        id: idx,
        prompt:
          difficulty === "easy"
            ? `Calculate the small-angle period T of a simple pendulum of length L = ${lengthM} m (g = 9.81 m/s²).`
            : `A pendulum has L = ${lengthM} m, mass m = ${massKg} kg, and initial angle θ₀ = ${angleDeg}°. Find its small-angle period T and maximum gravitational potential energy U_max.`,
        unit: difficulty === "easy" ? "s" : "s; J",
        answer:
          difficulty === "easy"
            ? `T = ${roundSig(period)} s`
            : `T = ${roundSig(period)} s, U_max = ${roundSig(pe)} J`,
        derivation:
          difficulty === "easy"
            ? [
                "T = 2π √(L / g)",
                `T = 2π × √(${lengthM} / 9.81) = ${roundSig(period, 4)} s`,
              ]
            : [
                "T = 2π √(L / g)",
                `T = 2π × √(${lengthM} / 9.81) = ${roundSig(period, 4)} s`,
                "U_max = m · g · L · (1 - cos θ₀)",
                `U_max = ${massKg} × 9.81 × ${lengthM} × (1 - cos ${angleDeg}°) = ${roundSig(pe, 4)} J`,
              ],
      });
    } else if (topic === "projectile") {
      const speed = Number((14 + variant * 4 * multiplier).toFixed(1));
      const angle = 30 + ((variant * 5) % 35);
      const rad = (angle * Math.PI) / 180;
      const range = (speed * speed * Math.sin(2 * rad)) / g;
      const hMax = (speed * speed * Math.sin(rad) * Math.sin(rad)) / (2 * g);

      questions.push({
        id: idx,
        prompt: `A projectile is launched on level ground at v₀ = ${speed} m/s and angle ${angle}° (neglect air drag, g = 9.81 m/s²). Compute horizontal range R and peak height H.`,
        unit: "m",
        answer: `R = ${roundSig(range)} m, H = ${roundSig(hMax)} m`,
        derivation: [
          "R = (v₀² · sin(2θ)) / g",
          `R = (${speed}² · sin(${2 * angle}°)) / 9.81 = ${roundSig(range, 4)} m`,
          "H = (v₀² · sin²θ) / (2g)",
          `H = ${roundSig(hMax, 4)} m`,
        ],
      });
    } else if (topic === "titration") {
      const acidM = Number((0.08 + variant * 0.02).toFixed(3));
      const acidMl = 25;
      const baseM = Number((0.1 * (difficulty === "hard" ? 1.25 : 1)).toFixed(3));
      const eqMl = (acidM * acidMl) / baseM;

      questions.push({
        id: idx,
        prompt: `Titrate ${acidMl} mL of ${acidM} M HCl with ${baseM} M NaOH. What volume of NaOH is required to reach the equivalence point?`,
        unit: "mL",
        answer: `${roundSig(eqMl)} mL`,
        derivation: [
          "At equivalence: n(acid) = n(base) => M_a · V_a = M_b · V_b",
          `V_b = (${acidM} × ${acidMl}) / ${baseM} = ${roundSig(eqMl, 4)} mL`,
        ],
      });
    } else {
      const r1 = 4 + variant * 2;
      const r2 = 6 + variant * 3;
      const v = Number((9 + variant * 3 * (difficulty === "easy" ? 0.5 : 1)).toFixed(1));
      const mode = difficulty === "hard" ? "parallel" : "series";
      const req = mode === "series" ? r1 + r2 : (r1 * r2) / (r1 + r2);
      const current = v / req;

      questions.push({
        id: idx,
        prompt: `A ${v} V source powers R₁ = ${r1} Ω and R₂ = ${r2} Ω in ${mode}. Calculate equivalent resistance R_eq and total current I.`,
        unit: "Ω; A",
        answer: `R_eq = ${roundSig(req)} Ω, I = ${roundSig(current)} A`,
        derivation:
          mode === "series"
            ? [`R_eq = R₁ + R₂ = ${r1} + ${r2} = ${req} Ω`, `I = V / R_eq = ${v} / ${req} = ${roundSig(current, 4)} A`]
            : [
                `R_eq = (R₁ · R₂) / (R₁ + R₂) = ${roundSig(req, 4)} Ω`,
                `I = V / R_eq = ${v} / ${roundSig(req, 4)} = ${roundSig(current, 4)} A`,
              ],
      });
    }
  }

  const labelMap: Record<WorksheetTopic, string> = {
    pendulum: "Simple Pendulum & SHM",
    projectile: "Projectile Kinematics",
    titration: "Acid-Base Titration Stoichiometry",
    "ohms-law": "Ohm's Law & DC Circuits",
  };

  return {
    title: `ALH Science Hub — ${labelMap[topic]} Worksheet`,
    topic,
    difficulty,
    generatedAtIso: new Date().toISOString().slice(0, 10),
    questions,
  };
}

export function buildPrintableWorksheetHtml(
  sheet: GeneratedWorksheet,
  mode: "student" | "teacher",
  schoolName?: string,
): string {
  const heading =
    mode === "student"
      ? `${sheet.title} (Student Sheet — A4)`
      : `${sheet.title} (Teacher Answer Key & Derivations)`;

  const itemsHtml = sheet.questions
    .map((q) => {
      const keyBlock =
        mode === "teacher"
          ? `<div style="margin-top:8px;padding:8px 10px;background:#f8fafc;border-left:3px solid #0284c7;font-size:12px;">
               <strong>Answer:</strong> ${escapeHtml(q.answer)}<br/>
               <strong>Derivation:</strong> ${escapeHtml(q.derivation.join(" → "))}
             </div>`
          : `<div style="margin-top:14px;border-bottom:1px dashed #94a3b8;height:28px;"></div>`;

      return `<li style="margin-bottom:16px;">
        <div><strong>Q${q.id}.</strong> ${escapeHtml(q.prompt)} <span style="color:#64748b;">[${escapeHtml(q.unit)}]</span></div>
        ${keyBlock}
      </li>`;
    })
    .join("\n");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(heading)}</title>
  <style>
    @page { size: A4; margin: 18mm; }
    body { font-family: Arial, sans-serif; color: #0f172a; line-height: 1.5; }
    header { border-bottom: 2px solid #0f172a; padding-bottom: 10px; margin-bottom: 18px; }
    .meta { font-size: 12px; color: #475569; }
    ol { padding-left: 20px; }
  </style>
</head>
<body>
  <header>
    ${schoolName?.trim() ? `<div style="font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:#0369a1;margin-bottom:4px;">${escapeHtml(schoolName.trim())}</div>` : ""}
    <h1 style="margin:0;font-size:20px;">${escapeHtml(heading)}</h1>
    <div class="meta">Difficulty: ${escapeHtml(sheet.difficulty.toUpperCase())} · Date: ${escapeHtml(sheet.generatedAtIso)} · sciencecalchub.com</div>
    ${mode === "student" ? `<div class="meta" style="margin-top:6px;">Name: _______________________ &nbsp;&nbsp; Roll / ID: _____________ &nbsp;&nbsp; Score: _____ / ${sheet.questions.length}</div>` : ""}
  </header>
  <ol>${itemsHtml}</ol>
</body>
</html>`;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
