# Half-Moon — Guide (exemple Markdown)

Un thème **clair** et *sombre* pour VS&nbsp;Code, avec bascule automatique selon le système.

## Installation

1. Ouvrez la palette de commandes
2. Cherchez `Preferences: Color Theme`
3. Sélectionnez **Dark Moon** ou **Light Moon**

> 💡 Astuce : activez `window.autoDetectColorScheme` pour basculer
> automatiquement entre les deux variantes.

### Code en ligne et bloc

Utilisez `workbench.colorTheme` pour définir le thème par défaut.

```ts
const theme = "Light Moon";
console.log(`Thème actif : ${theme}`);
```

### Liens et références

- Dépôt : [half-moon-theme](https://github.com/melvindesign/half-moon-theme)
- Palette : voir [`legende.md`](legende.md)

---

| Variante   | Fond      | Accent    |
| ---------- | --------- | --------- |
| Dark Moon  | `#0A0A0C` | `#F76B15` |
| Light Moon | `#FFFFFF` | `#F76B15` |
