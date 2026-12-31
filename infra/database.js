import pg from "pg";

const { Pool } = pg;

const globalForDatabase = globalThis;

function createPool() {
  return new Pool({
    host: process.env.POSTGRES_HOST || "localhost",
    port: Number(process.env.POSTGRES_PORT) || 5432,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
    allowExitOnIdle: true,
  });
}

function getPool() {
  if (!globalForDatabase.__cloneTabnewsDatabasePool) {
    globalForDatabase.__cloneTabnewsDatabasePool = createPool();
  }

  return globalForDatabase.__cloneTabnewsDatabasePool;
}

export async function query(text, params) {
  return getPool().query(text, params);
}

export async function getDatabaseStatus() {
  const versionResult = await query("SELECT version();");
  const maxConnectionsResult = await query("SHOW max_connections;");
  const openedConnectionsResult = await query(
    "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = current_database();",
  );

  return {
    version: versionResult.rows[0].version,
    max_connections: Number(maxConnectionsResult.rows[0].max_connections),
    opened_connections: openedConnectionsResult.rows[0].count,
  };
}
