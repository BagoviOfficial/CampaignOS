-- CampaignOS tenant isolation baseline.
-- Apply using a privileged migration role, never the runtime application role.
ALTER TABLE organisations ENABLE ROW LEVEL SECURITY;
ALTER TABLE organisations FORCE ROW LEVEL SECURITY;
ALTER TABLE organisation_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE organisation_members FORCE ROW LEVEL SECURITY;

ALTER TABLE organisation_members
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'ACTIVE';
ALTER TABLE organisation_members
  ADD COLUMN IF NOT EXISTS updated_at timestamptz NOT NULL DEFAULT now();

CREATE INDEX IF NOT EXISTS organisation_members_user_idx
  ON organisation_members (user_id);
CREATE INDEX IF NOT EXISTS organisation_members_tenant_idx
  ON organisation_members (organisation_id);

DROP POLICY IF EXISTS organisations_tenant_isolation ON organisations;
CREATE POLICY organisations_tenant_isolation ON organisations
  USING (
    id = NULLIF(current_setting('app.current_organisation_id', true), '')::uuid
  )
  WITH CHECK (
    id = NULLIF(current_setting('app.current_organisation_id', true), '')::uuid
  );

DROP POLICY IF EXISTS organisation_members_tenant_isolation ON organisation_members;
CREATE POLICY organisation_members_tenant_isolation ON organisation_members
  USING (
    organisation_id = NULLIF(current_setting('app.current_organisation_id', true), '')::uuid
  )
  WITH CHECK (
    organisation_id = NULLIF(current_setting('app.current_organisation_id', true), '')::uuid
  );

-- Runtime role must not own these tables or have BYPASSRLS. Provision a dedicated
-- non-owner role and grant only the required table privileges separately.
