/**
 * Organisation RBAC primitives. Platform roles are deliberately separate
 * from organisation roles; platform support does not inherit tenant access.
 */
export const organisationRoles = [
  "OWNER", "ADMIN", "CAMPAIGN_MANAGER", "FINANCE_OFFICER",
  "CONTENT_EDITOR", "COMPLIANCE_OFFICER", "ANALYST", "READ_ONLY",
] as const;

export type OrganisationRole = (typeof organisationRoles)[number];

export const platformRoles = [
  "PLATFORM_SUPER_ADMIN", "PLATFORM_SUPPORT",
] as const;

export type PlatformRole = (typeof platformRoles)[number];

export const permissions = [
  "organisation:read", "organisation:update", "members:read",
  "members:invite", "members:manage", "campaigns:read",
  "campaigns:create", "campaigns:update", "campaigns:approve",
  "finance:read", "finance:manage", "content:manage",
  "compliance:review", "reports:read", "audit:read",
] as const;

export type Permission = (typeof permissions)[number];

const rolePermissions: Record<OrganisationRole, readonly Permission[]> = {
  OWNER: permissions,
  ADMIN: permissions.filter((permission) => permission !== "audit:read"),
  CAMPAIGN_MANAGER: [
    "organisation:read", "members:read", "campaigns:read",
    "campaigns:create", "campaigns:update", "content:manage", "reports:read",
  ],
  FINANCE_OFFICER: [
    "organisation:read", "campaigns:read", "finance:read",
    "finance:manage", "reports:read",
  ],
  CONTENT_EDITOR: ["organisation:read", "campaigns:read", "content:manage"],
  COMPLIANCE_OFFICER: [
    "organisation:read", "members:read", "campaigns:read",
    "campaigns:approve", "compliance:review", "reports:read", "audit:read",
  ],
  ANALYST: [
    "organisation:read", "campaigns:read", "finance:read", "reports:read",
  ],
  READ_ONLY: ["organisation:read", "members:read", "campaigns:read"],
};

export function hasPermission(
  role: OrganisationRole,
  permission: Permission,
): boolean {
  return rolePermissions[role].includes(permission);
}

export function requirePermission(
  role: OrganisationRole,
  permission: Permission,
): void {
  if (!hasPermission(role, permission)) throw new Error("FORBIDDEN");
}
