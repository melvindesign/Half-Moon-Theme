"""Exemple Python — commentaires, docstrings, décorateurs, f-strings, classes."""

from __future__ import annotations

from dataclasses import dataclass
from functools import lru_cache

MAX_RETRIES = 3  # constante
GREETING_TEMPLATE = "Bonjour {name}, vous avez {count} rôle(s)."


@dataclass
class User:
    """Représente un utilisateur du système."""

    id: int
    name: str
    roles: list[str]

    @property
    def is_admin(self) -> bool:
        return "admin" in self.roles


@lru_cache(maxsize=128)
def fetch_user(user_id: int) -> User | None:
    # Recherche simple dans une source fictive
    if user_id <= 0:
        raise ValueError(f"Identifiant invalide : {user_id}")

    return User(id=user_id, name="Melvin", roles=["admin", "editor"])


def greet(user: User) -> str:
    return GREETING_TEMPLATE.format(name=user.name, count=len(user.roles))


if __name__ == "__main__":
    for uid in range(1, MAX_RETRIES + 1):
        current = fetch_user(uid)
        print(greet(current) if current else "Utilisateur introuvable")
