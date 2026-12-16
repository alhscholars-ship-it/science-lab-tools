export type PlatformRole =
  | "student"
  | "teacher"
  | "researcher"
  | "org_admin"
  | "owner";

export interface SessionActor {
  userId: string;
  role: PlatformRole;
  orgId?: string | null;
}

const ROLE_RANK: Record<PlatformRole, number> = {
  student: 1,
  researcher: 2,
  teacher: 3,
  org_admin: 4,
  owner: 5,
};

export function hasMinimumRole(
  actor: SessionActor | null | undefined,
  minimumRole: PlatformRole
): boolean {
  if (!actor || !actor.userId) {
    return false;
  }
  return ROLE_RANK[actor.role] >= ROLE_RANK[minimumRole];
}

export function canAccessOrganization(
  actor: SessionActor | null | undefined,
  targetOrgId: string,
  minimumRole: PlatformRole = "student"
): boolean {
  if (!actor || !actor.userId || !targetOrgId) {
    return false;
  }
  if (!hasMinimumRole(actor, minimumRole)) {
    return false;
  }
  if (actor.role === "owner") {
    return true;
  }
  return actor.orgId === targetOrgId;
}
