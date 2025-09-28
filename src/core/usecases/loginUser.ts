import { UserRepository } from "../ports/userRepository";

export async function loginUser(repo: UserRepository, email: string, password: string) {
  return repo.login(email, password);
}