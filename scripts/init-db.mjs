import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

function loadEnvFile(filename) {
  const fullPath = path.join(process.cwd(), filename);
  if (!fs.existsSync(fullPath)) return;
  const content = fs.readFileSync(fullPath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const val = line.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (key && process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(".env.local");
loadEnvFile(".env");

function resolveConfig() {
  const rawUrl = (process.env.MYSQL_URL || process.env.DATABASE_URL || "").trim();
  let parsedUrl = null;
  if (rawUrl) {
    try {
      const u = new URL(rawUrl);
      parsedUrl = {
        host: u.hostname,
        port: u.port ? Number.parseInt(u.port, 10) : 3306,
        database: decodeURIComponent(u.pathname.replace(/^\/+/, "")),
        user: decodeURIComponent(u.username),
        password: decodeURIComponent(u.password),
      };
    } catch {
      parsedUrl = null;
    }
  }

  const host = (process.env.MYSQL_HOST || parsedUrl?.host || "").trim();
  const port = Number.parseInt((process.env.MYSQL_PORT || "").trim() || String(parsedUrl?.port || 3306), 10);
  const database = (process.env.MYSQL_DATABASE || parsedUrl?.database || "").trim();
  const user = (process.env.MYSQL_USER || parsedUrl?.user || "").trim();
  const password = (process.env.MYSQL_PASSWORD ?? parsedUrl?.password ?? "").trim();
  const ssl = (process.env.MYSQL_SSL || "").trim().toLowerCase() === "true";

  if (!host || !database || !user || !password) {
    console.error(
      "Missing MySQL configuration. Set MYSQL_HOST, MYSQL_PORT, MYSQL_DATABASE, MYSQL_USER, and MYSQL_PASSWORD in .env.local or shell environment."
    );
    process.exit(1);
  }
  return { host, port, database, user, password, ssl };
}

async function main() {
  const cfg = resolveConfig();
  const schemaSql = fs.readFileSync(path.join(process.cwd(), "db", "schema.sql"), "utf8");
  const statements = schemaSql
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const conn = await mysql.createConnection({
    host: cfg.host,
    port: cfg.port,
    database: cfg.database,
    user: cfg.user,
    password: cfg.password,
    connectTimeout: 10000,
    ...(cfg.ssl ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  try {
    for (const stmt of statements) {
      await conn.query(stmt);
    }
    const [tables] = await conn.query("SHOW TABLES");
    const [portfolioRows] = await conn.query("SELECT COUNT(*) AS total FROM portfolio_projects");
    const [contactRows] = await conn.query("SELECT COUNT(*) AS total FROM contact_submissions");

    console.log("MySQL connection verified.");
    console.log("Tables:", tables);
    console.log("portfolio_projects count:", portfolioRows[0]?.total ?? 0);
    console.log("contact_submissions count:", contactRows[0]?.total ?? 0);
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error("MySQL initialization failed:", err.code || err.message);
  process.exit(1);
});
