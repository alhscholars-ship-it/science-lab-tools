import { describe, expect, it } from "vitest";
import { buildPrintableWorksheetHtml, generateWorksheet } from "../generator";

describe("Classroom Worksheet Generator", () => {
  it("generates requested question count with derivations for all topics", () => {
    for (const topic of ["pendulum", "projectile", "titration", "ohms-law"] as const) {
      const sheet = generateWorksheet(topic, "medium", 4, 42);
      expect(sheet.questions).toHaveLength(4);
      for (const q of sheet.questions) {
        expect(q.prompt.length).toBeGreaterThan(15);
        expect(q.answer.length).toBeGreaterThan(2);
        expect(q.derivation.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("separates student A4 sheet from teacher answer key in printable HTML", () => {
    const sheet = generateWorksheet("titration", "easy", 2, 7);
    const studentHtml = buildPrintableWorksheetHtml(sheet, "student");
    const teacherHtml = buildPrintableWorksheetHtml(sheet, "teacher");

    expect(studentHtml).toContain("Student Sheet");
    expect(studentHtml).not.toContain("Teacher Answer Key");
    expect(teacherHtml).toContain("Teacher Answer Key");
    expect(teacherHtml).toContain("Derivation:");
  });
});
