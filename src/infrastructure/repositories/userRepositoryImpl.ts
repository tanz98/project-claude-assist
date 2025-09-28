import { apiClient } from "../services/apiClient";
import { User } from "@/core/domain/user";
import { UserRepository } from "@/core/ports/userRepository";

export class UserRepositoryImpl implements UserRepository {
  async login(email: string, password: string): Promise<User | null> {
    const res = await apiClient.post("/auth/login", { email, password });
    return res.data;
  }

  async register(user: User): Promise<User> {
    const res = await apiClient.post("/users/register", user);
    return res.data;
  }
}