import "dotenv/config";
import pg from "pg";

const { Pool } = pg;

// In production (Neon, Render, ...) the database is given as one connection
// string in DATABASE_URL and needs SSL. Locally we keep using the DB_* settings.
const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    })
  : new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    });

export default pool;
