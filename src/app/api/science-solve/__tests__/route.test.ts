import { describe, expect, it } from "vitest";
import { GET, POST } from "../route";

describe("/api/science-solve route", () => {
  it("lists solvers via GET and filters by discipline", async () => {
    const res = await GET(new Request("http://localhost/api/science-solve?discipline=thermodynamics"));
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.count).toBeGreaterThanOrEqual(5);
  });

  it("executes a valid solver via POST and returns 404 for unknown slug", async () => {
    const okRes = await POST(
      new Request("http://localhost/api/science-solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: "carnot-thermodynamics",
          input: { hotReservoirTempK: 600, coldReservoirTempK: 300 },
        }),
      })
    );
    const okData = await okRes.json();
    expect(okRes.status).toBe(200);
    expect(okData.ok).toBe(true);
    expect(okData.result.carnotEfficiency).toBeCloseTo(0.5, 10);

    const notFound = await POST(
      new Request("http://localhost/api/science-solve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: "non-existent-solver", input: {} }),
      })
    );
    expect(notFound.status).toBe(404);
  });
});
