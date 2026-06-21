import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { query } from "./db.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretdev";
const TOKEN_EXPIRY = "7d";

export async function getUserByEmail(email) {
  const rows = await query("SELECT id, name, email, role, password FROM users WHERE email = ?", [
    email.toLowerCase(),
  ]);
  return rows[0] ?? null;
}

export async function getUserById(id) {
  const rows = await query("SELECT id, name, email, role FROM users WHERE id = ?", [id]);
  return rows[0] ?? null;
}

export async function createUser({ name, email, password, role = "user" }) {
  const hashedPassword = await bcrypt.hash(password, 10);
  const result = await query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email.toLowerCase(), hashedPassword, role]
  );
  const rows = await query("SELECT id, name, email, role FROM users WHERE id = ?", [result.insertId]);
  return rows[0];
}

export async function comparePassword(password, hashedPassword) {
  return bcrypt.compare(password, hashedPassword);
}

export function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: TOKEN_EXPIRY,
  });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

export async function getAuthUserFromRequest(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7);
  try {
    const payload = verifyToken(token);
    if (!payload || typeof payload !== "object" || !("id" in payload)) {
      return null;
    }
    return await getUserById(payload.id);
  } catch {
    return null;
  }
}

export async function requireAuth(req, res, next) {
  const user = await getAuthUserFromRequest(req);
  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  req.user = user;
  next();
}

export function requireRole(role) {
  return async (req, res, next) => {
    const user = await getAuthUserFromRequest(req);
    if (!user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    if (user.role !== role) {
      return res.status(403).json({ message: "Forbidden" });
    }
    req.user = user;
    next();
  };
}
