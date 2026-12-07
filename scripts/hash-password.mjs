#!/usr/bin/env node
/**
 * Generate a value for ADMIN_PASSWORD_HASH.
 *
 *   npm run hash-password -- "your-strong-password"
 *
 * The output is safe to paste into .env (or Vercel env vars):
 *   scrypt:<salt-hex>:<key-hex>
 */
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];

if (!password) {
  console.error('Usage: npm run hash-password -- "your-strong-password"');
  process.exit(1);
}

if (password.length < 8) {
  console.error("Password should be at least 8 characters long.");
  process.exit(1);
}

const salt = randomBytes(16);
const key = scryptSync(password, salt, 64);
console.log(`scrypt:${salt.toString("hex")}:${key.toString("hex")}`);
