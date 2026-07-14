// TypeScript example — keywords, types, functions, strings, constants, regexp
import { Component, type ReactNode } from "framework";

/**
 * Represents a user of the system.
 * @param id  Unique identifier
 * @param name  Display name
 */
interface User<T = string> {
  readonly id: number;
  name: T;
  roles: Role[];
}

type Role = "admin" | "editor" | "viewer";

const MAX_RETRIES = 3; // constant
const EMAIL_PATTERN = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;

@Component({ selector: "app-user" })
export class UserService {
  private cache = new Map<number, User>();

  async fetchUser(id: number): Promise<User | null> {
    if (this.cache.has(id)) {
      return this.cache.get(id) ?? null;
    }

    const response = await fetch(`/api/users/${id}`);
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const user = (await response.json()) as User;
    this.cache.set(id, user);
    return user;
  }

  isValidEmail = (value: string): boolean => EMAIL_PATTERN.test(value);
}

// Template literal + interpolation
const greeting = (u: User) => `Hello ${u.name}, you have ${u.roles.length} role(s).`;
