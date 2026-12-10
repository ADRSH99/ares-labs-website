import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PocketBase from "pocketbase";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const BACKEND_ROOT = path.resolve(__dirname, "..");

/**
 * Minimal .env loader (avoids extra runtime dependencies).
 */
export function loadEnv() {
  const envPath = path.join(BACKEND_ROOT, ".env");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

/**
 * Connect to PocketBase and authenticate as superuser/admin.
 */
export async function getAdminClient() {
  loadEnv();
  const url = process.env.PB_URL || "http://127.0.0.1:8090";
  const email = process.env.PB_ADMIN_EMAIL;
  const password = process.env.PB_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Missing PB_ADMIN_EMAIL or PB_ADMIN_PASSWORD. Copy backend/.env.example to backend/.env and fill in credentials."
    );
  }

  const pb = new PocketBase(url);
  pb.autoCancellation(false);

  try {
    await pb.collection("_superusers").authWithPassword(email, password);
  } catch (err) {
    // Fallback for PocketBase <= 0.22
    if (pb.admins?.authWithPassword) {
      await pb.admins.authWithPassword(email, password);
    } else {
      throw err;
    }
  }

  return pb;
}

export function resolveCrnwebDir() {
  loadEnv();
  const rel = process.env.CRNWEB_DIR || "../crnweb/csd-robocon-nitk.github.io";
  return path.resolve(BACKEND_ROOT, rel);
}

