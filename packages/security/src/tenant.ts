/**
 * Tenant-scope primitives. These validate identity and scope only; database
 * access must also apply transaction-scoped PostgreSQL row-level security.
 */
export type TenantId = string & { readonly __tenantId: unique symbol };

export interface TenantMembership {
  organisationId: string;
  userId: string;
  role: string;
  status: "ACTIVE" | "SUSPENDED" | "REVOKED";
}

export interface TenantPrincipal {
  userId: string;
  organisationId: TenantId;
  role: string;
}

export function parseTenantId(value: string): TenantId {
  const uuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuid.test(value)) throw new Error("INVALID_TENANT_ID");
  return value as TenantId;
}

export function resolveTenantPrincipal(
  userId: string,
  requestedOrganisationId: string,
  memberships: readonly TenantMembership[],
): TenantPrincipal {
  if (!userId) throw new Error("UNAUTHENTICATED");
  const organisationId = parseTenantId(requestedOrganisationId);
  const membership = memberships.find(
    (item) =>
      item.userId === userId &&
      item.organisationId === organisationId &&
      item.status === "ACTIVE",
  );
  if (!membership) throw new Error("TENANT_ACCESS_DENIED");
  return { userId, organisationId, role: membership.role };
}

export function assertTenantMatch(
  principal: TenantPrincipal,
  recordOrganisationId: string,
): void {
  if (principal.organisationId !== recordOrganisationId) {
    throw new Error("TENANT_SCOPE_VIOLATION");
  }
}
