import { createPool, type Pool } from "mysql2/promise";

let pool: Pool | undefined;

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export function getDb(): Pool {
  if (pool) {
    return pool;
  }

  const port = Number(process.env.MYSQL_PORT ?? "3306");

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("MYSQL_PORT must be an integer between 1 and 65535");
  }

  pool = createPool({
    host: requiredEnvironmentVariable("MYSQL_HOST"),
    port,
    user: requiredEnvironmentVariable("MYSQL_USER"),
    password: process.env.MYSQL_PASSWORD ?? "",
    database: requiredEnvironmentVariable("MYSQL_DATABASE"),
    waitForConnections: true,
    connectionLimit: 10,
  });

  return pool;
}
