import { describe, expect, it } from "vitest";
import { canAccessOrganization, hasMinimumRole } from "../auth";

describe("platform RBAC and organization isolation", () => {
  it("denies unauthenticated actors", () => {
    expect(hasMinimumRole(null, "student")).toBe(false);
    expect(canAccessOrganization(undefined, "org-1")).toBe(false);
  });

  it("enforces role hierarchy properly", () => {
    expect(hasMinimumRole({ userId: "u1", role: "student" }, "teacher")).toBe(false);
    expect(hasMinimumRole({ userId: "u2", role: "teacher" }, "teacher")).toBe(true);
    expect(hasMinimumRole({ userId: "u3", role: "org_admin" }, "teacher")).toBe(true);
  });

  it("enforces organization isolation for non-owners", () => {
    expect(
      canAccessOrganization({ userId: "u1", role: "org_admin", orgId: "org-a" }, "org-b", "org_admin")
    ).toBe(false);
    expect(
      canAccessOrganization({ userId: "u2", role: "teacher", orgId: "org-a" }, "org-a", "teacher")
    ).toBe(true);
    expect(
      canAccessOrganization({ userId: "u3", role: "owner", orgId: null }, "org-b", "org_admin")
    ).toBe(true);
  });
});
