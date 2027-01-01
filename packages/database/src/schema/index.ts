import { pgTable, text, timestamp, uuid, uniqueIndex } from "drizzle-orm/pg-core";

export const organisations = pgTable("organisations", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  type: text("type", { enum: ["POLITICAL_PARTY", "CANDIDATE", "CAMPAIGN_AGENCY", "PUBLISHER"] }).notNull(),
  status: text("status", { enum: ["PENDING", "ACTIVE", "SUSPENDED", "CLOSED"] }).notNull().default("PENDING"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  slugUnique: uniqueIndex("organisations_slug_unique").on(table.slug),
}));

// Membership identity is intentionally separate from organisation profile data.
// Auth-user foreign keys will be wired when the Better Auth schema is introduced.
export const organisationMembers = pgTable("organisation_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  organisationId: uuid("organisation_id").notNull().references(() => organisations.id, { onDelete: "cascade" }),
  userId: text("user_id").notNull(),
  role: text("role", { enum: ["OWNER", "ADMIN", "CAMPAIGN_MANAGER", "FINANCE_OFFICER", "CONTENT_EDITOR", "COMPLIANCE_OFFICER", "ANALYST", "READ_ONLY"] }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (table) => ({
  membershipUnique: uniqueIndex("organisation_members_org_user_unique").on(table.organisationId, table.userId),
}));
