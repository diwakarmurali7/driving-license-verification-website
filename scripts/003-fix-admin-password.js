import bcrypt from "bcryptjs";
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

const hash = await bcrypt.hash("admin123", 10);
console.log("[v0] Generated bcrypt hash for admin123:", hash);

await sql`UPDATE users SET password_hash = ${hash} WHERE email = 'admin@dlverify.gov.in'`;
console.log("[v0] Updated admin password hash in database");

// Verify it works
const users = await sql`SELECT password_hash FROM users WHERE email = 'admin@dlverify.gov.in'`;
const match = await bcrypt.compare("admin123", users[0].password_hash);
console.log("[v0] Verification - password matches:", match);
