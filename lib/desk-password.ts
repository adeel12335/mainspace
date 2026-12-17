import { randomBytes, scrypt, timingSafeEqual } from "crypto";
import { promisify } from "util";

import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";

const scryptAsync = promisify(scrypt);

type AuthState = {
  generation: number;
  hash: string | null;
};

type AuthRow = RowDataPacket & {
  password_hash: string;
  generation: number;
};

function env(name: string): string {
  return process.env[name] ?? "";
}

let pool: Pool | null = null;
let ready: Promise<void> | null = null;

function getPool(): Pool {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DATABASE_HOST || "127.0.0.1",
      port: Number(process.env.DATABASE_PORT || 3306),
      user: env("DATABASE_USER"),
      password: env("DATABASE_PASSWORD"),
      database: env("DATABASE_NAME"),
      waitForConnections: true,
      connectionLimit: 2,
      charset: "utf8mb4",
    });
  }
  return pool;
}

async function ensure(): Promise<void> {
  if (!env("DATABASE_USER") || !env("DATABASE_NAME")) throw new Error("Database is not configured");
  if (!ready) {
    ready = getPool()
      .query(
        `CREATE TABLE IF NOT EXISTS desk_auth (
          id TINYINT UNSIGNED NOT NULL,
          password_hash VARCHAR(255) NOT NULL,
          generation INT UNSIGNED NOT NULL DEFAULT 1,
          PRIMARY KEY (id)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
      )
      .then(() => undefined)
      .catch((error) => {
        ready = null;
        throw error;
      });
  }
  await ready;
}

export async function authState(): Promise<AuthState> {
  try {
    await ensure();
    const [rows] = await getPool().query<AuthRow[]>(
      "SELECT password_hash, generation FROM desk_auth WHERE id = 1",
    );
    const row = rows[0];
    if (!row) return { generation: 0, hash: null };
    return { generation: Number(row.generation) || 0, hash: row.password_hash };
  } catch {
    return { generation: 0, hash: null };
  }
}

function envPasswordMatches(input: string): boolean {
  const expected = env("ADMIN_PASSWORD");
  const given = Buffer.from(input);
  const stored = Buffer.from(expected);
  if (!expected || given.length !== stored.length) return false;
  return timingSafeEqual(given, stored);
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = (await scryptAsync(password, salt, 32)) as Buffer;
  return `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`;
}

async function hashMatches(password: string, stored: string): Promise<boolean> {
  const [scheme, saltHex, hashHex] = stored.split(":");
  if (scheme !== "scrypt" || !saltHex || !hashHex) return false;
  const hash = (await scryptAsync(password, Buffer.from(saltHex, "hex"), 32)) as Buffer;
  const expected = Buffer.from(hashHex, "hex");
  if (hash.length !== expected.length) return false;
  return timingSafeEqual(hash, expected);
}

export async function checkPassword(input: string, state: AuthState): Promise<boolean> {
  if (state.hash) return hashMatches(input, state.hash);
  return envPasswordMatches(input);
}

export async function savePassword(password: string): Promise<boolean> {
  try {
    await ensure();
    const passwordHash = await hashPassword(password);
    await getPool().execute(
      `INSERT INTO desk_auth (id, password_hash, generation)
       VALUES (1, ?, 1)
       ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), generation = generation + 1`,
      [passwordHash],
    );
    return true;
  } catch {
    return false;
  }
}
