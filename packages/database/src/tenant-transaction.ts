import type { Pool, PoolClient } from "pg";

/**
 * Runs tenant-scoped work in one transaction. set_config(..., true) is
 * transaction-local, preventing tenant context leaking through pooled sessions.
 * The caller must first authenticate the user and verify active membership.
 */
export async function withTenantTransaction<T>(
  pool: Pool,
  organisationId: string,
  work: (client: PoolClient) => Promise<T>,
): Promise<T> {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(organisationId)) {
    throw new Error("INVALID_TENANT_ID");
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(
      "SELECT set_config('app.current_organisation_id', $1, true)",
      [organisationId],
    );
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
