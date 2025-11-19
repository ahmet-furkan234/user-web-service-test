import { Prisma, User as PrismaUser } from "@prisma/client";

export type User = PrismaUser;
export type NewUser = Prisma.UserCreateInput;
export type UpdateUser = Prisma.UserUpdateInput;
