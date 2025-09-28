import { UserRepository } from "../ports/userRepository";
import { User } from "../domain/user";

export async function registerUser(repo: UserRepository, user: User) {
  return repo.register(user);
}