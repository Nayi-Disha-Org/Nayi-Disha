import pg from "pg";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// 1. Resolve exact path to backend/.env file
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env") });

// THE TIMEZONE FIX: Force the Postgres driver to treat all timestamps as UTC
pg.types.setTypeParser(1114, (str) => new Date(str + "Z"));

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_URL && process.env.DATABASE_URL.includes("aivencloud.com")
      ? { rejectUnauthorized: false }
      : false,
  idleTimeoutMillis: 600000,
  connectionTimeoutMillis: 10000, // Gives Aiven 10 seconds to boot up
  keepAlive: true, // Detects dead connections sooner
  max: 4,
});

pool.on("connect", () => {
  console.log("✅ Connected to Aiven PostgreSQL Database");
});

pool.on("error", (err) => {
  // Just log the error and let the pool automatically recover
  console.warn(
    "⚠️ An idle client experienced an error (Auto-recovering):",
    err.message
  );
});

export default pool;