import {
  type ChatTurn,
  type SectionResponse,
  getLastAssistantContent,
  isFollowUpDetailRequest,
} from "./conversation-memory";

export function handleCodingSection(
  q: string,
  ur: boolean,
  conv: ChatTurn[] = [],
): SectionResponse | null {
  const low = q.toLowerCase();
  const last = getLastAssistantContent(conv);

  if (isFollowUpDetailRequest(q) && /\b(coding|programming|python|javascript|typescript|html|css|sql|api)\b/i.test(last)) {
    return {
      introduction: "Coding Engine: Practical Code Example",
      explanation: ur
        ? [
            "Yahan aik practical full-stack function ki misaal hai jo input validate kar ke result calculate karti hai:",
            "```ts",
            "export function calculatePercentage(obtained: number, total: number): string {",
            "  if (total <= 0) return \"Total must be greater than 0\";",
            "  const pct = ((obtained / total) * 100).toFixed(2);",
            "  return `${pct}%`;",
            "}",
            "```",
          ].join("\n")
        : [
            "Here is a practical TypeScript utility demonstrating validation and formatted output:",
            "```ts",
            "export function calculatePercentage(obtained: number, total: number): string {",
            "  if (total <= 0) return \"Total must be greater than 0\";",
            "  const pct = ((obtained / total) * 100).toFixed(2);",
            "  return `${pct}%`;",
            "}",
            "```",
          ].join("\n"),
      formula: null,
    };
  }

  if (/\b(html|css|website|webpage|landing\s+page|frontend)\b/.test(low)) {
    return {
      introduction: "Coding Engine: HTML & CSS Starter",
      explanation: ur
        ? [
            "Yeh aik clean aur responsive HTML + CSS starter template hai:",
            "```html",
            "<!DOCTYPE html>",
            "<html lang=\"en\">",
            "<head>",
            "  <meta charset=\"UTF-8\" />",
            "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
            "  <title>Science & Math Hub</title>",
            "  <style>",
            "    body { font-family: system-ui, sans-serif; margin: 0; background: #0f172a; color: #f8fafc; }",
            "    main { max-width: 720px; margin: 4rem auto; padding: 1.5rem; }",
            "    .card { background: #1e293b; padding: 1.5rem; border-radius: 12px; }",
            "  </style>",
            "</head>",
            "<body>",
            "  <main><div class=\"card\"><h1>Welcome</h1><p>Responsive starter page.</p></div></main>",
            "</body>",
            "</html>",
            "```",
          ].join("\n")
        : [
            "Here is a clean responsive HTML + CSS starter template:",
            "```html",
            "<!DOCTYPE html>",
            "<html lang=\"en\">",
            "<head>",
            "  <meta charset=\"UTF-8\" />",
            "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />",
            "  <title>Science & Math Hub</title>",
            "  <style>",
            "    body { font-family: system-ui, sans-serif; margin: 0; background: #0f172a; color: #f8fafc; }",
            "    main { max-width: 720px; margin: 4rem auto; padding: 1.5rem; }",
            "    .card { background: #1e293b; padding: 1.5rem; border-radius: 12px; }",
            "  </style>",
            "</head>",
            "<body>",
            "  <main><div class=\"card\"><h1>Welcome</h1><p>Responsive starter page.</p></div></main>",
            "</body>",
            "</html>",
            "```",
          ].join("\n"),
      formula: null,
    };
  }

  if (/\b(python|py|pandas|numpy|fastapi|flask)\b/.test(low)) {
    return {
      introduction: "Coding Engine: Python",
      explanation: ur
        ? [
            "Python aik readable aur versatile programming language hai jo data science, AI, automation, aur backend mein use hoti hai:",
            "```python",
            "def solve_linear(a: float, b: float) -> float:",
            "    return -b / a",
            "",
            "print(solve_linear(2, -6))  # 3.0",
            "```",
          ].join("\n")
        : [
            "Python is a high-level language widely used in AI, data analysis, automation, and backend systems:",
            "```python",
            "def solve_linear(a: float, b: float) -> float:",
            "    return -b / a",
            "",
            "print(solve_linear(2, -6))  # 3.0",
            "```",
          ].join("\n"),
      formula: null,
    };
  }

  if (/\b(javascript|typescript|react|nextjs|next\.js|node|sql|git|linux|api|rest\s+api)\b/.test(low)) {
    return {
      introduction: "Coding Engine: Web, TypeScript, SQL & Systems",
      explanation: ur
        ? [
            "TypeScript/JavaScript web aur APIs banata hai, SQL databases query karta hai, aur Git/Linux deployment aur version control sambhaltay hain:",
            "```ts",
            "export function add(a: number, b: number): number {",
            "  return a + b;",
            "}",
            "```",
          ].join("\n")
        : [
            "TypeScript/JavaScript powers web apps and APIs, SQL queries structured databases, and Git/Linux manage source control and servers:",
            "```ts",
            "export function add(a: number, b: number): number {",
            "  return a + b;",
            "}",
            "```",
          ].join("\n"),
      formula: null,
    };
  }

  if (/\b(coding|programming|software\s+development|developer|code\s+kia|coding\s+kia|programming\s+kia)\b/.test(low)) {
    return {
      introduction: "Coding Engine: Software & Programming Overview",
      explanation: ur
        ? "Coding (Programming) computer ko step-by-step instructions dene ka tareeqa hai taake websites, mobile apps, APIs, aur AI systems banaye ja sakein. Aham languages mein Python (AI/automation), JavaScript/TypeScript (Web/Next.js), HTML/CSS (UI), aur SQL (Databases) shamil hain. Kisi language ka naam likhein to main working code example doon ga."
        : "Coding (programming) is writing structured instructions that power websites, apps, APIs, and AI systems—commonly using Python, JavaScript/TypeScript, HTML/CSS, and SQL. Name any language or task for a working code example.",
      formula: null,
    };
  }

  return null;
}
