# Half-Moon

Un couple de thèmes pour Visual Studio Code, dérivé de [Dracula](https://draculatheme.com),
avec des fonds en couches et un accent orange chaud (`#F76B15`).

- **Dark Moon** — fonds noirs profonds en couches (l'éditeur est le plus sombre, le chrome
  remonte d'un cran) pour une interface qui s'efface au profit du code.
- **Light Moon** — la même structure inversée en clair, avec une syntaxe adaptée pour rester
  lisible sur fond blanc.

## Aperçu

> _Ajoutez ici une capture d'écran (`images/screenshot.png`) une fois le thème installé._

## Installation

### Depuis les sources (développement)

1. Clonez ce dépôt.
2. Créez un lien symbolique vers le dossier des extensions VS Code :

   ```bash
   ln -s "$(pwd)" ~/.vscode/extensions/melvin.half-moon-1.0.0
   ```

3. Rechargez VS Code (`Cmd/Ctrl+Shift+P` → **Developer: Reload Window**).
4. Sélectionnez le thème : `Cmd/Ctrl+K Cmd/Ctrl+T` → **Dark Moon** ou **Light Moon**.

### Empaqueter un `.vsix`

```bash
npm install -g @vscode/vsce
vsce package
```

Puis dans VS Code : **Extensions → ... → Install from VSIX...**

## Palette

Les deux thèmes partagent la même structure : les mêmes codes couleur sont réutilisés aux
mêmes niveaux d'interface (éditeur, chrome, widgets, survols), et un accent orange unique
sert aux indicateurs, borders actifs, focus et badges.

### Fonds — Dark Moon

| Niveau                          | Couleur   |
| ------------------------------- | --------- |
| Éditeur (le plus profond)       | `#0A0A0C` |
| Chrome (barre latérale, statut) | `#0C0C0F` |
| Widgets / menus                 | `#17171C` |
| Survols / ligne active          | `#1D1D22` |
| Bordures                        | `#191A21` |

### Fonds — Light Moon

| Niveau                          | Couleur   |
| ------------------------------- | --------- |
| Éditeur (focal)                 | `#FCFCFC` |
| Chrome (barre latérale, statut) | `#F9F9F9` |
| Widgets / menus                 | `#F9F9F9` |
| Survols / ligne active          | `#ECECEF` |
| Bordures                        | `#D9D9D9` |

### Syntaxe

Les deux thèmes partagent une palette de syntaxe **parallèle** : chaque rôle a sa teinte
sombre et sa teinte claire équivalente, pour un contraste homogène d'un mode à l'autre.

| Rôle                          | Dark Moon | Light Moon |
| ----------------------------- | --------- | ---------- |
| Texte, variables, ponctuation | `#EEEEEE` | `#202020`  |
| Commentaires                  | `#B4B4B4` | `#646464`  |
| Mots-clés, balises, storage   | `#FF8DCC` | `#C2298A`  |
| Types, classes, liens         | `#75C7F0` | `#00749E`  |
| Fonctions, attributs          | `#3DD68C` | `#218358`  |
| Chaînes                       | `#FFCA16` | `#AB6400`  |
| Constantes, `this`            | `#D19DFF` | `#8145B5`  |
| Paramètres, valeurs modifiées | `#FFA057` | `#CC4E00`  |
| Erreurs, suppressions         | `#FF9592` | `#CE2C31`  |

Le dossier [`exemples/`](exemples/) contient des fichiers dans plusieurs langages pour
visualiser ces couleurs en contexte ; voir [`exemples/legende.md`](exemples/legende.md).

## Crédits

Ces thèmes sont dérivés de **[Dracula](https://github.com/dracula/visual-studio-code)** par
Zeno Rocha et ses contributeurs, sous licence MIT. Un immense merci à eux : Half-Moon
n'existerait pas sans leur travail. Half-Moon reprend la structure de scopes de Dracula, mais
applique sa propre palette de syntaxe ainsi que ses propres fonds et son accent.

## Licence

[MIT](LICENSE) © 2026 Melvin Ensellem. Inclut des portions de Dracula, © 2016 Dracula Theme
(MIT), voir [LICENSE](LICENSE).
