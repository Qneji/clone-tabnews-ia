import pg from "pg";
import { describe, expect, it } from "vitest";

const BASE_URL = "http://localhost:3000";

function createDatabaseClient() {
  return new pg.Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
}

describe("GET /api/v1/status", () => {
  it("retorna a data atual e os dados reais do banco de dados", async () => {
    const requestedAt = Date.now();
    const response = await fetch(`${BASE_URL}/api/v1/status`);
    const receivedAt = Date.now();

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");

    const body = await response.json();

    expect(body).toEqual({
      updated_at: expect.any(String),
      dependencies: {
        database: {
          version: expect.any(String),
          max_connections: expect.any(Number),
          opened_connections: expect.any(Number),
        },
      },
    });

    const updatedAt = new Date(body.updated_at).getTime();
    expect(updatedAt).toBeGreaterThanOrEqual(requestedAt);
    expect(updatedAt).toBeLessThanOrEqual(receivedAt);

    const database = body.dependencies.database;

    expect(database.version).toMatch(/^PostgreSQL /);
    expect(Number.isInteger(database.max_connections)).toBe(true);
    expect(database.max_connections).toBeGreaterThan(0);
    expect(Number.isInteger(database.opened_connections)).toBe(true);
    expect(database.opened_connections).toBeGreaterThan(0);
    expect(database.opened_connections).toBeLessThanOrEqual(
      database.max_connections,
    );

    const client = createDatabaseClient();
    await client.connect();

    try {
      const versionResult = await client.query("SELECT version();");
      const maxConnectionsResult = await client.query("SHOW max_connections;");

      expect(database.version).toBe(versionResult.rows[0].version);
      expect(database.max_connections).toBe(
        Number(maxConnectionsResult.rows[0].max_connections),
      );
    } finally {
      await client.end();
    }
  });
});
