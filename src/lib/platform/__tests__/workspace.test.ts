import { describe, expect, it } from "vitest";
import { canManageOwnResource, createAuditLogEntry } from "../workspace";

describe("platform workspace ownership and audit helpers", () => {
  it("allows owners, self-owners, and matching org_admins while blocking others", () => {
    expect(canManageOwnResource(null, "u1")).toBe(false);
    expect(canManageOwnResource({ userId: "u1", role: "student" }, "u1")).toBe(true);
    expect(canManageOwnResource({ userId: "u2", role: "student" }, "u1")).toBe(false);
    expect(
      canManageOwnResource(
        { userId: "admin1", role: "org_admin", orgId: "org-1" },
        "u1",
        "org-1"
      )
    ).toBe(true);
    expect(
      canManageOwnResource(
        { userId: "sysowner", role: "owner", orgId: null },
        "u1",
        "org-2"
      )
    ).toBe(true);
  });

  it("creates structured audit entries for valid actors and rejects missing fields", () => {
    const ok = createAuditLogEntry({
      actor: { userId: "u1", role: "researcher", orgId: "lab-1" },
      action: "calculation.saved",
      resourceType: "calculation_run",
      resourceId: "run-42",
      nowIso: "2026-12-15T10:00:00.000Z",
    });
    expect(ok.ok).toBe(true);
    expect(ok.entry?.actorUserId).toBe("u1");
    expect(ok.entry?.orgId).toBe("lab-1");

    const bad = createAuditLogEntry({
      actor: { userId: "u1", role: "student" },
      action: "",
      resourceType: "calculation_run",
      resourceId: "run-42",
    });
    expect(bad.ok).toBe(false);
  });
});
