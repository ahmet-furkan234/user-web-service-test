import path from "path";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config({ path: path.resolve(process.cwd(), "src/.env") });

export const prisma = new PrismaClient();

export async function initDb(): Promise<void> {
  await prisma.$connect();
}
