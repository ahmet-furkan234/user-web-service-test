import { Prisma } from "@prisma/client";
import { prisma } from "../database/db.js";
import type { NewUser, UpdateUser, User } from "../models/user.js";

export class UserRepository {
  async create(user: NewUser): Promise<User> {
    return prisma.user.create({ data: user });
  }

  async findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    return prisma.user.findMany({ orderBy: { id: "desc" } });
  }

  async update(id: number, updates: UpdateUser): Promise<User | null> {
    try {
      return await prisma.user.update({ where: { id }, data: updates });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return null;
      }
      throw err;
    }
  }

  async delete(id: number): Promise<boolean> {
    try {
      await prisma.user.delete({ where: { id } });
      return true;
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return false;
      }
      throw err;
    }
  }
}
