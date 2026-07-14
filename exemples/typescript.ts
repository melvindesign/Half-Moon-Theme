// Exemple TypeScript — mots-clés, types, fonctions, chaînes, constantes, regexp
import { Component, type ReactNode } from "framework";

/**
 * Représente un utilisateur du système.
 * @param id  Identifiant unique
 * @param name  Nom affiché
 */
interface User<T = string> {
  readonly id: number;
  name: T;
  roles: Role[];
}

type Role = "admin" | "editor" | "viewer";

const MAX_RETRIES = 3; // constante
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
      throw new Error(`Requête échouée : ${response.status}`);
    }

    const user = (await response.json()) as User;
    this.cache.set(id, user);
    return user;
  }

  isValidEmail = (value: string): boolean => EMAIL_PATTERN.test(value);
}

// Template literal + interpolation
const greeting = (u: User) => `Bonjour ${u.name}, vous avez ${u.roles.length} rôle(s).`;
