import { describe, expect, it } from "vitest";
import { createVirtualLabDescriptor } from "../virtual-lab";

describe("createVirtualLabDescriptor", () => {
  it("attaches explicit educational approximation disclosure by default", () => {
    const res = createVirtualLabDescriptor({
      id: "pendulum-sim-1",
      title: "Simple Pendulum Virtual Bench",
      discipline: "Physics",
      validityTier: "educational_approximation",
      assumptions: ["Small-angle approximation (theta < 15 deg)", "Massless rigid rod"],
    });

    expect(res.ok).toBe(true);
    expect(res.descriptor?.validityTier).toBe("educational_approximation");
    expect(res.descriptor?.disclosure.toLowerCase()).toContain("educational approximation");
  });

  it("rejects missing id, title, or assumptions", () => {
    const res = createVirtualLabDescriptor({
      id: "",
      title: "",
      discipline: "Chemistry",
      validityTier: "experimentally_validated",
      assumptions: [],
    });

    expect(res.ok).toBe(false);
    expect(res.errors.length).toBe(3);
  });
});
