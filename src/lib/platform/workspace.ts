import { canAccessOrganization, hasMinimumRole, type SessionActor } from "./auth";

export interface AuditLogEntry {
  actorUserId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  orgId: string | null;
  timestampIso: string;
}

export function canManageOwnResource(
  actor: SessionActor | null | undefined,
  ownerUserId: string,
  resourceOrgId?: string | null
): boolean {
  if (!actor || !actor.userId || !ownerUserId) {
    return false;
  }
  if (actor.role === "owner") {
    return true;
  }
  if (actor.userId === ownerUserId) {
    return true;
  }
  if (resourceOrgId) {
    return canAccessOrganization(actor, resourceOrgId, "org_admin");
  }
  return false;
}

export function createAuditLogEntry(params: {
  actor: SessionActor | null | undefined;
  action: string;
  resourceType: string;
  resourceId: string;
  nowIso?: string;
}): { ok: boolean; entry: AuditLogEntry | null; error?: string } {
  if (!params.actor || !params.actor.userId) {
    return { ok: false, entry: null, error: "Authenticated actor is required for audit logging." };
  }
  if (!hasMinimumRole(params.actor, "student")) {
    return { ok: false, entry: null, error: "Actor role is not permitted." };
  }
  const cleanAction = params.action.trim();
  const cleanType = params.resourceType.trim();
  const cleanId = params.resourceId.trim();
  if (!cleanAction || !cleanType || !cleanId) {
    return {
      ok: false,
      entry: null,
      error: "action, resourceType, and resourceId are required.",
    };
  }

  return {
    ok: true,
    entry: {
      actorUserId: params.actor.userId,
      action: cleanAction,
      resourceType: cleanType,
      resourceId: cleanId,
      orgId: params.actor.orgId ?? null,
      timestampIso: params.nowIso ?? new Date().toISOString(),
    },
  };
}
