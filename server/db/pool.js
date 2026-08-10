const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  host: process.env.PGHOST || 'localhost',
  user: process.env.PGUSER || 'postgres',
  password: process.env.PGPASSWORD || 'postgres',
  database: process.env.PGDATABASE || 'irur',
  port: process.env.PGPORT ? parseInt(process.env.PGPORT, 10) : 5432,
});

async function initDb() {
  await pool.query('SELECT 1');

  const { rows } = await pool.query(
    `SELECT EXISTS (
      SELECT 1
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name = 'properties'
    ) AS exists`
  );

  const tableExists = Boolean(rows[0]?.exists);
  let shouldInitialize = !tableExists;

  if (tableExists) {
    const countResult = await pool.query('SELECT COUNT(*) AS count FROM properties');
    const count = parseInt(countResult.rows[0]?.count || 0, 10);
    if (count === 0) {
      shouldInitialize = true;
    }
  }

  if (shouldInitialize) {
    const sqlPath = path.join(__dirname, '../../schema_and_seed.sql');
    if (!fs.existsSync(sqlPath)) {
      throw new Error(`Missing schema file: ${sqlPath}`);
    }

    const sqlContent = fs.readFileSync(sqlPath, 'utf8');
    const cleanedSql = sqlContent.replace(/--.*$/gm, '');
    const statements = cleanedSql
      .split(/;\s*(?:\r?\n|$)/)
      .map((stmt) => stmt.trim())
      .filter((stmt) => stmt.length > 0);

    console.log(`Initializing PostgreSQL schema and seeding data with ${statements.length} statements...`);
    for (const statement of statements) {
      await pool.query(statement);
    }
    console.log('PostgreSQL schema and seed data initialized.');
  }
}

function query(text, params = []) {
  return pool.query(text, params);
}

module.exports = {
  initDb,
  query,
};
