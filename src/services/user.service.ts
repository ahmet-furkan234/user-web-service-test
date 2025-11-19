import { UserRepository } from "../repositories/user.repository.js";
import type { NewUser, UpdateUser, User } from "../models/user.js";
import type { IUserService } from "./user-service.interface.js";

export class UserService implements IUserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(user: NewUser): Promise<User> {
    return this.userRepository.create(user);
  }

  async updateUser(id: number, updates: UpdateUser): Promise<User | null> {
    return this.userRepository.update(id, updates);
  }

  async deleteUser(id: number): Promise<boolean> {
    return this.userRepository.delete(id);
  }

  async getUsers(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async getUserById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }
}
