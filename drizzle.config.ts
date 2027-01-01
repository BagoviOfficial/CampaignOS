import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./packages/database/src/schema/index.ts",
  out: "./packages/database/migrations",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "postgresql://campaignos:campaignos_dev_only@localhost:5432/campaignos",
  },
});
