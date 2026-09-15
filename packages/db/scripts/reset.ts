import { spawnSync } from "node:child_process";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required");
const url = new URL(databaseUrl);
if (!["localhost", "127.0.0.1"].includes(url.hostname) || url.pathname !== "/saaskit") {
  throw new Error("db:reset only accepts the local saaskit database");
}
const pool = new Pool({ connectionString: databaseUrl });
try {
  await pool.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
} finally {
  await pool.end();
}
const result = spawnSync("pnpm", ["db:migrate"], {
  cwd: new URL("..", import.meta.url),
  stdio: "inherit",
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
