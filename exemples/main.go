// Exemple Go — types, storage, mots-clés, fonctions, chaînes
package main

import (
	"fmt"
	"strings"
)

const MaxRetries = 3

// Role est un type énuméré simple.
type Role string

const (
	RoleAdmin  Role = "admin"
	RoleEditor Role = "editor"
	RoleViewer Role = "viewer"
)

// User représente un utilisateur du système.
type User struct {
	ID    int
	Name  string
	Roles []Role
}

func (u User) IsAdmin() bool {
	for _, r := range u.Roles {
		if r == RoleAdmin {
			return true
		}
	}
	return false
}

func greet(u *User) string {
	roles := make([]string, 0, len(u.Roles))
	for _, r := range u.Roles {
		roles = append(roles, string(r))
	}
	return fmt.Sprintf("Bonjour %s, rôles : %s", u.Name, strings.Join(roles, ", "))
}

func main() {
	user := &User{ID: 1, Name: "Melvin", Roles: []Role{RoleAdmin, RoleEditor}}
	fmt.Println(greet(user), "— admin:", user.IsAdmin())
}
