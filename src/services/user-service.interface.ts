import type { NewUser, UpdateUser, User } from "../models/user.js";

export interface IUserService {
  createUser(user: NewUser): Promise<User>;
  updateUser(id: number, updates: UpdateUser): Promise<User | null>;
  deleteUser(id: number): Promise<boolean>;
  getUsers(): Promise<User[]>;
  getUserById(id: number): Promise<User | null>;
}
