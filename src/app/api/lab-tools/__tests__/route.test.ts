import { describe, expect, it } from "vitest";
import { POST } from "../route";

describe("/api/lab-tools route", () => {
  it("analyzes CSV columns and runs linear regression", async () => {
    const res = await POST(
      new Request("http://localhost/api/lab-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "csv-analyze",
          payload: {
            csvText: "temp_k,rate\n300,1.2\n310,2.4\n320,3.6",
            xColumn: "temp_k",
            yColumn: "rate",
          },
        }),
      })
    );
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data.ok).toBe(true);
    expect(data.rowCount).toBe(3);
    expect(data.regression).toBeTruthy();
  });

  it("rejects invalid action with 400", async () => {
    const res = await POST(
      new Request("http://localhost/api/lab-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "unknown" }),
      })
    );
    expect(res.status).toBe(400);
  });
});
