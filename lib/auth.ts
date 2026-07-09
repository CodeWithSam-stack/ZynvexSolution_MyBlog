// This file handles everything related to logging in and staying logged in.
//
// The short version of how auth works in this project:
// 1. When you register, your password is "hashed" with bcrypt (turned into
//    scrambled text that can't be reversed) and THAT is what's saved —
//    never your real password.
// 2. When you log in, we hash the password you typed and compare the
//    hashes. If they match, you're you.
// 3. We then create a "token" (a signed piece of text called a JWT) that
//    proves who you are, and store it in an HTTP-only cookie in your
//    browser. HTTP-only means JavaScript in the browser can't read it,
//    which protects it from certain attacks.
// 4. On every request that needs to know "who is logged in?", we read
//    that cookie and verify the token.

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

const JWT_SECRET = process.env.JWT_SECRET as string;
const COOKIE_NAME = "myblog_session";
const TOKEN_EXPIRY = "7d"; // stay logged in for 7 days

if (!JWT_SECRET) {
  // This only throws at server start time if you forgot to set up .env
  throw new Error(
    "JWT_SECRET is missing. Make sure you have a .env file with JWT_SECRET set."
  );
}

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
}

// Turn a plain-text password into a secure hash for storing in the DB.
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

// Compare a plain-text password against a stored hash.
export async function verifyPassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// Create a signed session token for a given user.
export function createToken(payload: SessionPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
}

// Verify a token and get the payload back out, or null if invalid/expired.
export function verifyToken(token: string): SessionPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as SessionPayload;
  } catch {
    return null;
  }
}

// Read the current logged-in user from the request cookies.
// Returns null if nobody is logged in.
export async function getCurrentUser() {
  const cookieStore = cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  // We re-fetch the user from the DB (rather than trusting the token
  // fully) so that things like profile updates show up immediately.
  const user = await prisma.user.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      name: true,
      email: true,
      bio: true,
      avatarUrl: true,
      createdAt: true,
    },
  });

  return user;
}

export { COOKIE_NAME, TOKEN_EXPIRY };
