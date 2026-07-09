// This file creates ONE shared Prisma Client for the whole app.
//
// Why not just create `new PrismaClient()` everywhere we need it?
// In development, Next.js reloads your code very often (hot reload).
// If we made a new client every time, we'd quickly open way too many
// database connections and Prisma would warn/crash. So instead we
// store a single client on the global object and reuse it.
//
// You don't need to understand every line of this file — just know
// that anywhere else in the app, you can do:
//   import { prisma } from "@/lib/db"
// and you'll get a ready-to-use database client.

import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
