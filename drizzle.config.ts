import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./migrations",
  schema: "./lib/db/schema.ts",
  dialect: "sqlite",
});
